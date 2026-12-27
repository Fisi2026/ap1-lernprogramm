/* ============================================================================
   DIE PRUEFUNGSSIMULATION — DIE APP-SCHICHT (Bereich `sim`)

   Vier Aufgaben, 100 Punkte, eine Zeit. ⛔ GERECHNET WIRD IN `kern/pruefung.ts` (seit N34 T4,
   26.09.2026, E55 – vorher in logik.js): `baueAP1Pruefung` zieht die Fragen, `aufgabeVon` ordnet
   sie den vier Aufgaben zu, `teilPunkte` (`teilpunkte.ts`) bewertet, `simErgebnis` rechnet Punkte, Prozent und Note.
   Diese Datei reicht Pool, Faelle und Lernstand hinein und ordnet nur.

   ⛔⛔ DIESE REGELN STANDEN FRUEHER IN `app_seiten.js` UND `app_sim.js` — also in
      der alten Oberflaeche. Sie hierher zu KOPIEREN waere eine zweite Fassung
      derselben Ziehung gewesen; das Projekt hat an genau dieser Stelle schon
      einmal Lehrgeld gezahlt (27.08.2026: eine zweite Typenliste neben
      `TYP.simAuto`, 23 Fragen still ausgeschlossen). Deshalb gibt es genau EINE
      Quelle: erst logik.js (16.09.), seit T4 `kern/pruefung.ts`.
   ⚠️ DIE FAELLE KOMMEN AUS `pool/pool_faelle.json`, NICHT AUS `faelle.js`: das ist
      ein Bauergebnis, und wer das Bauergebnis liest, merkt nicht, wenn der Bau
      schiefgeht (dieselbe Begruendung wie in `daten/laden.ts`).
   ============================================================================ */
import { CONFIG } from "./tabellen/konfig.ts";
import { AP1_AUFGABEN as AP1_TABELLE } from "./tabellen/pruefung.ts";
import { bestaetigbar, istOffen, leereOffene, offenNeu, selbstAnteil, teilPunkte, type SelbstWert } from "./teilpunkte.ts";
import {
  aufgabeVon, aufgabenPunkte, baueAP1Pruefung, istFallTeil, simBewertbar, simErgebnis, wuerfelPunkte,
  type Ergebnis, type SimFrage,
} from "./pruefung.ts";
import { FRAGETYPEN, type Frage, type SimKarte } from "@/daten/typen";
import type { Fall } from "@/daten/faelle";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import { dayKey, fdOnWrong } from "./lernen.ts";
import { istFehlerKarte } from "./fehlerdeck.ts";
import { merkeSeit } from "./deckpunkt.ts";

export type { Ergebnis } from "./pruefung.ts";
/** In welche der vier Aufgaben eine Frage faellt (0 bis 3) · Teilaufgabe einer Fallaufgabe? ·
    in der Simulation automatisch bewertbar? – gerechnet in `pruefung.ts`. */
export { aufgabeVon, istFallTeil, simBewertbar };

export interface AP1Aufgabe {
  nr: number;
  titel: string;
  punkte: number;
  module: string[];
}

/** Die vier Aufgaben der AP1 — aus kern/tabellen/pruefung.ts, nicht hier noch einmal geschrieben. */
export const AP1_AUFGABEN: AP1Aufgabe[] = AP1_TABELLE;

/** Die Punkteverteilung fuer einen Lauf — gewuerfelt, Summe 100.
    ⚠️ Die echte AP1 vergibt je Aufgabe 20 bis 30 Punkte; die frueher fest
       verdrahteten 25/25/26/24 waren nur EINE moegliche Auspraegung. */
export function punkteVerteilung(): number[] {
  return wuerfelPunkte(
    AP1_AUFGABEN.length,
    CONFIG.ap1PunkteMin,
    CONFIG.ap1PunkteMax,
    CONFIG.ap1PunkteSumme,
  );
}

export interface Pruefung {
  /** Pool-Fragen UND Teilaufgaben einer Fallaufgabe (diese ohne `gebiet`, siehe `SimKarte`). */
  fragen: SimKarte[];
  /** Das fortgeschriebene Wiederholungs-Gedaechtnis — gehoert in den Lernstand. */
  benutzt: string[];
}

/** U1: Ein einzeln geübter Fall ist in der Prüfung nicht mehr neu. Zuerst Fälle, die weder geübt noch zuletzt in einer
    Simulation dran waren, dann nicht zuletzt gezogene, dann nicht geübte, sonst alle. */
export function faelleFuerSim(stand: Lernstand, faelle: readonly Fall[]): readonly Fall[] {
  const gezogen = new Set(stand.simUsedIds);
  const geuebt = Object.keys(stand.fallTeile);
  const frisch = (f: Fall) => !gezogen.has("FALL:" + f.id);
  const neu = (f: Fall) => !geuebt.some((k) => k.startsWith(f.id + "-t"));
  return [faelle.filter((f) => frisch(f) && neu(f)), faelle.filter(frisch), faelle.filter(neu)].find((l) => l.length > 0) ?? faelle;
}

/** Baut eine Pruefung. Der Bestand und das Gedaechtnis kommen von aussen. */
export function bauePruefung(
  stand: Lernstand,
  anzahl: number,
  punkte: number[],
  alle: readonly Frage[],
  faelle: readonly Fall[],   /* N37 U1: Bestand und Faelle kommen von aussen – `kern/` laedt keinen Pool */
): Pruefung {
  const p = baueAP1Pruefung<Frage>({
    pool: alle,
    faelle: faelleFuerSim(stand, faelle),
    benutzt: stand.simUsedIds || [],
    anzahl,
    punkte,
  });
  return { fragen: p.fragen.filter(istSimKarte), benutzt: p.benutzt };
}

/** N38: die GRENZE von `SimFrage` (lose) zu `SimKarte` – gleiche Tiefe wie `istFrage` beim Laden
    (Kennung, Text, Thema, bekannter Typ), nur ohne `gebiet`, das die Fall-Teile nicht haben.
    ⚠️ Ein Satz, der hier scheitert, faellt heraus (laut, wie beim Laden). Gemessen 30.09.2026:
       alle 75 Teilaufgaben der 15 Faelle bestehen (`simulation.test.ts`). */
export function istSimKarte(f: SimFrage): f is SimFrage & SimKarte {
  const ok = typeof f.id === "string" && typeof f.frage === "string" && typeof f.thema === "string" &&
    FRAGETYPEN.some((t) => t === f.typ);
  if (!ok) console.error("[Simulation] unbrauchbare Karte", f.id);
  return ok;
}

/** Die echte AP1 dauert 90 Minuten (`docs/archiv/plaene/IDEEN_2026-07-18.md:29`); ein voller Lauf hat 40 Fragen
    (`simablauf.ts`: `simAnzahl || 40`). */
export const AP1_MINUTEN = 90;
const AP1_FRAGEN = 40;

/** Die vorgeschlagene Dauer in Minuten — der Zeitdruck der echten AP1, anteilig zur Fragenzahl (40 → 90, 12 → 27).
    Zugprobe P3-Rest2 (10.12.2026): vorher die Summe der Typ-Richtwerte (`metaFuer(f).sek`), gemessen median 55 min
    bei 40 Fragen (47–64) – geuebt wurde mit weniger Zeitdruck als in der Pruefung. */
export function vorschlagMinuten(fragen: readonly SimKarte[]): number {
  return Math.max(1, Math.round((AP1_MINUTEN * fragen.length) / AP1_FRAGEN));
}

/** Die Selbstbewertungen der offenen Aufgaben, je Index der Frage in der Pruefung. */
export type Selbst = Record<number, SelbstWert>;

/** Der Punkteanteil 0..1 je Frage (`teilpunkte.ts`) – `undefined` bei den Antworten heisst: nicht beantwortet.
    Offene Aufgaben ohne Punkteliste zaehlen, was der Lerner sich nach der Abgabe selbst gab; bis dahin 0.
    G2: bestaetigbare Fragen (neue Typen, Freitext mit Punkteliste) rechnen aus der Antwort samt Bestaetigung,
    S1: bis dahin zaehlen die Vorschlaege vorlaeufig mit. */
export function bewerte(
  fragen: readonly SimKarte[], antworten: Record<number, unknown>, selbst: Selbst = {},
): number[] {
  return fragen.map((f, i) => (selbstBewertet(f, selbst[i]) ? (selbst[i] ?? 0) : teilPunkte(f, antworten[i])));
}

/** Offene Aufgabe mit Selbstbewertung 0/½/1: ohne Punkteliste, dazu jede leer abgegebene (N1: `wert` steht seit der Abgabe auf 0;
    zu bestaetigen gibt es dort nichts, auf Papier geloest laesst sie sich so noch bewerten). */
export function selbstBewertet(f: SimKarte, wert: SelbstWert | undefined): boolean {
  return istOffen(f) && (wert !== undefined || !bestaetigbar(f));
}

/** N1 (Nutzer-Entscheid 26.12.2026): Leer abgegebene offene Aufgaben zaehlen sofort 0, statt auf „Wusste ich nicht“ zu warten. */
export function leereSelbst(fragen: readonly SimKarte[], antworten: Record<number, unknown>): Selbst {
  return Object.fromEntries(fragen.flatMap((f, i) => (leereOffene(f, antworten[i]) ? [[i, 0 as const]] : [])));
}

/** S4, N1: was die Abgabe selbst an den Karten der leeren Aufgaben geaendert hat, damit eine bessere Bewertung es zuruecknimmt. */
export function leereSpuren(fragen: readonly SimKarte[], selbst: Selbst, davor: Lernstand, danach: Lernstand): Record<number, DeckSpur> {
  return Object.fromEntries(Object.keys(selbst).map(Number).filter((i) => fragen[i] && !istFallTeil(fragen[i]))
    .map((i) => [i, { davor: davor.fehlerDeck[fragen[i]!.id] ?? null, danach: danach.fehlerDeck[fragen[i]!.id] ?? null }]));
}

/** Wartet Frage `i` noch auf den Lerner – Selbstbewertung (offene Aufgabe) oder Bestaetigung (G2)? */
export function wartet(f: SimKarte, i: number, selbst: Selbst, antworten: Record<number, unknown>): boolean {
  return selbstBewertet(f, selbst[i]) ? selbst[i] === undefined : offenNeu(f, antworten[i]);
}

/** Welche Aufgaben noch auf die Selbstbewertung oder die Bestaetigung warten (Indizes in der Pruefung).
    `antworten` (G2) braucht nur, wer bestaetigbare Fragen hat. */
export function offeneFragen(fragen: readonly SimKarte[], selbst: Selbst, antworten: Record<number, unknown> = {}): number[] {
  return fragen.map((f, i) => (wartet(f, i, selbst, antworten) ? i : -1)).filter((i) => i >= 0);
}

/** Die Selbstbewertung aus dem Wert, den das Freitextfeld meldet (`{ text, selbst }`). */
export { selbstAnteil };

export function ergebnis(fragen: readonly SimKarte[], teil: readonly number[], punkte: readonly number[]): Ergebnis {
  return simErgebnis(fragen, teil, punkte);
}

/** Das Ergebnis je Aufgabe — Treffer, Punkte und Quote (gerechnet in `aufgabenPunkte`, einer Stelle). */
export interface AufgabenErgebnis {
  aufgabe: AP1Aufgabe;
  /** Fragen mit vollem Anteil. */
  richtig: number;
  gesamt: number;
  punkte: number;
  maxPunkte: number;
  quote: number;
}

export function jeAufgabe(
  fragen: readonly SimKarte[], teil: readonly number[], punkte: number[],
): AufgabenErgebnis[] {
  return aufgabenPunkte(fragen, teil, punkte).map((e) => ({
    aufgabe: AP1_AUFGABEN[e.aufgabe]!,
    richtig: e.richtig, gesamt: e.gesamt, punkte: e.punkte, maxPunkte: e.maxPunkte, quote: e.quote,
  }));
}

/** Nutzer-Entscheid F10 (E096): ins Fehler-Deck kommt aus der Simulation erst eine Frage UNTER ½ der Punkte. */
const DECK_UNTER = 0.5;

/** A130 F12 (pruefer D Nr. 4): falsch in der Simulation – wie `verbuchen.ts`: eine bestehende Fehler-Karte
    behaelt ihr `seit`, eine neue Karte oder eine Nachpruefung beginnt bei `jetzt`. */
function simFalsch(deck: Lernstand["fehlerDeck"], id: string, jetzt: number): void {
  const e = deck[id];
  const seit = e && istFehlerKarte(e) ? merkeSeit(e, jetzt) : jetzt;
  fdOnWrong(deck, id, jetzt);
  deck[id]!.seit = seit;
}

/** S1: `vorlaeufig`, solange Selbstbewertungen oder Bestaetigungen fehlen (gesetzt in `simablauf.ts`). */
export type SimErgebnis = Ergebnis & { vorlaeufig?: true };

/** Was der Verlauf (`simHistorie`) vom Ergebnis behaelt – beim Buchen und beim Nachziehen dasselbe. */
const imVerlauf = (erg: SimErgebnis) => ({
  prozent: erg.prozent, note: erg.note.note, punkte: erg.punkte, gesamt: erg.gesamt, ...(erg.vorlaeufig && { vorlaeufig: true }),
});

/** Bucht das Ende einer Simulation: falsche Fragen ins Fehler-Deck, ein Eintrag
    in die Historie. ⛔ KEIN Modul, KEIN Tageszaehler — so macht es `simAbgeben`. */
export function verbucheSimulation(
  stand: Lernstand,
  fragen: readonly SimKarte[],
  teil: readonly number[],
  erg: SimErgebnis,
  zeitSek: number,
  jetzt: number = Date.now(),
  selbst: Selbst = {},
  antworten: Record<number, unknown> = {},
  satz?: string,
  lauf?: { startTs: number; dauerMin: number },
): Lernstand {
  const s = jsonKopie(stand);
  fragen.forEach((f, i) => {
    /* ⛔ Teilaufgaben einer Fallaufgabe bleiben draussen: ihre Kennungen entstehen
       erst beim Bauen der Pruefung und stehen in keinem Pool — die Ziehung findet
       sie nie wieder. Gefunden im Rauchtest am 16.09.2026, die Regel steht seit
       N34 T4 in `pruefung.ts` (`istFallTeil`, vorher logik.js). */
    if (istFallTeil(f) || (teil[i] ?? 0) >= DECK_UNTER) return;
    /* Eine offene Aufgabe ohne Selbstbewertung ist noch KEIN Fehler – sie kommt erst mit der Bewertung.
       G2: ebenso eine unfertige Bestaetigung (sonst laege sie mit Anteil 0 sofort im Fehler-Deck). */
    if (wartet(f, i, selbst, antworten)) return;
    simFalsch(s.fehlerDeck, f.id, jetzt);
  });
  /* Z2: Eine abgelaufene Pruefung wird oft erst Tage spaeter ausgewertet. Im Verlauf steht der Tag, an dem sie zu Ende war. */
  const ende = lauf ? Math.min(jetzt, lauf.startTs + lauf.dauerMin * 60_000) : jetzt;
  s.simHistorie.push({ datum: dayKey(ende), ...imVerlauf(erg), zeitSek, ...(satz !== undefined && { satz }), ...(lauf && { startTs: lauf.startTs }) });
  return s;
}

/** Z6: der Platz dieser Pruefung im Verlauf, −1 = noch nicht gebucht (ein kopierter Tab traegt dieselbe Pruefung noch einmal). */
export const platzImVerlauf = (stand: Pick<Lernstand, "simHistorie">, lauf: { startTs: number }): number =>
  stand.simHistorie.findIndex((e) => e.startTs === lauf.startTs);

/** Wo eine Pruefung im Verlauf steht (`simHistorie` wird nur hinten ergaenzt), dazu ihre Zeit als Gegenprobe. */
export interface Eintragsort { platz: number; zeitSek: number }

type Karte = Lernstand["fehlerDeck"][string];
/** S4: die Karte einer Frage vor und nach „nicht gewusst“ (`null` = keine). */
export interface DeckSpur { davor: Karte | null; danach: Karte | null }

/** S4 (Nutzer-Entscheid 25.12.2026 Nr. 11): „nicht gewusst“ war ein Fehlklick – das Fehler-Deck steht wieder wie davor. Hat inzwischen etwas
    anderes die Karte geaendert (Üben in einem zweiten Tab), bleibt sie. */
function nimmZurueck(deck: Lernstand["fehlerDeck"], id: string, spur: DeckSpur): void {
  if (JSON.stringify(deck[id] ?? null) !== JSON.stringify(spur.danach)) return;
  if (spur.davor) deck[id] = jsonKopie(spur.davor);
  else delete deck[id];
}

/** Bucht die Selbstbewertung einer offenen Aufgabe NACH der Abgabe: ihr Historien-Eintrag bekommt das
    neue Ergebnis, und liegt die Aufgabe unter ½, kommt sie ins Fehler-Deck (einmal je Wechsel unter ½).
    `vorher` ist die bisherige Selbstbewertung dieser Aufgabe. Wechselt sie von unter ½ auf mindestens ½, nimmt `spur` die Karte zurueck. */
export function verbucheSelbstbewertung(
  stand: Lernstand,
  frage: SimKarte,
  vorher: SelbstWert | undefined,
  neu: SelbstWert,
  erg: SimErgebnis,
  jetzt: number = Date.now(),
  eigener?: Eintragsort,
  spur?: DeckSpur,
): Lernstand {
  const s = jsonKopie(stand);
  if (spur && neu >= DECK_UNTER && vorher !== undefined && vorher < DECK_UNTER) nimmZurueck(s.fehlerDeck, frage.id, spur);
  if (neu < DECK_UNTER && (vorher === undefined || vorher >= DECK_UNTER) && !istFallTeil(frage)) {
    simFalsch(s.fehlerDeck, frage.id, jetzt);
  }
  historieNachziehen(s, erg, eigener);
  return s;
}

/** Der Historien-Eintrag dieser Pruefung bekommt das neue Ergebnis (Selbstbewertung oder Bestaetigung nach der Abgabe).
    CR3: Gesucht wird er an seinem Platz – ein anderer Tab kann inzwischen eine zweite Pruefung gebucht haben, dann ist der
    letzte Eintrag ein fremder. Passt die Zeit dort nicht (anderer Stand geladen), aendert sich nichts. */
function historieNachziehen(s: Lernstand, erg: SimErgebnis, eigener?: Eintragsort): void {
  const eintrag = s.simHistorie.at(eigener?.platz ?? -1);
  if (!eintrag || (eigener && eintrag.zeitSek !== eigener.zeitSek)) return;
  delete eintrag.vorlaeufig;
  Object.assign(eintrag, imVerlauf(erg));
}

/** G2 (PLAN 3): bucht eine Bestaetigung nach der Abgabe. Der Historien-Eintrag dieser Pruefung bekommt bei jeder Entscheidung das neue
    Ergebnis (S1); ins Fehler-Deck kommt die Frage erst beim ABSCHLUSS (Wechsel auf `fertig`), wenn sie dann unter ½ liegt.
    `vorher`/`neu` sind die Antworten vor und nach der Bestaetigung, `teil` ist der neue Anteil der Frage. */
export function verbucheBestaetigung(
  stand: Lernstand,
  frage: SimKarte,
  vorher: unknown,
  neu: unknown,
  teil: number,
  erg: SimErgebnis,
  jetzt: number = Date.now(),
  eigener?: Eintragsort,
): Lernstand {
  if (!offenNeu(frage, vorher)) return stand;   // schon abgeschlossen
  const s = jsonKopie(stand);
  if (!offenNeu(frage, neu) && teil < DECK_UNTER && !istFallTeil(frage)) simFalsch(s.fehlerDeck, frage.id, jetzt);
  historieNachziehen(s, erg, eigener);
  return s;
}
