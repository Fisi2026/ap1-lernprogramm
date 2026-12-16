/* Platzhalter aus G0 – Paket T6 schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const STRUKTOGRAMM_STICHPROBE: NeuStichprobe<"struktogramm"> = { ids: [], bediene: () => Promise.reject(new Error("struktogramm: noch nicht gebaut")) };
