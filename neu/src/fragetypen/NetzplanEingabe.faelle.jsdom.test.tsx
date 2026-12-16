// @vitest-environment jsdom
/* T4: der Netzplan von der leeren Eingabe bis zur Bewertung – bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { NETZPLAN_STICHPROBE } from "@/testhilfe/neutypen/netzplan.stichprobe";
import { NetzplanEingabe } from "./NetzplanEingabe";

const FRAGE: FrageVon<"netzplan"> = {
  id: "M01-999", pruefungsteil: "AP1", modul: "M01", thema: "Test", gebiet: "A1", typ: "netzplan", schwierigkeit: 1,
  frage: "Fülle den Netzplan aus.", erklaerungKurz: "x",
  vorgaenge: [{ id: "A", name: "Analyse", dauer: 2, vorgaenger: [] }, { id: "B", dauer: 3, vorgaenger: ["A"] }],
  gegeben: { A: { faz: 0 } },
  abfrage: { felder: ["faz", "fez"], kritischerPfad: true, projektdauer: true },
  gewichte: { vorgangSonst: 1, kritischerPfad: 1, projektdauer: 1 },
};
let letzte: unknown;
function Stand({ gesperrt, start, aufgegeben = false }: { gesperrt: boolean; start?: unknown; aufgegeben?: boolean }) {
  const [a, setze] = useState<unknown>(start);
  return <NetzplanEingabe frage={FRAGE} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const RICHTIG = { werte: { felder: { A: { fez: "2" }, B: { faz: "2", fez: "5" } }, kritischerPfad: ["A", "B"], projektdauer: "5" } };
afterEach(() => { cleanup(); letzte = undefined; });

describe("NetzplanEingabe", () => {
  it("die Bedienung der Stichprobe ergibt die Musterantwort", async () => {
    render(<Stand gesperrt={false} />);
    await NETZPLAN_STICHPROBE.bediene(FRAGE, userEvent.setup({ delay: null }));
    expect(letzte).toEqual(RICHTIG);
    expect(neuGrade(FRAGE, letzte)).toBe(true);
  });
  it("Tab erreicht jedes Feld, jeden Haken und die Dauer; Leertaste hakt an; alles geleert meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt={false} />);
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("FEZ für Vorgang A"));
    await n.keyboard("2");
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("FAZ für Vorgang B"));
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("FEZ für Vorgang B"));
    await n.tab(); expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Vorgang A (Analyse)" }));
    await n.keyboard(" ");
    await n.tab(); expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Vorgang B" }));
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Projektdauer"));
    expect(letzte).toEqual({ werte: { felder: { A: { fez: "2" } }, kritischerPfad: ["A"] } });
    await n.click(screen.getByRole("checkbox", { name: "Vorgang A (Analyse)" }));
    await n.clear(screen.getByLabelText("FEZ für Vorgang A"));
    expect(letzte).toBeUndefined();
  });
  it("vorgegebene Felder sind keine Eingabe; die Vorgaenge stehen als Tabelle da", () => {
    render(<Stand gesperrt={false} />);
    expect(screen.queryByLabelText("FAZ für Vorgang A")).toBeNull();
    expect(screen.getByRole("table")).toBeTruthy();
    expect(screen.getByRole("rowheader", { name: "A – Analyse" })).toBeTruthy();
  });
  it("nach dem Pruefen: alles sicher, Folgefehler mit Grund, kein Haken zu setzen", () => {
    /* A.fez 3 statt 2 → B 3/6 und Dauer 6 folgen daraus. */
    render(<Stand gesperrt start={{ werte: { felder: { A: { fez: "3" }, B: { faz: "3", fez: "6" } }, kritischerPfad: ["A", "B"], projektdauer: "6" } }} />);
    expect(screen.getByRole("status").textContent).toBe("3 von 4 Punkten");
    expect(screen.getAllByText(/Folgefehler/).length).toBe(3);
    expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
    expect(screen.getByText("Lösung: A → B")).toBeTruthy();
    expect((screen.getByLabelText("FEZ für Vorgang A") as HTMLInputElement).disabled).toBe(true);
  });
  it("aufgegeben: Loesung ja, Punkte nein", () => {
    render(<Stand gesperrt aufgegeben start={RICHTIG} />);
    expect(screen.getByRole("status").textContent).toContain("Aufgegeben");
    expect(screen.getAllByText("Lösung: 5").length).toBe(2);   // FEZ B und Projektdauer
  });
});
