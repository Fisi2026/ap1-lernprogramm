// @vitest-environment jsdom
/* Die sieben neuen Typen laden ihre Eingabe erst bei Bedarf – die richtige, und ohne sie danach neu einzuhaengen. */
import { afterEach, describe, expect, it } from "vitest";
import { createElement, useState, type ComponentType } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { SimKarte } from "@/daten/typen";
import { neuLoesung } from "@/kern/neutypen/register";
import CODE from "../../../tools/batches/neu_code.json";
import DIAGRAMM from "../../../tools/batches/neu_diagramm.json";
import FELDER from "../../../tools/batches/neu_felder.json";
import GANTT from "../../../tools/batches/neu_gantt.json";
import NETZPLAN from "../../../tools/batches/neu_netzplan.json";
import RECHENWEG from "../../../tools/batches/neu_rechenweg.json";
import STRUKTOGRAMM from "../../../tools/batches/neu_struktogramm.json";
import { faulEingabe } from "./fauleingabe";
import { eingabeFuer } from "./register";
import { Code } from "./Code";
import { Diagramm } from "./Diagramm";
import { Felder } from "./Felder";
import { GanttEingabe } from "./GanttEingabe";
import { NetzplanEingabe } from "./NetzplanEingabe";
import { Rechenweg } from "./Rechenweg";
import { Struktogramm } from "./Struktogramm";

const FAELLE: Array<[Record<string, unknown>, ComponentType<never>]> = [
  [CODE[0]!, Code], [DIAGRAMM[0]!, Diagramm], [FELDER[0]!, Felder], [GANTT[0]!, GanttEingabe],
  [NETZPLAN[0]!, NetzplanEingabe], [RECHENWEG[0]!, Rechenweg], [STRUKTOGRAMM[0]!, Struktogramm],
];
/** Ohne erzeugte Kennungen (`useId`), die je Zeichnung anders sind. */
const ohneKennung = (html: string) => html.replace(/_r_[0-9a-z]+_/g, "_");
afterEach(cleanup);

describe("Eingaben bei Bedarf", () => {
  for (const [frage, Komponente] of FAELLE) it(`${String(frage.typ)} zeichnet seine eigene Eingabe`, async () => {
    const props = { frage, antwort: { werte: neuLoesung(frage).werte }, gesperrt: false, aufAntwort: () => {} } as never;
    const soll = ohneKennung(render(createElement(Komponente, props)).container.innerHTML);
    cleanup();
    const { container } = render(createElement(eingabeFuer(frage as unknown as SimKarte) as ComponentType<never>, props));
    await expect.poll(() => ohneKennung(container.innerHTML), { timeout: 15000 }).toBe(soll);
  }, 20000);
  it("nach dem Laden bleibt die Eingabe eingehaengt: Fokus und Text halten beim Tippen", async () => {
    const Feld = ({ aufText }: { aufText: (t: string) => void }) => createElement("input", { "aria-label": "Feld", onChange: (e) => aufText((e.target as HTMLInputElement).value) });
    const Faul = faulEingabe(() => Promise.resolve(Feld));
    const Karte = () => { const [t, setze] = useState(""); return createElement("div", null, createElement(Faul, { aufText: setze }), createElement("output", null, t)); };
    render(createElement(Karte));
    expect(screen.getByText(/Wird geladen/)).toBeTruthy();
    const feld = await screen.findByLabelText("Feld");
    await userEvent.setup({ delay: null }).type(feld, "abc");
    expect(screen.getByLabelText("Feld")).toBe(feld);
    expect(screen.getByRole("status").textContent).toBe("abc");
  });
});
