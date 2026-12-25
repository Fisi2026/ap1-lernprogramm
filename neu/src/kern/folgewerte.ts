/* ============================================================================
   S3 (Nutzer-Entscheid 25.12.2026 Nr. 3): FOLGEFEHLER IN TABELLEN – `kalkulation` und `trace`
   Wer in einer Zelle falsch rechnet und damit richtig weiterrechnet, verliert nur die erste Zelle (BEWERTUNG.md Regel 4).
   Dafuer traegt die Frage `folgeformeln`: { "z4s2": "z3s2 * 0.02" } – Zeile und Spalte ab 1, gezaehlt in `zeilen` (ohne Kopf).
   Eine Formel bekommt nur, was aus ANDEREN Zellen folgt; feste Zahlen der Aufgabe stehen als Zahl darin (Dezimalpunkt).
   Es gelten + - * / ( ) wie in `evalFormel`, dazu min(a, b), max(a, b), div(a, b) und mod(a, b); in deren Klammern stehen
   keine weiteren Klammern ausser weiteren solchen Aufrufen. Fragen ohne `folgeformeln` werten wie bisher je Zelle.
   ⚠️ Gilt nur in der Simulation (`teilpunkte.ts`); „richtig“ beim Ueben bleibt die ganze Tabelle.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { gradeTrace, kalkulationsZelle, type BewertbareFrage } from "./bewertung.ts";
import { istObjekt, istText } from "./pruefe.ts";
import { evalFormel } from "./rechenaufgabe.ts";
import { rundeAuf, zahlAusText } from "./zahlen.ts";
import { istAdressform, mitKomma } from "./zahlform.ts";

type Zahlen = Record<string, number>;
/** Eine Tabellenzelle: `loesung` = akzeptierte Werte, `undefined` = vorgegeben; `text` = was dort steht bzw. zuerst akzeptiert wird. */
interface Zelle { name: string; r: number; c: number; text: unknown; loesung: string[] | undefined }

const NAME = /z[1-9][0-9]*s[1-9][0-9]*/g;
const FUNKTION = /\b(min|max|div|mod)\(([^(),]+),([^(),]+)\)/;
/** Darunter ist ein Folgewert geraten statt gerechnet: Die Toleranz von 0,01 traefe ihn blind (wie beim Rechenassistenten, Regel 5). */
const FOLGE_MIN = 0.1;

const namenIn = (formel: string): string[] => formel.match(NAME) ?? [];

function rechne(fn: string, a: number, b: number): number {
  if (fn === "min") return Math.min(a, b);
  if (fn === "max") return Math.max(a, b);
  if (b === 0) throw new Error("Formel: Division durch 0");
  return fn === "div" ? Math.trunc(a / b) : a % b;
}

/** Der Wert einer Folgeformel; wirft wie `evalFormel` bei fehlenden Werten und Fehlern im Aufbau. */
export function folgeformelWert(formel: string, werte: Zahlen): number {
  let f = formel;
  for (let m = FUNKTION.exec(f); m; m = FUNKTION.exec(f)) {
    /* 9 Stellen: `evalFormel` kennt keine Schreibweise wie 1e-17. Ohne Klammern, damit der Aufruf aussen noch passt. */
    const w = rechne(m[1]!, evalFormel(m[2], werte), evalFormel(m[3], werte)).toFixed(9);
    f = f.slice(0, m.index) + w + f.slice(m.index + m[0].length);
  }
  return evalFormel(f, werte);
}

/** Die Zahl einer Eingabe, auch mit Gleichheitszeichen oder € davor und Einheit dahinter – sonst NaN. */
export function zellenZahl(eingabe: unknown): number {
  const m = /^\s*=?\s*([-−–—+]?)\s*([0-9][0-9.,\s]*?)\s*[%\p{L}/]*\.?\s*$/u.exec(String(eingabe ?? "").replace(/€|EUR/gi, ""));
  if (!m || istAdressform(m[2])) return NaN;
  const z = zahlAusText(m[2]);
  return m[1] === "" || m[1] === "+" ? z : -z;
}

function zellen(f: BewertbareFrage): Zelle[] {
  return (f.zeilen ?? []).flatMap((row, r) => (Array.isArray(row) ? row : []).map((x: unknown, c): Zelle => {
    const name = `z${String(r + 1)}s${String(c + 1)}`;
    if (f.typ === "trace") return { name, r, c, text: x, loesung: [String(x)] };   // die Zelle ist die Loesung
    if (!istObjekt(x)) return { name, r, c, text: x, loesung: undefined };
    return Array.isArray(x.loesung) ? { name, r, c, text: x.loesung[0], loesung: x.loesung.map(String) } : { name, r, c, text: x.v, loesung: undefined };
  }));
}

const zahlenAus = (z: readonly Zelle[], text: (x: Zelle) => unknown): Zahlen => Object.fromEntries(z.map((x) => [x.name, zellenZahl(text(x))]));

/** Wertet eine Eingabe gegen die angegebenen Loesungen – mit demselben Bewerter wie die Zelle selbst. */
function trifft(f: BewertbareFrage, z: Zelle, loesung: readonly string[], eingabe: unknown): boolean {
  if (f.typ === "trace") return loesung.some((l) => gradeTrace({ zeilen: [[l]] }, [[eingabe]]));
  const row = f.zeilen![z.r];
  return Array.isArray(row) && kalkulationsZelle({ ...f, zeilen: [row.map((x: unknown, c) => (c === z.c ? { loesung } : x))] }, 0, z.c, eingabe);
}

const nachkomma = (n: number): number => (String(n).split(".")[1] ?? "").length;

/** Der Folgewert in den Schreibweisen, die auch bei der richtigen Loesung gelten: auf zwei Stellen, dazu so gerundet wie eine
    gerundete Loesung („1,3“ neben „1,33“ fuer 1,333…), je mit den Einheiten der Loesung – „8 GB“ gilt sonst fuer 8 TB.
    `exakt` = das ungerundete richtige Ergebnis der Formel. */
function schreibweisen(wert: number, exakt: number, loesung: readonly string[]): string[] {
  const gerundet = loesung.map(zellenZahl).filter((n) => isFinite(n) && Math.abs(n - exakt) > 1e-9).map(nachkomma);
  const einheiten = new Set(loesung.map((l) => l.replace(/^[-−–—+\s0-9.,]+/, "")));
  return [2, ...gerundet].flatMap((d) => [...einheiten].map((e) => `${mitKomma(rundeAuf(wert, d))} ${e}`.trim()));
}

/** Die auszufuellenden Zellen und wie viele davon Punkte geben; `eingabe(r, c)` liest die Antwort des Lerners. */
export function tabellenTreffer(f: BewertbareFrage, eingabe: (r: number, c: number) => unknown): { richtig: number; gesamt: number } {
  const alle = zellen(f), offen = alle.filter((z) => z.loesung !== undefined);
  const formeln = istObjekt(f.folgeformeln) ? f.folgeformeln : {};
  const eigene = zahlenAus(alle, (z) => (z.loesung ? eingabe(z.r, z.c) : z.text)), richtig = zahlenAus(alle, (z) => z.text);
  /* Dieselbe Zahl in jedem Feld ist geraten, nicht gerechnet; ebenso in allen Feldern mit Formel (ab drei), wenn nur die
     Zaehlspalte stimmt: „1, 1, 1 …“ gab sonst bei M04-901 9 von 12 Zellen. */
  const einerlei = (l: readonly Zelle[], ab: number): boolean => {
    const zahlen = l.map((z) => eigene[z.name]).filter((x) => !Number.isNaN(x));
    return zahlen.length >= ab && new Set(zahlen).size === 1;
  };
  const geraten = einerlei(offen, 1) || einerlei(offen.filter((z) => istText(formeln[z.name])), 3);
  const fertig = new Map<string, boolean>();

  /** Nicht bei winzigen Werten oder falschem Vorzeichen. Eine Null zaehlt, wenn sie aus einem Wert ungleich 0 entsteht (Puffer 3 − 3)
      oder aus einer Null, die selbst zaehlt (0 DIV 10) – nicht aus lauter geratenen Nullen. */
  function glaubhaft(wert: number, exakt: number, formel: string): boolean {
    if (Math.abs(wert) >= 1e-9) return Math.abs(wert) >= FOLGE_MIN && wert * exakt >= 0;
    const vorher = namenIn(formel);
    return vorher.some((n) => eigene[n] !== 0) || offen.some((z) => vorher.includes(z.name) && zaehlt(z));
  }
  /** Ist die Eingabe aus den eigenen Werten des Lerners richtig weitergerechnet? */
  function istFolge(z: Zelle, wert: unknown): boolean {
    const formel = formeln[z.name];
    if (geraten || !istText(formel)) return false;
    try {
      const folge = folgeformelWert(formel, eigene), exakt = folgeformelWert(formel, richtig);
      return trifft(f, z, schreibweisen(folge, exakt, z.loesung ?? []), wert) && glaubhaft(folge, exakt, formel);
    } catch { return false; }   // Vorgaenger leer oder Text, Division durch 0
  }
  function zaehlt(z: Zelle): boolean {
    const da = fertig.get(z.name);
    if (da !== undefined) return da;
    fertig.set(z.name, false);   // haelt auch eine im Kreis laufende Formel an
    const wert = eingabe(z.r, z.c);
    let gut = false;
    try { gut = trifft(f, z, z.loesung ?? [], wert) || istFolge(z, wert); } catch { /* kaputte Daten: Zelle gilt als falsch */ }
    fertig.set(z.name, gut);
    return gut;
  }
  return { richtig: offen.filter(zaehlt).length, gesamt: offen.length };
}

/** Prueft `folgeformeln` fuer die Pool-Pruefung: "" = in Ordnung, sonst der erste Fehler. */
export function folgeformelFehler(f: BewertbareFrage): string {
  const formeln = f.folgeformeln;
  if (!istObjekt(formeln) || Object.keys(formeln).length === 0) return "kein Objekt mit Formeln";
  const alle = zellen(f), richtig = zahlenAus(alle, (z) => z.text);
  const vorher = (n: string): string[] => { const x = formeln[n]; return istText(x) ? namenIn(x) : []; };
  for (const [name, formel] of Object.entries(formeln)) {
    const z = alle.find((x) => x.name === name);
    if (!z?.loesung) return name + ": keine Lösungszelle";
    if (!istText(formel) || namenIn(formel).length === 0) return name + ": Formel ohne andere Zelle";
    const gesehen = new Set<string>(), offen = vorher(name);
    for (let n = offen.pop(); n !== undefined; n = offen.pop()) if (!gesehen.has(n)) { gesehen.add(n); offen.push(...vorher(n)); }
    if (gesehen.has(name)) return name + ": Formel führt im Kreis";
    try {
      const wert = folgeformelWert(formel, richtig);
      if (!schreibweisen(wert, wert, z.loesung).some((x) => trifft(f, z, z.loesung!, x))) return `${name}: Formel ergibt ${mitKomma(rundeAuf(wert, 2))}, nicht ${z.loesung[0] ?? ""}`;
    } catch (e) { return name + ": " + (e instanceof Error ? e.message : String(e)); }
  }
  return "";
}
