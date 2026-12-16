/* Platzhalter aus G0 – Paket T7 schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const GANTT_STICHPROBE: NeuStichprobe<"gantt"> = { ids: [], bediene: () => Promise.reject(new Error("gantt: noch nicht gebaut")) };
