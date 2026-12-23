/* Werkzeugschiene links. SIEBZEHN Bereiche (A67: dazu „Kurs“, SN1: „Suche“, KS5: „Kurzseiten“) (sechzehn ab dem Tag nach der Klausur, K3-E41): die Startseite oben (seit N22), sechs im nächsten Block
   (seit N21 mit „Tagesserie", seit N28 mit „Klausurvorbereitung"), ein Block zu drei, einer zu sechs, dazu Einstellungen unten (nachgezaehlt 17.09.2026 am Typ `Bereich`).
   Symbole aus lucide-react — gezeichnete SVG in einheitlicher Strichstaerke, keine Emoji. */
import { BookOpenCheck, Settings } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

/* N22: die Liste der Bereiche steht in kern/route.ts (dort hängen die Adressen dran).
   Nicht in der Schiene: `meldungen` (über die Einstellungen) und `frage` (über eine Kennung). */
import type { Bereich } from "@/kern/route";
export type { Bereich };
import { useState } from "react";
import { BLOECKE, ohneKlausurJetzt } from "@/huelle/bereiche";

/* N32: ausserhalb von Schiene() - innerhalb entstand bei jedem Zeichnen ein NEUER Komponententyp,
   React baute alle Knoepfe samt Tooltip jedes Mal neu auf (oxlint static-components). */
function Knopf({ id, name, Symbol, aktiv, aufBereich }: {
  id: Bereich; name: string; Symbol: typeof BookOpenCheck;
  aktiv: Bereich; aufBereich: (b: Bereich) => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {/* ⚠️ N25b-Nachtrag 22.09.2026: der Knopf war bis hierher roh, allein weil die Huelle
            noch umgebaut werden sollte - ein Grund mit Verfallsdatum, kein sachlicher. Er ist
            jetzt ein `Button`; die Sidebar-Farben und die Breite (40 px, damit 14 Knoepfe in die
            56-px-Schiene passen) stehen als Ueberschreibung daneben. Rolle, Name und
            `aria-current` bleiben unveraendert - daran haengen Tests und der Schnappschuss. */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => aufBereich(id)}
          aria-current={aktiv === id ? "page" : undefined}
          aria-label={name}
          className={cn(
            "h-9 w-10 text-muted-foreground",
            "hover:bg-sidebar-accent hover:text-sidebar-foreground",
            aktiv === id && "bg-sidebar-accent text-sidebar-foreground",
          )}
        >
          <Symbol className="size-[18px]" strokeWidth={1.75} aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right">{name}</TooltipContent>
    </Tooltip>
  );
}

export function Schiene({
  aktiv, aufBereich,
}: {
  aktiv: Bereich;
  aufBereich: (b: Bereich) => void;
}) {
  const [ohneKlausur] = useState(ohneKlausurJetzt);
  return (
    <nav
      aria-label="Bereiche"
      /* Proben 18.12.2026 (Nutzer-Entscheid „Schiene scrollbar"): bei 844×390 (Handy quer) lagen 6 von 14 Knöpfen
         unter dem Rand, bei 1024×600 „Einstellungen" – jetzt rollt die Schiene senkrecht, Kinder schrumpfen nicht. */
      className="flex h-screen w-14 flex-col items-center gap-0.5 overflow-x-hidden overflow-y-auto border-r bg-sidebar py-3 [scrollbar-width:none] *:shrink-0"
    >
      <div className="mb-4 grid size-8 place-items-center rounded-md bg-primary text-sm font-bold tracking-tight text-primary-foreground">
        A1
      </div>
      {/* K3-E41: nach der Klausur fehlt der Bereich Klausurvorbereitung (die Fragen bleiben im Pool). */}
      {BLOECKE.map((b) => (ohneKlausur ? b.filter((k) => k.id !== "unterricht") : b)).map((block, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- feste Bloecke der Schiene
        <div key={i} className="flex flex-col items-center gap-0.5">
          {i > 0 && <div className="my-1.5 h-px w-6 bg-sidebar-border" />}
          {block.map((e) => <Knopf key={e.id} {...e} aktiv={aktiv} aufBereich={aufBereich} />)}
        </div>
      ))}
      <div className="mt-auto">
        <Knopf id="einst" name="Einstellungen" Symbol={Settings} aktiv={aktiv} aufBereich={aufBereich} />
      </div>
    </nav>
  );
}
