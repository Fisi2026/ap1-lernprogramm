/* Kopf mit Messschiene. Vier Zahlen, auf jedem Schirm dieselben.
   ⚠️ Der schwerste Befund der Bestandsaufnahme war, dass der Lernstand hinter
      zugeklappten Klappen lag. Deshalb steht er hier fest und nicht in einer
      Statistik-Seite, die man aufsuchen muss. */
import type { Ref } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "cn";
import { useSchmal } from "@/huelle/useSchmal";

export interface Messwert {
  wert: string;
  bezeichnung: string;
  warnung?: boolean;
}

export function Kopf({
  titel, untertitel, messwerte, faelligeKarten, titelRef,
}: {
  titel: string;
  /** N46-19: die Huelle setzt beim Bereichswechsel den Fokus auf die Ueberschrift. */
  titelRef?: Ref<HTMLHeadingElement>;
  untertitel?: string;
  messwerte: Messwert[];
  faelligeKarten?: number;
}) {
  /* A68-Nachtrag (Nutzer-Entscheid 18.12.2026): am Handy (unter 768 px) kompakt – ohne Untertitel, engere Abstände.
     Gemessen vorher bei 390 px: Kopf 167 von 844 px hoch (20 %). */
  const schmal = useSchmal();
  return (
    <header className={cn("flex flex-wrap items-center justify-between border-b",
                          schmal ? "gap-x-4 gap-y-1.5 px-4 py-2.5" : "gap-x-6 gap-y-3 px-6 py-4")}>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 ref={titelRef} tabIndex={-1} className={cn("font-semibold tracking-tight", schmal ? "text-xl" : "text-2xl")}>{titel}</h1>
        {untertitel && !schmal && (
          <p className="truncate text-sm text-muted-foreground">{untertitel}</p>
        )}
      </div>

      <div className={cn("flex min-w-0 flex-wrap items-center", schmal ? "gap-x-3 gap-y-1" : "gap-x-5 gap-y-2")}>
        {messwerte.map((m, i) => (
          <div key={m.bezeichnung} className={cn("flex items-center", schmal ? "gap-3" : "gap-5")}>
            {i > 0 && <Separator orientation="vertical" className={schmal ? "h-6" : "h-8"} />}
            <div className="flex flex-col gap-px">
              <b
                className={
                  "text-[1.0625rem] font-semibold leading-tight tracking-tight tabular-nums" +
                  (m.warnung ? " text-destructive" : "")
                }
              >
                {m.wert}
              </b>
              <span className="text-xs whitespace-nowrap text-muted-foreground">
                {m.bezeichnung}
              </span>
            </div>
          </div>
        ))}
        {faelligeKarten !== undefined && (
          <Badge variant="outline" className={cn("ml-1 rounded-full text-[0.8125rem]", schmal ? "px-2.5 py-1" : "px-3 py-1.5")}>
            Fehler-Deck fällig <b className="ml-1 text-destructive tabular-nums">{faelligeKarten}</b>
          </Badge>
        )}
      </div>
    </header>
  );
}
