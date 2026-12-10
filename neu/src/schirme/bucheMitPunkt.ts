/* A130 WP V5 (Nutzer-Entscheid 10.12.2026 „Bei jedem Treffer“): wer Pool-Fragen bucht, gibt `frageZu` mit –
   sonst schriebe nur der Gegenstueck-Zug in Ueben den anderen Fehler-Karten desselben Wissenspunkts gut
   (`schreibeAnderenGut`, kern/verbuchen.ts). Eigene Datei statt Vorgabe in `huelle/useLernstand.ts`: der Haken
   haengt an jedem Schirm, und `daten/laden` darf die Schirme ohne Pool nicht erreichen (`ohnepool.test.ts`, N38 P1).
   Gehalten von `bucheMitPunkt.test.ts`. */
import { frageMitId } from "@/daten/laden";
import type { StandHaken } from "@/huelle/useLernstand";

/** `buche` mit `frageZu` (und, fuer ein Gegenstueck in Ueben, `deckFuer`). */
export function bucheMitPunkt(buche: StandHaken["buche"], deckFuer?: string): StandHaken["buche"] {
  return (f, korrekt, opt) => buche(f, korrekt, { frageZu: frageMitId, ...opt, ...(deckFuer ? { deckFuer } : {}) });
}
