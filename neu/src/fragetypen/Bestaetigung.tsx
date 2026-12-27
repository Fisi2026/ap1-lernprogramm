/* G0 (16.12.2026, PLAN_IHK_TYPEN 2.2/2.4): DIE BESTAETIGUNG – gemeinsam fuer alle neuen Typen.
   Sichere Elemente stehen fest (F3). Unsichere schlaegt die App nur vor: sie zaehlen erst, wenn der Lerner sie anhakt (F1).
   Z400 (23.12.2026, Nutzer: „eine falsche Antwort darf nicht als richtig zählen“): kein Knopf mehr, der alle Vorschlaege auf einmal
   uebernimmt. Jeder Vorschlag braucht eine eigene Entscheidung, vorher laesst sich nicht abschliessen.
   ⛔ Gebucht wird hier nichts; `fertig` meldet nur, dass der Lerner durch ist (2.7). */
import { useContext, useId, useRef } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort, type ElementUrteil, type NeuAntwort, type NeuFrage } from "@/kern/neutypen/vertrag";
import { brauchtBestaetigung, erreicht, vorlaeufigBestaetigt, zaehlt } from "@/kern/neutypen/vorschlag";
import { punkteText } from "@/lib/punktetext";
import type { EingabeProps } from "./vertrag";
import { VorlaeufigKontext } from "./vorlaeufig";

/** Was zu einem Element angezeigt wird. */
export interface ElementText { name: string; loesung: string }

/** FB1: „Nennen Sie zwei“ ist mit zwei Treffern voll – weitere Loesungen sind dann nicht falsch, sondern auch moeglich. */
const istVoll = (freieWahl: boolean, punkte: number, maximum: number): boolean => freieWahl && punkte >= maximum - 1e-9;

function punktestand(punkte: number, maximum: number, vorlaeufig: boolean): string {
  return `${vorlaeufig ? "Vorläufig " : ""}${punkteText(punkte)} von ${punkteText(maximum)} Punkten`;
}

function Anleitung({ vorlaeufig }: { vorlaeufig: boolean }) {
  return (
    <p className="text-muted-foreground">
      Vergleiche deine Antwort Punkt für Punkt mit der Lösung. Auch sinngemäß Richtiges zählt.
      Die App erkennt nur Wörter, nicht die Bedeutung: Auch ein falscher Satz kann die richtigen
      Wörter enthalten. {vorlaeufig ? "Bis du entscheidest, zählt ein erkannter Punkt vorläufig mit. Danach gilt dein Urteil."
                                     : "Es zählt nur, was du selbst bestätigst."}
    </p>
  );
}

export function Bestaetigung({ urteile, texte, maximum, antwort, aufAntwort, aufgegeben = false, nurAnzeige = false, hoechstens, zeilenFrei = false }: {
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
  /** Der Lerner nennt einige von mehreren moeglichen Zeilen (M06-997). */
  zeilenFrei?: boolean;
}) {
  const abschnitt = useRef<HTMLElement>(null);
  const { bestaetigt, fertig } = antwort;
  const unfertig = !(aufgegeben || fertig) && brauchtBestaetigung(urteile);
  const offen = unfertig && !nurAnzeige;
  const setze = (neu: Record<string, boolean>) => aufAntwort({ ...antwort, bestaetigt: { ...bestaetigt, ...neu } });
  /* Was der Lerner schon selbst entschieden hat, bleibt. */
  const nichts = () => setze(Object.fromEntries(urteile.flatMap((u) => (u.sicher || Object.hasOwn(bestaetigt, u.id) ? [] : [[u.id, false]]))));

  const vorlaeufig = useContext(VorlaeufigKontext) && offen;
  const punkte = erreicht(urteile, vorlaeufig ? vorlaeufigBestaetigt(urteile, bestaetigt) : bestaetigt, maximum, hoechstens);
  const voll = istVoll(hoechstens !== undefined || zeilenFrei, punkte, maximum);
  return (
    <section ref={abschnitt} aria-label="Bewertung" data-teil="bewertung" tabIndex={-1} className="flex flex-col gap-3 rounded-md border border-input px-4 py-3 text-[0.8125rem]">
      <output className="block font-medium">
        {aufgegeben ? "Aufgegeben – zählt als nicht gelöst." : punktestand(punkte, maximum, vorlaeufig)}
      </output>
      {offen && <Anleitung vorlaeufig={vorlaeufig} />}
      {unfertig && nurAnzeige && <p className="text-muted-foreground">Die Bewertung wurde nicht abgeschlossen.</p>}
      <ul className="flex flex-col gap-2">
        {urteile.map((u) => (
          <Element key={u.id} u={u} text={texte.get(u.id)} entschieden={Object.hasOwn(bestaetigt, u.id)} an={zaehlt(u, bestaetigt)} offen={offen} aufgegeben={aufgegeben} unfertig={unfertig} voll={voll}
                   aufHaken={(an) => setze({ [u.id]: an })} />
        ))}
      </ul>
      {offen && (
        <Abschluss urteile={urteile} bestaetigt={bestaetigt} nichts={nichts} abschliessen={() => {
          aufAntwort({ ...antwort, fertig: true });
          abschnitt.current?.focus({ preventScroll: true });   // EA1: der Knopf verschwindet, sonst fiele der Fokus auf die Seite
        }} />
      )}
    </section>
  );
}

/** Abschliessen. FB1: Ohne erkannten Treffer blieb der Abschluss grau, und nichts sagte, warum. */
function Abschluss({ urteile, bestaetigt, nichts, abschliessen }: {
  urteile: readonly ElementUrteil[]; bestaetigt: NeuAntwort["bestaetigt"]; nichts: () => void; abschliessen: () => void;
}) {
  const text = urteile.some((u) => zaehlt(u, bestaetigt)) ? "Sonst trifft nichts zu" : "Nichts davon trifft zu";
  const offen = urteile.filter((u) => !u.sicher && u.vorschlag && !Object.hasOwn(bestaetigt, u.id)).length;
  /* Erst nach einer Entscheidung – sonst waere ein Fehlklick eine Null-Punkte-Antwort. */
  const entschieden = offen === 0 && Object.keys(bestaetigt).length > 0;
  const knopf = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {!entschieden && <Button type="button" variant="secondary" onClick={() => { flushSync(nichts); knopf.current?.focus(); }}>{text}</Button>}
      <Button ref={knopf} type="button" disabled={!entschieden} onClick={abschliessen}>Bewertung abschließen</Button>
      {!entschieden && (
        <p className="basis-full text-muted-foreground">
          {offen > 0
            ? `Entscheide noch bei ${offen === 1 ? "einem Punkt" : `${String(offen)} Punkten`}: trifft zu oder trifft nicht zu.`
            : `Abschließen kannst du, sobald du etwas angehakt oder „${text}“ gewählt hast.`}
        </p>
      )}
    </div>
  );
}

/** Z400: die Entscheidung ueber einen Vorschlag – zwei Knoepfe, damit auch „trifft nicht zu“ ausdruecklich gewaehlt wird. */
function Entscheidung({ name, wahl, aufWahl }: { name: string; wahl: boolean | undefined; aufWahl: (trifftZu: boolean) => void }) {
  return (
    <fieldset aria-label={`${name}: trifft das zu?`} className="my-1 flex flex-wrap gap-2">
      {([[true, "trifft zu"], [false, "trifft nicht zu"]] as const).map(([wert, wort]) => (
        <Button key={wort} type="button" size="sm" variant={wahl === wert ? "default" : "secondary"} aria-pressed={wahl === wert}
                aria-label={`${name}: ${wort}`} onClick={() => aufWahl(wert)}>{wort}</Button>
      ))}
    </fieldset>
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
                  aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} zeilenFrei={(frage as { zeilenFrei?: unknown }).zeilenFrei === true} />
  );
}

function Element({ u, text, an, entschieden, offen, aufgegeben, unfertig, voll, aufHaken }: {
  u: ElementUrteil;
  text: ElementText | undefined;
  an: boolean;
  /** Der Lerner hat ueber dieses Element schon entschieden. */
  entschieden: boolean;
  offen: boolean;
  aufgegeben: boolean;
  /** Die Bestaetigung fehlt noch: ein unsicheres Element ist dann weder richtig noch falsch. */
  unfertig: boolean;
  /** Die Hoechstzahl der Nennungen ist schon erreicht. */
  voll: boolean;
  aufHaken: (an: boolean) => void;
}) {
  const name = text?.name ?? u.id;
  const titel = `${name} (${punkteText(u.punkte)} P.)`;
  const [zeichen, ergebnis] = ergebnisText(an, unfertig && !u.sicher, voll);
  const fragt = offen && !u.sicher;
  return (
    <li className="flex flex-col gap-0.5">
      {fragt ? <OffenerPunkt titel={titel} erkannt={u.vorschlag} an={an} aufHaken={aufHaken} />
             : <span>{aufgegeben ? titel : `${zeichen} ${titel} – ${ergebnis}`}</span>}
      {u.grund && <span className="text-muted-foreground">{u.grund}</span>}
      {text && <span className="text-muted-foreground">{`Lösung: ${text.loesung}`}</span>}
      {fragt && u.vorschlag && <Entscheidung name={name} wahl={entschieden ? an : undefined} aufWahl={aufHaken} />}
    </li>
  );
}

/** Kopf eines Punkts, ueber den der Lerner entscheidet: erkannt → die Knoepfe stehen unter der Loesung, nicht erkannt → ein Haken. */
function OffenerPunkt({ titel, erkannt, an, aufHaken }: { titel: string; erkannt: boolean; an: boolean; aufHaken: (an: boolean) => void }) {
  const id = useId();
  if (erkannt) return <span>{`${titel} – Wörter erkannt, prüfe selbst`}</span>;
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={an} onCheckedChange={(c) => aufHaken(c === true)} />
      <Label htmlFor={id} className="text-[0.8125rem] font-normal">{`${titel} – nicht erkannt, prüfe selbst`}</Label>
    </div>
  );
}
