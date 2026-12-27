/* U2: die letzte Prüfung in der Statistik, zum Aufklappen. Dieselben Bausteine wie nach der Abgabe; gelesen und gebucht wird im
   Lernstand (`kern/letztepruefung.ts`), eine zweite Kopie im Schirm gibt es nicht. */
import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { bildMitId } from "@/daten/karten";
import { MischKontext } from "@/fragetypen/mischung";
import type { StandHaken } from "@/huelle/useLernstand";
import { neuerMischer } from "@/kern/anzeige";
import { liesLetzte } from "@/kern/letztepruefung";
import { offeneFragen } from "@/kern/simulation";
import type { RundenKarte } from "@/kern/uebungsrunde";
import { datumText } from "@/lib/datumtext";
import { punkteText } from "@/lib/punktetext";
import { nachAbgabe } from "./nachAbgabe";
import { Nacharbeit, type GeheZu } from "./Nacharbeit";
import { FragenUeberblick, JeAufgabe, Kennzahlen } from "./Simulation";

export function LetztePruefung({ lernstand, geheZu, starteRunde }: {
  lernstand: StandHaken; geheZu: GeheZu; starteRunde: (karten: RundenKarte[]) => void;
}) {
  const { stand } = lernstand;
  const { letztePruefung, simHistorie } = stand;
  const a = useMemo(() => liesLetzte({ letztePruefung, simHistorie }, bildMitId), [letztePruefung, simHistorie]);
  const [mischer] = useState(() => neuerMischer());
  if (!a) return null;
  const datum = simHistorie[a.platz]?.datum;
  const offen = offeneFragen(a.fragen, a.selbst, a.antworten).length;
  const { bewerteSelbst, bestaetige } = nachAbgabe(lernstand, a);
  return (
    <Card className="gap-0 px-5 py-3" data-teil="letzte-pruefung">
      <Collapsible className="group/letzte">
        <h2>
          <CollapsibleTrigger className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-sm text-left focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
            <span className="min-w-0 flex-1">
              <span className="text-[0.9375rem] font-semibold">Letzte Prüfung nacharbeiten</span>
              <span className="block text-[0.8125rem] font-normal text-muted-foreground tabular-nums">
                {typeof datum === "string" && `${datumText(datum)}: `}{punkteText(a.erg.punkte)} von {punkteText(a.erg.gesamt)} Punkten{offen > 0 && ", vorläufig"}
              </span>
            </span>
            <ChevronRight className="size-3.5 shrink-0 transition-transform group-data-[state=open]/letzte:rotate-90" aria-hidden />
          </CollapsibleTrigger>
        </h2>
        <CollapsibleContent className="flex flex-col gap-4 pt-3 pb-2">
          <Kennzahlen erg={a.erg} vorlaeufig={offen > 0} />
          {offen > 0 && (
            <p className="text-[0.8125rem]">
              {offen === 1 ? "Eine Aufgabe wartet" : `${offen} Aufgaben warten`} noch auf deine Bewertung. Klappe die Frage unten auf.
            </p>
          )}
          <Nacharbeit a={a} stand={stand} geheZu={geheZu} starteRunde={starteRunde} />
          <JeAufgabe a={a} />
          <MischKontext.Provider value={mischer}>
            <FragenUeberblick a={a} ariaAltTexte={stand.ariaAltTexte} aufSelbst={bewerteSelbst} aufBestaetigt={bestaetige} />
          </MischKontext.Provider>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
