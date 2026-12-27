/* ============================================================================
   LERNPLAN UND FORTSCHRITT, RECHENSEITE (LP1, 22.12.2026)

   Vier Fragen, alle aus dem vorhandenen Lernstand beantwortet (kein neues Feld):
     * Was heute?            `tagesvorschlag` – faellige Karten, duenn geuebte und schwache Themen, Rest gemischt
     * Reicht mein Tempo?    `tempo`          – bis zum Termin soll jedes Pruefungsthema MIN_ANTWORTEN Antworten haben
     * Wo stehe ich?         `staerken`, `wochen`, `entwicklung`
     * Was gaebe das heute?  `geschaetztePunkte` – AP1-Punkte als SPANNE, oder der Grund, warum es keine gibt
   Alles bezieht sich auf die AP1: Nur fuer sie gibt es eine Simulation und damit einen Massstab fuer das Gewicht
   eines Themas (`themenPunkte`).
   ⛔ Diese Datei veraendert keinen Lernstand. Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import { ersteDurchgaenge, istBestaetigt, type Lernstand } from "./stand.ts";
import { MIN_ANTWORTEN, themaQuote } from "./bereitschaft.ts";
import type { Frage } from "@/daten/typen";
import { uebenPasst } from "./auswahl.ts";
import { faelligImUeben } from "./fehlerdeck.ts";
import { istGekonnt } from "./gekonnt.ts";
import { tageBis } from "./kennzahlen.ts";
import { dayKey } from "./lernen.ts";
import { themenPunkte, type SimFrage } from "./pruefung.ts";
import { BEREITSCHAFT_AMPEL } from "./tabellen/noten.ts";
import { imTeil } from "./wichtigkeit.ts";
import { faelligeAusDeck } from "./ziehen.ts";

/* ---------------------------------------------------------------- Themen */

export interface PlanThema {
  /** `<modul>|<thema>` */
  key: string;
  modul: string;
  thema: string;
  /** Punkte von 100, die das Thema in der AP1-Simulation im Mittel bringt. */
  punkte: number;
  /** Trefferquote 0..100 aus den letzten Antworten; `null` = noch keine Antwort. */
  quote: number | null;
  antworten: number;
  /** Kann Üben dazu noch eine Frage stellen? `false`, wenn alle auf „Kann ich schon“ stehen: dann wird das Thema nicht geplant. */
  ziehbar: boolean;
}

/** Alle AP1-Themen mit Gewicht und Stand. */
export function planThemen(stand: Lernstand, fragen: readonly SimFrage[]): PlanThema[] {
  const ziehbar = new Set(fragen.filter((f) => imTeil(f, "ap1") && !istGekonnt(stand, f.id)).map((f) => f.modul + "|" + f.thema));
  return [...themenPunkte(fragen)].map(([key, punkte]) => {
    const i = key.indexOf("|");
    const modul = key.slice(0, i), thema = key.slice(i + 1);
    const q = themaQuote(stand, modul, thema);
    return { key, modul, thema, punkte, quote: q ? Math.min(100, q.quote) : null, antworten: q?.n ?? 0, ziehbar: ziehbar.has(key) };
  });
}

/** Wie viele Punkte an dem Thema noch zu holen sind. Weniger als MIN_ANTWORTEN Antworten zaehlen nur anteilig. */
const offenePunkte = (t: PlanThema): number =>
  t.punkte * (1 - ((t.quote ?? 0) / 100) * Math.min(1, t.antworten / MIN_ANTWORTEN));

/** Die wichtigsten Themen zuerst: nach dem Gewicht … */
const nachPunkten = (a: PlanThema, b: PlanThema): number => b.punkte - a.punkte || a.key.localeCompare(b.key, "de");
/** … oder nach dem, was noch zu holen ist. */
const nachOffenen = (a: PlanThema, b: PlanThema): number => offenePunkte(b) - offenePunkte(a) || a.key.localeCompare(b.key, "de");

export interface Staerken {
  stark: PlanThema[];
  schwach: PlanThema[];
  /** Weniger als MIN_ANTWORTEN Antworten: ueber diese Themen laesst sich noch nichts sagen. */
  duenn: PlanThema[];
}

/** Staerken und Schwaechen mit den Grenzen der Bereitschafts-Ampel; die wichtigsten zuerst. */
export function staerken(themen: readonly PlanThema[]): Staerken {
  const sicher = themen.filter((t) => t.quote !== null && t.antworten >= MIN_ANTWORTEN);
  return {
    stark: sicher.filter((t) => t.quote! > BEREITSCHAFT_AMPEL.gelb).sort(nachPunkten),
    schwach: sicher.filter((t) => t.quote! < BEREITSCHAFT_AMPEL.rot).sort(nachOffenen),
    duenn: themen.filter((t) => t.antworten < MIN_ANTWORTEN).sort(nachPunkten),
  };
}

/* ---------------------------------------------------------------- Termin und Tempo */

/** In den letzten Tagen kommen die Simulationen oefter. */
const ENDSPURT_TAGE = 14;

export type Phase = "ohne-termin" | "aufbau" | "endspurt" | "pruefungstag" | "vorbei";

export function phase(tage: number | null): Phase {
  if (tage === null) return "ohne-termin";
  if (tage < 0) return "vorbei";
  if (tage === 0) return "pruefungstag";
  return tage <= ENDSPURT_TAGE ? "endspurt" : "aufbau";
}

export interface Tempo {
  /** Themen mit weniger als MIN_ANTWORTEN Antworten. */
  themenOffen: number;
  /** Antworten, die dafuer noch fehlen. */
  antwortenOffen: number;
  /** Auf so viele Tage verteilt: bis zum Endspurt, wenn dafuer zwei Wochen bleiben, sonst bis zu zwei Wochen in ihn hinein. */
  lerntage: number;
  /** Antworten am Tag in offenen Themen. */
  neuProTag: number;
  /** Dazu jede Karte im Fehler-Deck einmal in der Woche. */
  proTag: number;
  /** Reicht das Tagesziel dafuer? */
  reicht: boolean;
}

/** Karten im Fehler-Deck: `faellig` = kaemen jetzt wirklich dran, `imDeck` = alle, die Üben stellen darf.
    A2 (23.12.2026): Eine Karte unter den letzten zehn oder ohne freies Gegenstueck wartet. Mitgezaehlt, hiesse der Plan
    „1 Karte wiederholen“, und die Runde waere leer. */
export interface PlanKarten { faellig: number; imDeck: number }
export function planKarten(
  stand: Lernstand, nachId: (id: string) => Frage | undefined, jetzt: number, nachPunkt: (punkt: string) => readonly Frage[],
): PlanKarten {
  const k = { stand, alle: [], nachId, nachPunkt, letzteThemen: [], serie: [], heute: jetzt, punktDeck: true };
  return { faellig: faelligeAusDeck(k, (f) => uebenPasst(stand, f)).length, imDeck: faelligImUeben(stand, nachId, Infinity).length };
}

const istOffen = (t: PlanThema): boolean => t.ziehbar && t.antworten < MIN_ANTWORTEN;

/** `null` ohne Termin, am Pruefungstag und danach: dann gibt es kein Tempo zu rechnen. */
export function tempo(stand: Lernstand, themen: readonly PlanThema[], karten: PlanKarten, jetzt: number): Tempo | null {
  const tage = tageBis(stand.pruefungsdatum, jetzt);
  if (tage === null || tage <= 0) return null;
  const offen = themen.filter(istOffen);
  const antwortenOffen = offen.reduce((s, t) => s + MIN_ANTWORTEN - t.antworten, 0);
  /* Ohne Sprung: „tage − 14“ allein hiesse am 15. Tag vorher „alles heute“. */
  const lerntage = Math.max(tage - ENDSPURT_TAGE, Math.min(tage, ENDSPURT_TAGE));
  const neuProTag = Math.ceil(antwortenOffen / lerntage);
  const proTag = neuProTag + Math.ceil(karten.imDeck / 7);
  return { themenOffen: offen.length, antwortenOffen, lerntage, neuProTag, proTag, reicht: stand.tagesziel >= proTag };
}

/* ---------------------------------------------------------------- Tagesvorschlag */

export type Schritt =
  | { art: "wiederholen"; n: number }
  | { art: "thema"; n: number; thema: PlanThema; grund: "duenn" | "schwach" }
  | { art: "gemischt"; n: number }
  /** Zusaetzlich, zaehlt nicht ins Tagesziel. */
  | { art: "simulation" };

export interface Tagesvorschlag {
  phase: Phase;
  tage: number | null;
  /** Fragen, die heute bis zum Tagesziel fehlen. */
  rest: number;
  schritte: Schritt[];
}

/** Fragen je schwachem Thema, und wie viele schwache Themen am Tag. */
const JE_SCHWACH = 5;
const SCHWACHE_AM_TAG = 2;
/** Antworten in offenen Themen, wenn ohne Termin kein Tempo vorgegeben ist. */
const NEU_OHNE_TERMIN = 6;
/** So viele Tage nach der letzten Simulation kommt die naechste: im Endspurt oefter. */
const SIM_ABSTAND = { aufbau: 14, endspurt: 4 } as const;

function tageSeitSimulation(stand: Lernstand, jetzt: number): number | null {
  /* EA1: leer abgegeben zaehlt nicht als Simulation, wie in `geschaetztePunkte`. S1: Eine nicht fertig bewertete zaehlt hier mit, geschrieben ist sie. */
  const tage = stand.simHistorie.filter((e) => e.prozent > 0).map((e) => simAlter(e.datum, jetzt)).filter((t): t is number => t !== null);
  return tage.length ? Math.min(...tage) : null;
}
/** Alter in Tagen; `null`, wenn das Datum fehlt, unlesbar ist oder in der Zukunft liegt. */
function simAlter(datum: unknown, jetzt: number): number | null {
  const t = typeof datum === "string" ? tageBis(datum, jetzt) : null;
  return t === null || t > 0 ? null : -t;
}

/** Was vom Tagesziel noch fehlt. */
const restHeute = (stand: Lernstand, jetzt: number): number => Math.max(0, stand.tagesziel - (stand.dailyCounts[dayKey(jetzt)] ?? 0));

/** Die erste Simulation lohnt erst mit Stoff, danach zaehlt der Abstand in Tagen. */
function simulationDran(stand: Lernstand, themen: readonly PlanThema[], abstand: number, jetzt: number): boolean {
  const seit = tageSeitSimulation(stand, jetzt);
  return seit === null ? abdeckung(themen) >= MIN_ABDECKUNG : seit >= abstand;
}

/** Was heute noch dran ist, in dieser Reihenfolge. Wer das jeden Tag abarbeitet und bei dem `tempo().reicht` steht, schafft das
    Ziel von `tempo`: Die faelligen Karten lassen den offenen Themen ihren Tagesanteil und nehmen sonst hoechstens die Haelfte. */
export function tagesvorschlag(stand: Lernstand, themen: readonly PlanThema[], karten: PlanKarten, jetzt: number): Tagesvorschlag {
  const tage = tageBis(stand.pruefungsdatum, jetzt);
  const ph = phase(tage);
  const rest = restHeute(stand, jetzt);
  if (ph === "pruefungstag" || ph === "vorbei") return { phase: ph, tage, rest, schritte: [] };
  const schritte: Schritt[] = [];
  let frei = rest;
  const nimm = (n: number): number => { const k = Math.min(n, frei); frei -= k; return k; };

  const neu = tempo(stand, themen, karten, jetzt)?.neuProTag ?? NEU_OHNE_TERMIN;
  const wiederholen = nimm(Math.min(karten.faellig, Math.ceil(rest / 2), Math.max(rest - neu, Math.ceil(karten.imDeck / 7))));
  if (wiederholen > 0) schritte.push({ art: "wiederholen", n: wiederholen });

  let nochNeu = neu;
  for (const thema of themen.filter(istOffen).sort(nachOffenen)) {
    const n = nochNeu > 0 ? nimm(MIN_ANTWORTEN - thema.antworten) : 0;
    if (n === 0) break;
    nochNeu -= n;
    schritte.push({ art: "thema", n, thema, grund: "duenn" });
  }
  const schwach = themen.filter((t) => t.ziehbar && t.antworten >= MIN_ANTWORTEN && t.quote! <= BEREITSCHAFT_AMPEL.gelb);
  for (const thema of schwach.sort(nachOffenen).slice(0, SCHWACHE_AM_TAG)) {
    const n = nimm(JE_SCHWACH);
    if (n > 0) schritte.push({ art: "thema", n, thema, grund: "schwach" });
  }
  if (frei > 0) schritte.push({ art: "gemischt", n: frei });

  /* Der Tag vor der Pruefung bleibt frei davon. */
  if (tage !== 1 && simulationDran(stand, themen, ph === "endspurt" ? SIM_ABSTAND.endspurt : SIM_ABSTAND.aufbau, jetzt)) schritte.push({ art: "simulation" });
  return { phase: ph, tage, rest, schritte };
}

/* ---------------------------------------------------------------- Verlauf */

export interface Woche {
  /** Der Montag, `JJJJ-MM-TT`. */
  ab: string;
  antworten: number;
  /** Tage mit mindestens einer Antwort. */
  tage: number;
}

/** Die letzten `zahl` Kalenderwochen, aelteste zuerst; die letzte ist die laufende. */
export function wochen(dailyCounts: Record<string, number>, jetzt: number, zahl = 8): Woche[] {
  const h = new Date(jetzt);
  const seitMontag = (h.getDay() + 6) % 7;
  const out: Woche[] = [];
  for (let w = zahl - 1; w >= 0; w--) {
    const tag = (i: number) => dayKey(new Date(h.getFullYear(), h.getMonth(), h.getDate() - seitMontag - 7 * w + i));
    const n = Array.from({ length: 7 }, (_x, i) => dailyCounts[tag(i)] ?? 0);
    out.push({ ab: tag(0), antworten: n.reduce((a, b) => a + b, 0), tage: n.filter((x) => x > 0).length });
  }
  return out;
}

export interface Entwicklung {
  frueher: number;
  zuletzt: number;
  themen: number;
  /** Ist der Unterschied groesser als das, was in 9 von 10 Faellen allein der Zufall macht? */
  deutlich: boolean;
}

/** Werde ich besser? In den Themen mit zehn gemerkten Antworten: Quote der ersten fuenf gegen die der letzten fuenf.
    `null` unter fuenf solchen Themen. */
export function entwicklung(stand: Pick<Lernstand, "themaVerlauf">, themen: readonly PlanThema[]): Entwicklung | null {
  const voll = themen.map((t) => stand.themaVerlauf[t.key] ?? []).filter((v) => v.length >= 10).map((v) => v.slice(-10));
  if (voll.length < 5) return null;
  const quote = (von: number) => Math.round(
    (100 * voll.reduce((s, v) => s + v.slice(von, von + 5).reduce<number>((a, b) => a + b, 0), 0)) / (voll.length * 5));
  const frueher = quote(0), zuletzt = quote(5), p = (frueher + zuletzt) / 200;
  const zufall = 1.645 * 100 * Math.sqrt((2 * p * (1 - p)) / (voll.length * 5));
  return { frueher, zuletzt, themen: voll.length, deutlich: Math.abs(zuletzt - frueher) > zufall };
}

/* ---------------------------------------------------------------- geschaetzte Punkte */

/** Ab hier traut sich die Schaetzung: so viele Antworten und so viel vom Stoff (nach Punkten). */
export const MIN_SCHAETZUNG = 100;
export const MIN_ABDECKUNG = 0.5;
/* ⚠️ ANGENOMMEN, nicht gemessen (es gibt keine echten Pruefungsergebnisse), Standardabweichung in Punkten: */
/** Üben ist nicht die Simulation: ohne Uhr, mit Wiederholung, Teilpunkte zaehlen dort anders. */
const UNSICHER_UEBEN = 8;
/** Die Simulation ist nicht die echte Pruefung. */
const UNSICHER_ECHT = 6;
/** Aufgaben einer Pruefung: Mit so wenigen Aufgaben schwankt auch derselbe Lerner. */
const AUFGABEN = 40;
const SIM_HOECHSTENS_TAGE = 30;
const SIM_ANZAHL = 3;
/** z-Wert fuer die Spanne, in der das Ergebnis in 8 von 10 Faellen liegen soll. */
const Z80 = 1.2816;

export type Schaetzung =
  | { art: "zu-wenig"; antwortenFehlen: number; abdeckung: number }
  | { art: "punkte"; mitte: number; von: number; bis: number; simulationen: number; abdeckung: number };

/** Anteil der 100 Punkte, der auf Themen mit genug Antworten entfaellt. */
export function abdeckung(themen: readonly PlanThema[]): number {
  const alle = themen.reduce((s, t) => s + t.punkte, 0);
  return alle ? themen.filter((t) => t.antworten >= MIN_ANTWORTEN).reduce((s, t) => s + t.punkte, 0) / alle : 0;
}

/** Geschaetzte AP1-Punkte als 80-%-Spanne.
    1. Je Thema die Quote, bei wenigen Antworten zum eigenen Durchschnitt hingezogen (zwei gedachte Antworten).
       Ein Thema ohne Antwort zaehlt mit dem halben Durchschnitt und entsprechend grosser Unsicherheit.
    2. Die letzten Simulationen (hoechstens drei, hoechstens 30 Tage alt, keine mit 0 % – die ist leer abgegeben –, keine ohne abgeschlossene Bewertung, keine wiederholte Uebungspruefung) sind eine zweite, genauere Messung; beide
       werden nach ihrer Genauigkeit gemittelt.
    3. Dazu kommt, dass eine einzelne Pruefung schwankt und nicht die Simulation ist. */
export function geschaetztePunkte(stand: Lernstand, themen: readonly PlanThema[], jetzt: number): Schaetzung {
  const antworten = themen.reduce((s, t) => s + t.antworten, 0);
  const ab = abdeckung(themen);
  if (antworten < MIN_SCHAETZUNG || ab < MIN_ABDECKUNG) {
    return { art: "zu-wenig", antwortenFehlen: Math.max(0, MIN_SCHAETZUNG - antworten), abdeckung: ab };
  }
  const summe = themen.reduce((s, t) => s + t.punkte, 0);
  const geuebt = themen.filter((t) => t.quote !== null);
  const schnitt = geuebt.reduce((s, t) => s + t.punkte * t.quote! / 100, 0) / geuebt.reduce((s, t) => s + t.punkte, 0);
  let mitte = 0, varianz = 0;
  for (const t of themen) {
    const w = 100 * t.punkte / summe;
    const n = Math.min(10, t.antworten);
    const m = t.quote === null ? schnitt / 2 : (n * t.quote / 100 + 2 * schnitt) / (n + 2);
    mitte += w * m;
    varianz += w * w * (t.quote === null ? schnitt * schnitt / 12 : m * (1 - m) / (n + 3));
  }
  varianz += UNSICHER_UEBEN ** 2;
  const schwankung = (m: number) => 100 * 100 * m * (1 - m) / AUFGABEN;

  const sims = ersteDurchgaenge(stand.simHistorie)
    .filter((e) => { const a = simAlter(e.datum, jetzt); return a !== null && a <= SIM_HOECHSTENS_TAGE && e.prozent > 0 && istBestaetigt(e); })
    .slice(-SIM_ANZAHL).map((e) => Math.min(100, e.prozent));
  if (sims.length) {
    const simMitte = sims.reduce((a, b) => a + b, 0) / sims.length;
    /* Ganz schlechte und ganz gute Ergebnisse schwanken rechnerisch kaum; begrenzt, sonst ueberstimmte eine abgebrochene
       Simulation alles Üben. */
    const simVarianz = schwankung(Math.max(0.2, Math.min(0.8, simMitte / 100))) / sims.length;
    const gewicht = varianz / (varianz + simVarianz);
    mitte = gewicht * simMitte + (1 - gewicht) * mitte;
    varianz = varianz * simVarianz / (varianz + simVarianz);
  }
  const halb = Z80 * Math.sqrt(varianz + schwankung(mitte / 100) + UNSICHER_ECHT ** 2);
  const ganz = (x: number) => Math.max(0, Math.min(100, Math.round(x)));
  return { art: "punkte", mitte: ganz(mitte), von: ganz(mitte - halb), bis: ganz(mitte + halb), simulationen: sims.length, abdeckung: ab };
}
