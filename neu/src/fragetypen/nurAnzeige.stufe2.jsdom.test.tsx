// @vitest-environment jsdom
/* Stufe 2 (16.12.2026): `code`, `diagramm` und `struktogramm` zeigen eine Karte aus dem Verlauf nur an – ohne Haken und Knopf. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement, type ComponentType } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { neuUrteile } from "@/kern/neutypen/register";
import { brauchtBestaetigung } from "@/kern/neutypen/vorschlag";
import CODE from "../../../tools/batches/neu_code.json";
import DIAGRAMM from "../../../tools/batches/neu_diagramm.json";
import STRUKTOGRAMM from "../../../tools/batches/neu_struktogramm.json";
import { Code } from "./Code";
import { Diagramm } from "./Diagramm";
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
