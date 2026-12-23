/* A68 (18.12.2026): die Bereiche der Navigation – gelesen von der Schiene (breit) und der unteren
   Leiste (Handy, `UntereLeiste.tsx`). Eine Liste für beide; aus `Schiene.tsx` hierher gezogen, weil
   eine .tsx-Datei nur Komponenten ausführen soll (oxlint only-export-components). */
import {
  BookOpenCheck, Layers, Timer, Calculator, Network, GanttChartSquare,
  BookA, FileText, BookOpen, BarChart3, NotebookText, Star, CalendarCheck, House, GraduationCap, Search,
} from "lucide-react";
import type { Bereich } from "@/kern/route";
import { KLAUSUR_SET, klausurVorbei } from "@/kern/klausur";
/* K3-E41: einmal je Einhängen der Schiene bestimmt – im useState-Initialisierer, nicht im Zeichnen
   (Date.now() dort ist unrein – oxlint react/purity) und NICHT beim Laden des Moduls: dort lief es vor
   jeder festen Uhr der Tests, und ab dem Tag nach der Klausur wurden 36 Tests rot (BUILD_LOG 318). */
export function ohneKlausurJetzt(): boolean {
  return klausurVorbei(KLAUSUR_SET, Date.now());
}

export const BLOECKE: Array<Array<{ id: Bereich; name: string; Symbol: typeof BookOpenCheck }>> = [
  [
    { id: "start", name: "Startseite", Symbol: House },
  ],
  [
    { id: "ueben", name: "Üben", Symbol: BookOpenCheck },
    { id: "unterricht", name: "Klausurvorbereitung", Symbol: GraduationCap },
    { id: "serie", name: "Tagesserie", Symbol: CalendarCheck },
    { id: "fd", name: "Fehler-Deck", Symbol: Layers },
    { id: "markiert", name: "Markierte Fragen", Symbol: Star },
    { id: "sim", name: "Prüfungssimulation", Symbol: Timer },
  ],
  [
    { id: "gen", name: "Rechen-Generator", Symbol: Calculator },
    { id: "netzplan", name: "Netzplan", Symbol: Network },
    { id: "gantt", name: "Gantt", Symbol: GanttChartSquare },
  ],
  [
    { id: "suche", name: "Suche", Symbol: Search },
    { id: "glossar", name: "Glossar", Symbol: BookA },
    { id: "spickzettel", name: "Spickzettel", Symbol: FileText },
    { id: "kurz", name: "Kurzseiten", Symbol: NotebookText },
    { id: "kurs", name: "Kurs", Symbol: BookOpen },
    { id: "stat", name: "Statistik", Symbol: BarChart3 },
  ],
];

