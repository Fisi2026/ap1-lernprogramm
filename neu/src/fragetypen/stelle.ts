/* Antworten der Form `{ Stelle: Wert }` (zuordnung, matrix, beschriftung, baukasten). */

/** Der Stand mit neuem Wert an der Stelle `i`; `undefined` leert sie. */
export function mitStelle<W>(stand: Readonly<Record<number, W>>, i: number, wert: W | undefined): Record<number, W> {
  const neu = { ...stand };
  if (wert === undefined) delete neu[i];
  else neu[i] = wert;
  return neu;
}
