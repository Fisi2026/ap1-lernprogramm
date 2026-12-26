/* U3 (Nutzer-Entscheid 25.12.2026, Nr. 13): wie lange welche Frage der Pruefung offen war. Gezaehlt wird beim Wechsel der Frage und bei
   der Abgabe, nach der Wanduhr und hoechstens bis zum Ende der Pruefung. Gezeigt erst in der Auswertung: im Lauf wuerde es nur draengen.
   ⚠️ Pausen zaehlen mit (das Handy liegt zur Seite) – der Schirm sagt das dazu. */
import { aufgabenPunkte, aufgabeVon } from "./pruefung.ts";
import { istEndlich, istObjekt, tabelleVon } from "./pruefe.ts";
import type { SimKarte } from "@/daten/typen";

export interface Zeitmessung {
  /** Seit wann die gezeigte Frage offen ist. */
  seit: number;
  /** Millisekunden je Frage aus den abgeschlossenen Besuchen (Index in `fragen`). */
  ms: Record<number, number>;
}

/** Was die Messung vom Lauf braucht (`Lauf` in `simablauf.ts`; ein Import von dort waere ein Kreis). */
interface Messlauf { fragen: readonly unknown[]; idx: number; dauerMin: number; startTs: number; zeit?: Zeitmessung }
/** Was die Bilanz von der `Auswertung` braucht. */
interface Zeitquelle { fragen: SimKarte[]; teil: number[]; punkte: number[]; zeiten?: number[]; dauerMin?: number }

/** Schreibt der gezeigten Frage die Zeit seit dem letzten Wechsel gut. Ein Lauf ohne Messung (Kopie von frueher) bleibt ohne. */
export function bucheZeit<L extends Messlauf>(l: L, jetzt: number): L {
  if (!l.zeit) return l;
  const { seit, ms } = l.zeit;
  const bis = Math.min(jetzt, l.startTs + l.dauerMin * 60_000);
  return { ...l, zeit: { seit: jetzt, ms: { ...ms, [l.idx]: (ms[l.idx] ?? 0) + Math.max(0, bis - seit) } } };
}

/** Sekunden je Frage nach der Abgabe – `undefined` ohne Messung. */
export function zeitenJeFrage(l: Messlauf, jetzt: number): number[] | undefined {
  const ms = bucheZeit(l, jetzt).zeit?.ms;
  return ms && l.fragen.map((_f, i) => Math.round((ms[i] ?? 0) / 1000));
}

/** Die Messung aus der Zwischenkopie; unlesbar = keine. */
export function liesZeit(x: unknown): Zeitmessung | undefined {
  return istObjekt(x) && istEndlich(x.seit) && istObjekt(x.ms) ? { seit: x.seit, ms: tabelleVon(x.ms, istEndlich) } : undefined;
}

/** So viele Fragen nennt die Auswertung. */
const LAENGSTE = 3;

export interface Zeitbilanz {
  /** Die Pruefungszeit geteilt durch alle Punkte – bei 90 Minuten und 100 Punkten 0,9. */
  minutenJePunkt: number;
  /** Je Nummer der Aufgabe (1 bis 4). */
  je: Record<number, { sek: number; richtwertMin: number }>;
  /** Die Fragen, die am laengsten offen waren (Index in `fragen`), die laengste zuerst. */
  laengste: { i: number; sek: number }[];
}

/** `null`, wenn keine Zeiten gemessen sind. */
export function zeitBilanz(a: Zeitquelle): Zeitbilanz | null {
  const { zeiten, dauerMin } = a;
  if (!zeiten || dauerMin === undefined) return null;
  const aufgaben = aufgabenPunkte(a.fragen, a.teil, a.punkte);
  const gesamt = aufgaben.reduce((s, e) => s + e.maxPunkte, 0);
  if (!gesamt) return null;
  const minutenJePunkt = dauerMin / gesamt;
  const je: Zeitbilanz["je"] = {};
  for (const e of aufgaben) {
    const sek = a.fragen.reduce((s, f, i) => s + (aufgabeVon(f) === e.aufgabe ? (zeiten[i] ?? 0) : 0), 0);
    je[e.aufgabe + 1] = { sek, richtwertMin: Math.round(e.maxPunkte * minutenJePunkt * 10) / 10 };
  }
  const laengste = zeiten.map((sek, i) => ({ i, sek })).filter((z) => z.sek > 0).toSorted((x, y) => y.sek - x.sek || x.i - y.i).slice(0, LAENGSTE);
  return { minutenJePunkt, je, laengste };
}
