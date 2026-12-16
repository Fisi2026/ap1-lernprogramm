/* G0 (PLAN_IHK_TYPEN 5): was `<typ>.stichprobe.ts` liefert – Pool-IDs und die Bedienung der Eingabe ueber Name und Tastatur. */
import type { UserEvent } from "@testing-library/user-event";
import type { FrageVon, Fragetyp } from "@/daten/typen";

export interface NeuStichprobe<T extends Fragetyp> {
  ids: readonly string[];
  bediene(f: FrageVon<T>, nutzer: UserEvent): Promise<void>;
}
