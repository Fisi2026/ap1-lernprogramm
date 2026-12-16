// @vitest-environment jsdom
/* T2 (16.12.2026): mehrfach, adresse und zeilenFrei in der Feldertabelle – nur mit der Tastatur bedient. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade, neuLoesung } from "@/kern/neutypen/register";
import { FELDER_STICHPROBE } from "@/testhilfe/neutypen/felder.stichprobe";
import { Felder } from "./Felder";

const KOPF = { id: "M01-998", pruefungsteil: "AP1", modul: "M01", thema: "Test", gebiet: "A1", typ: "felder", schwierigkeit: 1, frage: "Fülle aus.", erklaerungKurz: "x" } as const;
const FEST: FrageVon<"felder"> = {
  ...KOPF, spalten: ["Vorgang", "Vorgänger", "Gateway"],
  zeilen: [[{ fest: "C" }, { id: "v", art: "mehrfach", punkte: 1, optionen: ["A", "B", "D"], loesungIndizes: [1, 0] },
    { id: "g", art: "adresse", punkte: 1, format: "ipv4", loesung: ["192.168.1.1"] }]],
};
const FREI: FrageVon<"felder"> = {
  ...KOPF, spalten: ["Dienst", "Port"], zeilenFrei: true, nennungen: 2,
  zeilen: [[{ id: "d1", art: "text", punkte: 1, begriffe: ["HTTPS"], muster: "HTTPS" }, { id: "p1", art: "adresse", punkte: 1, format: "port", loesung: ["443"] }],
    [{ id: "d2", art: "text", punkte: 1, begriffe: ["SSH"], muster: "SSH" }, { id: "p2", art: "adresse", punkte: 1, format: "port", loesung: ["22"] }],
    [{ id: "d3", art: "text", punkte: 1, begriffe: ["DNS"], muster: "DNS" }, { id: "p3", art: "adresse", punkte: 1, format: "port", loesung: ["53"] }]],
};
let letzte: unknown;
function Stand({ frage, gesperrt = false, start }: { frage: FrageVon<"felder">; gesperrt?: boolean; start?: unknown }) {
  const [a, setze] = useState<unknown>(start);
  return <Felder frage={frage} antwort={a} gesperrt={gesperrt} aufgegeben={false} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
afterEach(() => { cleanup(); letzte = undefined; });

describe("Felder T2", () => {
  it.each([["fest", FEST], ["zeilenFrei", FREI]])("Stichprobe %s ergibt die Musterantwort", async (_, frage) => {
    render(<Stand frage={frage} />);
    await FELDER_STICHPROBE.bediene(frage, userEvent.setup({ delay: null }));
    expect(letzte).toEqual(neuLoesung(frage));
    expect(neuGrade(frage, letzte)).toBe(true);
  });
  it("Mehrfach und Adresse mit Tab und Leertaste; Haken wieder weg = Feld leer", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={FEST} />);
    const gruppe = screen.getByRole("group", { name: "Vorgänger, Zeile 1" });
    await n.tab(); expect(document.activeElement).toBe(within(gruppe).getByRole("checkbox", { name: "A" }));
    await n.keyboard(" ");
    await n.tab(); await n.tab(); await n.keyboard(" ");
    expect(letzte).toEqual({ werte: { v: [0, 2] } });
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Gateway, Zeile 1"));
    expect(screen.getByLabelText("Gateway, Zeile 1").getAttribute("placeholder")).toBe("IPv4");
    await n.keyboard("192.168.001.001");
    await n.tab({ shift: true }); await n.keyboard(" ");
    await n.tab({ shift: true }); await n.tab({ shift: true }); await n.keyboard(" ");
    expect(letzte).toEqual({ werte: { g: "192.168.001.001" } });
    expect(neuGrade(FEST, letzte)).toBe(false);
  });
  it("zeilenFrei: zwei leere Zeilen, beliebige Reihenfolge, Tab der Reihe nach; Leeren meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={FREI} />);
    expect(screen.getByText("Fülle 2 Zeilen – die Reihenfolge zählt nicht.")).toBeTruthy();
    expect(screen.queryByLabelText("Dienst, Zeile 3")).toBeNull();
    await n.tab(); await n.keyboard("ssh");
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Port, Zeile 1")); await n.keyboard("22");
    await n.tab(); await n.tab(); await n.keyboard("53");
    expect(letzte).toEqual({ werte: { zeilen: [{ 0: "ssh", 1: "22" }, { 1: "53" }] } });
    await n.clear(screen.getByLabelText("Port, Zeile 2"));
    expect(letzte).toEqual({ werte: { zeilen: [{ 0: "ssh", 1: "22" }] } });
    await n.clear(screen.getByLabelText("Dienst, Zeile 1")); await n.clear(screen.getByLabelText("Port, Zeile 1"));
    expect(letzte).toBeUndefined();
  });
  it("zeilenFrei nach dem Pruefen: Soll-Zeilen mit Bezug auf die eigene Zeile", () => {
    render(<Stand frage={FREI} gesperrt start={{ werte: { zeilen: [{ 0: "DNS", 1: "53" }, {}] } }} />);
    expect(screen.getByRole("status").textContent).toBe("1 von 4 Punkten");
    expect(screen.getAllByText("zu deiner Zeile 1")).toHaveLength(2);
    expect(screen.getByText("Lösung: 443")).toBeTruthy();
    expect(screen.getByLabelText("Dienst, Lösung 3 (1 P.) – Vorschlag: richtig")).toBeTruthy();
    expect(screen.getByText("✗ Dienst, Lösung 1 (1 P.) – nicht richtig")).toBeTruthy();
  });
});
