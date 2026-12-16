/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 2.5): DIE DATEN DER SIEBEN NEUEN FRAGETYPEN – eigene Datei, damit `fragetypen.ts`
   gleich zu `referenz/logik.js` bleibt (wie `simtypen.ts`). Gelesen wird beides nur ueber `kern/typdaten.ts`.
   ⚠️ `sek` ist ANGENOMMEN (gut 1 min je IHK-Punkt). `punkte` steht auf der Skala der alten Typen (1–3), nicht in
   IHK-Punkten: sie sind Ziel und Gutschrift im Fehler-Deck (`deckpunkt.ts` `punktZiel`), 9 verlangte neun andere Fragen.
   ⚠️ `simAuto` bleibt aus; in die Simulation kommt ein Typ ueber `SIM_ZUSATZ` (Entscheid F4: ab 3 Pool-Fragen).
   ⛔ Nur Daten, keine Bewerter: Stryker laesst diesen Ordner aus. Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import type { TypDaten } from "./fragetypen.ts";

export type NeuTypName = "felder" | "rechenweg" | "netzplan" | "code" | "struktogramm" | "gantt" | "diagramm";

export const NEUTYPEN: Record<NeuTypName, TypDaten> = {
  felder:       { simAuto: false, sek: 180, punkte: 3 },
  rechenweg:    { simAuto: false, sek: 240, punkte: 3 },
  netzplan:     { simAuto: false, sek: 480, punkte: 3 },
  code:         { simAuto: false, sek: 240, punkte: 3 },
  struktogramm: { simAuto: false, sek: 420, punkte: 3 },
  gantt:        { simAuto: false, sek: 300, punkte: 3 },
  diagramm:     { simAuto: false, sek: 480, punkte: 3 },
};
