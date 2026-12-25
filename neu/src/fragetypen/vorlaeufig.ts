/* S1 (Nutzer-Entscheid 25.12.2026): In der Auswertung der Simulation zaehlen Vorschlaege bis zur Entscheidung vorlaeufig mit.
   Der Rahmen sagt es der `Bestaetigung`; beim Ueben fehlt er, dort zaehlt weiter nur Bestaetigtes. */
import { createContext } from "react";

export const VorlaeufigKontext = createContext(false);
