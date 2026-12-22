/* N32 (oxlint only-export-components): aus Rueckseite.tsx herausgezogen, damit die
   Komponentendatei nur Komponenten exportiert. Inhalt unveraendert. */
import type { Frage } from "@/daten/typen";

export function textOder(wert: unknown): string {
  return typeof wert === "string" ? wert.trim() : "";
}

/** Die richtigen Optionen der Typen mit Antwortauswahl; `null` bei allen anderen. */
function richtige(frage: Frage): readonly number[] | null {
  if (frage.typ === "mc") return [frage.loesungIndex];
  if (frage.typ === "bild" && "loesungIndex" in frage) return [frage.loesungIndex];
  if (frage.typ === "mehrfach") return frage.loesungIndizes;
  return null;
}

/** Die Distraktor-Erklaerungen, ohne die richtigen Optionen, in der Reihenfolge des Pools (die Anzeige
    mischt, die Erklaerung nennt die Option beim Wortlaut).
    UE2 (22.12.2026): auch `mehrfach` und `bild`; die alte App zeigte sie nur bei `mc` (103 und 24 Fragen blieben stumm). */
export function distraktoren(frage: Frage): { option: string; warum: string }[] {
  const loesung = richtige(frage);
  if (!loesung || !("optionen" in frage)) return [];
  const erkl = frage.distraktorErklaerungen;
  const opt = frage.optionen;
  if (!Array.isArray(erkl) || !Array.isArray(opt)) return [];
  const aus: { option: string; warum: string }[] = [];
  erkl.forEach((t, i) => {
    if (loesung.includes(i) || !textOder(t)) return;
    aus.push({ option: (opt[i] ?? ""), warum: t });
  });
  return aus;
}
