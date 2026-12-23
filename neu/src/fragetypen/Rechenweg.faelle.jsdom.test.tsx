// @vitest-environment jsdom
/* T3: der Rechenweg von der leeren Eingabe bis zur abgeschlossenen Bestaetigung – bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { RECHENWEG_STICHPROBE } from "@/testhilfe/neutypen/rechenweg.stichprobe";
import { Rechenweg } from "./Rechenweg";

const FRAGE: FrageVon<"rechenweg"> = {
  id: "M07-999", pruefungsteil: "AP1", modul: "M07", thema: "Test", gebiet: "A1", typ: "rechenweg", schwierigkeit: 1,
  frage: "Rechne.", erklaerungKurz: "x", einheit: "€",
  zwischen: [{ id: "z1", name: "Schulung", wert: 1800, punkte: 1 }, { id: "z2", wert: 5400, punkte: 1, folge: "z1*3" }],
  ergebnis: { id: "e", wert: 10800, punkte: 2, folge: "3600+z2+1800" },
  musterweg: ["6 · 300 € = 1.800 €", "1.800 € · 3 = 5.400 €"],
};
let letzte: unknown;
function Stand({ gesperrt, start, aufgegeben = false }: { gesperrt: boolean; start?: unknown; aufgegeben?: boolean }) {
  const [a, setze] = useState<unknown>(start);
  return <Rechenweg frage={FRAGE} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
afterEach(() => { cleanup(); letzte = undefined; });

describe("Rechenweg", () => {
  it("die Bedienung der Stichprobe ergibt eine volle Antwort", async () => {
    render(<Stand gesperrt={false} />);
    await RECHENWEG_STICHPROBE.bediene(FRAGE, userEvent.setup({ delay: null }));
    expect(letzte).toEqual({ werte: { zeilen: FRAGE.musterweg, ergebnis: "10800 €" } });
    expect(neuGrade(FRAGE, letzte)).toBe(true);
  });
  it("Tastaturweg: Enter beginnt eine Zeile, Tab fuehrt ins Ergebnis; alles geleert meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt={false} />);
    await n.tab();
    expect(document.activeElement).toBe(screen.getByLabelText("Rechenweg"));
    await n.keyboard("1.800{Enter}3 x 1.800 = 5.400");
    await n.tab();
    expect(document.activeElement).toBe(screen.getByLabelText("Ergebnis (in €)"));
    await n.keyboard("10.800");
    expect(letzte).toEqual({ werte: { zeilen: ["1.800", "3 x 1.800 = 5.400"], ergebnis: "10.800" } });
    expect(neuGrade(FRAGE, letzte)).toBe(true);
    await n.clear(screen.getByLabelText("Ergebnis (in €)"));
    await n.clear(screen.getByLabelText("Rechenweg"));
    expect(letzte).toBeUndefined();
  });
  it("nach dem Pruefen: Grund des Folgefehlers, Musterweg, sichere Antwort ohne Haken", () => {
    render(<Stand gesperrt start={{ werte: { zeilen: ["6 · 300 = 1.900", "1.900 · 3 = 5.700"], ergebnis: "11.100" } }} />);
    expect(screen.getByRole("status").textContent).toBe("3 von 4 Punkten");
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByText("Zeile 1: 6 · 300 ergibt 1.800, nicht 1.900.")).toBeTruthy();
    expect(screen.getByText("Folgefehler aus Zeile 1.")).toBeTruthy();
    expect(screen.getByText("Lösung: 10.800 €")).toBeTruthy();
    expect(screen.getByRole("region", { name: "Musterweg" }).textContent).toContain("1.800 € · 3 = 5.400 €");
    expect(screen.getByLabelText("Rechenweg")).toHaveProperty("disabled", true);
  });
  it("nicht nachrechenbare Zeile: Entscheidung per Tastatur, dann abschliessen", async () => {
    const n = userEvent.setup({ delay: null });
    const start = { werte: { zeilen: ["1.800", "Kurs · 3 = 5.400"], ergebnis: "10800" } };
    render(<Stand gesperrt start={start} />);
    expect(screen.getByRole("status").textContent).toBe("3 von 4 Punkten");
    const haken = screen.getByRole("button", { name: /: trifft zu$/ });
    haken.focus();
    await n.keyboard(" ");
    expect(screen.getByRole("status").textContent).toBe("4 von 4 Punkten");
    await n.click(screen.getByRole("button", { name: "Bewertung abschließen" }));
    expect(letzte).toEqual({ ...start, bestaetigt: { z2: true }, fertig: true });
  });
  it("aufgegeben: Loesung ja, Haken nein", () => {
    render(<Stand gesperrt aufgegeben start={{ werte: { zeilen: ["Kurs · 3 = 5.400"], ergebnis: "" } }} />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("Aufgegeben");
  });
});
