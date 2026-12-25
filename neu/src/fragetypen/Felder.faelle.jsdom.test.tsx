// @vitest-environment jsdom
/* G0: die Feldertabelle von der leeren Eingabe bis zur abgeschlossenen Bestaetigung – bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { FELDER_STICHPROBE } from "@/testhilfe/neutypen/felder.stichprobe";
import { Felder } from "./Felder";

const FRAGE: FrageVon<"felder"> = {
  id: "M01-999", pruefungsteil: "AP1", modul: "M01", thema: "Test", gebiet: "A1", typ: "felder", schwierigkeit: 1,
  frage: "Fülle aus.", erklaerungKurz: "x", spalten: ["Gerät", "Zweck", "Anzahl", "Nötig"],
  zeilen: [[{ fest: "Drucker" }, { id: "t", art: "text", punkte: 1, begriffe: ["Papier"], muster: "bedruckt Papier" },
    { id: "z", art: "zahl", punkte: 1, loesung: [1.5], einheit: "Std." },
    { id: "w", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 1 }]],
};
let letzte: unknown;
function Stand({ gesperrt, start, aufgegeben = false }: { gesperrt: boolean; start?: unknown; aufgegeben?: boolean }) {
  const [a, setze] = useState<unknown>(start);
  return <Felder frage={FRAGE} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const RICHTIG = { werte: { t: "bedruckt Papier", z: "1,5", w: 1 } };
afterEach(() => { cleanup(); letzte = undefined; });

describe("Felder", () => {
  it("die Bedienung der Stichprobe ergibt die Musterantwort", async () => {
    render(<Stand gesperrt={false} />);
    await FELDER_STICHPROBE.bediene(FRAGE, userEvent.setup({ delay: null }));
    expect(letzte).toEqual(RICHTIG);
    expect(neuGrade(FRAGE, letzte)).toBe(true);
  });
  it("Tab erreicht jedes Feld der Reihe nach; alles wieder geleert meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt={false} />);
    await n.tab(); await n.keyboard("a");
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Anzahl, Zeile 1"));
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Nötig, Zeile 1"));
    expect(letzte).toEqual({ werte: { t: "a" } });
    await n.clear(screen.getByLabelText("Zweck, Zeile 1"));
    expect(letzte).toBeUndefined();
  });
  it("unsicherer Text zaehlt erst nach dem Haken; abschliessen geht erst nach einer Entscheidung", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt start={RICHTIG} />);
    expect(screen.getByRole("status").textContent).toBe("2 von 3 Punkten");
    const ende = screen.getByRole("button", { name: "Bewertung abschließen" });
    expect((ende as HTMLButtonElement).disabled).toBe(true);
    await n.click(screen.getByRole("button", { name: "Zweck, Zeile 1: trifft zu" }));
    expect(screen.getByRole("status").textContent).toBe("3 von 3 Punkten");
    await n.click(screen.getByRole("button", { name: /: trifft nicht zu$/ }));
    expect(screen.getByRole("status").textContent).toBe("2 von 3 Punkten");
    await n.click(ende);
    expect(letzte).toEqual({ ...RICHTIG, bestaetigt: { t: false }, fertig: true });
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByText("Lösung: 1,5 Std.")).toBeTruthy();
  });
  it("nichts erkannt, selbst angehakt: der Haken zaehlt, „Nichts davon“ faellt weg (FB1), der Abschluss ist frei", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt start={{ werte: { ...RICHTIG.werte, t: "druckt" } }} />);
    await n.click(screen.getByRole("checkbox"));
    expect(screen.queryByRole("button", { name: /trifft (nichts )?zu|Vorschläge/ })).toBeNull();
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Bewertung abschließen" }).disabled).toBe(false);
    expect(screen.getByRole("status").textContent).toBe("3 von 3 Punkten");
  });
  it("aufgegeben: Loesung ja, Haken und Punkte nein", () => {
    render(<Stand gesperrt aufgegeben start={RICHTIG} />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("Aufgegeben");
    expect(screen.getByText("Lösung: bedruckt Papier")).toBeTruthy();
  });
});
