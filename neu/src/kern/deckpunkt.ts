/* ============================================================================
   E3 (08.12.2026): FEHLER-DECK NACH WISSENSPUNKT – die Buchungsregeln
   Neben `fdOnCorrect`/`fdOnWrong` aus `lernen.ts`, aber in eigener Datei: `lernen.ts` ist die
   Abschrift von `referenz/logik.js` und wird von `lernen.gleichheit.test.ts` mit fester
   Exportmenge gehalten. Diese Regeln haben dort kein Gegenstueck.
   Gehalten von `verbuchen.punkt.test.ts`.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { CONFIG, TAG_MS } from "./tabellen/konfig.ts";
import type { Deck, DeckEintrag } from "./lernen.ts";

/* ---------------- Fehler-Deck mit Wissenspunkt (E3, 08.12.2026) ----------------
   PLAN_E3_DECK_WISSENSPUNKTE §6, Nutzer-Entscheide 07./08.12.2026:
   - Eine faellige Karte K mit Punkt wird mit einer ANDEREN Frage desselben Punkts geprueft.
   - Richtig: Gutschrift = Typpunkte x Naehe (kern 1, rand 0,5), jede Frage nur einmal (`gez`).
     Rhythmus wie `fdOnCorrect` (3, dann 7 Tage). Sicher bei Gutschrift >= Ziel = max(2, Typpunkte(K))
     -> K verlaesst das Deck. NUR so (Entscheid „Austritt nur wenn Punkt sicher").
   - Falsch (auch „halb gewusst"): Gutschrift 0, `gez` leer, Tag 1 (M09 ueber `tage`).
   - Das Ziel wird nie gespeichert, sondern aus dem Original berechnet (eine Quelle).
   ⚠️ Mutiert `deck` wie `fdOnCorrect`/`fdOnWrong`. Fehlt `deck[karte]`, passiert nichts. */
const NAEHE_FAKTOR = { kern: 1, rand: 0.5 } as const;
export type Naehe = keyof typeof NAEHE_FAKTOR;
export function punktZiel(typpunkteOriginal: number): number {
  return Math.max(2, typpunkteOriginal);
}
export function fdPunktRichtig(
  deck: Deck | null | undefined, karte: string, frageId: string, typpunkte: number, naehe: Naehe,
  ziel: number, now: number,
): Deck {
  const d = deck ?? {};
  const e = d[karte];
  if (!e) return d;
  const gez = e.gez ?? [];
  let gut = e.gut ?? 0;
  if (gez.indexOf(frageId) === -1) {
    gut += typpunkte * NAEHE_FAKTOR[naehe];
    e.gez = [...gez, frageId];
  }
  e.gut = gut;
  if (gut >= ziel) { delete d[karte]; return d; }
  rhythmusWeiter(e, now);
  return d;
}
export function fdPunktFalsch(deck: Deck | null | undefined, karte: string, now: number, tage?: unknown): Deck {
  const d = deck ?? {};
  if (!d[karte]) return d;
  const t = (typeof tage === "number") ? tage : CONFIG.fdTageFehler;
  d[karte] = { streak: 0, due: now + t * TAG_MS, gut: 0, gez: [] };
  return d;
}
/** Treffer auf das ORIGINAL einer Punkt-Karte (Pool, Tagesserie): Rhythmus weiter, aber kein Austritt
    ueber `fdStreakWeg` – austreten darf sie nur, wenn der Punkt sicher ist (Entscheid 08.12.2026). */
export function fdPunktOriginalRichtig(deck: Deck | null | undefined, id: string, now: number): Deck {
  const d = deck ?? {};
  const e = d[id];
  if (e) rhythmusWeiter(e, now);
  return d;
}
/** Naechster Schritt im Wiederholungsrhythmus einer Deck-Karte (Serie +1, neue Faelligkeit). */
function rhythmusWeiter(e: DeckEintrag, now: number): void {
  e.streak = (e.streak || 0) + 1;
  e.due = now + (e.streak === 1 ? CONFIG.fdTageStreak1 : CONFIG.fdTageStreakRest) * TAG_MS;
}
