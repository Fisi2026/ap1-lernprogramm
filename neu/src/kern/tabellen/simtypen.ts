/* ============================================================================
   A130 Teil C (09.12.2026): DIE TYPEN DER PRUEFUNGSSIMULATION – eigene Datei, damit `fragetypen.ts`
   bytegleich zu `referenz/logik.js` bleibt (`tabellen.gleichheit.test.ts` haelt dort die Exportmenge fest).
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { SIM_TYPEN } from "./fragetypen.ts";

/* ---------------------------------------------------------------------------------------------
   A130 Teil C (FT V2/V4, 09.12.2026): DIE TYPEN DER PRUEFUNGSSIMULATION = SIM_TYPEN + ZUSATZ
   ⚠️ `TYP_DATEN.simAuto` in `fragetypen.ts` bleibt UNVERAENDERT (Gleichheit gegen `referenz/logik.js`, gehalten von
      `tabellen.gleichheit.test.ts` und `bewertung.gleichheit.test.ts`). Die Simulation liest `SIM_ZUSATZ`
      DAZU – eine Stelle, nicht ein zweiter Schalter je Typ.
   · RECHNEN/BEFEHLE (V2): rechenassistent, kalkulation, konsole – gemessen 22/23/23 Fragen, die die
     Simulation bisher nie zog; sie bewertet `gradeSim` schon heute (Teilpunkte: `kern/teilpunkte.ts`).
   · OFFENE AUFGABEN (V4): freitext, erklaeren – gibt es keine Maschinen-Note; der Lerner bewertet nach
     der Abgabe selbst gegen die Musterloesung (0 / ½ / 1, `OFFENE_TYPEN`).
   ⛔ Nicht dabei (nicht gemessen, nur „ggf.“ im Bericht): fehlersuche, matrix, beschriftung.
   · NEUE IHK-TYPEN (Runde 424, 16.12.2026, F4: ab 3 Pool-Fragen): felder (6), rechenweg, netzplan, gantt, struktogramm,
     diagramm (je 3). `code` seit S5 (Nutzer-Entscheid 25.12.2026 Nr. 12): 6 Pseudocode-Fragen; SQL laesst `simBewertbar` nicht zu. */
/* FQ-1 (Nutzer-Entscheid 18.12.2026): `struktogramm` wieder heraus – Entscheid F6 (PLAN_IHK_TYPEN) wollte es nie in der
   AP1-Simulation; der Katalog (2. Aufl.) hat Struktogramm/PAP fuer AP1 gestrichen. Zweiter Entscheid dazu: Die 6 Pool-Fragen bleiben AP1 (`wichtigkeit.ap1` 1),
   nur die Simulation zieht sie nicht. */
/* N5 (Nutzer-Entscheid 26.12.2026): `trace` dazu, 24 Fragen, je Frage gemessen (docs/befunde/folge_2026-12/funde/N5.md). */
export const SIM_ZUSATZ: string[] = ["rechenassistent", "kalkulation", "konsole", "freitext", "erklaeren",
  "felder", "rechenweg", "netzplan", "gantt", "diagramm", "code", "trace"];
/** Die offenen Typen: keine Maschinen-Wertung, Selbstbewertung nach der Abgabe. */
export const OFFENE_TYPEN: string[] = ["freitext", "erklaeren"];
/** Alle Typen, die in der Pruefungssimulation vorkommen duerfen. */
export const SIM_TYPEN_AP1: string[] = SIM_TYPEN.concat(SIM_ZUSATZ);
