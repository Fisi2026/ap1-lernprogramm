/* ============================================================================
   DIE TAGESSERIE (`serie`) — Etappe N21

   Vorbild `sSerie` (app_pages2.js), `schwaechstesGebiet` (app_seiten.js) und
   `mischeTypen` (app_util.js). Nutzer-Entscheid 17.09.2026: fuer den Neubau NEU
   geschrieben, die alte App bleibt unangetastet. Gegen die alte Fassung misst
   `tagesserie.gleichheit.test.ts` (node:vm, wie N20a).

   ⚠️ NICHT ZU VERWECHSELN mit der Themen-Serie (`serie.ts`, N11).

   Die Regel:
   * Gebiet: das mit der schlechtesten Quote unter denen mit mindestens FUENF
     gespeicherten Antworten; hat keines so viele, das am wenigsten geuebte.
     Nur Gebiete, zu denen es ZIEHBARE Fragen gibt: im Pruefungsteil (`uebenPasst`, Einstellung `uebenAP`),
     nicht „Kann ich schon“, nie M9.
   ⛔ ABWEICHUNG (Teilfilter-Audit 07.12.2026, Nutzer-Auftrag „dieselbe Fehlerart ueberall beheben“): vorher
      `passtAP` mit `inklAP2` – das setzt keine Oberflaeche mehr, die Serie sah also nie AP2, auch nicht bei Teil
      „AP2“; und ein ganz gekonntes Gebiet wurde gewaehlt und die Serie blieb leer, obwohl die Kachel
      „5 Fragen“ versprach. Bei Teil AP1 ist die Menge auf dem Bestand gleich (gemessen: 0 Abweichungen).
   * Ziehung: hoechstens ZWEI aus dem Fehler-Deck (bei mehr als 10 faelligen DREI), dann frische (nicht in
     `lastShown`), dann der Rest — zusammen FUENF, danach nach Typen gemischt.

   ⛔⛔ ABWEICHUNG VON DER ALTEN APP (Nutzer-Entscheid 17.09.2026, gemessen):
      `sSerie` rechnet das Gebiet nach JEDER Antwort neu und baut die Serie bei
      einem Wechsel von vorn auf. Ein neuer Lerner wechselte in 12 von 12
      Antworten das Gebiet — die Serie war erst nach rund 21 Antworten
      abschliessbar. Hier wird Gebiet UND Auswahl beim Start festgelegt
      (`baueTagesserie`) und danach nicht mehr angefasst.
   ============================================================================ */
import { GEBIETE } from "./tabellen/gebiete.ts";
import type { Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";
import { uebenPasst } from "./auswahl";
import { istGekonnt } from "./gekonnt.ts";
import { dayKey, gebietFuer, statProGebiet } from "./lernen.ts";
import { shuffle } from "./zufall.ts";
import { deckQuote } from "./ziehen.ts";
import { istFehlerKarte } from "./fehlerdeck.ts";

/** Laenge der Tagesserie — in der alten App ein Literal in `sSerie`, nicht
    `CONFIG.serie` (das ist die Themen-Serie). */
export const TAGESSERIE_LAENGE = 5;
/** Hoechstens so viele Fragen aus dem Fehler-Deck – A130 ZI V11 (E096 F11): bei mehr als `DECK_SCHWELLE`
    (dieselbe Schwelle wie die Ueben-Quote, `deckQuote`) faelligen Fehler-Karten bis zu drei, sonst zwei. */
export function tagesserieDeckMax(faellig: number): number {
  return deckQuote(faellig) === 3 ? 3 : 2;
}
/** Ab so vielen gespeicherten Antworten zaehlt die Quote eines Gebiets. */
const TAGESSERIE_MIN_ANTWORTEN = 5;

type Rng = () => number;
const mische = <T,>(a: readonly T[], rng?: Rng): T[] =>
  shuffle(a, rng);

/** Das statistisch schwaechste Gebiet. Faellt auf "A1" zurueck, wenn es gar
    keine Fragen gibt (wie die alte App). */
export function schwaechstesGebiet(stand: Lernstand, alle: readonly Frage[]): string {
  return schwaechstesGebietMitDaten(stand, alle).gebiet;
}

/** Eine Frage, die die Tagesserie ziehen darf: im Pruefungsteil (`uebenPasst`, M09 nie), nicht gekonnt. */
function serienTauglich(stand: Lernstand, f: Frage): boolean {
  return uebenPasst(stand, f) && !istGekonnt(stand, f.id);
}

/** Die Gebiete, zu denen es ziehbare Fragen gibt (`serienTauglich`). */
function vorhandeneGebiete(stand: Lernstand, alle: readonly Frage[]): Set<string> {
  const vorhanden = new Set<string>();
  for (const f of alle) {
    const g = serienTauglich(stand, f) ? gebietFuer(f) : undefined;
    if (g !== undefined) vorhanden.add(g);   /* N38 Q1: ohne Gebiet fragt `has(code)` ohnehin nie danach */
  }
  return vorhanden;
}

/** Wie `schwaechstesGebiet`, sagt aber dazu, ob die Wahl auf Daten beruht (`mitDaten`: mindestens ein Gebiet
    mit genug Antworten). Ohne Daten ist das Gebiet nur der Start (das am wenigsten geuebte) – keine „Schwaeche“. */
export function schwaechstesGebietMitDaten(stand: Lernstand, alle: readonly Frage[]): { gebiet: string; mitDaten: boolean } {
  const spg = statProGebiet(stand.statistik);
  const vorhanden = vorhandeneGebiete(stand, alle);
  let best: { gebiet: string; q: number } | null = null;
  let least: { gebiet: string; g: number } | null = null;
  for (const [code] of GEBIETE) {
    if (code === "M9" || !vorhanden.has(code)) continue;
    const e = spg[code];
    if (e && e.gesamt >= TAGESSERIE_MIN_ANTWORTEN) {
      const q = e.richtig / e.gesamt;
      if (best === null || q < best.q) best = { gebiet: code, q };
    }
    const g = (e && e.gesamt) || 0;
    if (least === null || g < least.g) least = { gebiet: code, g };
  }
  return { gebiet: best ? best.gebiet : least ? least.gebiet : "A1", mitDaten: best !== null };
}

/** Effektiver Typ: eine Bildfrage zaehlt als ihr Unter-Typ. */
export function typVon(f: Frage): string {
  return f.typ === "bild" ? (f.unterTyp || "mc") : f.typ;
}

/** Moeglichst nie zwei gleiche Typen direkt hintereinander. */
export function mischeTypen(fragen: readonly Frage[], rng?: Rng): Frage[] {
  const rest = mische(fragen, rng);
  const out: Frage[] = [];
  while (rest.length) {
    const zuletzt = out.at(-1);
    const letzter = zuletzt ? typVon(zuletzt) : null;
    let idx = rest.findIndex((f) => typVon(f) !== letzter);
    if (idx < 0) idx = 0;
    out.push(rest.splice(idx, 1)[0]!); // idx < rest.length
  }
  return out;
}

export interface Tagesserie {
  gebiet: string;
  /** Kennungen in Spielreihenfolge. Leer heisst: keine Fragen im Gebiet. */
  ids: string[];
}

/** Gebiet bestimmen und fuenf Fragen ziehen. Veraendert nichts. */
export function baueTagesserie(stand: Lernstand, alle: readonly Frage[], rng?: Rng, jetzt: number = Date.now()): Tagesserie {
  const gebiet = schwaechstesGebiet(stand, alle);
  const deck = stand.fehlerDeck || {};
  const zuletzt = stand.lastShown || [];
  /* „Kann ich schon“ (25.11.2026, kern/gekonnt.ts): gekonnte Fragen kommen nicht in die Serie. */
  const tauglich = alle.filter((f) => serienTauglich(stand, f));
  const pool = tauglich.filter((f) => f.gebiet === gebiet);
  /* ⛔ ABWEICHUNG A130 (pruefer 9.2, ZI V11): vorher jede Karte im Deck, auch eine erst in Tagen faellige.
     Jetzt nur FAELLIGE FEHLER-Karten (`istFehlerKarte`); eine Nachpruefung oder eine noch nicht faellige Karte
     zaehlt wie eine gewoehnliche Frage (frisch bzw. Rest). */
  const faelligFD = (f: Frage) => { const e = deck[f.id]; return istFehlerKarte(e) && e!.due <= jetzt; };
  const imFD = pool.filter(faelligFD);
  const frisch = pool.filter((f) => !faelligFD(f) && zuletzt.indexOf(f.id) === -1);
  const rest = pool.filter((f) => !faelligFD(f) && zuletzt.indexOf(f.id) >= 0);
  const auswahl = mische(imFD, rng).slice(0, tagesserieDeckMax(tauglich.filter(faelligFD).length))
    .concat(mische(frisch, rng))
    .concat(mische(rest, rng))
    .slice(0, TAGESSERIE_LAENGE);
  return { gebiet, ids: mischeTypen(auswahl, rng).map((f) => f.id) };
}

/** Der Tag im Format der alten App (`L.dayKey`, ISO — nie aendern). */
export function tagVon(jetzt: number): string {
  return dayKey(jetzt);
}

export function serieHeuteErledigt(stand: Lernstand, jetzt: number): boolean {
  return stand.serieDone === tagVon(jetzt);
}

/** Beim Abschluss: `serieDone` auf heute (alte App: `setS('serieDone', …)`). */
export function markiereSerieErledigt(stand: Lernstand, jetzt: number): Lernstand {
  return { ...stand, serieDone: tagVon(jetzt) };
}
