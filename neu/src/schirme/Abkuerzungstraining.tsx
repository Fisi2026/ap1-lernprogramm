/* UE2 (22.12.2026): Abkürzungen trainieren – Reiter im Glossar, hinter demselben Tor wie die Abkürzungsliste.
   Gerechnet und gebucht wird in `kern/abktraining.ts`.
   ⛔ `unklar` heisst nie „falsch“: die App zeigt die Lösung daneben und der Lerner urteilt selbst. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { StandHaken } from "@/huelle/useLernstand";
import { abkRunde, bucheAbk, pruefeLangform, type AbkAufgabe } from "@/kern/abktraining";
import type { Abkuerzung } from "@/kern/glossar";

export function Abkuerzungstraining({ lernstand, liste }: { lernstand: StandHaken; liste: readonly Abkuerzung[] }) {
  const neu = () => ({ aufgaben: abkRunde(lernstand.stand, liste), pos: 0, richtig: 0 });
  const [runde, setRunde] = useState(0);
  const [lauf, setLauf] = useState(neu);
  const aufgabe = lauf.aufgaben[lauf.pos];
  const n = lauf.aufgaben.length;
  if (!aufgabe) {
    return (
      <Card className="items-start gap-3 p-5" data-teil="abk-ergebnis">
        <output className="text-[0.9375rem]">Fertig – {lauf.richtig} von {n} Abkürzungen gewusst.</output>
        <p className="text-[0.8125rem] text-muted-foreground">Was nicht saß, kommt in den nächsten Runden öfter.</p>
        <FokusKnopf onClick={() => { setLauf(neu()); setRunde(runde + 1); }}>Noch eine Runde</FokusKnopf>
      </Card>
    );
  }
  return (
    <Card className="gap-4 p-5" data-teil="abk-training">
      <p className="text-[0.8125rem] text-muted-foreground tabular-nums">
        Abkürzung {lauf.pos + 1} von {n} · bisher {lauf.richtig} gewusst
      </p>
      <Aufgabe key={lauf.pos} aufgabe={aufgabe} fokus={lauf.pos > 0 || runde > 0}
               buche={(richtig) => {
                 lernstand.aendere((s) => bucheAbk(s, aufgabe.eintrag.kurz, richtig));
                 setLauf((l) => ({ ...l, richtig: l.richtig + (richtig ? 1 : 0) }));
               }}
               weiter={() => setLauf((l) => ({ ...l, pos: l.pos + 1 }))}
               letzte={lauf.pos + 1 === n} />
      <p className="text-[0.8125rem] text-muted-foreground">
        Zählt für dein Tagesziel, aber nicht für die Trefferquote. Ins Fehler-Deck kommt hier nichts.
      </p>
    </Card>
  );
}

type Stufe = "offen" | "unklar" | "richtig" | "falsch";

function Aufgabe({ aufgabe, fokus, buche, weiter, letzte }: {
  aufgabe: AbkAufgabe; fokus: boolean; buche: (richtig: boolean) => void; weiter: () => void; letzte: boolean;
}) {
  const [stufe, setStufe] = useState<Stufe>("offen");
  const [gewaehlt, setGewaehlt] = useState("");
  const a = aufgabe.eintrag;
  function urteile(richtig: boolean) {
    setStufe(richtig ? "richtig" : "falsch");
    buche(richtig);
  }
  return (
    <>
      {aufgabe.art === "lang" ? (
        <Langform a={a} stufe={stufe} fokus={fokus}
                  pruefe={(text) => {
                    const u = pruefeLangform(a, text);
                    if (u === "richtig") urteile(true);
                    else setStufe("unklar");   // auch `leer` („???“): sonst täte der Klick nichts (CR3)
                  }}
                  passe={() => urteile(false)} />
      ) : (
        <>
          <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed">{a.def}</p>
          <fieldset aria-label="Welche Abkürzung ist gemeint?" className="m-0 grid min-w-0 max-w-md grid-cols-2 gap-2 border-0 p-0">
            {aufgabe.optionen.map((o, i) => (
              <Wahl key={o} erste={fokus && i === 0} gesperrt={stufe !== "offen"} gewaehlt={gewaehlt === o}
                    onClick={() => { setGewaehlt(o); urteile(o === a.kurz); }}>
                {o}
              </Wahl>
            ))}
          </fieldset>
        </>
      )}
      <output className="grid gap-3">
        {stufe !== "offen" && (
          <>
            <span className="text-[0.875rem] font-medium">{rueckmeldung(stufe, gewaehlt)}</span>
            <Loesung a={a} />
          </>
        )}
      </output>
      {stufe === "unklar" && <Selbsturteil urteile={urteile} />}
      {(stufe === "richtig" || stufe === "falsch") && (
        <div><FokusKnopf onClick={weiter}>{letzte ? "Runde abschließen" : "Nächste Abkürzung"}</FokusKnopf></div>
      )}
    </>
  );
}

/** Der Satz zum Ergebnis; `gewaehlt` ist leer, wenn die Langform gefragt war. */
function rueckmeldung(stufe: Stufe, gewaehlt: string): string {
  if (stufe === "richtig") return "Richtig.";
  if (stufe === "falsch") return gewaehlt ? `Nicht richtig, du hast ${gewaehlt} gewählt.` : "Noch nicht gewusst.";
  return "Das steht so nicht im Lexikon. Vergleiche selbst: Meint deine Antwort dasselbe?";
}

function Selbsturteil({ urteile }: { urteile: (richtig: boolean) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {/* Kein Fokus hierher: ein zweites Enter bestätigte sonst, bevor die Lösung gelesen ist. */}
      <Button onClick={() => urteile(true)}>Ja, dasselbe</Button>
      <Button variant="secondary" onClick={() => urteile(false)}>Nein, etwas anderes</Button>
    </div>
  );
}

function Langform({ a, stufe, fokus, pruefe, passe }: {
  a: Abkuerzung; stufe: Stufe; fokus: boolean; pruefe: (text: string) => void; passe: () => void;
}) {
  const [text, setText] = useState("");
  const feld = useRef<HTMLInputElement>(null);
  useEffect(() => { if (fokus) feld.current?.focus(); }, [fokus]);
  return (
    <form className="grid max-w-md gap-3" onSubmit={(e) => { e.preventDefault(); if (stufe === "offen") pruefe(text); }}>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[1.25rem] font-medium">{a.kurz}</span>
        <Badge variant="secondary" className="font-normal">{a.kat}</Badge>
      </div>
      <Label htmlFor="abk-langform">Wofür steht die Abkürzung?</Label>
      <Input id="abk-langform" ref={feld} value={text} readOnly={stufe !== "offen"} autoComplete="off" spellCheck={false}
             onChange={(e) => setText(e.target.value)} />
      {stufe === "offen" && (
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={text.trim() === ""}>Prüfen</Button>
          <Button type="button" variant="secondary" onClick={passe}>Weiß ich nicht</Button>
        </div>
      )}
    </form>
  );
}

function Loesung({ a }: { a: Abkuerzung }) {
  return (
    <span className="block rounded-lg border px-4 py-3">
      <span className="block text-[0.9375rem]"><span className="font-mono font-medium">{a.kurz}</span> – {a.lang}</span>
      <span className="mt-1 block max-w-[70ch] text-[0.8125rem] leading-relaxed text-muted-foreground">{a.def}</span>
    </span>
  );
}

function Wahl({ erste, gesperrt, gewaehlt, onClick, children }: {
  erste: boolean; gesperrt: boolean; gewaehlt: boolean; onClick: () => void; children: ReactNode;
}) {
  const knopf = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (erste) knopf.current?.focus(); }, [erste]);
  return (
    <Button ref={knopf} type="button" variant={gewaehlt ? "default" : "outline"} aria-pressed={gewaehlt}
            className="font-mono" disabled={gesperrt} onClick={onClick}>
      {children}
    </Button>
  );
}

/** Der naechste Schritt bekommt den Fokus: sonst faellt er auf die Seite zurueck, sobald der alte Knopf verschwindet. */
function FokusKnopf({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  const knopf = useRef<HTMLButtonElement>(null);
  useEffect(() => { knopf.current?.focus(); }, []);
  return <Button ref={knopf} onClick={onClick}>{children}</Button>;
}
