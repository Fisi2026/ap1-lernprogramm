// @vitest-environment jsdom
/* Stufe 2 (16.12.2026): `code`, `diagramm` und `struktogramm` zeigen eine Karte aus dem Verlauf nur an – ohne Haken und Knopf. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement, type ComponentType } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { neuUrteile } from "@/kern/neutypen/register";
import { brauchtBestaetigung } from "@/kern/neutypen/vorschlag";
import CODE from "../../../tools/batches/neu_code.json";
import DIAGRAMM from "../../../tools/batches/neu_diagramm.json";
import GANTT from "../../../tools/batches/neu_gantt.json";
import STRUKTOGRAMM from "../../../tools/batches/neu_struktogramm.json";
import { Code } from "./Code";
import { Diagramm } from "./Diagramm";
import { GanttEingabe } from "./GanttEingabe";
import { Struktogramm } from "./Struktogramm";

interface Fall { name: string; Eingabe: ComponentType<never>; frage: Record<string, unknown>; werte: unknown }
const FAELLE: Fall[] = [
  { name: "code", Eingabe: Code, frage: CODE.find((f) => f.sprache === "sql")!, werte: "SELECT irgendwas FROM nirgends LIMIT 3" },
  { name: "diagramm", Eingabe: Diagramm, frage: DIAGRAMM[0]!, werte: { knoten: [{ id: "n1", art: "entitaet", name: "Etwas ganz anderes" }], kanten: [] } },
  { name: "struktogramm", Eingabe: Struktogramm, frage: STRUKTOGRAMM[0]!, werte: { baum: [{ art: "anweisung", text: "frei getippt", zweige: [] }] } },
];
afterEach(cleanup);

describe("nurAnzeige in den Typen der Stufe 2", () => {
  for (const { name, Eingabe, frage, werte } of FAELLE) it(name, () => {
    const antwort = { werte }, aufAntwort = vi.fn();
    expect(brauchtBestaetigung(neuUrteile(frage, antwort))).toBe(true);
    const zeige = (nurAnzeige: boolean) => {
      cleanup();
      render(createElement(Eingabe, { frage, antwort, aufAntwort, gesperrt: true, nurAnzeige } as never));
    };
    const haken = () => screen.getByRole("region", { name: "Bewertung" }).querySelectorAll('[role="checkbox"]').length;
    zeige(false);
    expect(haken()).toBeGreaterThan(0);
    zeige(true);
    expect(haken()).toBe(0);
    expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
    expect(screen.getByText("Die Bewertung wurde nicht abgeschlossen.")).toBeTruthy();
    expect(screen.queryByText(/hake es dort an/)).toBeNull();
    expect(aufAntwort).not.toHaveBeenCalled();
  });
});

/* Der Gantt bewertet alles sicher: es gibt nie etwas zu bestaetigen, also weder Haken noch Knopf noch Hinweis – mit und ohne nurAnzeige gleich. */
describe("nurAnzeige im Gantt", () => {
  it("nichts zu bestaetigen: keine Haken, kein Knopf, kein Hinweis, kein Aufruf", () => {
    const frage = GANTT.find((f) => f.id === "M01-985")!;
    const antwort = { werte: { zeiten: { B: { start: "4", ende: "5" }, C: { start: "5", ende: "9" } }, vorgaenger: { B: ["A"], D: ["B"] } } };
    expect(brauchtBestaetigung(neuUrteile(frage, antwort))).toBe(false);
    for (const nurAnzeige of [false, true]) {
      cleanup();
      const aufAntwort = vi.fn();
      render(createElement(GanttEingabe, { frage, antwort, aufAntwort, gesperrt: true, nurAnzeige } as never));
      const bewertung = screen.getByRole("region", { name: "Bewertung" });
      expect(bewertung.querySelectorAll('[role="checkbox"]').length).toBe(0);
      expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
      expect(screen.queryByRole("button", { name: "Vorschläge übernehmen" })).toBeNull();
      expect(screen.queryByText("Die Bewertung wurde nicht abgeschlossen.")).toBeNull();
      expect(screen.getByRole("status").textContent).toMatch(/Punkten/);
      expect(aufAntwort).not.toHaveBeenCalled();
    }
  });
});
