/* matrix — vier Felder, aufgespannt von zwei Achsen.
   gradeMatrix erwartet {elementIndex: quadrantIndex}.

   ⚠️ Die Reihenfolge der Quadranten ist NICHT beliebig: 0 oben links, 1 oben
      rechts, 2 unten links, 3 unten rechts (zeilenweise). So liest sie die alte
      App (app_loeser.js: ein 2x2-Raster ueber [0,1,2,3]), und nur so passen die
      Achsenbeschriftungen zu den Namen. Deshalb steht die Karte oben als Bild —
      ohne sie waeren die vier Namen eine Liste ohne Bedeutung.
   ⚠️ Eine Frage im Bestand (M05-702) traegt KEINE Achsenbeschriftung. Die Karte
      wird dann ohne Achsen gezeichnet, nicht mit erfundenen. */
import { useId } from "react";
import { cn } from "cn";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { FalschMarke } from "./FalschMarke";
import { Loesungskasten } from "./Loesungskasten";
import type { EingabeProps } from "./vertrag";
import { istZahl, tabelleVon } from "@/kern/pruefe";
import { inReihenfolge } from "@/kern/anzeige";
import { useMischer } from "./mischung";
import { mitStelle } from "./stelle";
import { VolleWahl } from "./VolleWahl";
import { wahlRaster } from "./wahlraster";

/* N25 P3: NativeSelect (Grund wie in Dropdown.tsx). Der Name „Element i“ ist Vertrag.
   Die Klasse sitzt am Rahmen des Bausteins, der Rand am <select> darin. */

interface Element {
  text: string;
  quadrant: number;
}

export function Matrix({ frage, antwort, aufAntwort, gesperrt }: EingabeProps<"matrix">) {
  const quadranten = Array.isArray(frage.quadranten) ? frage.quadranten : [];
  const elemente = (Array.isArray(frage.elemente) ? frage.elemente : []) as Element[];
  const xAchse = typeof frage.xAchse === "string" ? frage.xAchse : "";
  const yAchse = typeof frage.yAchse === "string" ? frage.yAchse : "";
  const stand: Record<number, number> = tabelleVon(antwort, istZahl);   // N38 Q1: vorher behauptet
  /* Zugprobe P1-01 (10.12.2026): die Elemente standen in Pool-Reihenfolge, und die war die Reihenfolge der Felder
     (gemessen: 16 von 25 Fragen aufsteigend, „i-tes Element → i-tes Feld“ traf 78 von 108). Gemischt wird nur die
     Anzeige; Schluessel der Antwort bleibt der Ursprungs-Index des Elements, wie gradeMatrix ihn erwartet.
     Die Felder selbst bleiben fest (Achsen, siehe Kopf). */
  const anzeige = inReihenfolge(elemente, useMischer().reihenfolge(frage.id + ":elemente", elemente.length));

  const setze = (i: number, q: string) => aufAntwort(mitStelle(stand, i, q === "" ? undefined : Number(q)));

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[0.8125rem] text-muted-foreground">
        Ordne jedes Element einem der vier Felder zu.
      </p>

      <Karte quadranten={quadranten} elemente={elemente} stand={stand} xAchse={xAchse} yAchse={yAchse} />

      <Zuordnen quadranten={quadranten} anzeige={anzeige} stand={stand} gesperrt={gesperrt} setze={setze} />

      {gesperrt && (
        <Loesungskasten titel="Richtig wäre">
          <span className="text-foreground">
            {anzeige.map(({ wert: e }) => `${e.text} → ${quadranten[e.quadrant]}`).join(" · ")}
          </span>
        </Loesungskasten>
      )}
    </div>
  );
}

interface FelderProps {
  quadranten: readonly string[];
  elemente: readonly Element[];
  stand: Record<number, number>;
}

/* Die Karte: reine Orientierung, hier wird nichts angeklickt. */
function Karte({ quadranten, elemente, stand, xAchse, yAchse }: FelderProps & { xAchse: string; yAchse: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      {xAchse && (
        <div className="pl-6 text-center text-xs tracking-wider text-muted-foreground uppercase">
          {xAchse}
        </div>
      )}
      <div className="flex items-stretch gap-1.5">
        {yAchse && (
          <div
            className="flex-none self-center text-xs tracking-wider text-muted-foreground uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {yAchse}
          </div>
        )}
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-1.5">
          {quadranten.map((q, qi) => {
            const drin = elemente.filter((_, ei) => stand[ei] === qi);
            return (
              // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
              <div key={qi} className="min-h-20 min-w-0 rounded-md border border-dashed border-input p-2.5">
                <div className="text-xs font-medium tracking-wide wrap-anywhere text-muted-foreground hyphens-auto">
                  {q}
                </div>
                <div className="mt-1.5 flex flex-col gap-1">
                  {drin.map((e) => (
                    <span key={e.text} className="line-clamp-2 wrap-anywhere text-[0.75rem] leading-snug text-foreground">
                      {e.text}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ⚠️ „Element k“ zaehlt die ANZEIGE-Stelle (k), der Wert geht an den Ursprungs-Index (i). */
function Zuordnen({ quadranten, anzeige, stand, gesperrt, setze }:
  Omit<FelderProps, "elemente"> & { anzeige: ReadonlyArray<{ wert: Element; index: number }>; gesperrt: boolean;
                                    setze: (i: number, q: string) => void }) {
  const basis = useId();
  const falsch = (e: Element, i: number) => gesperrt && stand[i] !== e.quadrant;
  const raster = wahlRaster(quadranten), spalte = "px-2.5 sm:col-start-[-2]";
  return (
    <div className="flex flex-col gap-3.5">
      {anzeige.map(({ wert: e, index: i }, k) => (
        <div key={i} className={raster}>
          <span id={`${basis}-${i}`} className="text-[0.875rem] leading-snug">{e.text}</span>
          <NativeSelect
            aria-label={`Element ${k + 1}`}
            aria-describedby={cn(`${basis}-${i}`, falsch(e, i) && `${basis}-${i}-falsch`)}   /* EA4-21: der Name ist Vertrag */
            disabled={gesperrt}
            value={stand[i] === undefined ? "" : String(stand[i])}
            onChange={(ev) => setze(i, ev.target.value)}
            className={cn("w-full", falsch(e, i) && "[&>select]:border-destructive")}
          >
            <NativeSelectOption value="">— wählen —</NativeSelectOption>
            {quadranten.map((q, qi) => (
              // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
              <NativeSelectOption key={qi} value={qi}>{q}</NativeSelectOption>
            ))}
          </NativeSelect>
          <VolleWahl text={quadranten[stand[i] ?? -1]} />
          {falsch(e, i) && <FalschMarke id={`${basis}-${i}-falsch`} className={spalte} />}
        </div>
      ))}
    </div>
  );
}
