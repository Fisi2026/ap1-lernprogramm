/* G0 (16.12.2026, PLAN_IHK_TYPEN 2.2/2.4): DIE BESTAETIGUNG – gemeinsam fuer alle neuen Typen.
   Sichere Elemente stehen fest (F3). Unsichere schlaegt die App nur vor: sie zaehlen erst, wenn der Lerner sie anhakt (F1).
   ⛔ Gebucht wird hier nichts; `fertig` meldet nur, dass der Lerner durch ist (2.7). */
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { ElementUrteil, NeuAntwort } from "@/kern/neutypen/vertrag";
import { brauchtBestaetigung, erreicht, zaehlt } from "@/kern/neutypen/vorschlag";

/** Was zu einem Element angezeigt wird. */
export interface ElementText { name: string; loesung: string }

const punkteText = (n: number): string => String(Math.round(n * 100) / 100).replace(".", ",");

export function Bestaetigung({ urteile, texte, maximum, antwort, aufAntwort, aufgegeben = false }: {
  urteile: readonly ElementUrteil[];
  /** Name und Musterloesung je Element-`id`. */
  texte: ReadonlyMap<string, ElementText>;
  maximum: number;
  antwort: NeuAntwort;
  aufAntwort: (a: NeuAntwort) => void;
  aufgegeben?: boolean;
}) {
  const { bestaetigt, fertig } = antwort;
  const offen = !aufgegeben && !fertig && brauchtBestaetigung(urteile);
  const setze = (neu: Record<string, boolean>) => aufAntwort({ ...antwort, bestaetigt: { ...bestaetigt, ...neu } });
  /* Was der Lerner schon selbst entschieden hat, bleibt. */
  const vorschlaege = () => setze(Object.fromEntries(urteile.flatMap((u) => (u.sicher || Object.hasOwn(bestaetigt, u.id) ? [] : [[u.id, u.vorschlag]]))));

  return (
    <section aria-label="Bewertung" className="flex flex-col gap-3 rounded-md border border-input px-4 py-3 text-[0.8125rem]">
      <output className="block font-medium">
        {aufgegeben ? "Aufgegeben – zählt als nicht gelöst."
                    : `${punkteText(erreicht(urteile, bestaetigt, maximum))} von ${punkteText(maximum)} Punkten`}
      </output>
      {offen && (
        <p className="text-muted-foreground">
          Vergleiche deine Textantworten mit der Lösung und hake an, was stimmt. Nicht Angehaktes zählt nicht.
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {urteile.map((u) => (
          <Element key={u.id} u={u} text={texte.get(u.id)} an={zaehlt(u, bestaetigt)} offen={offen} aufgegeben={aufgegeben}
                   aufHaken={(an) => setze({ [u.id]: an })} />
        ))}
      </ul>
      {offen && (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={vorschlaege}>Vorschläge übernehmen</Button>
          {/* Erst nach einer Entscheidung – sonst waere ein Fehlklick eine Null-Punkte-Antwort. */}
          <Button type="button" disabled={Object.keys(bestaetigt).length === 0} onClick={() => aufAntwort({ ...antwort, fertig: true })}>
            Bewertung abschließen
          </Button>
        </div>
      )}
    </section>
  );
}

function Element({ u, text, an, offen, aufgegeben, aufHaken }: {
  u: ElementUrteil;
  text: ElementText | undefined;
  an: boolean;
  offen: boolean;
  aufgegeben: boolean;
  aufHaken: (an: boolean) => void;
}) {
  const id = useId();
  const name = text?.name ?? u.id;
  const punkte = `(${punkteText(u.punkte)} P.)`;
  return (
    <li className="flex flex-col gap-0.5">
      {offen && !u.sicher ? (
        <div className="flex items-center gap-2">
          <Checkbox id={id} checked={an} onCheckedChange={(c) => aufHaken(c === true)} />
          <Label htmlFor={id} className="text-[0.8125rem] font-normal">
            {`${name} ${punkte} – Vorschlag: ${u.vorschlag ? "richtig" : "nicht richtig"}`}
          </Label>
        </div>
      ) : (
        <span>{aufgegeben ? `${name} ${punkte}` : `${an ? "✓" : "✗"} ${name} ${punkte} – ${an ? "richtig" : "nicht richtig"}`}</span>
      )}
      {u.grund && <span className="text-muted-foreground">{u.grund}</span>}
      {text && <span className="text-muted-foreground">{`Lösung: ${text.loesung}`}</span>}
    </li>
  );
}
