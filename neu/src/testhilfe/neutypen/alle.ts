/* G0: alle Stichproben der neuen Typen, gelesen von `eingabe.treiber.ts`. */
import type { Fragetyp } from "@/daten/typen";
import { FELDER_STICHPROBE } from "./felder.stichprobe";
import { RECHENWEG_STICHPROBE } from "./rechenweg.stichprobe";
import { NETZPLAN_STICHPROBE } from "./netzplan.stichprobe";
import { CODE_STICHPROBE } from "./code.stichprobe";
import { STRUKTOGRAMM_STICHPROBE } from "./struktogramm.stichprobe";
import { GANTT_STICHPROBE } from "./gantt.stichprobe";
import { DIAGRAMM_STICHPROBE } from "./diagramm.stichprobe";

export const NEU_STICHPROBEN = {
  felder: FELDER_STICHPROBE,
  rechenweg: RECHENWEG_STICHPROBE,
  netzplan: NETZPLAN_STICHPROBE,
  code: CODE_STICHPROBE,
  struktogramm: STRUKTOGRAMM_STICHPROBE,
  gantt: GANTT_STICHPROBE,
  diagramm: DIAGRAMM_STICHPROBE,
};

const IDS: { [T in Fragetyp]?: { ids: readonly string[] } } = NEU_STICHPROBEN;
/** Die Pool-IDs eines neuen Typs – leer fuer alte Typen und solange er nicht im Pool ist. */
export const neuIds = (typ: Fragetyp): readonly string[] => IDS[typ]?.ids ?? [];

/** Je neuem Typ seine Bedienung. */
export const NEU_TREIBER = {
  felder: FELDER_STICHPROBE.bediene,
  rechenweg: RECHENWEG_STICHPROBE.bediene,
  netzplan: NETZPLAN_STICHPROBE.bediene,
  code: CODE_STICHPROBE.bediene,
  struktogramm: STRUKTOGRAMM_STICHPROBE.bediene,
  gantt: GANTT_STICHPROBE.bediene,
  diagramm: DIAGRAMM_STICHPROBE.bediene,
};
