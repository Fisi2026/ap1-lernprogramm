/* Platzhalter aus G0 – Paket T8a schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const DIAGRAMM_STICHPROBE: NeuStichprobe<"diagramm"> = { ids: [], bediene: () => Promise.reject(new Error("diagramm: noch nicht gebaut")) };
