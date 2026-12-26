/* Die Ausgangslage über dem Teil einer Fallaufgabe: Simulation, Einzelfrage und „Markierte üben“ (N2, aus `Simulation.tsx` gezogen). */
import { Card } from "@/components/ui/card";
import type { SimKarte } from "@/daten/typen";

export function Fallkarte({ frage }: { frage: SimKarte }) {
  if (typeof frage.fallSzenario !== "string") return null;
  return (
    <Card className="border-l-4 border-l-chart-4 px-5 py-4">
      <div className="text-[0.75rem] font-medium tracking-wider text-muted-foreground uppercase">
        Fallaufgabe
      </div>
      <div className="text-[0.9375rem] font-medium">{String(frage.fallTitel)}</div>
      <p className="mt-1 max-w-[80ch] text-[0.8125rem] leading-relaxed whitespace-pre-line text-muted-foreground">
        {frage.fallSzenario}
      </p>
    </Card>
  );
}
