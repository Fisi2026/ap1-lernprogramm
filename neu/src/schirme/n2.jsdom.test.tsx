// @vitest-environment jsdom
/* N2 (Folgeplan, Nutzer-Entscheid 26.12.2026): Melden, Stern und Notiz an den Teilen einer Fallaufgabe, „Üben“ nach der Prüfung springt in den Fall. */
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { fallKarten } from "@/kern/fallueben";
import type { Lauf } from "@/kern/simablauf";
import { merkeLauf } from "@/kern/simmerker";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";

const F = FAELLE[0]!;
const TEIL = `${F.id}-t0`;
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}");
const teil = (n: string) => document.querySelector<HTMLElement>(`[data-teil="${n}"]`);
function start(hash: string, felder: object = {}) {
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), ...felder }));
  window.location.hash = hash;
  render(<App />);
}

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); window.location.hash = "";
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response("{}", { status: 201 }))));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); window.location.hash = ""; });

describe("N2: Stern, Notiz und Melden im Fall", () => {
  it("alle drei stehen an jedem Teil und speichern unter dessen Kennung; das nächste Teil ist noch leer", async () => {
    start("#faelle");
    fireEvent.click(knopf(`Üben: ${F.titel}`));
    fireEvent.click(knopf("Zum gezielten Wiederholen markieren"));
    expect(stand().markiert).toEqual({ [TEIL]: 1 });
    fireEvent.click(knopf("Eigene Notiz"));
    const feld = screen.getByLabelText("Eigene Notiz zu dieser Frage");
    fireEvent.change(feld, { target: { value: "Merksatz" } });
    fireEvent.blur(feld);
    expect(stand().notizen).toEqual({ [TEIL]: "Merksatz" });
    fireEvent.click(knopf("⚑ Frage melden"));
    fireEvent.click(screen.getByRole("radio", { name: "Tippfehler" }));
    fireEvent.click(knopf("Melden"));
    expect(stand().meldungen[TEIL]).toMatchObject({ grund: "Tippfehler", text: "" });
    await waitFor(() => expect(teil("versand")?.textContent).toContain("übermittelt"));
    fireEvent.click(knopf("Aufgeben"));
    fireEvent.click(knopf("Nächster Teil"));
    expect(knopf("Zum gezielten Wiederholen markieren").getAttribute("aria-pressed")).toBe("false");
    expect(stand().statistik).toEqual({});
    expect(stand().fehlerDeck).toEqual({});
  });
});

describe("N2: Markierte Fragen", () => {
  it("zeigt den Teil in Übersicht und Notizen; die Kennung öffnet ihn mit der Ausgangslage, ohne zu buchen", () => {
    start("#markiert", { markiert: { [TEIL]: 1 }, notizen: { [TEIL]: "Merksatz" } });
    expect(teil("markiert-liste")!.textContent).toContain(F.thema);
    expect(teil("notizen")!.textContent).toContain("Merksatz");
    expect(document.body.textContent).not.toContain("Ohne Frage im Bestand");
    fireEvent.click(within(teil("markiert-liste")!).getByRole("button", { name: `Frage ${TEIL} öffnen` }));
    expect(window.location.hash).toBe(`#frage=${TEIL}`);
    expect(document.body.textContent).toContain(F.szenario.slice(0, 60));
    fireEvent.click(knopf("Aufgeben"));
    expect(stand().fallTeile).toEqual({});
  });

  it("„Markierte üben“ bucht einen Teil wie im Fall, nicht in Statistik und Fehler-Deck", () => {
    start("#markiert", { markiert: { [TEIL]: 1 } });
    fireEvent.click(knopf("Markierte üben (1)"));
    expect(document.body.textContent).toContain(F.szenario.slice(0, 60));
    expect(screen.queryByRole("button", { name: /Kann ich schon/ })).toBeNull();
    fireEvent.click(knopf("Aufgeben"));
    expect(stand().fallTeile).toEqual({ [TEIL]: 0 });
    expect(Object.values(stand().dailyCounts)).toEqual([1]);
    expect(stand().statistik).toEqual({});
    expect(stand().fehlerDeck).toEqual({});
    expect(stand().lastShown).toEqual([]);
    fireEvent.click(knopf("Nächste markierte Frage"));
    expect(document.activeElement?.textContent).toContain("Fertig");
  });

  it("eine Kennung, die es nicht gibt, bleibt „ohne Frage“", () => {
    start("#markiert", { markiert: { "FALL-99-t0": 1, [`${F.id}-t99`]: 1 } });
    expect(document.body.textContent).toContain("Noch nichts markiert.");
    expect(document.body.textContent).toContain("FALL-99-t0");
    cleanup();
    start("#frage=FALL-99-t0");
    expect(document.body.textContent).toContain("Diese Frage gibt es nicht (mehr). (FALL-99-t0)");
  });
});

describe("N2: Sprung in den Fall", () => {
  it("„Üben“ nach der Prüfung öffnet genau diesen Fall mit allen Teilen, auch wenn er schon geübt ist", () => {
    const fall = FAELLE[2]!;
    const karten = fallKarten(fall);
    const fragen = [...karten, ...FRAGEN.filter((f) => f.typ === "mc").slice(0, 3)];
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), fallTeile: { [karten[0]!.id]: 1 } }));
    merkeLauf({ fragen: fragen as unknown as Lauf["fragen"], antworten: { [karten.length]: 1 }, markiert: {}, idx: 0, dauerMin: 20, startTs: Date.now() - 3 * 3600_000, punkte: [25, 25, 25, 25] });
    window.location.hash = "#sim";
    render(<App />);
    fireEvent.click(knopf("Trotzdem auswerten"));
    for (const k of screen.queryAllByRole("button", { name: "Wusste ich nicht" })) fireEvent.click(k);
    fireEvent.click(knopf(`Üben: ${fall.titel}`));
    expect(window.location.hash).toBe(`#faelle=${fall.id}`);
    expect(teil("falllauf")!.textContent).toContain(fall.szenario.slice(0, 60));
    expect(screen.getByText(`Teil 1 von ${karten.length}`)).toBeTruthy();
    expect(document.activeElement?.textContent).toBe(fall.titel);
    fireEvent.click(knopf("Zu den Fällen"));
    expect(window.location.hash).toBe("#faelle");
    expect(teil("fallliste")).toBeTruthy();
    expect(document.activeElement?.tagName).toBe("H1");
  });

  it("eine unbekannte Adresse zeigt die Liste und sagt es", () => {
    start("#faelle=FALL-99");
    expect(teil("fallliste")).toBeTruthy();
    expect(screen.getByText("Diese Fallaufgabe gibt es nicht (mehr).")).toBeTruthy();
  });
});
