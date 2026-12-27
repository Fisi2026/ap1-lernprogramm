// @vitest-environment jsdom
/* U5 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): eine abgelaufene Pruefung laesst sich noch auswerten, statt verworfen zu sein. */
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { useLernstand } from "@/huelle/useLernstand";
import type { Lauf } from "@/kern/simablauf";
import { merkeLauf, SIM_LAUF_SCHLUESSEL } from "@/kern/simmerker";
import { LS_SCHLUESSEL } from "@/kern/stand";
import { Simulation } from "./Simulation";

const MC = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2").slice(0, 8);
const START = new Date(2026, 11, 25, 9).getTime();
const LAUF: Lauf = { fragen: MC as unknown as Lauf["fragen"], antworten: { 0: 1 }, markiert: {}, idx: 0, dauerMin: 20, startTs: START, punkte: [25, 25, 25, 25] };

function Buehne() { return <><h1 tabIndex={-1}>Titel</h1><Simulation lernstand={useLernstand()} /></>; }
const knopf = (n: string | RegExp) => screen.getByRole("button", { name: n });
const historie = (): { zeitSek: number }[] => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}").simHistorie ?? [];
const kopie = () => sessionStorage.getItem(SIM_LAUF_SCHLUESSEL);

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); vi.useFakeTimers({ now: START, toFake: ["Date"] }); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

/** Oeffnet den Startschirm drei Stunden nach dem Beginn einer Pruefung von 20 Minuten. */
function oeffneDanach(lauf: Lauf = LAUF) {
  merkeLauf(lauf);
  vi.setSystemTime(START + 3 * 3600_000);
  render(<Buehne />);
}

describe("U5: die Zeit der angefangenen Prüfung ist um", () => {
  it("„Trotzdem auswerten“ wertet die Antworten, bucht genau einmal und mit der vollen Prüfungszeit", () => {
    oeffneDanach();
    expect(screen.getByText(/1 von 8 Fragen/)).toBeTruthy();
    expect(historie()).toHaveLength(0);
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Ergebnis");
    expect(screen.queryByText(/automatisch abgegeben/)).toBeNull();
    expect(historie()).toMatchObject([{ zeitSek: 20 * 60 }]);
    expect(kopie()).toBeNull();
    fireEvent.click(knopf("Zurück zum Start"));
    expect(screen.queryByRole("button", { name: "Trotzdem auswerten" })).toBeNull();
    expect(historie()).toHaveLength(1);
  });

  it("„Verwerfen“ fragt nach, bucht nichts und löscht die Kopie erst danach", () => {
    oeffneDanach();
    fireEvent.click(knopf("Verwerfen"));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Abbrechen" }));
    expect(kopie()).not.toBeNull();
    fireEvent.click(knopf("Verwerfen"));
    fireEvent.click(knopf("Prüfung verwerfen"));
    expect(kopie()).toBeNull();
    expect(historie()).toHaveLength(0);
    expect(screen.queryByText(/Zeit deiner angefangenen Prüfung/)).toBeNull();
  });

  it("ohne eine einzige Antwort gibt es nichts auszuwerten, nur den Hinweis", () => {
    oeffneDanach({ ...LAUF, antworten: {} });
    expect(screen.queryByRole("button", { name: "Trotzdem auswerten" })).toBeNull();
    fireEvent.click(knopf("Hinweis schließen"));
    expect(kopie()).toBeNull();
  });

  it("eine neue Prüfung fragt nach, solange die alte noch auswertbar ist", () => {
    oeffneDanach();
    fireEvent.click(knopf("Prüfung starten"));
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(knopf("Abbrechen"));
    expect(knopf("Trotzdem auswerten")).toBeTruthy();
  });

  it("läuft die Zeit ab, während „Weitermachen“ dasteht, bleibt das Auswerten möglich", () => {
    merkeLauf(LAUF);
    render(<Buehne />);
    vi.setSystemTime(START + 3 * 3600_000);
    fireEvent.click(knopf("Weitermachen"));
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(historie()).toHaveLength(1);
  });

  it("läuft die Zeit ab, während „Weitermachen“ dasteht, fragt auch ein neuer Start nach", () => {
    merkeLauf(LAUF);
    render(<Buehne />);
    vi.setSystemTime(START + 3 * 3600_000);
    fireEvent.click(knopf("Prüfung starten"));
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});
