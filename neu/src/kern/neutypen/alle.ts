/* Startpaket B (16.12.2026): die Bewerter der neuen Fragetypen – ein eigener Chunk, geladen mit dem Pool
   (`daten/laden.ts` `ladePool()` → `setzeNeutypen`). ⛔ Nur `ladePool()`, `tools/kern.js` und Tests importieren diese Datei,
   sonst wandern die Bewerter zurueck in den Einstieg (E31). Importe relativ mit Endung `.ts` (E49). */
import type { NeuTypName } from "../tabellen/neutypen.ts";
import { CODE } from "./code.ts";
import { DIAGRAMM } from "./diagramm.ts";
import { FELDER } from "./felder.ts";
import { GANTT } from "./gantt.ts";
import { NETZPLAN } from "./netzplan.ts";
import { RECHENWEG } from "./rechenweg.ts";
import { STRUKTOGRAMM } from "./struktogramm.ts";
import type { NeuTyp } from "./vertrag.ts";

export const NEUTYP_REGISTER: Readonly<Record<NeuTypName, NeuTyp>> = {
  felder: FELDER, rechenweg: RECHENWEG, netzplan: NETZPLAN, code: CODE, struktogramm: STRUKTOGRAMM, gantt: GANTT, diagramm: DIAGRAMM,
};
