/* ============================================================================
   DER SPICKZETTEL — ABSCHNITTE, EINE SUCHE

   ⛔ Gerechnet und geordnet wird in `kern/spickzettel.ts`; hier wird nur
      gezeichnet. Die Regeln der alten App (`sSpickzettel`) bleiben dieselben:
      **mit Suchtext sind alle Treffer offen, ohne Suchtext nur der erste**, und
      wer nichts findet, bekommt einen Satz statt einer leeren Seite.
   ⚠️ Seit P6 ein `Accordion` statt `<details>`: die Tastatur kann es weiterhin von
      Haus aus, aber den Klappzustand haelt jetzt dieser Schirm (`offen`), nicht der
      Browser. ⛔ Damit haengt der Inhalt eines zugeklappten Abschnitts AUS dem DOM.
   ============================================================================ */
import { useEffect, useMemo, useRef, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { sektionen, gefiltert, bloecke, type Block } from "@/kern/spickzettel";
import { Fliesstext, Texttabelle } from "./Fliesstext";
import { KeinTreffer, ZielFehlt } from "./Nichtgefunden";
import { Suchfeld } from "./Suchfeld";

/* oxlint-disable react/no-array-index-key -- fester Spickzettel-Text, nie umsortiert */
function Bloecke({ liste }: { liste: Block[] }) {
  return (
    <div className="grid gap-2.5 text-[0.875rem] leading-relaxed text-muted-foreground">
      {liste.map((b, i) => {
        if (b.art === "ueberschrift")
          return <h3 key={i} className="pt-1 font-semibold text-foreground"><Fliesstext teile={b.teile} /></h3>;
        if (b.art === "zitat")
          return (
            <blockquote key={i} className="border-l-2 border-primary/60 bg-primary/5 px-3 py-2 text-foreground">
              <Fliesstext teile={b.teile} />
            </blockquote>
          );
        if (b.art === "liste") {
          const Punkte = b.geordnet ? "ol" : "ul";
          return (
            <Punkte key={i} className={b.geordnet ? "ml-5 list-decimal space-y-1" : "ml-5 list-disc space-y-1"}>
              {b.punkte.map((p, j) => <li key={j}><Fliesstext teile={p} /></li>)}
            </Punkte>
          );
        }
        if (b.art === "tabelle") return <Texttabelle key={i} kopf={b.kopf} zeilen={b.zeilen} />;
        return <p key={i}><Fliesstext teile={b.teile} /></p>;
      })}
    </div>
  );
}
/* oxlint-enable react/no-array-index-key */

/** `ziel` (SN1, Adresse `#spickzettel=<Titel>`): dieser Abschnitt ist offen, im Bild und hat den Fokus. */
export function Spickzettel({ ziel = null }: { ziel?: string | null }) {
  const alle = useMemo(() => sektionen(), []);
  const zielDa = ziel !== null && alle.some((s) => s.titel === ziel);
  const zielRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    zielRef.current?.scrollIntoView?.({ block: "start" });
    zielRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, []);
  const [suche, setSuche] = useState("");
  const treffer = useMemo(() => gefiltert(alle, suche), [alle, suche]);
  /* Die Regel der alten App: mit Suchtext alle Treffer offen, ohne nur der erste.
     ⛔ Nicht im Render erzwingen, sonst liesse sich waehrend einer Suche keiner
     mehr zuklappen - das ging mit `<details>`. Gesetzt wird beim Tippen. */
  const [offen, setOffen] = useState<string[]>(() => (zielDa ? [ziel] : alle.length ? [alle[0]!.titel] : []));

  function sucheAendern(wert: string) {
    setSuche(wert);
    const t = gefiltert(alle, wert);
    setOffen(wert.trim() !== "" ? t.map((s) => s.titel) : t.length ? [t[0]!.titel] : []);
  }

  return (
    <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-3 px-6 pt-3.5 pb-6">
      <Suchfeld wert={suche} setze={sucheAendern} name="Im Spickzettel suchen" platzhalter="Suchen — Formel, Begriff, Modul …" />

      <div className="min-h-0 overflow-y-auto">
        {ziel !== null && !zielDa && (
          <ZielFehlt className="mb-2.5">Den Abschnitt „{ziel}“ gibt es nicht.</ZielFehlt>
        )}
        {treffer.length === 0 ? (
          <KeinTreffer>Dazu steht nichts im Spickzettel.</KeinTreffer>
        ) : (
          <Accordion type="multiple" className="grid gap-2.5"
                     value={offen} onValueChange={setOffen}>
            {treffer.map((s) => (
              /* `key` ist der TITEL, nicht der Index - Identitaet statt Platz.
                 ⚠️ GEMESSEN 15.09.2026, damit hier keine Behauptung steht: eine
                 Sabotage auf `key={i}` bleibt GRUEN, und das ist richtig so: Der
                 Klappzustand liegt in `offen` und haengt am `value`, nicht am `key`. */
              <AccordionItem key={s.titel} value={s.titel} ref={s.titel === ziel ? zielRef : undefined}
                             className="rounded-lg border bg-card px-4 py-1">
                <AccordionTrigger className="font-semibold text-foreground">
                  <span>{s.titel}</span>
                </AccordionTrigger>
                <AccordionContent>
                  <Bloecke liste={bloecke(s.koerper)} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </div>
  );
}
