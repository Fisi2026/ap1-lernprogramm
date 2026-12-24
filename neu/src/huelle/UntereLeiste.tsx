/* A68 (18.12.2026): untere Leiste statt der Schiene unter 768 px (Handy hoch und quer).
   Nutzer-Entscheid: vier Bereiche direkt – Start, Üben, Prüfungssimulation, Statistik –, der fünfte
   Platz „Mehr" öffnet ein Blatt mit allen übrigen Bereichen und den Einstellungen.
   Gemessen vorher (Playwright 390 px): die Schiene nahm 56 px = 14 % der Breite, 14 Knöpfe ohne Beschriftung.
   Die Bereiche stammen aus `BLOECKE` der Schiene – eine Liste für beide. */
import { useRef, useState, type Ref } from "react";
import { Ellipsis, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "cn";
import type { Bereich } from "@/huelle/Schiene";
import { BLOECKE, ohneKlausurJetzt } from "@/huelle/bereiche";

const HAUPT: readonly Bereich[] = ["start", "ueben", "sim", "stat"];

/** Beschriftung unter dem Symbol. ⚠️ Sie IST der zugängliche Name (WCAG 2.5.3 „Label in Name“, axe
    label-content-name-mismatch): der erste Stand hatte „Start“/„Simulation“ sichtbar und „Startseite“/
    „Prüfungssimulation“ als aria-label – axe.js meldete 74 Befunde bei 390 px. */
const KURZ: Partial<Record<Bereich, string>> = { sim: "Simulation" };

type Eintrag = (typeof BLOECKE)[number][number];

function LeistenKnopf({ name, kurz, Symbol, aktiv, onClick, knopfRef, ...rest }: {
  name: string; kurz: string; Symbol: Eintrag["Symbol"]; aktiv: boolean; onClick: () => void; knopfRef?: Ref<HTMLButtonElement>;
  "aria-haspopup"?: "dialog"; "aria-expanded"?: boolean;
}) {
  return (
    <Button ref={knopfRef} type="button" variant="ghost" onClick={onClick} aria-label={name}
            aria-current={aktiv && !rest["aria-haspopup"] ? "page" : undefined} {...rest}
            className={cn("h-14 flex-col gap-0.5 rounded-none px-1 text-[0.6875rem] font-normal text-muted-foreground",
                          "hover:bg-sidebar-accent hover:text-sidebar-foreground",
                          aktiv && "text-sidebar-foreground [&_svg]:text-primary")}>
      <Symbol className="size-5" strokeWidth={1.75} aria-hidden />
      <span aria-hidden className="max-w-full truncate">{kurz}</span>
    </Button>
  );
}

export function UntereLeiste({ aktiv, aufBereich }: { aktiv: Bereich; aufBereich: (b: Bereich) => void }) {
  const [ohneKlausur] = useState(ohneKlausurJetzt);
  const [offen, setOffen] = useState(false);
  /* Proben 18.12.: ohne DialogTrigger fiel der Fokus nach Esc auf <body> – zurück auf „Mehr“. */
  const mehrRef = useRef<HTMLButtonElement>(null);
  /* Nach einem Bereichswechsel gehört der Fokus der Überschrift (N46-19, `useTitelUndFokus`), nicht „Mehr“. */
  const gewechselt = useRef(false);
  const alle = BLOECKE.flat().filter((e) => !(ohneKlausur && e.id === "unterricht"));
  const haupt = HAUPT.map((id) => alle.find((e) => e.id === id)).filter((e): e is Eintrag => !!e);
  /* HA1: „Suche“ zuerst – sie führt in alle übrigen Bereiche und stand in der dritten Zeile (Fund SN1). */
  const uebrig = alle.filter((e) => !HAUPT.includes(e.id));
  const rest = [...uebrig.filter((e) => e.id === "suche"), ...uebrig.filter((e) => e.id !== "suche")];
  const imRest = !HAUPT.includes(aktiv);
  /* EA1: Derselbe Bereich nochmal ist kein Wechsel. Kurs, Kurzseiten und Spickzettel springen dabei selbst an ihr Ziel. */
  const springt = (b: Bereich) => b === "kurs" || b === "kurz" || b === "spickzettel";
  const geh = (b: Bereich) => { gewechselt.current = offen && (b !== aktiv || springt(b)); setOffen(false); aufBereich(b); };
  return (
    <nav aria-label="Bereiche"
         className="grid grid-cols-5 border-t bg-sidebar pb-[env(safe-area-inset-bottom)]">
      {haupt.map((e) => (
        <LeistenKnopf key={e.id} name={KURZ[e.id] ?? e.name} kurz={KURZ[e.id] ?? e.name} Symbol={e.Symbol}
                      aktiv={aktiv === e.id} onClick={() => geh(e.id)} />
      ))}
      <LeistenKnopf name="Mehr Bereiche" kurz="Mehr" Symbol={Ellipsis} aktiv={imRest}
                    aria-haspopup="dialog" aria-expanded={offen} onClick={() => { gewechselt.current = false; setOffen(true); }} knopfRef={mehrRef} />
      <Dialog open={offen} onOpenChange={setOffen}>
        <DialogContent className="top-auto bottom-0 translate-y-0 rounded-b-none sm:max-w-md"
                       onCloseAutoFocus={(e) => {
                         e.preventDefault();
                         if (gewechselt.current) { gewechselt.current = false; return; }
                         mehrRef.current?.focus();
                       }}>
          <DialogHeader>
            <DialogTitle>Mehr Bereiche</DialogTitle>
            <DialogDescription>Alle Bereiche, die nicht in der unteren Leiste stehen.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-1">
            {[...rest, { id: "einst" as Bereich, name: "Einstellungen", Symbol: Settings }].map((e) => (
              <Button key={e.id} type="button" variant="ghost" onClick={() => geh(e.id)}
                      aria-current={aktiv === e.id ? "page" : undefined}
                      className={cn("h-auto flex-col gap-1 py-3 text-[0.75rem] font-normal whitespace-normal text-muted-foreground",
                                    aktiv === e.id && "bg-sidebar-accent text-sidebar-foreground")}>
                <e.Symbol className="size-5" strokeWidth={1.75} aria-hidden />
                <span className="text-center leading-tight">{e.name}</span>
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </nav>
  );
}
