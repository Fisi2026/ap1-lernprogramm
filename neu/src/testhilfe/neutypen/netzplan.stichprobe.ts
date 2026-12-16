/* Platzhalter aus G0 – Paket T4 schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const NETZPLAN_STICHPROBE: NeuStichprobe<"netzplan"> = { ids: [], bediene: () => Promise.reject(new Error("netzplan: noch nicht gebaut")) };
