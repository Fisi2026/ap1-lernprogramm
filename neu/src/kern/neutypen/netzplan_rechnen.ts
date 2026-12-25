/* ============================================================================
   T4 (16.12.2026, PLAN_IHK_TYPEN 4.4): Helfer des Bewerters `netzplan` – Daten lesen, Soll rechnen, Folgewerte.
   ⛔ Gerechnet wird mit `netzplanBerechne` (`kern/terminplan.ts`), und nur auf einer KOPIE: die Funktion schreibt
      faz…fp und `nachfolger` in die uebergebenen Objekte (sonst stuende die Loesung in der Pool-Frage).
   ⛔ `kern/netzplan.ts` (Lern-Netzplan) bleibt unberuehrt.
   Zaehlung ab 0 (FAZ des ersten Vorgangs = 0), anders als Gantt – nicht angleichen.
   ============================================================================ */
import { netzplanBerechne, type NetzplanKnoten } from "../terminplan.ts";
import { mitKomma } from "../zahlform.ts";
import { jsonKopie } from "../kopie.ts";
import { istGefuellt, istObjekt, istText, istZahl, texteAus } from "../pruefe.ts";
import { zeitpunkt } from "./zahlfeld.ts";
import type { ElementUrteil, NeuFrage } from "./vertrag.ts";

/** Die sechs Felder eines Vorgangskastens, in der Reihenfolge der Bewertung. */
export const NETZ_FELDER = ["faz", "fez", "saz", "sez", "gp", "fp"] as const;
export type NetzFeld = (typeof NETZ_FELDER)[number];
export const istNetzFeld = (x: unknown): x is NetzFeld => NETZ_FELDER.some((f) => f === x);

export type Vorgang = { id: string; name: string; dauer: number; vorgaenger: string[] };
export interface Soll { knoten: ReadonlyMap<string, Readonly<Record<NetzFeld, number>> & { nachfolger: readonly string[] }>; projektdauer: number; kritisch: string[] }

/** Die Vorgaenge, soweit sie lesbar sind (`name` fehlt → `id`, Plan 4.4). Unlesbare fallen weg. */
export function vorgaenge(frage: NeuFrage): Vorgang[] {
  if (!Array.isArray(frage.vorgaenge)) return [];
  return frage.vorgaenge.flatMap((v: unknown) => {
    if (!istObjekt(v) || !istText(v.id) || !istZahl(v.dauer) || !Array.isArray(v.vorgaenger) || !v.vorgaenger.every(istText)) return [];
    return [{ id: v.id, name: istGefuellt(v.name) ? v.name : v.id, dauer: v.dauer, vorgaenger: v.vorgaenger.slice() }];
  });
}

/** Was mit den Vorgaengen nicht stimmt – leer heisst: `netzplanBerechne` darf sie rechnen. */
export function fehlerDerVorgaenge(frage: NeuFrage): string[] {
  const roh = Array.isArray(frage.vorgaenge) ? frage.vorgaenge : [];
  const vs = vorgaenge(frage);
  const ids = new Set(vs.map((v) => v.id));
  const fehler: string[] = [];
  if (roh.length === 0) fehler.push("vorgaenge (mindestens ein Vorgang)");
  if (vs.length !== roh.length) fehler.push("vorgaenge (je Vorgang id, dauer, vorgaenger)");
  if (ids.size !== vs.length || vs.some((v) => v.id.trim() === "")) fehler.push("vorgaenge (id eindeutig, nicht leer)");
  if (vs.some((v) => !Number.isFinite(v.dauer) || v.dauer < 0)) fehler.push("vorgaenge (dauer ≥ 0)");
  if (vs.some((v) => v.vorgaenger.some((p) => !ids.has(p)))) fehler.push("vorgaenge (unbekannter Vorgaenger)");
  if (vs.some((v) => v.vorgaenger.includes(v.id) || new Set(v.vorgaenger).size !== v.vorgaenger.length)) fehler.push("vorgaenge (Vorgaenger doppelt oder auf sich selbst)");
  if (fehler.length === 0 && hatZyklus(vs)) fehler.push("vorgaenge (Zyklus)");
  return fehler;
}

/** Kahn: bleibt ein Vorgang uebrig, haengt er in einem Kreis. */
function hatZyklus(vs: readonly Vorgang[]): boolean {
  const fertig = new Set<string>();
  let weiter = true;
  while (weiter) {
    weiter = false;
    for (const v of vs) {
      if (!fertig.has(v.id) && v.vorgaenger.every((p) => fertig.has(p))) { fertig.add(v.id); weiter = true; }
    }
  }
  return fertig.size !== vs.length;
}

/** Die Musterloesung – `null` bei kaputten Daten (wirft nie). */
export function soll(frage: NeuFrage): Soll | null {
  if (fehlerDerVorgaenge(frage).length > 0) return null;
  try {
    const r = netzplanBerechne(jsonKopie(vorgaenge(frage)));
    const knoten = new Map(r.vorgaenge.map((k: NetzplanKnoten) => [k.id, {
      faz: k.faz, fez: k.fez, saz: k.saz, sez: k.sez, gp: k.gp, fp: k.fp, nachfolger: k.nachfolger.slice() }]));
    const alle = [...knoten.values()].flatMap((k) => NETZ_FELDER.map((f) => k[f]));
    /* Kritisch mit Toleranz: `netzplanBerechne` vergleicht `gp === 0` exakt, bei Dauern wie 0,1 bliebe ein Rest von 5e-17. */
    const kritisch = [...knoten].filter(([, k]) => gleich(k.gp, 0)).map(([id]) => id);
    return alle.every((x) => Number.isFinite(x)) && Number.isFinite(r.projektdauer) ? { knoten, projektdauer: r.projektdauer, kritisch } : null;
  } catch { return null; }
}

/** Die vorgegebenen Felder je Vorgang (nur Zahlen, nur bekannte Felder). */
function gegeben(frage: NeuFrage): Map<string, Partial<Record<NetzFeld, number>>> {
  const g = istObjekt(frage.gegeben) ? frage.gegeben : {};
  return new Map(Object.entries(g).flatMap(([id, felder]) => (istObjekt(felder)
    ? [[id, Object.fromEntries(Object.entries(felder).filter(([f, x]) => istNetzFeld(f) && istZahl(x)))]] : [])));
}

/** Die abgefragten Felder (bekannte, ohne Doppel, in fester Reihenfolge). */
function abgefragt(frage: NeuFrage): NetzFeld[] {
  const a = istObjekt(frage.abfrage) && Array.isArray(frage.abfrage.felder) ? frage.abfrage.felder : [];
  return NETZ_FELDER.filter((f) => a.includes(f));
}
export const fragtPfad = (frage: NeuFrage): boolean => istObjekt(frage.abfrage) && frage.abfrage.kritischerPfad === true;
export const fragtDauer = (frage: NeuFrage): boolean => istObjekt(frage.abfrage) && frage.abfrage.projektdauer === true;

/** Die Eingabe als Zahl – `null`, wenn leer oder keine saubere Zahl. */
function zahlAus(x: unknown, einheit = ""): number | null {
  if (istZahl(x)) return Number.isFinite(x) ? x : null;
  return istGefuellt(x) ? zeitpunkt(x, einheit) : null;
}
/** „(Dauer in Tagen)“ im Fragetext: Projektdauer und Knotenfelder duerfen diese Einheit tragen, eine andere bleibt falsch. */
export const dauerEinheit = (frage: NeuFrage): string => /Dauer in (Stunden|Tagen|Wochen)/.exec(String(frage.frage ?? ""))?.[1] ?? "";

/** Die Eingaben des Lerners: `werte = { felder: { [id]: { [feld]: Text|Zahl } }, kritischerPfad: id[], projektdauer }`. */
export interface Lerner { feld(id: string, f: NetzFeld): number | null; pfad: string[] | null; dauer: number | null }
export function lerner(werte: unknown, einheit = ""): Lerner {
  const w = istObjekt(werte) ? werte : {};
  const felder = istObjekt(w.felder) ? w.felder : {};
  const pfad = texteAus(w.kritischerPfad);
  return {
    feld: (id, f) => {
      const k = Object.hasOwn(felder, id) ? felder[id] : undefined;
      return istObjekt(k) && Object.hasOwn(k, f) ? zahlAus(k[f], einheit) : null;
    },
    pfad: pfad.length > 0 ? pfad : null,
    dauer: zahlAus(w.projektdauer, einheit),
  };
}

/** Die Werte, mit denen der Lerner weiterrechnet: vorgegeben > eigene Eingabe (abgefragt) > Soll. */
function wirksam(frage: NeuFrage, s: Soll, l: Lerner): (id: string, f: NetzFeld) => number {
  const g = gegeben(frage), a = new Set(abgefragt(frage));
  return (id, f) => {
    const vor = g.get(id)?.[f];
    if (vor !== undefined) return vor;
    const eigen = a.has(f) ? l.feld(id, f) : null;
    return eigen ?? s.knoten.get(id)?.[f] ?? Number.NaN;
  };
}

/** KE2 (EP1-4): Steht fast ueberall derselbe Wert, ist nichts gerechnet – ueberall „0“ brachte bei M01-904 7 von 11 Punkten, weil sich aus
    Nullen wieder Nullen „ergeben“. Dann gibt es keine Folgefehler. „Fast“: mehr als drei Viertel von mindestens sechs Feldern und deutlich oefter als in der Loesung. */
export function ueberallGleich(frage: NeuFrage, s: Soll, l: Lerner): boolean {
  const paare = vorgaenge(frage).flatMap((v) => felderVon(frage, v.id).map((f) => ({ ist: l.feld(v.id, f), recht: s.knoten.get(v.id)?.[f] })))
    .filter((p) => p.ist !== null);
  const wieOft = (w: number | null) => paare.filter((p) => p.ist === w).length;
  return paare.length >= 3 && paare.some(({ ist }) => wieOft(ist) === paare.length ||
    (paare.length >= 6 && wieOft(ist) > 0.75 * paare.length && wieOft(ist) > 1.5 * paare.filter((p) => p.recht === ist).length));
}

/** Bezug fuer das Ende (SEZ ohne Nachfolger): das groesste wirksame FEZ – wie auf Papier. Die eingetragene Projektdauer
    zaehlt bewusst NICHT: sonst liesse sich die ganze Rueckwaertsrechnung an einer erfundenen Dauer festmachen (pruefer T4). */
function bezugsdauer(vs: readonly Vorgang[], w: (id: string, f: NetzFeld) => number): number {
  return Math.max(...vs.map((v) => w(v.id, "fez")));
}

/** Was ein Feld aus den Vorwerten DES LERNERS ergibt (Folgefehler, Plan 4.4) – meist ein Wert, am Ende bis zu zwei. */
export function folgewerte(frage: NeuFrage, s: Soll, l: Lerner, id: string, f: NetzFeld): number[] {
  const vs = vorgaenge(frage);
  const v = vs.find((x) => x.id === id);
  const k = s.knoten.get(id);
  if (!v || !k) return [];
  const w = wirksam(frage, s, l);
  const nach = k.nachfolger;
  switch (f) {
    case "faz": return [v.vorgaenger.length ? Math.max(...v.vorgaenger.map((p) => w(p, "fez"))) : 0];
    case "fez": return [w(id, "faz") + v.dauer];
    case "sez": return [nach.length ? Math.min(...nach.map((n) => w(n, "saz"))) : bezugsdauer(vs, w)];
    case "saz": return [w(id, "sez") - v.dauer];
    case "gp": return [w(id, "saz") - w(id, "faz"), w(id, "sez") - w(id, "fez")];   // beide Wege sind gleichwertig
    case "fp": default: return [(nach.length ? Math.min(...nach.map((n) => w(n, "faz"))) : bezugsdauer(vs, w)) - w(id, "fez")];
  }
}

/** Der kritische Pfad nach den Werten des Lerners: wo sein GP (oder SAZ − FAZ) 0 ist. */
export function folgePfad(frage: NeuFrage, s: Soll, l: Lerner): string[] {
  const w = wirksam(frage, s, l);
  const gpEigen = abgefragt(frage).includes("gp");
  return vorgaenge(frage).filter((v) => {
    const gp = gpEigen ? w(v.id, "gp") : w(v.id, "saz") - w(v.id, "faz");
    return Math.abs(gp) < 1e-9;
  }).map((v) => v.id);
}

/** Die Projektdauer nach den Werten des Lerners. */
export function folgeDauer(frage: NeuFrage, s: Soll, l: Lerner): number {
  return bezugsdauer(vorgaenge(frage), wirksam(frage, s, l));
}

/** Das Urteil ueber ein Element, das auch als Folgefehler zaehlt: richtig – oder aus den Vorwerten des Lerners richtig gerechnet
    (`folgerichtig`, nur gefragt, wenn es nicht ohnehin richtig ist). Auch fuer Gantt. */
export function urteilMitFolge(richtig: boolean, folgerichtig: () => boolean): Pick<ElementUrteil, "vorschlag" | "grund"> {
  if (richtig) return { vorschlag: true };
  return folgerichtig() ? { vorschlag: true, grund: "Folgefehler: aus deinen Vorwerten richtig gerechnet." } : { vorschlag: false };
}

export const gleich = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;
export const gleicheMenge = (a: readonly string[], b: readonly string[]): boolean =>
  new Set(a).size === new Set(b).size && a.every((x) => b.includes(x));

/* ---- Elemente und Punkte (Entscheid 16) ---- */
export const zahlText = (n: number): string => mitKomma(Math.round(n * 1e6) / 1e6);

const gewichte = (frage: NeuFrage): Record<string, unknown> => (istObjekt(frage.gewichte) ? frage.gewichte : {});
const zahlOder0 = (x: unknown): number => (istZahl(x) && Number.isFinite(x) ? x : 0);

/** Die Felder eines Vorgangs, die der Lerner ausfuellt. */
export function felderVon(frage: NeuFrage, id: string): NetzFeld[] {
  const g = gegeben(frage).get(id) ?? {};
  return abgefragt(frage).filter((f) => g[f] === undefined);
}

/** Alle Soll-Elemente mit ihren (anteiligen) Punkten. */
export function elemente(frage: NeuFrage): NetzElement[] {
  const gw = gewichte(frage);
  const kaesten = vorgaenge(frage).map((v) => ({ v, felder: felderVon(frage, v.id) })).filter((k) => k.felder.length > 0);
  const liste: NetzElement[] = kaesten.flatMap(({ v, felder }) => {
    const block = istObjekt(gw.vorgang) && Object.hasOwn(gw.vorgang, v.id) ? zahlOder0(gw.vorgang[v.id]) : zahlOder0(gw.vorgangSonst);
    return felder.map((feld) => ({ id: v.id + "." + feld, punkte: block / felder.length, vorgang: v.id, feld }));
  });
  if (fragtPfad(frage)) liste.push({ id: "kritischerPfad", punkte: zahlOder0(gw.kritischerPfad) });
  if (fragtDauer(frage)) liste.push({ id: "projektdauer", punkte: zahlOder0(gw.projektdauer) });
  if (gw.gesamt === undefined) return liste;
  const je = zahlOder0(gw.gesamt) / Math.max(1, liste.length);
  for (const e of liste) e.punkte = je;
  return liste;
}

export interface NetzElement { id: string; punkte: number; vorgang?: string; feld?: NetzFeld }

/** Fuer die Eingabe: Name und Musterloesung je Element. */
export function netzplanTexte(frage: NeuFrage): Map<string, { name: string; loesung: string }> {
  const s = soll(frage);
  const namen = new Map(vorgaenge(frage).map((v) => [v.id, v.name]));
  return new Map(elemente(frage).map((e) => {
    if (e.vorgang !== undefined && e.feld !== undefined) {
      const wert = s?.knoten.get(e.vorgang)?.[e.feld];
      return [e.id, { name: `${e.feld.toUpperCase()} ${e.vorgang}${namen.get(e.vorgang) !== e.vorgang ? " (" + String(namen.get(e.vorgang)) + ")" : ""}`,
        loesung: wert === undefined ? "–" : zahlText(wert) }];
    }
    if (e.id === "kritischerPfad") return [e.id, { name: "Kritischer Pfad", loesung: s ? s.kritisch.join(" → ") : "–" }];
    return [e.id, { name: "Projektdauer", loesung: s ? zahlText(s.projektdauer) : "–" }];
  }));
}

