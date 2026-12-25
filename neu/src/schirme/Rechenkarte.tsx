/* Die Karte einer gewuerfelten Rechenaufgabe: Kopf, links die Aufgabe, rechts Eingabe und Knoepfe. Fuer Üben (`Zufallskarte`)
   und den Rechen-Generator; was dort verschieden ist, kommt als Teil herein. Antwort und Buchung bleiben beim Aufrufer. */
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Generator } from "@/fragetypen/Generator";
import type { Zufallsaufgabe } from "@/kern/generator";
import { istGefuellt, istText, listeVon } from "@/kern/pruefe";
import { useFrageFokus, useUrteilFokus } from "./useFokus";

export function Rechenkarte({ aufgabe, kopf, marken, hinweis, antwort, aufAntwort, geprueft, pruefe, nebenPruefen, nachPruefen, unten, fokus = false }: {
  aufgabe: Zufallsaufgabe;
  kopf: ReactNode;
  /** Die Abzeichen ueber der Aufgabe. */
  marken: ReactNode;
  /** Der Satz unter der Aufgabe, was sie zaehlt. */
  hinweis: ReactNode;
  antwort: unknown;
  aufAntwort: (antwort: unknown) => void;
  geprueft: boolean;
  /** Prueft und bucht; „Aufgeben“ geht denselben Weg. */
  pruefe: () => void;
  /** Weitere Knoepfe neben „Lösung prüfen“ und „Aufgeben“. */
  nebenPruefen?: ReactNode;
  /** Steht nach dem Pruefen anstelle der Knoepfe. */
  nachPruefen?: ReactNode;
  unten?: ReactNode;
  /** EA4-19: ein Klick hat die Aufgabe geholt. */
  fokus?: boolean | undefined;
}) {
  const frage = useFrageFokus(fokus);
  const kasten = useUrteilFokus(geprueft);
  const etwasDa = (listeVon(antwort, istText) ?? []).some(istGefuellt);
  return (
    <Card className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden py-0">
      {kopf}

      <div className="grid min-h-0 grid-cols-1 max-md:overflow-auto md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-1 md:min-h-0 grid-rows-[auto_auto_auto] border-b p-6 md:grid-rows-[auto_minmax(0,1fr)_auto] md:overflow-auto md:border-r md:border-b-0">
          <div className="mb-4 flex flex-wrap gap-1.5">{marken}</div>
          <p ref={frage} tabIndex={-1} className="scroll-mt-4 max-w-[62ch] text-[1.0625rem] leading-relaxed whitespace-pre-wrap">
            {aufgabe.frage}
          </p>
          <div className="max-w-[56ch] border-t pt-3.5 text-[0.8125rem] leading-relaxed text-muted-foreground">{hinweis}</div>
        </div>

        <div className="flex flex-col gap-4 p-6 md:min-h-0 md:overflow-auto">
          <div ref={kasten} tabIndex={-1} data-teil="antwort" className="flex flex-col gap-4">
            <Generator frage={aufgabe} antwort={antwort} gesperrt={geprueft} aufAntwort={aufAntwort} />
          </div>
          {geprueft ? nachPruefen : (
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled={!etwasDa} onClick={pruefe}>Lösung prüfen</Button>
              <Button variant="secondary" onClick={pruefe}>Aufgeben</Button>
              {nebenPruefen}
            </div>
          )}
          {unten}
        </div>
      </div>
    </Card>
  );
}
