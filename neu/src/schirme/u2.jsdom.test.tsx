// @vitest-environment jsdom
/* U2 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): Prüfung nacharbeiten – nach der Abgabe, nach dem Neuladen und in der Statistik. */
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import type { Lauf } from "@/kern/simablauf";
import { merkeLauf } from "@/kern/simmerker";
import { bestaetigbar, istOffen } from "@/kern/teilpunkte";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";

const HW = FRAGEN.filter((f) => f.typ === "mc" && f.thema === "Hardware-Komponenten").slice(0, 8);
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}");
const kasten = () => document.querySelector<HTMLElement>('[data-teil="nacharbeit"]');

/** Eine abgelaufene Prüfung auswerten: der kürzeste Weg zu einer Abgabe mit bekannten Fragen. */
function gibAb(fragen = HW) {
  merkeLauf({ fragen: fragen as unknown as Lauf["fragen"], antworten: { 0: 1 }, markiert: {}, idx: 0, dauerMin: 20, startTs: Date.now() - 3 * 3600_000, punkte: [25, 25, 25, 25] });
  window.location.hash = "#sim";
  render(<App />);
  fireEvent.click(knopf("Trotzdem auswerten"));
}
function ladeNeu(hash: string) { cleanup(); sessionStorage.clear(); window.location.hash = hash; render(<App />); }

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); window.location.hash = ""; });
afterEach(() => { cleanup(); window.location.hash = ""; });

describe("U2: Prüfung nacharbeiten", () => {
  it("„Üben“ startet eine Runde zum Thema, danach steht die Auswertung wieder da", () => {
    gibAb();
    expect(kasten()!.textContent).toContain("Hardware-Komponenten");
    fireEvent.click(knopf("Üben: Hardware-Komponenten"));
    expect(screen.getByText("Nacharbeit 1 von 5")).toBeTruthy();
    fireEvent.click(knopf("Runde beenden"));
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Ergebnis");
    expect(kasten()).toBeTruthy();
    expect(stand().simHistorie).toHaveLength(1);
  });

  it("„Kurzseite“ öffnet den passenden Abschnitt", () => {
    gibAb();
    fireEvent.click(knopf("Kurzseite: Hardware-Komponenten"));
    expect(decodeURIComponent(window.location.hash)).toBe("#kurz=03/hardware-im-rechner");
  });

  it("nach dem Neuladen lässt sich die Auswertung wieder öffnen, ohne noch einmal zu buchen", () => {
    gibAb();
    ladeNeu("#sim");
    fireEvent.click(knopf("Auswertung öffnen"));
    expect(kasten()).toBeTruthy();
    expect(stand().simHistorie).toHaveLength(1);
  });

  it("in der Statistik ist die letzte Prüfung zugeklappt und zeigt aufgeklappt alle Fragen; „Üben“ führt zurück zur Statistik", () => {
    gibAb();
    ladeNeu("#stat");
    expect(kasten()).toBeNull();
    fireEvent.click(knopf(/Letzte Prüfung nacharbeiten/));
    const karte = within(document.querySelector<HTMLElement>('[data-teil="letzte-pruefung"]')!);
    expect(karte.getAllByRole("button", { name: /Frage \d+ — / })).toHaveLength(8);
    fireEvent.click(knopf("Üben: Hardware-Komponenten"));
    expect(screen.getByText("Nacharbeit 1 von 5")).toBeTruthy();
    fireEvent.click(knopf("Runde beenden"));
    expect(knopf(/Letzte Prüfung nacharbeiten/)).toBeTruthy();
  });

  it("S4 gilt auch nach dem Neuladen: „Wusste ich nicht“ legt eine Karte an, „Wusste ich“ nimmt sie zurück", () => {
    const offene = FRAGEN.find((f) => istOffen(f) && !bestaetigbar(f))!;
    gibAb([HW[0]!, offene, ...HW.slice(1, 7)]);
    const klicke = (n: RegExp) => {
      ladeNeu("#stat");
      fireEvent.click(knopf(/Letzte Prüfung nacharbeiten/));
      fireEvent.click(knopf(/Frage 2 — /));
      fireEvent.click(knopf(n));
    };
    /* N1: leer abgegeben zaehlt sofort 0, die Karte liegt schon da. */
    expect(stand().simHistorie[0].vorlaeufig).toBeUndefined();
    const karte = stand().fehlerDeck[offene.id];
    expect(karte).toBeTruthy();
    klicke(/^Wusste ich nicht/);
    expect(stand().fehlerDeck[offene.id]).toEqual(karte);   // kein zweiter Fehler
    klicke(/^Wusste ich(?! nicht)/);
    expect(stand().fehlerDeck[offene.id]).toBeUndefined();
    klicke(/^Wusste ich nicht/);
    expect(stand().fehlerDeck[offene.id]).toBeTruthy();
  });

  it("ohne eine Prüfung steht in der Statistik nichts davon", () => {
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(leererStand()));
    ladeNeu("#stat");
    expect(screen.queryByText(/Letzte Prüfung nacharbeiten/)).toBeNull();
  });
});
