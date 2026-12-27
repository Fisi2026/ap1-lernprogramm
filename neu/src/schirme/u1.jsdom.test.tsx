// @vitest-environment jsdom
/* U1 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): Fallaufgaben einzeln üben, vom Knopf auf der Startseite bis zum Ergebnis. */
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "@/App";
import { FAELLE } from "@/daten/faelle";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";

const F = FAELLE[0]!;
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}");

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); window.location.hash = ""; });
afterEach(() => { cleanup(); window.location.hash = ""; });

describe("U1: Fallaufgaben", () => {
  it("Startseite, Liste, ein Teil: Ausgangslage steht darüber, „Aufgeben“ zeigt die Lösung und bucht einmal", () => {
    render(<App />);
    fireEvent.click(knopf("Fallaufgabe üben"));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fallaufgaben");
    expect(within(screen.getByRole("list", { name: "Fallaufgaben" })).getAllByRole("listitem")).toHaveLength(FAELLE.length);
    fireEvent.click(knopf(`Üben: ${F.titel}`));
    expect(document.querySelector('[data-teil="falllauf"]')?.textContent).toContain(F.szenario.slice(0, 60));
    expect(screen.getByText("Teil 1 von 5")).toBeTruthy();
    expect(knopf("Nächster Teil").disabled).toBe(true);
    fireEvent.click(knopf("Aufgeben"));
    expect(stand().fallTeile).toEqual({ [`${F.id}-t0`]: 0 });
    expect(Object.values(stand().dailyCounts)).toEqual([1]);
    expect(stand().fehlerDeck).toEqual({});
    expect(stand().statistik).toEqual({});
    fireEvent.click(knopf("Nächster Teil"));
    expect(screen.getByText("Teil 2 von 5")).toBeTruthy();
    fireEvent.click(knopf("Zu den Fällen"));
    expect(document.activeElement?.tagName).toBe("H1");
    expect(screen.getByText("0 von 5 richtig")).toBeTruthy();
  });

  it("„Offene Teile üben“ bringt nur, was fehlt; danach Ergebnis und Wiederholen", () => {
    const teile = Object.fromEntries([1, 2, 3, 4].map((i) => [`${F.id}-t${i}`, 1]));
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), fallTeile: teile }));
    window.location.hash = "#faelle";
    render(<App />);
    expect(screen.getByText("4 von 5 richtig")).toBeTruthy();
    fireEvent.click(knopf(`Offene Teile üben: ${F.titel}`));
    expect(screen.getByText("Teil 1 von 1")).toBeTruthy();
    fireEvent.click(knopf("Aufgeben"));
    fireEvent.click(knopf("Ergebnis"));
    expect(document.activeElement?.textContent).toBe("Fall fertig: 0 von 1 richtig.");
    fireEvent.click(knopf("Falsche Teile wiederholen"));
    expect(document.activeElement?.textContent).toBe(F.titel);   // K2: vorher fiel der Fokus auf den Seitenanfang
    expect(screen.getByText("Teil 1 von 1")).toBeTruthy();
    fireEvent.click(knopf("Zu den Fällen"));
    fireEvent.click(knopf(`Von vorn: ${F.titel}`));
    expect(screen.getByText("Teil 1 von 5")).toBeTruthy();
  });
});
