/* T5 (16.12.2026, PLAN_IHK_TYPEN 4.5): der Fragetyp `code` – Code bzw. SQL schreiben, danach bestaetigen.
   Antwort: `{ werte: Text, bestaetigt, fertig }`. Bei Pseudocode steht die Vorgabe aenderbar im Feld.
   Tab rueckt ein; Esc, dann Tab verlaesst das Feld, Umschalt+Tab geht immer zurueck (WCAG 2.1.2). */
import { useId, useRef, type KeyboardEvent } from "react";
import { FieldDescription } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istText } from "@/kern/pruefe";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import type { EingabeProps } from "./vertrag";

const EINZUG = "  ";

const KLAUSEL_NAME: ReadonlyMap<string, string> = new Map([
  ["select", "SELECT"], ["from", "FROM"], ["join", "JOIN"], ["leftJoin", "LEFT JOIN"], ["rightJoin", "RIGHT JOIN"],
  ["fullJoin", "FULL JOIN"], ["where", "WHERE"], ["groupBy", "GROUP BY"], ["having", "HAVING"], ["orderBy", "ORDER BY"],
  ["insertInto", "INSERT INTO"], ["values", "VALUES"], ["update", "UPDATE"], ["set", "SET"], ["deleteFrom", "DELETE FROM"],
]);

/** Name und Musterloesung je Element fuer die Bestaetigung. */
function elementTexte(frage: EingabeProps<"code">["frage"]): ReadonlyMap<string, ElementText> {
  if (frage.sprache === "sql") {
    return new Map((frage.sql?.elemente ?? []).map((e) => {
      const name = KLAUSEL_NAME.get(e.klausel) ?? e.klausel;
      const zwischen = e.klausel === "where" || e.klausel === "having" ? " AND " : ", ";
      return [e.id, { name: name + "-Klausel", loesung: `${name} ${(e.soll[0] ?? []).join(zwischen)}` }];
    }));
  }
  return new Map((frage.zeilen ?? []).map((e, i) => [e.id, { name: `Codezeile ${i + 1}`, loesung: e.soll[0] ?? "" }]));
}

export function Code({ frage, antwort, aufAntwort, gesperrt, aufgegeben, nurAnzeige }: EingabeProps<"code">) {
  const a = leseAntwort(antwort);
  const sql = frage.sprache === "sql";
  /* SQL: die Vorgabe beschreibt die Tabellen und steht darueber. Pseudocode: sie IST der Anfang der Antwort. */
  const start = sql ? "" : (frage.vorgabe ?? "");
  const text = istText(a.werte) ? a.werte : start;
  const melde = (t: string) => aufAntwort(t === start ? undefined : { werte: t });

  return (
    <div className="flex flex-col gap-4">
      {sql && <FieldDescription>SQL kam in den AP1-Prüfungen nur bis 2024 vor – Übung aus älteren Prüfungen.</FieldDescription>}
      {sql && frage.vorgabe && (
        <pre className="rounded-md border border-input px-3 py-2 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap">{frage.vorgabe}</pre>
      )}
      <Codefeld name={sql ? "Deine SQL-Abfrage" : "Dein Code"} text={text} gesperrt={gesperrt} aufText={melde} />
      {gesperrt && (
        <>
          <div className="rounded-md border border-input px-4 py-3">
            <b className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase">Musterlösung</b>
            <pre className="font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap">{frage.musterloesung}</pre>
          </div>
          <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={elementTexte(frage)} maximum={neuMaximum(frage)} antwort={a}
                        aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
        </>
      )}
    </div>
  );
}

/** Mehrzeiliges Feld in Festbreite, in dem Tab einrueckt. */
function Codefeld({ name, text, gesperrt, aufText }: { name: string; text: string; gesperrt: boolean; aufText: (t: string) => void }) {
  const hinweis = useId();
  /* Nach Esc fuehrt der naechste Tab aus dem Feld; jede andere Taste stellt das Einruecken wieder her. */
  const frei = useRef(false);

  function taste(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Escape") { frei.current = true; return; }
    if (e.key !== "Tab") { frei.current = false; return; }
    if (frei.current || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) { frei.current = false; return; }
    e.preventDefault();
    const feld = e.currentTarget;
    feld.setRangeText(EINZUG, feld.selectionStart, feld.selectionEnd, "end");
    aufText(feld.value);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Textarea aria-label={name} aria-describedby={hinweis} disabled={gesperrt} value={text} rows={6}
                autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
                onChange={(e) => aufText(e.target.value)} onKeyDown={taste} onBlur={() => { frei.current = false; }}
                className="min-h-36 px-3 font-mono text-[0.8125rem] leading-relaxed disabled:opacity-80" />
      {!gesperrt && <FieldDescription id={hinweis}>Tab rückt ein. Erst Esc, dann Tab verlässt das Feld.</FieldDescription>}
    </div>
  );
}
