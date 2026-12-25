/* A4 (23.12.2026): Anordnung von Aussage und Auswahlfeld (zuordnung, matrix), dazu die Ersatzgrenze fuer VolleWahl. */

/** Ohne messbare Breite (jsdom) entscheidet die Laenge. */
export const WAHL_PASST = 34;

/** Aussage und Auswahlfeld: am Handy und bei langen Antworten untereinander, sonst nebeneinander. */
export function wahlRaster(antworten: readonly string[]): string {
  const lang = antworten.some((t) => t.length > 24);
  return lang ? "grid gap-1.5" : "grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)] sm:items-center sm:gap-3";
}
