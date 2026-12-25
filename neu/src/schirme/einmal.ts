/* EA4-23: Der zweite Klick eines Doppelklicks auf „Nächste Frage“ oder „Weiter“ traf schon die nächste, ungesehene Frage.
   Nur er wird überlesen (`detail` 2): Wer in der Prüfung zügig blättert, kommt weiter voran. */
import type { MouseEvent } from "react";

export const einmal = (tu: () => void) => (e: MouseEvent): void => { if (e.detail !== 2) tu(); };
