// @vitest-environment jsdom
/* T7: der Gantt von der leeren Eingabe bis zur Bewertung – bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { GANTT_STICHPROBE } from "@/testhilfe/neutypen/gantt.stichprobe";
import { GanttEingabe } from "./GanttEingabe";

const FRAGE: FrageVon<"gantt"> = {
  id: "M01-999", pruefungsteil: "AP1", modul: "M01", thema: "Test", gebiet: "A1", typ: "gantt", schwierigkeit: 1,
  frage: "Plane den Balkenplan.", erklaerungKurz: "x",
  zeitachse: { von: 1, bis: 8, einheit: "Tag" },
  vorgaenge: [{ id: "A", name: "Analyse", dauer: 2, vorgaenger: [] }, { id: "B", dauer: 3, vorgaenger: ["A"] }],
  gegeben: ["A"],
  abfrage: { balken: true, abhaengigkeiten: true },
  gewichte: { balken: 1, abhaengigkeit: 0.5 },
};
let letzte: unknown;
function Stand({ gesperrt, start, aufgegeben = false, nurAnzeige = false, frage = FRAGE }:
  { gesperrt: boolean; start?: unknown; aufgegeben?: boolean; nurAnzeige?: boolean; frage?: FrageVon<"gantt"> }) {
  const [a, setze] = useState<unknown>(start);
  return <GanttEingabe frage={frage} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} nurAnzeige={nurAnzeige} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const RICHTIG = { werte: { zeiten: { B: { start: "3", ende: "5" } }, vorgaenger: { B: ["A"] } } };
const balken = (id: string) => document.querySelector(`rect[data-vorgang="${id}"]`);
afterEach(() => { cleanup(); letzte = undefined; });

describe("GanttEingabe", () => {
  it("die Bedienung der Stichprobe ergibt die Musterantwort", async () => {
    render(<Stand gesperrt={false} />);
    await GANTT_STICHPROBE.bediene(FRAGE, userEvent.setup({ delay: null }));
    expect(letzte).toEqual(RICHTIG);
    expect(neuGrade(FRAGE, letzte)).toBe(true);
  });
  it("Tab erreicht jedes Feld und jeden Haken; die Vorschau folgt; alles geleert meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt={false} />);
    expect(balken("A")).not.toBeNull();   // vorgegeben
    expect(balken("B")).toBeNull();
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Start, Zeile 2"));
    await n.keyboard("3");
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Ende, Zeile 2"));
    await n.keyboard("5");
    expect(balken("B")?.getAttribute("width")).toBe(String(3 * 24 - 2));
    await n.tab();
    const erster = within(screen.getByRole("group", { name: "Vorgänger, Zeile 1" })).getByRole("checkbox", { name: "B" });
    expect(document.activeElement).toBe(erster);
    await n.tab();
    const zweiter = within(screen.getByRole("group", { name: "Vorgänger, Zeile 2" })).getByRole("checkbox", { name: "A Analyse" });
    expect(document.activeElement).toBe(zweiter);
    await n.keyboard(" ");
    expect(letzte).toEqual(RICHTIG);
    await n.keyboard(" ");
    await n.clear(screen.getByLabelText("Start, Zeile 2"));
    await n.clear(screen.getByLabelText("Ende, Zeile 2"));
    expect(letzte).toBeUndefined();
  });
  it("vorgegebene Balken sind keine Eingabe; ohne Abfrage der Abhaengigkeiten stehen die Vorgaenger da", () => {
    render(<Stand gesperrt={false} frage={{ ...FRAGE, abfrage: { balken: true }, gewichte: { balken: 1 } }} />);
    expect(screen.queryByLabelText("Start, Zeile 1")).toBeNull();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByRole("columnheader", { name: "Vorgänger" })).toBeTruthy();
  });
  it("nach dem Pruefen: Punkte, Loesung, alles gesperrt, kein Abschluss noetig", () => {
    render(<Stand gesperrt start={RICHTIG} />);
    expect(screen.getByRole("status").textContent).toBe("1,5 von 1,5 Punkten");
    expect(screen.getByText("Lösung: Tag 3 bis 5")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
    expect((screen.getByLabelText("Start, Zeile 2") as HTMLInputElement).disabled).toBe(true);
  });
  it("von 0: die Spalte Tag 0 steht da, Tag 1 liegt eine Spalte weiter, der Balken liegt auf Tag 1 bis 3", () => {
    const f: FrageVon<"gantt"> = { ...FRAGE, zeitachse: { von: 0, bis: 8, einheit: "Tag" } };
    render(<Stand gesperrt={false} frage={f} />);
    expect(document.querySelectorAll("svg text").length).toBe(9 + 2);   // 9 Tage (0 bis 8) und 2 Zeilennamen
    expect(balken("A")?.getAttribute("x")).toBe(String(40 + 1 * 24 + 1));
    expect(balken("A")?.getAttribute("width")).toBe(String(2 * 24 - 2));
    expect(screen.getByText(/Zeitachse in Tag 0 bis 8/)).toBeTruthy();
  });
  it("Tag 0 eines Lerners wird gezeichnet, ohne dass die Bewertung ihn gelten laesst", () => {
    const f: FrageVon<"gantt"> = { ...FRAGE, zeitachse: { von: 0, bis: 8, einheit: "Tag" } };
    render(<Stand gesperrt start={{ werte: { zeiten: { B: { start: "0", ende: "2" } } } }} frage={f} />);
    expect(balken("B")?.getAttribute("x")).toBe(String(40 + 1));
    expect(screen.getByRole("status").textContent).toBe("0 von 1,5 Punkten");
  });
  it("nur Anzeige und aufgegeben: keine Haken in der Bewertung", () => {
    render(<Stand gesperrt nurAnzeige start={RICHTIG} />);
    expect(screen.queryByRole("button", { name: "Vorschläge übernehmen" })).toBeNull();
    cleanup();
    render(<Stand gesperrt aufgegeben start={RICHTIG} />);
    expect(screen.getByRole("status").textContent).toContain("Aufgegeben");
  });
  it("die Bildunterschrift zaehlt in der Einheit der Achse (Wochen, nicht „Tag 1“)", () => {
    render(<Stand gesperrt start={RICHTIG} frage={{ ...FRAGE, zeitachse: { von: 1, bis: 8, einheit: "Woche" } }} />);
    const alle = [...document.querySelectorAll("figcaption")].map((x) => x.textContent).join(" ");
    expect(alle).toContain("Woche 1 = Projektstart");
    expect(alle).not.toContain("Tag 1");
  });
});
