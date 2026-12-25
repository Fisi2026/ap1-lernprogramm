/* Der Tipp auf der Karteikarte (Grosse Pruefung TI0, Nutzer-Entscheid 22.12.2026): Feld `tipp` der Frage, erst auf Klick,
   nur vor dem Pruefen. Er aendert nichts an Bewertung und Buchung.
   ⛔ Nur hier: Die Simulation zeigt keine Tipps (sie zeichnet ihre eigene Karte). Was ein Tipp sagen darf, prueft
      `tools/tipp_regeln.js`. */
import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Frage } from "@/daten/typen";
import { textOder } from "./distraktoren";

export function Tipp({ frage }: { frage: Frage }) {
  const [offen, setOffen] = useState(false);
  const text = textOder(frage.tipp);
  if (!text) return null;
  return (
    <div className="flex flex-col items-start gap-2" data-teil="tipp">
      <Button variant="outline" size="sm" aria-expanded={offen} onClick={() => setOffen(!offen)}>
        <Lightbulb className="size-3.5" aria-hidden />
        {offen ? "Tipp ausblenden" : "Tipp zeigen"}
      </Button>
      {/* Der Bereich steht immer da: Nur dann liest ein Screenreader den Text beim Aufklappen vor. */}
      <output>
        {offen && <span className="block max-w-[62ch] text-[0.8125rem] leading-relaxed text-muted-foreground">{text}</span>}
      </output>
    </div>
  );
}
