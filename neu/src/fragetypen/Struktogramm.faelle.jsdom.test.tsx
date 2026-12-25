// @vitest-environment jsdom
/* T6: das Struktogramm von der Vorgabe bis zur Bestaetigung – bedient ueber Namen und Tastatur, an den Beispielfragen. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { leseSoll } from "@/kern/neutypen/struktogramm_baum";
import { STRUKTOGRAMM_STICHPROBE } from "@/testhilfe/neutypen/struktogramm.stichprobe";
import BATCH from "../../../tools/batches/neu_struktogramm.json";
import { Struktogramm } from "./Struktogramm";

const FRAGEN: Array<FrageVon<"struktogramm">> = JSON.parse(JSON.stringify(BATCH));
const [SUMME] = FRAGEN;
let letzte: unknown;
function Stand({ frage, gesperrt = false, start, aufgegeben = false }: {
  frage: FrageVon<"struktogramm">; gesperrt?: boolean; start?: unknown; aufgegeben?: boolean;
}) {
  const [a, setze] = useState<unknown>(start);
  return <Struktogramm frage={frage} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben}
                       aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const nutzer = () => userEvent.setup({ delay: null });
const fokus = () => document.activeElement?.getAttribute("aria-label");
afterEach(() => { cleanup(); letzte = undefined; });

describe("Struktogramm", () => {
  it.each(FRAGEN)("die Bedienung der Stichprobe ergibt eine volle Antwort ($id)", async (frage) => {
    render(<Stand frage={frage} />);
    await STRUKTOGRAMM_STICHPROBE.bediene(frage, nutzer());
    expect(neuGrade(frage, letzte)).toBe(true);
  }, 20_000);

  it("nur mit der Tastatur: einfuegen, waehlen, verschieben, loeschen – ohne Eigenes wieder undefined", async () => {
    if (!SUMME) throw new Error("Batch leer");
    const n = nutzer();
    render(<Stand frage={SUMME} />);
    expect(screen.getByText(/ältere/)).toBeTruthy();
    screen.getByRole("button", { name: "Einfügen" }).focus();
    await n.keyboard("{Enter}");
    expect(fokus()).toBe("Baustein, Block 2");
    await n.tab();
    expect(fokus()).toBe("Eigener Text, Block 2");
    await n.keyboard("abc");
    await n.tab();
    expect(fokus()).toBe("Block 2 nach oben");
    await n.keyboard("{Enter}");
    expect(screen.getByLabelText<HTMLInputElement>("Eigener Text, Block 1").value).toBe("abc");
    /* Ganz oben ist „hoch“ gesperrt: die Tastatur bleibt am Block, auf „runter“ – und mit ihm wieder unten. */
    expect(fokus()).toBe("Block 1 nach unten");
    await n.keyboard("{Enter}");
    expect(fokus()).toBe("Block 2 nach oben");
    await n.keyboard("{Enter}");
    await n.selectOptions(screen.getByLabelText("Art des neuen Blocks"), "solange");
    await n.click(screen.getByRole("button", { name: "Einfügen" }));
    await n.selectOptions(screen.getByLabelText("Verschieben, Block 1"), "Block 3: Rumpf");
    expect(fokus()).toBe("Verschieben, Block 2.1");
    await n.selectOptions(screen.getByLabelText("Verschieben, Block 2.1"), "Oberste Ebene");
    expect(fokus()).toBe("Verschieben, Block 3");
    screen.getByRole("button", { name: "Block 3 löschen" }).focus();
    await n.keyboard("{Enter}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Einfügen" }));
    await n.click(screen.getByRole("button", { name: "Block 2 löschen" }));
    expect(letzte).toBeUndefined();
    expect(screen.queryByLabelText("Baustein, Block 1")).toBeNull();
  });

  it("in eine Fallauswahl werden Faelle eingefuegt; die Zeichnung zeigt sie", async () => {
    if (!SUMME) throw new Error("Batch leer");
    const n = nutzer();
    render(<Stand frage={SUMME} />);
    await n.selectOptions(screen.getByLabelText("Art des neuen Blocks"), "auswahl");
    await n.click(screen.getByRole("button", { name: "Einfügen" }));
    await n.selectOptions(screen.getByLabelText("Einfügen in"), "Block 2: Fälle");
    expect(screen.getByLabelText<HTMLSelectElement>("Art des neuen Blocks").disabled).toBe(true);
    await n.click(screen.getByRole("button", { name: "Einfügen" }));
    await n.type(screen.getByLabelText("Eigener Text, Block 2.1"), "rot");
    expect(screen.getByRole("figure").textContent).toContain("rot");
  });

  it("freier Text zaehlt erst nach dem Haken; gesperrt gibt es keine Griffe", async () => {
    if (!SUMME) throw new Error("Batch leer");
    const n = nutzer();
    const start = { werte: { baum: [{ art: "anweisung", text: "n einlesen", zweige: [] }] } };
    render(<Stand frage={SUMME} gesperrt start={start} />);
    expect(screen.queryByRole("button", { name: "Einfügen" })).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("0 von 5 Punkten");
    await n.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("status").textContent).toBe("0,5 von 5 Punkten");
    expect(screen.getByText("Lösung: Eingabe n")).toBeTruthy();
  });

  it.each(FRAGEN.slice(1))("die gleichwertige zweite Loesung zaehlt voll ($id)", (frage) => {
    const baum = leseSoll(frage.alternativ?.[0]);
    expect(neuGrade(frage, { werte: { baum } })).toBe(true);
  });

  it("gesperrt: ueberzaehlige Bloecke werden genannt", () => {
    if (!SUMME) throw new Error("Batch leer");
    const block = { art: "anweisung", text: "Eingabe n", zweige: [] };
    render(<Stand frage={SUMME} gesperrt start={{ werte: { baum: [...(leseSoll(SUMME.soll) ?? []), block] } }} />);
    expect(screen.getByRole("status").textContent).toBe("0 von 5 Punkten");
    expect(screen.getAllByRole("button", { name: /: trifft zu$/ }).length).toBeGreaterThan(0);
    expect(screen.getByText(/Überzählige oder falsch eingeordnete Blöcke: 1\./)).toBeTruthy();
  });

  it("aufgegeben ohne Antwort: Vorgabe gezeichnet, Loesung ja, Haken nein", () => {
    if (!SUMME) throw new Error("Batch leer");
    render(<Stand frage={SUMME} gesperrt aufgegeben />);
    expect(screen.getByRole("figure").textContent).toBe("summe := 0");
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("Aufgegeben");
  });
});
