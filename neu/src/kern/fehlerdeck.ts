/* Was liegt im Fehler-Deck, und wann kommt es wieder?

   ⛔ DIE REGELN STEHEN IN `kern/lernen.ts` (seit N34 T3, vorher logik.js), NICHT HIER: `fdDue` sagt, was faellig ist;
      `fdOnWrong`/`fdOnCorrect` setzen `streak` und `due` (1 Tag beim Fehler,
      dann 3, dann 7; bei `fdStreakWeg` Treffern in Folge faellt die Frage raus).
      Diese Datei ordnet nur, was dort schon entschieden ist.

   ⚠️ Eine Kennung im Deck, zu der es keine Frage (mehr) gibt, wird NICHT
      verschwiegen: die alte App raeumt so etwas in `sanitizeState` auf, und bis
      das auch hier passiert, soll man es sehen statt es zu verlieren. */
import { CONFIG } from "./tabellen/konfig.ts";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import type { Frage } from "@/daten/typen";
import { fdDue } from "./lernen.ts";
import { uebenPasst } from "./auswahl";
import { istGekonnt } from "./gekonnt.ts";

/** Die faelligen Karten, die Ueben WIRKLICH ziehen kann: es gibt die Frage, sie passt zum Pruefungsteil
    (`uebenPasst`, M09 nie) und ist nicht „Kann ich schon“ – dieselben Bedingungen wie `faelligeAusDeck`
    (`ziehen.ts`), nur ohne die Sperre der letzten zehn (die verschiebt eine Karte, nimmt sie nicht weg).
    ⛔ Teilfilter-Audit 07.12.2026: jede Zahl „faellig“ (Kopf, Startseite, Statistik, Fehler-Deck-Schirm)
       kommt von hier. Vorher zaehlte sie `fdDue` roh – bei AP1 standen faellige AP2-Karten im Badge und
       wurden nie gezogen. */
export function faelligImUeben(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
  jetzt: number,
): string[] {
  return fdDue(stand.fehlerDeck ?? {}, jetzt).filter((id) => {
    const f = nachId(id);
    return !!f && uebenPasst(stand, f) && !istGekonnt(stand, id);
  });
}

export interface DeckEintrag {
  id: string;
  /** null, wenn es die Frage im Bestand nicht (mehr) gibt. */
  frage: Frage | null;
  /** Treffer in Folge — bei CONFIG.fdStreakWeg faellt die Frage aus dem Deck. */
  streak: number;
  /** Zeitpunkt der naechsten Faelligkeit, in Millisekunden. */
  faelligAb: number;
  faellig: boolean;
}

export interface DeckStand {
  /** Faellig UND beim Ueben ziehbar (`faelligImUeben`). */
  faellig: DeckEintrag[];
  /** Faellig, aber beim Ueben nicht ziehbar: anderer Pruefungsteil, „Kann ich schon“ oder M09. */
  ausserhalb: DeckEintrag[];
  spaeter: DeckEintrag[];
  /** Kennungen im Deck, zu denen es keine Frage mehr gibt. */
  verwaist: DeckEintrag[];
  /** Ab wie vielen Treffern in Folge eine Frage das Deck verlaesst. */
  raus: number;
}

export function deckStand(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
  jetzt: number = Date.now(),
): DeckStand {
  const deck = stand.fehlerDeck ?? {};
  const faelligeIds = new Set(fdDue(deck, jetzt));
  const ziehbar = new Set(faelligImUeben(stand, nachId, jetzt));

  const alle: DeckEintrag[] = Object.entries(deck).map(([id, e]) => ({
    id,
    frage: nachId(id) ?? null,
    streak: e.streak ?? 0,
    faelligAb: e.due ?? 0,
    faellig: faelligeIds.has(id),
  }));

  /* Faelliges zuerst, und innerhalb dessen das laengst Ueberfaellige — das ist
     die Reihenfolge, in der man es abarbeiten wuerde. */
  const nachZeit = (a: DeckEintrag, b: DeckEintrag) => a.faelligAb - b.faelligAb;

  return {
    faellig: alle.filter((e) => e.faellig && ziehbar.has(e.id)).sort(nachZeit),
    ausserhalb: alle.filter((e) => e.faellig && e.frage && !ziehbar.has(e.id)).sort(nachZeit),
    spaeter: alle.filter((e) => !e.faellig && e.frage).sort(nachZeit),
    verwaist: alle.filter((e) => !e.frage).sort(nachZeit),
    raus: CONFIG.fdStreakWeg,
  };
}

/** "heute", "morgen", "in 3 Tagen" — grob genug, um nicht zu luegen. */
export function wannWieder(faelligAb: number, jetzt: number = Date.now()): string {
  const tage = Math.ceil((faelligAb - jetzt) / 86400000);
  if (tage <= 0) return "jetzt";
  if (tage === 1) return "morgen";
  return `in ${tage} Tagen`;
}

/** Entfernt Kennungen aus dem Fehler-Deck, zu denen es keine Frage mehr gibt.

    ⛔⛔ DIE ALTE APP TUT DAS STILL BEIM LADEN (`sanitizeState`, "R5 State-Hygiene").
       Hier ausdruecklich NICHT: Loeschen ist der einzige Schritt, der Lernstand
       vernichtet, und er soll nicht nebenbei passieren, waehrend jemand die App
       oeffnet. Der Schirm zeigt, was verwaist ist; weg ist es erst, wenn jemand
       darauf geklickt hat.
    ⚠️ Angefasst wird NUR das Fehler-Deck. `markiert` und `seenUnterricht` raeumt
       die alte App mit auf — das gehoert zu den Schirmen, die es hier noch nicht
       gibt, und wird dort gemacht, nicht heimlich hier. */
export function raeumeVerwaiste(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
): Lernstand {
  const s = jsonKopie(stand);
  const deck = s.fehlerDeck;
  for (const id of Object.keys(deck)) if (!nachId(id)) delete deck[id];
  return s;
}
