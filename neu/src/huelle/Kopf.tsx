/* Kopf mit Messschiene. Vier Zahlen, auf jedem Schirm dieselben.
   ⚠️ Der schwerste Befund der Bestandsaufnahme war, dass der Lernstand hinter
      zugeklappten Klappen lag. Deshalb steht er hier fest und nicht in einer
      Statistik-Seite, die man aufsuchen muss. */
import type { Ref } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "cn";
import { useFlach, useSchmal } from "@/huelle/useSchmal";

export interface Messwert {
  wert: string;
  bezeichnung: string;
  warnung?: boolean;
}

/** Eine Zahl mit Beschriftung, ab der zweiten mit Trennstrich davor. */
function Zahl({ m, kompakt, strich }: { m: Messwert; kompakt: boolean; strich: boolean }) {
  return (
    <div className={cn("flex items-center", kompakt ? "gap-3" : "gap-5")}>
      {strich && <Separator orientation="vertical" className={kompakt ? "h-6" : "h-8"} />}
      <div className="flex flex-col gap-px">
        <b className={cn("text-[1.0625rem] font-semibold leading-tight tracking-tight tabular-nums", m.warnung && "text-destructive")}>
          {m.wert}
        </b>
        <span className="text-xs whitespace-nowrap text-muted-foreground">
          {m.bezeichnung}
        </span>
      </div>
    </div>
  );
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
  /* A3 (23.12.2026): Handy quer (844×390) – der Kopf nahm 115 von 390 px, jetzt eine kompakte Zeile. */
  const flach = useFlach();
  const kompakt = schmal || flach;
  /* A3: am Handy steht das Abzeichen neben dem Titel statt in einer dritten Zeile. */
  const deck = faelligeKarten !== undefined && (
    <Badge variant="outline" className={cn("rounded-full text-[0.8125rem]", kompakt ? "px-2.5 py-1" : "px-3 py-1.5", !schmal && "ml-1")}>
      Fehler-Deck fällig <b className="ml-1 text-destructive tabular-nums">{faelligeKarten}</b>
    </Badge>
  );
  return (
    <header className={cn("flex flex-wrap items-center justify-between border-b",
                          kompakt ? "gap-x-2 gap-y-1.5 px-4 py-2.5" : "gap-x-6 gap-y-3 px-6 py-4 xl:flex-nowrap")}>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 ref={titelRef} tabIndex={-1} className={cn("font-semibold tracking-tight", kompakt ? "text-xl" : "text-2xl")}>{titel}</h1>
        {untertitel && !kompakt && (
          <p className="truncate text-sm text-muted-foreground">{untertitel}</p>
        )}
      </div>
      {schmal && deck}

      <div className={cn("flex min-w-0 flex-wrap items-center", kompakt ? "gap-x-3 gap-y-1" : "gap-x-5 gap-y-2 xl:flex-none", schmal && "w-full")}>
        {messwerte.map((m, i) => <Zahl key={m.bezeichnung} m={m} kompakt={kompakt} strich={i > 0} />)}
        {!schmal && deck}
      </div>
    </header>
  );
}
