/* SN1 (22.12.2026): „Eigene Notiz“ an der Karteikarte, Aufbau wie `Melden.tsx`. Regeln in `kern/notiz.ts`.
   Gespeichert wird beim Verlassen des Felds und beim Wechsel der Karte – nicht je Tastendruck (jedes Schreiben legt den
   ganzen Lernstand neu ab) und ohne eigenen Knopf (vergessen hiesse verloren). */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Textarea } from "@/components/ui/textarea";
import { NOTIZ_LAENGE, notizFuer, setzeNotiz } from "@/kern/notiz";
import type { MerkHaken } from "./Melden";

export function Notiz({ id, merk }: { id: string; merk: MerkHaken }) {
  const { aendere } = merk;
  const gespeichert = notizFuer(merk.stand, id);
  /* Nur was noch nicht gespeichert ist; sonst gilt der Lernstand – auch wenn ihn ein anderer Tab geaendert hat. */
  const [entwurf, setEntwurf] = useState<string | null>(null);
  const text = entwurf ?? gespeichert;
  const [offen, setOffen] = useState(gespeichert !== "");
  const hinweisId = useId();
  /* Dasselbe fuer die Wege ohne neues Zeichnen: Karte weg (kein `blur`), Seite neu geladen, geschlossen oder verdeckt. */
  const ausstehend = useRef<string | null>(null);

  const sichere = useCallback(() => {
    const t = ausstehend.current;
    if (t === null) return;
    ausstehend.current = null;
    aendere((s) => setzeNotiz(s, id, t));
    setEntwurf(null);
  }, [aendere, id]);
  useEffect(() => {
    window.addEventListener("pagehide", sichere);
    document.addEventListener("visibilitychange", sichere);
    return () => {
      window.removeEventListener("pagehide", sichere);
      document.removeEventListener("visibilitychange", sichere);
      sichere();
    };
  }, [sichere]);

  return (
    <Collapsible open={offen} onOpenChange={setOffen}
                 className="group/notiz mt-3 max-w-[56ch] text-[0.8125rem]" data-teil="notiz">
      <CollapsibleTrigger className="inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-sm text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
        <ChevronRight className="size-3.5 transition-transform group-data-[state=open]/notiz:rotate-90" aria-hidden />
        Eigene Notiz
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 flex flex-col gap-2">
        <Textarea aria-label="Eigene Notiz zu dieser Frage" aria-describedby={hinweisId}
                  placeholder="Merkhilfe, Eselsbrücke, offene Frage …" maxLength={NOTIZ_LAENGE} value={text}
                  onChange={(e) => { setEntwurf(e.target.value); ausstehend.current = e.target.value; }}
                  onBlur={sichere} className="min-h-12" />
        <p id={hinweisId} className="min-h-[2lh] text-xs leading-relaxed text-muted-foreground">
          {/* Z5: Platz fuer zwei Zeilen. Wuchs der Text beim Verlassen des Felds, rutschte „Frage melden“ unter dem Finger weg. */}
          {entwurf !== null ? "Wird gespeichert, sobald du das Feld verlässt."
            : gespeichert ? "Gespeichert, nur auf diesem Gerät. Zum Löschen das Feld leeren."
            : "Bleibt nur auf diesem Gerät."}
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
