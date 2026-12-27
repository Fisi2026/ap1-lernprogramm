/* ============================================================================
   A130 Teil H (R6, ZI V9 / WP V4): WOHER EINE DECK-ZIEHUNG KOMMT – die Daten fuer die Merkmalzeile.
   Berechnet BEIM ZIEHEN (`uebenablauf.ts` → `zieheFuerUeben`), aus dem Stand VOR der Antwort: nach dem
   Buchen aendern sich Gutschrift und Karte (oder die Karte ist weg) – die Zeile soll erklaeren, warum die
   Frage JETZT kommt. Den Text baut der Schirm (`schirme/Merkmalzeile.tsx`); der Titel des Punkts kommt dort
   aus `daten/laden.ts` (kern liest keine Pool-Dateien).
   ⛔ Nur was der Deck-Eintrag hergibt: `seit` nur fuer die Nachpruefung (Anlass, „vor N Wochen“), `gut`/Ziel
      (Punkt-Karte), `streak`/`fdStreakWeg` (Karte ohne Punkt). Kein erfundener Zaehler.
   ⛔ KEIN „Fehler vom TT.MM.“ (pruefer 10.12., Nutzer-Entscheid „Datum weglassen“, BUILD_LOG 399): `seit` ist
      der ERSTE Eintrag (`verbuchen.ts` bucheFehlerKarte behaelt es, `deckpunkt.ts` fdPunktFalsch auch), und
      `merkeSeit` setzt es bei Altkarten auch bei RICHTIGEN Antworten (`deckpunkt.ts` punktGutschrift/
      fdPunktOriginalRichtig) – als Fehlertag waere es falsch. Ein echtes Fehlerdatum braucht ein eigenes Feld.
   ============================================================================ */
import type { Frage } from "@/daten/typen";
import type { Lernstand } from "./stand";
import { CONFIG, TAG_MS } from "./tabellen/konfig.ts";
import { GERATEN_TAGE, NACHPRUEFUNG_TAGE } from "./deckpunkt.ts";
import { istEndlich } from "./pruefe.ts";
import { kalenderTage, punktZiel } from "./fehlerdeck.ts";

export type HerkunftHinweis =
  | {
    art: "fehler";
    /** Wissenspunkt der Deck-Karte (fehlt bei Karten ohne Punkt). */
    punkt?: string;
    /** Punkt-Karte: Gutschrift bisher / Ziel. Ohne Punkt: Treffer in Folge / `fdStreakWeg`. */
    stand: number;
    ziel: number;
    zaehlt: "gutschrift" | "treffer";
  }
  | {
    art: "pruefung";
    /** `richtig`: angelegt nach der ersten richtigen Antwort (ZI V4, `seit` = Tag der Antwort).
        `frueh`: Austritt vor `seit + 7 Tage` (R2) – Punkt gilt als sicher; ueber die Zeit dazwischen
        sagt `seit` nichts Verlaessliches (s. Kopf). */
    anlass: "richtig" | "frueh" | "geraten";
    seit?: number;
    /** Zeitpunkt der Ziehung (fuer „vor 3 Wochen“; der Schirm ruft kein `Date.now()` im Zeichnen). */
    jetzt: number;
  };

/** Der Hinweis zu einer gezogenen Frage `id` (Deck-Karte `fuer`, falls Gegenstueck). `undefined`, wenn die
    Ziehung nicht aus dem Deck kommt oder der Eintrag fehlt. */
export function herkunftHinweis(
  stand: Lernstand,
  herkunft: string,
  id: string,
  fuer: string | undefined,
  nachId: (id: string) => Frage | undefined,
  jetzt: number,
): HerkunftHinweis | undefined {
  const deck = stand.fehlerDeck ?? {};
  if (herkunft === "pruefung") return pruefHinweis(deck[id], jetzt);
  if (herkunft !== "fehlerdeck") return undefined;
  const karte = fuer ?? id;
  const e = deck[karte];
  return e ? fehlerHinweis(e, nachId(karte)) : undefined;
}

type Eintrag = NonNullable<Lernstand["fehlerDeck"]>[string];

function pruefHinweis(e: Eintrag | undefined, jetzt: number): HerkunftHinweis | undefined {
  if (!e) return undefined;
  const seit = zahl(e.seit);
  /* Eine Nachpruefung nach ZI V4 liegt NACHPRUEFUNG_TAGE hinter `seit`, eine aus dem fruehen Austritt
     (`fdAustritt`) 7 Tage. Dazwischen trennt die Mitte. */
  const abstand = seit === undefined ? undefined : e.due - seit;
  const naeher = (a: number, b: number) => abstand !== undefined && abstand < ((a + b) / 2) * TAG_MS;
  /* U4: nach „Geraten“ liegen nur GERATEN_TAGE dazwischen. */
  const anlass = naeher(GERATEN_TAGE, 7) ? "geraten" : naeher(NACHPRUEFUNG_TAGE, 7) ? "frueh" : "richtig";
  return seit === undefined ? { art: "pruefung", anlass, jetzt } : { art: "pruefung", anlass, seit, jetzt };
}

function fehlerHinweis(e: Eintrag, original: Frage | undefined): HerkunftHinweis {
  const punkt = original?.wissenspunkt?.id;
  if (punkt && original) {
    return { art: "fehler", punkt, stand: zahl(e.gut) ?? 0, ziel: punktZiel(original), zaehlt: "gutschrift" };
  }
  return { art: "fehler", stand: e.streak ?? 0, ziel: CONFIG.fdStreakWeg, zaehlt: "treffer" };
}

function zahl(x: unknown): number | undefined {
  return istEndlich(x) ? x : undefined;
}

/** „vor 3 Wochen“, „vor 5 Tagen“, „gestern“, „heute“ – fuer die Nachpruefung, in Kalendertagen (K7). */
export function vorWann(seit: number, jetzt: number): string {
  const tage = Math.max(0, kalenderTage(seit, jetzt));
  if (tage === 0) return "heute";
  if (tage === 1) return "gestern";
  if (tage < 14) return `vor ${tage} Tagen`;
  return `vor ${Math.floor(tage / 7)} Wochen`;
}
