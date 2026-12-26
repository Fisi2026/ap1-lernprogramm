// @vitest-environment jsdom
/* N1 (Nutzer-Entscheide 26.12.2026): leere offene Aufgabe zaehlt sofort 0, Wahr/Falsch laesst sich leeren, „nicht beantwortet“ und
   „richtig weitergerechnet“ in der Auswertung, Satz zum Bestehen. Alles nur in der Simulation. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createElement, useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import type { Frage, SimKarte } from "@/daten/typen";
import { Mtf } from "@/fragetypen/Einfach";
import { Kalkulation, Rechenassistent } from "@/fragetypen/Rechnen";
import { Kreuztabelle, Trace } from "@/fragetypen/Tabellen";
import { MischKontext } from "@/fragetypen/mischung";
import { werteAus, type Lauf } from "@/kern/simablauf";
import { merkeLauf } from "@/kern/simmerker";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";
import { leereOffene } from "@/kern/teilpunkte";

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); window.location.hash = ""; });
afterEach(() => { cleanup(); window.location.hash = ""; });

const knopf = (name: string | RegExp) => screen.getByRole("button", { name });
const ohneListe = FRAGEN.find((f) => f.typ === "freitext" && !("punkteliste" in f && f.punkteliste))!;
const nennen = FRAGEN.find((f) => f.typ === "freitext" && f.punkteliste?.nennungen !== undefined)!;
const lauf = (fragen: SimKarte[], antworten: Lauf["antworten"] = {}): Lauf =>
  ({ fragen, antworten, markiert: {}, idx: 0, dauerMin: 20, startTs: Date.now(), punkte: [25, 25, 25, 25] });

describe("leere offene Aufgabe", () => {
  it("leer heisst: kein Zeichen, auch nicht in einem Nennungsfeld", () => {
    for (const a of [undefined, null, {}, { text: "" }, { text: " \n" }, { text: "", nennungen: ["", " "] }]) expect(leereOffene(ohneListe, a), JSON.stringify(a)).toBe(true);
    for (const a of ["x", { text: "x" }, { text: "", nennungen: ["", "x"] }]) expect(leereOffene(ohneListe, a), JSON.stringify(a)).toBe(false);
    expect(leereOffene({ typ: "mc" }, undefined)).toBe(false);
  });
  it("zaehlt sofort 0 und haelt das Ergebnis nicht vorlaeufig; geschriebener Text wartet weiter", () => {
    expect(werteAus(lauf([ohneListe, nennen]), 0)).toMatchObject({ teil: [0, 0], selbst: { 0: 0, 1: 0 } });
    expect(werteAus(lauf([ohneListe, nennen]), 0).erg.vorlaeufig).toBeUndefined();
    const a = werteAus(lauf([ohneListe], { 0: { text: "Ein Satz" } }), 0);
    expect(a.selbst).toEqual({});
    expect(a.erg.vorlaeufig).toBe(true);
  });
  it("in der Auswertung: „nicht beantwortet, 0 Punkte“, Hinweis, Satz zum Bestehen; auf Papier geloest laesst sie sich bewerten", () => {
    const mc = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2").slice(0, 7);
    const l = lauf([...mc, nennen], { 0: 0 });
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(leererStand()));
    merkeLauf({ ...l, startTs: Date.now() - 21 * 60_000 });
    window.location.hash = "#sim";
    render(<App />);
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(document.querySelector('[data-teil="leere-hinweis"]')!.textContent).toContain("Eine offene Aufgabe ist leer und zählt 0 Punkte.");
    expect(document.querySelector('[data-teil="bestehen"]')!.textContent)
      .toBe("Teil 1 musst du nicht einzeln bestehen. Er zählt zu 20 % im Gesamtergebnis, und das muss mindestens ausreichend sein.");
    const klappe = knopf(/Frage 8 — /);
    expect(klappe.textContent).toMatch(/^nicht beantwortet, 0 Punkte/);
    const s = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as { fehlerDeck: Record<string, unknown>; simHistorie: { punkte: number; vorlaeufig?: boolean }[] };
    expect(s().simHistorie[0]!.vorlaeufig).toBeUndefined();
    expect(s().fehlerDeck[nennen.id]).toBeTruthy();
    const vorher = s().simHistorie[0]!.punkte;
    fireEvent.click(klappe);
    fireEvent.click(knopf(/^Wusste ich(?! nicht)/));
    expect(klappe.textContent).toMatch(/^richtig/);
    expect(s().simHistorie[0]!.punkte).toBeGreaterThan(vorher);
    expect(s().fehlerDeck[nennen.id]).toBeUndefined();
    expect(document.querySelector('[data-teil="leere-hinweis"]')).toBeNull();
  });
});

const fest = { reihenfolge: (_: string, n: number) => [...Array(n).keys()] };
const zeige = (Komp: unknown, frage: object, rest: object) =>
  render(createElement(MischKontext.Provider, { value: fest }, createElement(Komp as never, { frage, aufAntwort: () => {}, gesperrt: false, ...rest } as never)));

describe("Wahr/Falsch", () => {
  const frage = { id: "T-MTF", typ: "mtf", aussagen: [{ text: "a", wahr: true }, { text: "b", wahr: false }, { text: "c", wahr: true }] };
  function Halter({ teilpunkte, melde }: { teilpunkte: boolean; melde: (a: unknown) => void }) {
    const [a, setze] = useState<unknown>();
    return <Mtf frage={frage as never} antwort={a} gesperrt={false} teilpunkte={teilpunkte} aufAntwort={(x) => { setze(x); melde(x); }} />;
  }
  it("Simulation: der zweite Klick leert die Wahl, auch mit der Tastatur", async () => {
    const n = userEvent.setup({ delay: null }), melde = vi.fn();
    render(<MischKontext.Provider value={fest}><Halter teilpunkte melde={melde} /></MischKontext.Provider>);
    const wahr = screen.getByRole("radio", { name: "Aussage 1: wahr" });
    await n.click(wahr);
    expect(wahr.getAttribute("aria-checked")).toBe("true");
    await n.click(wahr);
    expect(melde).toHaveBeenLastCalledWith([null, null, null]);
    expect(wahr.getAttribute("aria-checked")).toBe("false");
    await n.keyboard(" ");
    expect(melde).toHaveBeenLastCalledWith([true, null, null]);
    await n.keyboard(" ");
    expect(melde).toHaveBeenLastCalledWith([null, null, null]);
    expect(document.activeElement).toBe(wahr);
  });
  it("Ueben: die Wahl bleibt stehen", async () => {
    const n = userEvent.setup({ delay: null }), melde = vi.fn();
    render(<MischKontext.Provider value={fest}><Halter teilpunkte={false} melde={melde} /></MischKontext.Provider>);
    await n.click(screen.getByRole("radio", { name: "Aussage 1: wahr" }));
    await n.click(screen.getByRole("radio", { name: "Aussage 1: wahr" }));
    expect(melde).toHaveBeenCalledTimes(1);
  });
  it("Auswertung: offen ist als „nicht beantwortet“ kenntlich, falsch bleibt falsch; beim Ueben wie bisher", () => {
    const { container } = zeige(Mtf, frage, { antwort: [true, true, null], gesperrt: true, teilpunkte: true });
    const urteile = () => [...container.querySelectorAll("[data-urteil]")].map((e) => e.getAttribute("data-urteil"));
    expect(urteile()).toEqual(["richtig", "falsch", "offen"]);
    expect(screen.getAllByText("nicht beantwortet, richtig: wahr")).toHaveLength(1);
    cleanup();
    const zwei = zeige(Mtf, frage, { antwort: [true, true, null], gesperrt: true });
    expect([...zwei.container.querySelectorAll("[data-urteil]")].map((e) => e.getAttribute("data-urteil"))).toEqual(["richtig", "falsch", "falsch"]);
  });
});

it("Kreuztabelle: das letzte Kreuz entfernt heisst in der Simulation nicht beantwortet, beim Ueben bleibt es eine leere Tabelle", () => {
  const f = { id: "T", typ: "kreuztabelle", zeilen: ["a"], spalten: ["x", "y"], loesung: [[true, false]] };
  for (const [teilpunkte, soll] of [[true, undefined], [false, [[false, false]]]] as const) {
    const melde = vi.fn();
    zeige(Kreuztabelle, f, { antwort: [[true, false]], teilpunkte, aufAntwort: melde });
    fireEvent.click(screen.getByRole("checkbox", { name: "a — x" }));
    expect(melde).toHaveBeenCalledWith(soll);
    cleanup();
  }
});

describe("„richtig weitergerechnet“ in der Auswertung", () => {
  const folge = () => screen.queryAllByText("richtig weitergerechnet").length;
  const falsch = () => document.querySelectorAll('[data-teil="falsch"]').length;
  it("Kalkulation: nur der erste Fehler ist rot, beim Ueben alle", () => {
    const f = FRAGEN.find((x) => x.id === "M02-922")! as Frage & { zeilen: { loesung?: string[] }[][] };
    const zellen = f.zeilen.flatMap((row, r) => row.flatMap((z, c) => (z.loesung ? [`${r},${c}`] : [])));
    const antwort = Object.fromEntries(zellen.map((k, i) => [k, ["200", "1.800", "36", "1.764", "1.848"][i]]));
    zeige(Kalkulation, f, { antwort, gesperrt: true, teilpunkte: true });
    expect([folge(), falsch()]).toEqual([4, 1]);
    const feld = document.getElementById(screen.getAllByText("richtig weitergerechnet")[0]!.id)!;
    expect(document.querySelector(`[aria-describedby="${feld.id}"]`)!.className.split(/\s+/)).not.toContain("border-destructive");
    cleanup();
    zeige(Kalkulation, f, { antwort, gesperrt: true });
    expect([folge(), falsch()]).toEqual([0, 5]);
  });
  it("Schreibtischtest", () => {
    const f = { id: "T", typ: "trace", spalten: ["i", "s"], zeilen: [["1", "2"], ["2", "4"], ["3", "8"]], folgeformeln: { z2s2: "z1s2 * 2", z3s2: "z2s2 * 2" } };
    zeige(Trace, f, { antwort: [["1", "3"], ["2", "6"], ["3", "12"]], gesperrt: true, teilpunkte: true });
    expect([folge(), falsch()]).toEqual([2, 1]);
  });
  it("Rechenassistent", () => {
    const f = { id: "T", typ: "rechenassistent", schritte: [{ text: "a", wert: 10, dezimalen: 0 }, { text: "b", wert: 20, dezimalen: 0, formel: "s1 * 2" }] };
    zeige(Rechenassistent, f, { antwort: ["12", "24"], gesperrt: true, teilpunkte: true });
    expect(folge()).toBe(1);
    expect(screen.getByLabelText("Schritt 2: b").getAttribute("aria-describedby")).toBe(screen.getByText("richtig weitergerechnet").id);
    cleanup();
    zeige(Rechenassistent, f, { antwort: ["10", "20"], gesperrt: true, teilpunkte: true });
    expect(folge()).toBe(0);
  });
});
