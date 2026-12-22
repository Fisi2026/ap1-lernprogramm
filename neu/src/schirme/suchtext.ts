/* SN1: der letzte Suchtext dieser Sitzung – wer einen Treffer oeffnet und zurueckkommt, sieht seine Liste wieder.
   Eigene Datei, damit `Suche.tsx` nur Komponenten ausfuehrt (oxlint only-export-components). */
let letzter = "";
export const letzterSuchtext = (): string => letzter;
export function merkeSuchtext(t: string): void { letzter = t; }
