/* Was nach dem Pruefen in beiden Trainings (Gantt, Netzplan) gleich ist: die Ergebniskarte – Rahmen nach der Bestehensgrenze,
   Felderzahl, darunter die Erklaerung – und der aufklappbare Loesungsweg. */
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";

/** Der Pruefknopf verschwindet mit dem Klick: das Ergebnis bekommt den Fokus und wird vorgelesen (CR3, EA1). */
const fokussiere = (e: HTMLElement | null) => { e?.focus({ preventScroll: true }); };

export function Trainingsergebnis({ ergebnis, bestanden, children }: {
  ergebnis: { richtig: number; gesamt: number; quote: number };
  bestanden: boolean;
  children: ReactNode;
}) {
  return (
    <Card ref={fokussiere} tabIndex={-1} className={cn("px-5 py-4 outline-none",
      bestanden ? "border-chart-1/40" : "border-destructive/50")}>
      <b className="text-[0.9375rem]">
        {ergebnis.richtig} von {ergebnis.gesamt} Feldern richtig ({ergebnis.quote} %).
      </b>
      {children}
    </Card>
  );
}

/** Der Loesungsweg, Zeile fuer Zeile. Zugeklappt steht er NICHT im DOM. */
export function Loesungsweg({ zeilen, abstand, offen = false }: { zeilen: readonly string[]; abstand: string; offen?: boolean }) {
  return (
    <Collapsible defaultOpen={offen} className="group/weg rounded-lg border px-5 py-4" data-teil="loesungsweg">
      <CollapsibleTrigger className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-[0.9375rem] font-medium focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
        <ChevronRight className="size-4 transition-transform group-data-[state=open]/weg:rotate-90" aria-hidden />
        Kompletter Lösungsweg
      </CollapsibleTrigger>
      <CollapsibleContent className={cn("mt-2 flex flex-col", abstand, "font-mono text-[0.8125rem] leading-relaxed text-muted-foreground")}>
        {/* oxlint-disable-next-line react/no-array-index-key -- Loesungsweg, feste Zeilen */}
        {zeilen.map((z, i) => <span key={i}>{z}</span>)}
      </CollapsibleContent>
    </Collapsible>
  );
}
