/* U4 (Nutzer-Entscheid 25.12.2026, Nr. 13, als Versuch und ab Werk aus): „Wie sicher bist du?“ vor dem Prüfen, der Satz danach steht in `sicherheitswahl.ts`.
   Die Wahl ist freiwillig. Gebucht wird in `kern/verbuchen.ts` (`geraten`). */
import { useId } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Sicherheitswahl } from "./sicherheitswahl";

/** Wie bei „Grund der Meldung“ (`Melden.tsx`). */
const AN = "data-[state=on]:border-ring data-[state=on]:bg-accent";

export function Sicherheit({ wahl, setze }: { wahl: Sicherheitswahl; setze: (w: Sicherheitswahl) => void }) {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2" data-teil="sicherheit">
      <span id={id} className="text-[0.8125rem] text-muted-foreground">Wie sicher bist du?</span>
      <ToggleGroup type="single" variant="outline" size="sm" spacing={1.5} aria-labelledby={id} value={wahl}
                   onValueChange={(w) => setze(w === "sicher" || w === "geraten" ? w : "")}>
        <ToggleGroupItem value="sicher" className={AN}>Sicher</ToggleGroupItem>
        <ToggleGroupItem value="geraten" className={AN}>Geraten</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
