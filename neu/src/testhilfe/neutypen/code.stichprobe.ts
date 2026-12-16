/* Platzhalter aus G0 – Paket T5 schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const CODE_STICHPROBE: NeuStichprobe<"code"> = { ids: [], bediene: () => Promise.reject(new Error("code: noch nicht gebaut")) };
