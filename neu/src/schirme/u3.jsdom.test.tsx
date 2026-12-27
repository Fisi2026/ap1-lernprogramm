// @vitest-environment jsdom
/* U3 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): Zeit je Aufgabe – nach der Abgabe und in der Statistik, nie während der Prüfung. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import type { Lauf } from "@/kern/simablauf";
import { merkeLauf } from "@/kern/simmerker";

const HW = FRAGEN.filter((f) => f.typ === "mc" && f.thema === "Hardware-Komponenten").slice(0, 8);
const T0 = new Date(2026, 11, 26, 9).getTime();
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const nach = (sek: number) => act(() => { vi.setSystemTime(T0 + sek * 1000); });
const lauf = (zeit?: Lauf["zeit"]): Lauf => ({
  fragen: HW, antworten: { 0: 1 }, markiert: {}, idx: 0, dauerMin: 20, startTs: T0, punkte: [25, 25, 25, 25], ...(zeit && { zeit }),
});
function oeffne(l: Lauf) {
  merkeLauf(l);
  window.location.hash = "#sim";
  render(<App />);
  fireEvent.click(knopf("Weitermachen"));
}
function gibAb() {
  fireEvent.click(knopf("Abgeben"));
  fireEvent.click(knopf("Jetzt abgeben"));
}
const laengste = () => screen.queryByRole("list", { name: "Fragen, die am längsten gedauert haben" });

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); window.location.hash = "";
  vi.useFakeTimers({ toFake: ["Date"], now: T0 });
});
afterEach(() => { cleanup(); vi.useRealTimers(); window.location.hash = ""; });

describe("U3: Zeit je Aufgabe", () => {
  it("nach der Abgabe stehen Punkte, Minuten und Richtwert da, dazu die längsten Fragen; während der Prüfung nichts davon", () => {
    oeffne(lauf({ seit: T0, ms: {} }));
    nach(90);
    fireEvent.click(knopf("Weiter →"));
    nach(480);
    fireEvent.click(knopf("Weiter →"));
    expect(document.body.textContent).not.toContain("Richtwert");
    nach(490);
    gibAb();
    expect(document.body.textContent).toContain("Zeit: 8 Minuten, Richtwert 20 Minuten");
    expect([...laengste()!.querySelectorAll("li")].map((l) => l.textContent)).toEqual([
      "Frage 2 — Hardware-Komponenten: 6:30 Minuten", "Frage 1 — Hardware-Komponenten: 1:30 Minuten", "Frage 3 — Hardware-Komponenten: 0:10 Minuten",
    ]);
    cleanup(); sessionStorage.clear(); window.location.hash = "#stat";
    render(<App />);
    fireEvent.click(knopf(/Letzte Prüfung nacharbeiten/));
    expect(laengste()!.querySelectorAll("li")).toHaveLength(3);
  });

  it("eine Prüfung aus der Zeit vor der Messung zeigt keine erfundenen Minuten", () => {
    oeffne(lauf());
    nach(90);
    fireEvent.click(knopf("Weiter →"));
    gibAb();
    expect(screen.getByText("Ergebnis je Aufgabe")).toBeTruthy();
    expect(laengste()).toBeNull();
    expect(document.body.textContent).not.toContain("Richtwert");
  });
});
