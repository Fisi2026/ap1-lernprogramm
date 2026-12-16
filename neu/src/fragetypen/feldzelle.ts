/* G0: Typen und Namen der Feldertabelle – ohne React, damit `Feldzeilen.tsx` nur Komponenten exportiert. */
import type { FrageVon } from "@/daten/typen";

export type Zelle = FrageVon<"felder">["zeilen"][number][number];
export type Feld = Extract<Zelle, { art: string }>;
export const istFeld = (z: Zelle): z is Feld => "art" in z;

export function feldName(spalten: readonly string[], r: number, c: number): string {
  return `${spalten[c] || `Spalte ${c + 1}`}, Zeile ${r + 1}`;
}
