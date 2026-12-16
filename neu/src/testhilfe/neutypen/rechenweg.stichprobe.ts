/* Platzhalter aus G0 – Paket T3 schreibt `bediene`; `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import type { NeuStichprobe } from "./vertrag";

export const RECHENWEG_STICHPROBE: NeuStichprobe<"rechenweg"> = { ids: [], bediene: () => Promise.reject(new Error("rechenweg: noch nicht gebaut")) };
