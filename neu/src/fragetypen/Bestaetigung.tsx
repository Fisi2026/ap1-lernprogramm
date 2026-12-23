/* G0 (16.12.2026, PLAN_IHK_TYPEN 2.2/2.4): DIE BESTAETIGUNG – gemeinsam fuer alle neuen Typen.
   Sichere Elemente stehen fest (F3). Unsichere schlaegt die App nur vor: sie zaehlen erst, wenn der Lerner sie anhakt (F1).
   ⛔ Gebucht wird hier nichts; `fertig` meldet nur, dass der Lerner durch ist (2.7). */
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort, type ElementUrteil, type NeuAntwort, type NeuFrage } from "@/kern/neutypen/vertrag";
import { brauchtBestaetigung, erreicht, zaehlt } from "@/kern/neutypen/vorschlag";
import { punkteText } from "@/lib/punktetext";
import type { EingabeProps } from "./vertrag";

/** Was zu einem Element angezeigt wird. */
export interface ElementText { name: string; loesung: string }

export function Bestaetigung({ urteile, texte, maximum, antwort, aufAntwort, aufgegeben = false, nurAnzeige = false, hoechstens }: {
  urteile: readonly ElementUrteil[];
  /** Name und Musterloesung je Element-`id`. */
  texte: ReadonlyMap<string, ElementText>;
  maximum: number;
  antwort: NeuAntwort;
  aufAntwort: (a: NeuAntwort) => void;
  aufgegeben?: boolean;
  /** Keine Haken und kein Knopf (Karte aus dem Verlauf): dort bucht nichts mehr. */
  nurAnzeige?: boolean;
  /** Punkteliste: so viele Elemente zaehlen hoechstens. */
  hoechstens?: number;
}) {
  const { bestaetigt, fertig } = antwort;
  const unfertig = !aufgegeben && !fertig && brauchtBestaetigung(urteile);
  const offen = unfertig && !nurAnzeige;
  const setze = (neu: Record<string, boolean>) => aufAntwort({ ...antwort, bestaetigt: { ...bestaetigt, ...neu } });
  /* Was der Lerner schon selbst entschieden hat, bleibt. */
  const vorschlaege = () => setze(Object.fromEntries(urteile.flatMap((u) => (u.sicher || Object.hasOwn(bestaetigt, u.id) ? [] : [[u.id, u.vorschlag]]))));

  const punkte = erreicht(urteile, bestaetigt, maximum, hoechstens);
  /* FB1: „Nennen Sie zwei“ ist mit zwei Treffern voll – weitere Loesungen sind dann nicht falsch, sondern auch moeglich. */
  const voll = hoechstens !== undefined && punkte >= maximum - 1e-9;
  return (
    <section aria-label="Bewertung" data-teil="bewertung" tabIndex={-1} className="flex flex-col gap-3 rounded-md border border-input px-4 py-3 text-[0.8125rem]">
      <output className="block font-medium">
        {aufgegeben ? "Aufgegeben – zählt als nicht gelöst."
                    : `${punkteText(punkte)} von ${punkteText(maximum)} Punkten`}
      </output>
      {offen && (
        <p className="text-muted-foreground">
          Vergleiche deine Textantworten mit der Lösung und hake an, was stimmt. Auch sinngemäß
          Richtiges zählt. Die App erkennt nur Wörter, nicht die Bedeutung: Auch ein falscher Satz
          kann einen Vorschlag auslösen. Nicht Angehaktes zählt nicht.
        </p>
      )}
      {unfertig && nurAnzeige && <p className="text-muted-foreground">Die Bewertung wurde nicht abgeschlossen.</p>}
      <ul className="flex flex-col gap-2">
        {urteile.map((u) => (
          <Element key={u.id} u={u} text={texte.get(u.id)} an={zaehlt(u, bestaetigt)} offen={offen} aufgegeben={aufgegeben} unfertig={unfertig} voll={voll}
                   aufHaken={(an) => setze({ [u.id]: an })} />
        ))}
      </ul>
      {offen && (
        <Abschluss urteile={urteile} bestaetigt={bestaetigt} vorschlaege={vorschlaege} abschliessen={() => aufAntwort({ ...antwort, fertig: true })} />
      )}
    </section>
  );
}

/** Vorschlaege uebernehmen und abschliessen. FB1: Ohne erkannten Treffer blieb der Abschluss grau, und nichts sagte, warum. */
function Abschluss({ urteile, bestaetigt, vorschlaege, abschliessen }: {
  urteile: readonly ElementUrteil[]; bestaetigt: NeuAntwort["bestaetigt"]; vorschlaege: () => void; abschliessen: () => void;
}) {
  const nichtsErkannt = urteile.every((u) => u.sicher || !u.vorschlag);
  const keinsText = urteile.some((u) => u.sicher && zaehlt(u, bestaetigt)) ? "Sonst trifft nichts zu" : "Nichts davon trifft zu";
  const text = nichtsErkannt ? keinsText : "Vorschläge übernehmen";
  const entschieden = Object.keys(bestaetigt).length > 0;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {!(nichtsErkannt && entschieden) && <Button type="button" variant="secondary" onClick={vorschlaege}>{text}</Button>}
      {/* Erst nach einer Entscheidung – sonst waere ein Fehlklick eine Null-Punkte-Antwort. */}
      <Button type="button" disabled={!entschieden} onClick={abschliessen}>Bewertung abschließen</Button>
      {!entschieden && (
        <p className="basis-full text-muted-foreground">
          {`Abschließen kannst du, sobald du etwas angehakt oder „${text}“ gewählt hast.`}
        </p>
      )}
    </div>
  );
}

/** Zeichen und Wort zu einem Element, das nicht mehr angehakt werden kann. */
function ergebnisText(an: boolean, wartet: boolean, voll: boolean): [string, string] {
  if (an) return ["✓", "richtig"];
  if (wartet) return ["✗", "nicht bestätigt"];
  return voll ? ["○", "auch möglich"] : ["✗", "nicht richtig"];
}

/** Die Bestaetigung der Typen aus `kern/neutypen/` („neu“ wie in `neuUrteile`): Urteile und Hoechstpunktzahl rechnet sein Bewerter. */
export function NeuBestaetigung({ frage, antwort, aufAntwort, aufgegeben, nurAnzeige, texte }:
  Pick<EingabeProps, "antwort" | "aufAntwort" | "aufgegeben" | "nurAnzeige"> & { frage: NeuFrage; texte: ReadonlyMap<string, ElementText> }) {
  return (
    <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={texte} maximum={neuMaximum(frage)} antwort={leseAntwort(antwort)}
                  aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
  );
}

function Element({ u, text, an, offen, aufgegeben, unfertig, voll, aufHaken }: {
  u: ElementUrteil;
  text: ElementText | undefined;
  an: boolean;
  offen: boolean;
  aufgegeben: boolean;
  /** Die Bestaetigung fehlt noch: ein unsicheres Element ist dann weder richtig noch falsch. */
  unfertig: boolean;
  /** Die Hoechstzahl der Nennungen ist schon erreicht. */
  voll: boolean;
  aufHaken: (an: boolean) => void;
}) {
  const id = useId();
  const name = text?.name ?? u.id;
  const punkte = `(${punkteText(u.punkte)} P.)`;
  const [zeichen, ergebnis] = ergebnisText(an, unfertig && !u.sicher, voll);
  return (
    <li className="flex flex-col gap-0.5">
      {offen && !u.sicher ? (
        <div className="flex items-center gap-2">
          <Checkbox id={id} checked={an} onCheckedChange={(c) => aufHaken(c === true)} />
          <Label htmlFor={id} className="text-[0.8125rem] font-normal">
            {`${name} ${punkte} – ${u.vorschlag ? "Vorschlag: richtig" : "nicht erkannt, prüfe selbst"}`}
          </Label>
        </div>
      ) : (
        <span>{aufgegeben ? `${name} ${punkte}` : `${zeichen} ${name} ${punkte} – ${ergebnis}`}</span>
      )}
      {u.grund && <span className="text-muted-foreground">{u.grund}</span>}
      {text && <span className="text-muted-foreground">{`Lösung: ${text.loesung}`}</span>}
    </li>
  );
}
