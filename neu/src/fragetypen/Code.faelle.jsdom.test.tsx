// @vitest-environment jsdom
/* T5: das Codefeld – Vorgabe, Tab und Esc, Bedienung der Stichprobe und Bestaetigung, mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { CODE_STICHPROBE } from "@/testhilfe/neutypen/code.stichprobe";
import { Code } from "./Code";

const KOPF = { pruefungsteil: "AP1", modul: "M04", thema: "Test", gebiet: "B1", typ: "code", schwierigkeit: 1, erklaerungKurz: "x" } as const;
const SQL: FrageVon<"code"> = {
  ...KOPF, id: "M04-998", frage: "Frage ab.", sprache: "sql", vorgabe: "Kunde(Name, Ort)", musterloesung: "SELECT Name FROM Kunde",
  sql: { elemente: [{ id: "s", klausel: "select", soll: [["name"]], punkte: 1 }, { id: "f", klausel: "from", soll: [["kunde"]], punkte: 1 }] },
};
const PSEUDO: FrageVon<"code"> = {
  ...KOPF, id: "M04-999", frage: "Korrigiere.", sprache: "pseudocode", vorgabe: "while i < n\nend", musterloesung: "while i <= n\nend",
  zeilen: [{ id: "a", soll: ["while i <= n"], punkte: 1 }],
};
let letzte: unknown;
function Stand({ frage, gesperrt = false, start, aufgegeben = false }: { frage: FrageVon<"code">; gesperrt?: boolean; start?: unknown; aufgegeben?: boolean }) {
  const [a, setze] = useState<unknown>(start);
  return (
    <>
      <Code frage={frage} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} aufAntwort={(x) => { letzte = x; setze(x); }} />
      <button type="button">danach</button>
    </>
  );
}
const nutzer = () => userEvent.setup({ delay: null });
const feld = (name = "Deine SQL-Abfrage") => screen.getByLabelText<HTMLTextAreaElement>(name);
afterEach(() => { cleanup(); letzte = undefined; });

describe("Code", () => {
  it.each([SQL, PSEUDO])("die Bedienung der Stichprobe ergibt die Musterantwort ($sprache)", async (f) => {
    render(<Stand frage={f} />);
    await CODE_STICHPROBE.bediene(f, nutzer());
    expect(letzte).toEqual({ werte: f.musterloesung });
    expect(neuGrade(f, letzte)).toBe(true);
  });
  it("SQL: Feld leer, Tabellen und Hinweis auf aeltere Pruefungen stehen da; geleert meldet undefined", async () => {
    const n = nutzer();
    render(<Stand frage={SQL} />);
    expect(feld().value).toBe("");
    expect(screen.getByText("Kunde(Name, Ort)")).toBeTruthy();
    expect(screen.getByText(/älteren Prüfungen/)).toBeTruthy();
    await n.type(feld(), "x");
    expect(letzte).toEqual({ werte: "x" });
    await n.clear(feld());
    expect(letzte).toBeUndefined();
  });
  it("Pseudocode: die Vorgabe steht im Feld; unveraendert ist sie keine Antwort, geleert bleibt das Feld leer", async () => {
    const n = nutzer();
    render(<Stand frage={PSEUDO} />);
    expect(feld("Dein Code").value).toBe(PSEUDO.vorgabe);
    expect(screen.queryByText(/älteren Prüfungen/)).toBeNull();
    await n.type(feld("Dein Code"), "x");
    await n.keyboard("{Backspace}");
    expect(letzte).toBeUndefined();
    await n.clear(feld("Dein Code"));
    expect(feld("Dein Code").value).toBe("");
    expect(letzte).toEqual({ werte: "" });
  });
  it("Tab rueckt an der Schreibstelle ein; Esc, dann Tab verlaesst das Feld; Umschalt+Tab geht zurueck", async () => {
    const n = nutzer();
    render(<Stand frage={SQL} />);
    await n.tab();
    expect(document.activeElement).toBe(feld());
    await n.keyboard("ab{ArrowLeft}");
    await n.tab();
    await n.keyboard("c");
    expect(feld().value).toBe("a  cb");
    expect(document.activeElement).toBe(feld());
    await n.keyboard("{Escape}");
    await n.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "danach" }));
    await n.tab({ shift: true });
    await n.tab();
    expect(document.activeElement).toBe(feld());
    await n.tab({ shift: true });
    expect(document.activeElement).not.toBe(feld());
  });
  it("nach Esc stellt eine andere Taste das Einruecken wieder her; Umschalt allein nicht", async () => {
    const n = nutzer();
    render(<Stand frage={SQL} />);
    await n.click(feld());
    await n.keyboard("{Escape}a");
    await n.tab();
    expect(document.activeElement).toBe(feld());
    expect(feld().value).toBe("a  ");
  });
  it("geprueft: gesperrt, Musterloesung, Nichttreffer zaehlt erst nach dem Haken", async () => {
    const n = nutzer();
    render(<Stand frage={SQL} gesperrt start={{ werte: "select name from kunde k" }} />);
    expect(feld().disabled).toBe(true);
    expect(screen.getByRole("status").textContent).toBe("1 von 2 Punkten");
    expect(screen.getByText("Lösung: FROM kunde")).toBeTruthy();
    await n.click(screen.getByRole("checkbox", { name: /FROM-Klausel/ }));
    expect(screen.getByRole("status").textContent).toBe("2 von 2 Punkten");
  });
  it("aufgegeben: keine Haken; Pseudocode nennt die Zeile", () => {
    render(<Stand frage={PSEUDO} gesperrt aufgegeben />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByText("Lösung: while i <= n")).toBeTruthy();
    expect(screen.getByText(/Codezeile 1/)).toBeTruthy();
  });
});
