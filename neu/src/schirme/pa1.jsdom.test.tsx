// @vitest-environment jsdom
/* PA1: die Uebungspruefungen ueber den Schirm – sichtbar, startbar, 90 Minuten, gebucht wie jede Simulation. */
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";
import { SIM_LAUF_SCHLUESSEL } from "@/kern/simmerker";
import { UEBUNGSSAETZE } from "@/kern/uebungssatz";

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); cleanup(); history.replaceState(null, "", "#sim"); });
const gespeichert = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Record<string, unknown>;

describe("Übungsprüfungen in der Prüfungssimulation", () => {
  for (const satz of UEBUNGSSAETZE) {
    it(`${satz.name}: startet mit allen Fragen, festen Punkten und 90 Minuten – auch bei anderer eingestellter Dauer`, async () => {
      localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simDauerMin: 30, simAnzahl: 12 }));
      const nutzer = userEvent.setup({ delay: null });
      render(<App />);
      await nutzer.click(screen.getByRole("button", { name: `${satz.name} starten` }));
      expect(screen.getByLabelText("Restzeit").textContent).toMatch(/^(90:00|89:5\d|1:30:00|1:29:5\d)$/);
      expect(Math.abs(Date.now() - (JSON.parse(sessionStorage.getItem(SIM_LAUF_SCHLUESSEL)!) as { startTs: number }).startTs)).toBeLessThan(60_000);
      expect(screen.getAllByRole("button", { name: /^Frage \d+$/ }).length).toBe(satz.aufgaben.flatMap((a) => a.ids).length);
      for (const a of satz.aufgaben) expect(screen.getByText(`${a.nr}. Aufgabe (${a.punkte} P)`)).toBeTruthy();
      expect(screen.getByText("Fallaufgabe")).toBeTruthy();
      expect(screen.queryByRole("button", { name: /Tipp/ })).toBeNull();
    });
  }

  it("bucht die Abgabe in die Historie, lässt Fragenzahl und Ziehungsgedächtnis aber, wie sie sind", async () => {
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simAnzahl: 24, simUsedIds: ["M01-001"] }));
    const nutzer = userEvent.setup({ delay: null });
    render(<App />);
    await nutzer.click(screen.getByRole("button", { name: "Übungsprüfung 1 starten" }));
    await nutzer.click(screen.getByRole("button", { name: /^Abgeben/ }));
    await nutzer.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    expect(screen.getByText("0 / 100")).toBeTruthy();
    expect(gespeichert()).toMatchObject({ simAnzahl: 24, simUsedIds: ["M01-001"], simHistorie: [{ punkte: 0, gesamt: 100 }] });
    expect(Object.keys(gespeichert().fehlerDeck as object)).toContain("M01-900");
    expect(Object.keys(gespeichert().fehlerDeck as object).filter((id) => id.startsWith("FALL"))).toEqual([]);
  });
});
