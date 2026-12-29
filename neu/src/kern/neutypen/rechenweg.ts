/* ============================================================================
   T3 (16.12.2026, PLAN_IHK_TYPEN 4.3, 14 Nr. 6): RECHENWEG – freie Rechenzeilen und ein Ergebnisfeld.
   Antwort: `werte = { zeilen: string[], ergebnis: string }`; es gibt keine vorgegebenen Teilschritte.
   - Zugeordnet wird ueber den ZEILENWERT, unabhaengig von der Reihenfolge; jede Zeile hoechstens einmal.
   - Term = Zeilenwert → zaehlt sicher; Term weicht ab → ✗ mit Grund, sicher; Term nicht auswertbar → unsicher (Entscheid 12).
   - Folgefehler: jede Zeile (auch eine ✗-Zeile) ist Kandidat fuer einen Schritt, mit dem ein anderer per `folge` rechnet.
   - `wege`: weitere voll richtige Loesungswege; ein Schritt darf dort mit einem anderen zusammenfallen (`"z2": "z1"`).
   - Eine nicht zugeordnete, in sich richtige Zeile macht hoechstens EINEN offenen Schritt unsicher (F5).
   Zeilen lesen: `rechenweg_zeile.ts`.
   ============================================================================ */
import { evalFormel } from "../rechenaufgabe.ts";
import { istGefuellt, istObjekt, istText, istZahl } from "../pruefe.ts";
import { toleranzFuer } from "../zahlen.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import { lage, liesZeilen, zahlText, type Lage, type Zeile } from "./rechenweg_zeile.ts";
import type { Need, ElementUrteil, NeuFrage, NeuTyp } from "./vertrag.ts";
import { betragLesbar, einzigeZahl, ohneWorte, saubereZahl } from "./zahlfeld.ts";

interface Schritt { id: string; punkte: number; wert: number; tol: number; folge?: string; gleich?: string }
const ID = /^[A-Za-z_][A-Za-z0-9_]*$/;
/* Notbremse je Weg (Knoten der Suche); erreicht nur bei vielen Schritten, mit denen andere rechnen, UND vielen Zeilen. */
const GRENZE = 50_000;

/** Ohne eigene `toleranz` nur die Rundung auf zwei Stellen: 7,46 ist nicht 7,45 (Z400), 17,99 Tage sind nicht 18 (KZ3). */
const VORGABE = toleranzFuer() / 2;
function schritt(roh: unknown): Schritt | null {
  if (!istObjekt(roh) || !istText(roh.id) || !istZahl(roh.wert) || !istZahl(roh.punkte)) return null;
  return { id: roh.id, punkte: roh.punkte, wert: roh.wert, tol: istZahl(roh.toleranz) ? roh.toleranz : VORGABE,
    ...(istText(roh.folge) ? { folge: roh.folge } : {}) };
}
const zwischen = (f: NeuFrage): Schritt[] => (Array.isArray(f.zwischen) ? f.zwischen.map(schritt).filter((s) => s !== null) : []);
const ergebnis = (f: NeuFrage): Schritt | null => schritt(f.ergebnis);
const einheit = (f: NeuFrage): string => (istText(f.einheit) ? f.einheit : "");
const alle = (f: NeuFrage): Schritt[] => { const e = ergebnis(f); return [...zwischen(f), ...(e ? [e] : [])]; };

/** Ein Weg = die Schritte mit den Abweichungen eines Eintrags aus `wege`. */
function wegAus(basis: readonly Schritt[], ab: unknown): Schritt[] {
  const a = istObjekt(ab) ? ab : {};
  return basis.map((s) => {
    const x = Object.hasOwn(a, s.id) ? a[s.id] : undefined;
    const { id, punkte, wert, tol } = s;   // ein geaenderter Schritt behaelt die alte `folge` nicht
    if (istZahl(x)) return { id, punkte, wert: x, tol };
    if (istText(x)) return { id, punkte, wert, tol, gleich: x };
    if (istObjekt(x) && istZahl(x.wert)) return { id, punkte, wert: x.wert, tol, ...(istText(x.folge) ? { folge: x.folge } : {}) };
    return s;
  });
}
function wege(f: NeuFrage): Schritt[][] {
  const basis = alle(f);
  return [basis, ...(Array.isArray(f.wege) ? f.wege.map((w) => wegAus(basis, w)) : [])];
}
/** `id` des Schritts → Soll-Wert. */
const sollWerte = (weg: readonly Schritt[]): Record<string, number> => Object.fromEntries(weg.map((s) => [s.id, s.wert]));
/** Schritte, die mit einem anderen zusammenfallen (`gleich`), bekommen in `werte` dessen Wert. */
function setzeGleiche(weg: readonly Schritt[], werte: Record<string, number>): void {
  for (const s of weg) if (s.gleich !== undefined && Object.hasOwn(werte, s.gleich)) werte[s.id] = werte[s.gleich]!;
}
/** Die Schritte, deren Soll-Wert der Weg aendert – erst wenn einer davon getroffen ist, ist der Lerner diesen Weg gegangen.
    Sonst braechte das Zusammenfallen („z2“ = „z1“) Punkte ohne Beleg fuer den Weg. */
function eigene(weg: readonly Schritt[], basis: readonly Schritt[]): string[] {
  return weg.flatMap((s, i) => (s.gleich === undefined && (s.wert !== basis[i]?.wert || s.folge !== basis[i]?.folge) ? [s.id] : []));
}

/* `folge` kennt zusaetzlich `min(…)` und `max(…)` (Deckelungen wie „hoechstens 5 %“). Bewusst NUR hier und nicht in
   `evalFormel`: die ist wortgleich mit `referenz/logik.js` (generatoren.gleichheit.test.ts). Jede innerste Klammer – mit
   `min`/`max` davor ein Aufruf – wird ausgerechnet und durch einen Hilfsnamen ersetzt; die Rechnung darin macht `evalFormel`.
   Nur ein Aufruf darf Kommas enthalten. */
const KLAMMER = /(\b(?:min|max)\s*)?\(([^()]*)\)/;
function rechneFolge(folge: string, ist: Record<string, number>): number {
  const w: Record<string, number> = { ...ist };
  let src = folge, n = 0, m: RegExpExecArray | null;
  while ((m = KLAMMER.exec(src)) !== null) {
    const fn = m[1]?.trim(), args = (m[2] ?? "").split(",");
    if (!fn && args.length > 1) throw new Error("Formel: Komma ausserhalb von min/max in '" + folge + "'");
    const v = args.map((a) => evalFormel(a, w));
    const name = `__f${String(n++)}`;
    w[name] = fn === "min" ? Math.min(...v) : fn === "max" ? Math.max(...v) : v[0]!;
    src = src.slice(0, m.index) + name + src.slice(m.index + m[0].length);
  }
  return evalFormel(src, w);
}
/** Der Wert, den `folge` mit den Werten `ist` ergibt – `null` bei kaputter Formel. */
function folgeWert(folge: string, ist: Record<string, number>): number | null {
  try { return rechneFolge(folge, ist); } catch { return null; }
}
const nah = (a: number, b: number, tol: number): boolean => Math.abs(a - b) <= tol + 1e-9;

interface Urteil { vorschlag: boolean; sicher: boolean; grund?: string; aus?: number[] }
/** Die Schritt-Namen in `folge` – ohne Funktionsnamen (`min(`, `max(`). */
const namen = (folge: string): string[] => folge.match(/\b[A-Za-z_][A-Za-z0-9_]*\b(?!\s*\()/g) ?? [];
/** Trifft `wert` den mit den Lerner-Werten nachgerechneten `folge`-Wert (und nicht nur den Soll-Wert)? */
function folgefehler(s: Schritt, wert: number, ist: Record<string, number>, quelle: Map<string, Zeile>): { grund: string; aus: number[] } | null {
  const soll = s.folge === undefined ? null : folgeWert(s.folge, ist);
  if (s.folge === undefined || soll === null || nah(soll, s.wert, s.tol) || !nah(wert, soll, s.tol)) return null;
  /* Z400: Ein winziger Folgewert (2,13 / 3.600) liesse jede „0“ gelten – die haette auffallen muessen (BEWERTUNG.md Regel 5). */
  if (soll !== 0 && nah(soll, 0, s.tol)) return null;
  const refs = new Set(namen(s.folge));
  const aus = [...quelle.entries()].filter(([id]) => refs.has(id)).map(([, q]) => q.nr);
  return { grund: aus.length > 0 ? `Folgefehler aus Zeile ${aus.join(", ")}.` : "Folgefehler.", aus };
}
/** Urteil ueber einen Schritt, dem Zeile `z` (oder der Ergebniswert) zugeordnet ist. */
function urteile(s: Schritt, wert: number | null, z: Zeile | null, ist: Record<string, number>, quelle: Map<string, Zeile>): Urteil {
  if (wert === null) return { vorschlag: false, sicher: true };
  const l: Lage = z ? lage(z, s.tol) : { art: "ok" };
  if (l.art === "abweichend") return { vorschlag: false, sicher: true, grund: l.grund };
  const treffer: { grund?: string; aus: number[] } | null = nah(wert, s.wert, s.tol) ? { aus: [] } : folgefehler(s, wert, ist, quelle);
  if (!treffer) return { vorschlag: false, sicher: true };
  const { grund, aus } = treffer;
  if (l.art === "unklar") return { vorschlag: true, sicher: false, grund: `${grund ? grund + " " : ""}Die Rechnung in Zeile ${String(z?.nr)} kann die App nicht nachrechnen – prüfe sie selbst.`, aus };
  return { vorschlag: true, sicher: true, aus, ...(grund ? { grund } : {}) };
}

/** `verrechnet`: Schritte, mit deren falschem Wert ein als Folgefehler anerkannter Schritt weiterrechnet. */
interface Wertung { urteile: Map<string, Urteil>; verrechnet: Set<string>; benutzt: Set<number>; summe: number; sicher: number; belegt: number }

const besser = (a: Wertung, b: Wertung | null): boolean => !b || a.summe > b.summe + 1e-9 ||
  (nah(a.summe, b.summe, 0) && (a.sicher > b.sicher || (a.sicher === b.sicher && a.belegt > b.belegt)));
/** Die Schritte mit falschem Wert (`quelle`), mit denen ein anerkannter Folgefehler weiterrechnet. */
function falschVerrechnet(weg: readonly Schritt[], u: ReadonlyMap<string, Urteil>, quelle: ReadonlyMap<string, Zeile>): Set<string> {
  const folgende = weg.filter((s) => { const x = u.get(s.id); return x?.vorschlag === true && (x.aus ?? []).length > 0; });
  return new Set(folgende.flatMap((s) => (s.folge ? namen(s.folge) : [])).filter((id) => quelle.has(id)));
}
/** Die Wertung EINER Zuordnung: `wahl[i]` ist die Zeile zum Zwischenschritt `zw[i]`. */
function wertungVon(weg: readonly Schritt[], zw: readonly Schritt[], wahl: ReadonlyArray<Zeile | null>, erg: number | null, ergId: string | undefined): Wertung {
  const ist = sollWerte(weg), quelle = new Map<string, Zeile>();
  zw.forEach((s, i) => { const z = wahl[i]; if (z) { ist[s.id] = z.wert!; if (!nah(z.wert!, s.wert, s.tol)) quelle.set(s.id, z); } });
  setzeGleiche(weg, ist);
  const u = new Map<string, Urteil>();
  zw.forEach((s, i) => { const z = wahl[i] ?? null; u.set(s.id, urteile(s, z?.wert ?? null, z, ist, quelle)); });
  for (const s of weg) {
    if (s.id === ergId) u.set(s.id, urteile(s, erg, null, ist, quelle));
    else if (s.gleich !== undefined) u.set(s.id, u.get(s.gleich) ?? { vorschlag: false, sicher: true });
  }
  let summe = 0, sicher = 0;
  for (const s of weg) { const x = u.get(s.id)!; if (x.vorschlag) summe += s.punkte; if (x.sicher) sicher++; }
  /* Belegt ist eine Zeile nur, wenn sie etwas bewirkt: Treffer, Grund oder Quelle eines Folgefehlers (sonst entfiele F5). */
  const benutzt = new Set<number>();
  zw.forEach((s, i) => { const z = wahl[i], x = u.get(s.id); if (z && (x?.vorschlag || x?.grund)) benutzt.add(z.nr); });
  for (const x of u.values()) for (const nr of x.aus ?? []) benutzt.add(nr);
  return { urteile: u, verrechnet: falschVerrechnet(weg, u, quelle), benutzt, summe, sicher, belegt: wahl.filter((z) => z).length };
}

/** Bewertet EINEN Weg: probiert jede Zuordnung von Zeilen zu Zwischenschritten, die beste zaehlt. */
function werteWeg(weg: readonly Schritt[], zeilen: readonly Zeile[], erg: number | null, ergId: string | undefined): Wertung {
  const zw = weg.filter((s) => s.id !== ergId && s.gleich === undefined);
  const brauchen = new Set(weg.flatMap((s) => (s.folge ? namen(s.folge) : [])));
  const mitWert = zeilen.filter((z) => z.wert !== null);
  /* Nur Schritte, mit denen ein anderer rechnet, probieren JEDE Zeile (Folgefehler-Kandidat); alle anderen nur Zeilen, deren
     Wert oder Term den Soll-Wert bzw. den nachgerechneten `folge`-Wert trifft. So waechst die Suche nicht mit Notizzeilen. */
  const kandidaten = (s: Schritt, ist: Record<string, number>): Zeile[] => {
    if (brauchen.has(s.id)) return mitWert;
    const ziele = [s.wert];
    const f = s.folge !== undefined ? folgeWert(s.folge, ist) : null;
    if (f !== null) ziele.push(f);
    return mitWert.filter((z) => ziele.some((x) => nah(z.wert!, x, s.tol) || z.paare.some((p) => p.links !== null && nah(p.links, x, s.tol))));
  };
  let knoten = 0;
  let beste: Wertung | null = null;
  const wahl: Array<Zeile | null> = zw.map(() => null);
  const rechne = () => {
    const w = wertungVon(weg, zw, wahl, erg, ergId);
    if (besser(w, beste)) beste = w;
  };
  const tiefe = (i: number, frei: Set<number>, ist: Record<string, number>) => {
    if (++knoten > GRENZE) return;
    if (i === zw.length) { rechne(); return; }
    const s = zw[i]!;
    wahl[i] = null; tiefe(i + 1, frei, ist);
    for (const z of kandidaten(s, ist)) {
      if (!frei.has(z.nr)) continue;
      frei.delete(z.nr); wahl[i] = z; tiefe(i + 1, frei, { ...ist, [s.id]: z.wert! }); frei.add(z.nr);
    }
    wahl[i] = null;
  };
  tiefe(0, new Set(mitWert.map((z) => z.nr)), sollWerte(weg));
  return beste!;
}

/** Die Antwort lesen; Kaputtes gilt als leer. */
function leseWerte(werte: unknown): { zeilen: string[]; ergebnis: string } {
  const w = istObjekt(werte) ? werte : {};
  return { zeilen: Array.isArray(w.zeilen) ? w.zeilen.map((z) => (istText(z) ? z : "")) : [], ergebnis: istText(w.ergebnis) ? w.ergebnis : "" };
}

/** BR8 (23.12.2026): Die Zeile, die den Soll-Wert eines offenen Schritts nennt, ohne dass er ihr Ergebnis ist („Rabatt: 270 €,
    Zieleinkaufspreis 1.530 €“, „2040 + 1200 + 120 = 3360“). Zahlen aus der Aufgabe und Zeilen mit Rechenfehler belegen nichts. */
function genannt(frage: NeuFrage, s: Schritt, zeilen: readonly Zeile[]): Zeile | undefined {
  const inAufgabe = liesZeilen([istText(frage.frage) ? frage.frage.replace(/\s+/g, " ") : ""]).flatMap((z) => z.zahlen);
  if (inAufgabe.some((x) => nah(x, s.wert, s.tol))) return undefined;
  /* Ist er das Ergebnis der Zeile, hat die Zuordnung oben schon entschieden. */
  return zeilen.find((z) => !(z.wert !== null && nah(z.wert, s.wert, s.tol)) && lage(z, s.tol).art !== "abweichend" && z.zahlen.some((x) => nah(x, s.wert, s.tol)));
}

/** Der Weg, der dem Lerner am meisten bringt; ein eigener Weg zaehlt nur, wenn einer seiner Schritte getroffen ist. */
function besterWeg(frage: NeuFrage, zeilen: readonly Zeile[], erg: number | null, ergId: string | undefined): Wertung | null {
  const ziel = alle(frage);
  let beste: Wertung | null = null;
  for (const [i, weg] of wege(frage).entries()) {
    const x = werteWeg(weg, zeilen, erg, ergId);
    if (i > 0 && !eigene(weg, ziel).some((id) => x.urteile.get(id)?.vorschlag === true)) continue;
    if (!beste || x.summe > beste.summe + 1e-9 || (nah(x.summe, beste.summe, 0) && x.sicher > beste.sicher)) beste = x;
  }
  return beste;
}

/** Nur ein gelesenes, falsches Ergebnis belegt den falschen Weg; bei leerem Feld kann die Zuordnung um eine Zeile verrutscht sein. */
function gesperrte(frage: NeuFrage, erg: number | null, beste: Wertung | null): ReadonlySet<string> {
  const soll = ergebnis(frage);
  return beste && soll && erg !== null && !nah(erg, soll.wert, soll.tol) ? beste.verrechnet : new Set();
}

/** BR8: offene Zwischenschritte, deren Wert irgendwo dasteht, werden zum Bestaetigen vorgeschlagen – nicht die in `gesperrt`
    (Z489: Wer mit einem falschen Wert weiterrechnet, hat diesen Schritt falsch, auch wenn der richtige Wert irgendwo steht). */
function schlageGenannteVor(frage: NeuFrage, u: Map<string, Urteil>, zeilen: readonly Zeile[], gesperrt: ReadonlySet<string>): void {
  for (const s of zwischen(frage)) {
    if (gesperrt.has(s.id)) continue;
    const x = u.get(s.id);
    const z = x && !x.vorschlag && x.sicher && x.grund === undefined ? genannt(frage, s, zeilen) : undefined;
    if (z) u.set(s.id, { vorschlag: true, sicher: false, grund: `${zahlText(s.wert)} steht in Zeile ${String(z.nr)}, aber nicht als Ergebnis – prüfe, ob es dieser Schritt ist.` });
  }
}

/** F5: eine weitere, in sich richtige Zeile ohne Zuordnung macht den ersten offenen Zwischenschritt unsicher. */
function merkeAnderenSchritt(frage: NeuFrage, u: Map<string, Urteil>, zeilen: readonly Zeile[], benutzt: ReadonlySet<number> | undefined, erg: number | null): void {
  const ergWerte = [erg, ...wege(frage).flat().map((s) => s.wert)].filter((x) => x !== null);
  const weitere = zeilen.find((z) => !benutzt?.has(z.nr) && z.wert !== null && z.paare.length > 0 &&
    lage(z, toleranzFuer()).art === "ok" && !ergWerte.some((e) => nah(z.wert!, e, toleranzFuer())));
  const offen = zwischen(frage).find((s) => !(u.get(s.id)?.vorschlag ?? false) && u.get(s.id)?.grund === undefined);
  if (weitere && offen) u.set(offen.id, { vorschlag: false, sicher: false,
    grund: `Zeile ${String(weitere.nr)} ist ein anderer, in sich richtiger Rechenschritt – hake an, wenn er diesen Schritt ersetzt.` });
}

/** Das Ergebnisfeld als Zahl. `zusatz` benennt, was daneben steht und die App nicht lesen kann (sonst leer). */
function leseErgebnis(frage: NeuFrage, text: string): { erg: number | null; zusatz: string } {
  /* BR8: „0,4 Punkte (B gewinnt)“ – die Erlaeuterung in Klammern kann richtig oder falsch sein, der Lerner bestaetigt. */
  const ohneKlammer = betragLesbar(text).replace(/\s*\([^()]*\)\s*$/, "");
  const lies = (t: string): number | null => (t.trim() === "" ? null : saubereZahl(t, einheit(frage)));
  const glatt = lies(ohneKlammer);
  /* KZ1: „GP = 4 Tage“, „620 € teurer“ – ebenso nur zum Bestaetigen. */
  const erg = glatt ?? lies(ohneWorte(ohneKlammer, einheit(frage))) ?? lies(einzigeZahl(ohneWorte(ohneKlammer, einheit(frage)), einheit(frage)));
  const zusatz = /\([^()]*\)\s*$/.test(text) ? "Die Erläuterung in Klammern" : glatt === null ? "Die Worte neben der Zahl" : "";
  return { erg, zusatz };
}

/** Das Urteil zum Ergebnisfeld ergaenzen: unlesbarer Zusatz oder leeres Feld. */
function merkeErgebnisfeld(soll: Schritt, u: Map<string, Urteil>, zeilen: readonly Zeile[], text: string, zusatz: string): void {
  const x = u.get(soll.id);
  if (x?.vorschlag) {
    if (zusatz) u.set(soll.id, { ...x, sicher: false, grund: `${x.grund ? x.grund + " " : ""}${zusatz} kann die App nicht lesen – prüfe sie selbst.` });
    return;
  }
  /* KE2 (EA4-15): Das richtige Ergebnis steht im Weg, das Feld dafuer ist leer – die Punkte bleiben, der Grund steht dabei. */
  if (text.trim() === "" && zeilen.some((z) => z.wert !== null && nah(z.wert, soll.wert, soll.tol)))
    u.set(soll.id, { vorschlag: false, sicher: true, grund: "Das Ergebnisfeld ist leer. Trage dein Ergebnis dort ein." });
}

function bewerte(frage: NeuFrage, werte: unknown): ElementUrteil[] {
  const soll = ergebnis(frage);
  const w = leseWerte(werte);
  const zeilen = liesZeilen(w.zeilen.slice(0, 40));
  const { erg, zusatz } = leseErgebnis(frage, w.ergebnis);
  const beste = besterWeg(frage, zeilen, erg, soll?.id);
  const u = beste?.urteile ?? new Map<string, Urteil>();
  schlageGenannteVor(frage, u, zeilen, gesperrte(frage, erg, beste));
  if (soll) merkeErgebnisfeld(soll, u, zeilen, w.ergebnis, zusatz);
  merkeAnderenSchritt(frage, u, zeilen, beste?.benutzt, erg);
  return alle(frage).map((s) => {
    const x = u.get(s.id) ?? { vorschlag: false, sicher: true };
    const r: ElementUrteil = { id: s.id, punkte: s.punkte, vorschlag: x.vorschlag, sicher: x.sicher };
    if (x.grund) r.grund = x.grund;
    return r;
  });
}

const maximum = (f: NeuFrage): number => alle(f).reduce((n, s) => n + s.punkte, 0);

function loesung(f: NeuFrage): unknown {
  const e = ergebnis(f);
  const muster = Array.isArray(f.musterweg) && f.musterweg.every(istText) ? f.musterweg : zwischen(f).map((s) => zahlText(s.wert));
  return { zeilen: [...muster], ergebnis: e ? zahlText(e.wert) + (einheit(f) ? " " + einheit(f) : "") : "" };
}
function falsch(f: NeuFrage): unknown {
  const e = ergebnis(f);
  return { zeilen: [], ergebnis: e ? zahlText(Math.ceil(Math.abs(e.wert) + e.tol) + 7) : "" };
}

function pruefeSchritte(frage: NeuFrage, need: Need): void {
  const roh = Array.isArray(frage.zwischen) ? frage.zwischen : null;
  const s = alle(frage);
  need("zwischen (jeder Schritt mit id, wert, punkte)", roh === null || s.length === roh.length + (ergebnis(frage) ? 1 : 0));
  need("id (eindeutig, Bezeichner wie z1)", new Set(s.map((x) => x.id)).size === s.length && s.every((x) => ID.test(x.id)));
  need("punkte (> 0, Summe ein Vielfaches von 0,5)", s.every((x) => x.punkte > 0) && istHalbePunkte(maximum(frage)));
  need("toleranz (>= 0)", s.every((x) => x.tol >= 0 && Number.isFinite(x.wert)));
}
function pruefeWege(frage: NeuFrage, need: Need): void {
  const ids = new Set(zwischen(frage).map((x) => x.id)), ergId = ergebnis(frage)?.id ?? "";
  /* Zahl, `{ wert, folge? }` oder die id des Schritts, mit dem dieser zusammenfaellt (nicht selbst wieder ein Verweis). */
  const gueltig = (w: Record<string, unknown>, k: string, v: unknown): boolean => {
    if (!ids.has(k) && k !== ergId) return false;
    if (istText(v)) return v !== k && k !== ergId && ids.has(v) && !istText(w[v]);
    return istZahl(v) || (istObjekt(v) && istZahl(v.wert));
  };
  need("wege", frage.wege === undefined || (Array.isArray(frage.wege) && frage.wege.length > 0 && frage.wege.every((w) =>
    istObjekt(w) && Object.keys(w).length > 0 && Object.entries(w).every(([k, v]) => gueltig(w, k, v)))));
}
function pruefeFolge(frage: NeuFrage, need: Need): void {
  /* Jede `folge` muss mit den Soll-Werten ihres Weges den Soll-Wert ergeben (Plan 4.3). */
  for (const weg of wege(frage)) {
    const soll = sollWerte(weg);
    setzeGleiche(weg, soll);
    for (const [i, x] of weg.entries()) if (x.folge !== undefined) {
      /* Nur fruehere Schritte: eine `folge` auf sich selbst oder im Kreis gaebe jedem falschen Wert einen „Folgefehler“. */
      const frueher = new Set(weg.slice(0, i).map((y) => y.id));
      need(`${x.id}.folge (nur fruehere Schritte)`, namen(x.folge).every((n) => frueher.has(n)));
      const v = folgeWert(x.folge, soll);
      need(`${x.id}.folge (${x.folge} ergibt mit den Soll-Werten ${v === null ? "nichts" : zahlText(v)}, nicht ${zahlText(x.wert)})`,
        v !== null && nah(v, x.wert, x.tol));
    }
  }
}
function pruefe(frage: NeuFrage, need: Need): void {
  const roh = Array.isArray(frage.zwischen) ? frage.zwischen : null;
  need("zwischen (Liste)", roh !== null);
  need("ergebnis", ergebnis(frage) !== null);
  need("einheit", frage.einheit === undefined || istGefuellt(frage.einheit));
  pruefeSchritte(frage, need);
  need("musterweg", frage.musterweg === undefined || (Array.isArray(frage.musterweg) && frage.musterweg.length > 0 &&
    frage.musterweg.every(istGefuellt)));
  pruefeWege(frage, need);
  pruefeFolge(frage, need);
}

export const RECHENWEG: NeuTyp = { bewerte, pruefe, maximum, loesung, falsch };
