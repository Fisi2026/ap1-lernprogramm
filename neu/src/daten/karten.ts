/* N2 (Nutzer-Entscheid 26.12.2026): Stern, Notiz und Meldung gibt es auch an den Teilen einer Fallaufgabe (`FALL-03-t1`). Wer eine
   gemerkte Kennung wieder auflöst, fragt darum hier und nicht `frageMitId`.
   ⛔ `frageMitId` bleibt ohne Fälle: Üben, Fehler-Deck und Tagesserie buchen in Statistik und Schätzung, dort haben sie nichts zu suchen. */
import { fallKarten } from "@/kern/fallueben";
import { FAELLE } from "./faelle";
import { frageMitId } from "./laden";
import type { Frage, SimKarte } from "./typen";

/** Für die Karte und die Listen. Einem Fall-Teil fehlt nur `gebiet`, und das liest dort niemand (`SimKarte`). */
export const alsFrage = (k: SimKarte) => k as Frage;

export function fallTeilMitId(id: string): Frage | undefined {
  const fall = FAELLE.find((f) => id.startsWith(`${f.id}-t`));
  const karte = fall && fallKarten(fall).find((k) => k.id === id);
  return karte && alsFrage(karte);
}

/** Das Bild zur Kennung, für die abgelegte Prüfung (`kern/letztepruefung.ts`). */
export function bildMitId(id: string): unknown {
  const f = karteMitId(id);
  return f && "svg" in f ? f.svg : undefined;
}

export function karteMitId(id: string): Frage | undefined {
  return frageMitId(id) ?? fallTeilMitId(id);
}
