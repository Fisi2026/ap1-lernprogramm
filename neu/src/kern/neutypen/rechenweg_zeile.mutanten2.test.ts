/* ============================================================================
   N7 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/rechenweg_zeile.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Jede Zeile trennt mindestens eine dort genannte Aenderung vom heutigen Code; geprueft wird, was der Lerner
   merkt: Eingabe und Punkte.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { lage, liesZeilen, termWert } from "./rechenweg_zeile.ts";

const lageVon = (zeile: string, tol: number) => liesZeilen([zeile]).map((z) => lage(z, tol))[0];

describe("Rechenzeile: stimmt, kann die App nicht nachrechnen, oder ist falsch gerechnet", () => {
  it.each<[string, number]>([
    ["1.000,4 / 10 = 100,0", 0.01],
    ["2 W = 2 A", 1],
    ["5 kW : Miete = 5 · 2 = 10", 0.01],
    ["60 V = 60,01 − 50 = 10,01", 0.01],
    ["x: 550 Wh / 19 Bit = 28,95 Wh (netto)", 1],
  ])("stimmt: „%s“ (Toleranz %d)", (zeile, tol) => {
    expect(lageVon(zeile, tol)).toEqual({ art: "ok" });
  });
  it.each<[string, number]>([
    ["1.500 Byte / 3 = 0,5 kB", 0.01],
    ["1.500 b / 3 = 0,5 kbit", 0.01],
    ["100 € = 99 kW", 0.01],
    ["2 GHz · 2 = 4.000 MHz", 0.01],
    ["2 TB · 5 = 10.000 GB", 0.01],
    ["30% = 117", 0.01],
    ["600 W / 0,92 = 652 W", 0.01],
    ["x: 5 € = 0,01 €", 0.01],
  ])("bestaetigt der Lerner: „%s“ (Toleranz %d)", (zeile, tol) => {
    expect(lageVon(zeile, tol)).toEqual({ art: "unklar" });
  });
  it.each<[string, number, string]>([
    ["(98 MB + 117) = 215,02 Mbit", 0.01, "Zeile 1: (98 MB + 117) ergibt 215, nicht 215,02."],
    ["1.500 Bit / 3 = 0,5 kB", 0.01, "Zeile 1: 1.500 Bit / 3 ergibt 500, nicht 0,5."],
    ["2 / 98 = 2,04 € (3 %)", 0.01, "Zeile 1: 2 / 98 ergibt 0,02, nicht 2,04."],
    ["3 % = 1", 0.01, "Zeile 1: 3 % ergibt 0,03, nicht 1."],
    ["Miete = 5 h=5;· 20 = 0,98", 0, "Zeile 1: 5 · 20 ergibt 100, nicht 0,98."],
    ["€ 10 % = 1,1 €", 0.01, "Zeile 1: € 10 % ergibt 0,1, nicht 1,1."],
  ])("falsch gerechnet: „%s“ (Toleranz %d)", (zeile, tol, grund) => {
    expect(lageVon(zeile, tol)).toEqual({ art: "abweichend", grund });
  });
});

describe("Rechenzeile: Wert, Gleichungen, Name und alle Zahlen", () => {
  it("Wurzel wird gerechnet", () => expect(termWert("sqrt(9)", new Map())).toBe(3));
  it("„(10 − 5) = 5.; Rest: 60 Wh = 60“ und „-1.800 %“", () => {
    expect(liesZeilen(["(10 − 5) = 5.; Rest: 60 Wh = 60", "-1.800 %"])).toEqual([
      { nr: 1, wert: 60, namen: [], zahlen: [10, 5, 5, 60, 60], paare: [
        { links: 5, rechts: 5, text: "(10 − 5)" },
        { links: null, rechts: 60, text: "Rest: 60 Wh" },
      ] },
      { nr: 2, wert: -1800, namen: [], zahlen: [1800], paare: [
] },
    ]);
  });
  it("„1,2345 · 10^1 = 12,345“", () => {
    expect(liesZeilen(["1,2345 · 10^1 = 12,345"])).toEqual([
      { nr: 1, wert: 12.345, namen: [], zahlen: [12.345, 12.345], paare: [
        { links: 12.345, rechts: 12.345, text: "12,345" },
      ] },
    ]);
  });
  it("„1.800 kW / 0,29€ = 6206,9 kWh!“", () => {
    expect(liesZeilen(["1.800 kW / 0,29€ = 6206,9 kWh!"])).toEqual([
      { nr: 1, wert: 6206.9, namen: [], zahlen: [1800, 0.29, 6206.9], paare: [
        { links: null, rechts: 6206.9, text: "1.800 kW / 0,29€", rundung: 0.05 },
      ] },
    ]);
  });
  it("„10¹³; 5 = 5“", () => {
    expect(liesZeilen(["10¹³; 5 = 5"])).toEqual([
      { nr: 1, wert: 5, namen: [], zahlen: [10000000000000, 5, 5], paare: [
        { links: null, rechts: 5, text: "10000000000000; 5" },
      ] },
    ]);
  });
  it("„2.000€ = 2000 Bit : 2 = 10“", () => {
    expect(liesZeilen(["2.000€ = 2000 Bit : 2 = 10"])).toEqual([
      { nr: 1, wert: 10, namen: [], zahlen: [2000, 2000, 2, 10], paare: [
        { links: null, rechts: null, text: "2.000€" },
        { links: null, rechts: 10, text: "2000 Bit : 2" },
      ] },
    ]);
  });
  it("„Bei 24 V: x = 10 / 24 = 0,42“", () => {
    expect(liesZeilen(["Bei 24 V: x = 10 / 24 = 0,42"])).toEqual([
      { nr: 1, wert: 0.42, namen: [], zahlen: [24, 10, 24, 0.42], paare: [
        { links: null, rechts: 0.4166666666666667, text: "Bei 24 V: x" },
        { links: 0.4166666666666667, rechts: 0.42, text: "10 / 24" },
      ] },
    ]);
  });
  it("„FEZ (FAZ + Dauer): 11“ und „FEZ + 1 = 12“", () => {
    expect(liesZeilen(["FEZ (FAZ + Dauer): 11", "FEZ + 1 = 12"])).toEqual([
      { nr: 1, wert: 11, namen: [], zahlen: [11], paare: [
] },
      { nr: 2, wert: 12, namen: [], zahlen: [1, 12], paare: [
        { links: null, rechts: 12, text: "FEZ + 1" },
      ] },
    ]);
  });
  it("„Miete : 6 = 6“", () => {
    expect(liesZeilen(["Miete : 6 = 6"])).toEqual([
      { nr: 1, wert: 6, namen: ["miete"], zahlen: [6, 6], paare: [
        { links: 6, rechts: 6, text: "6" },
      ] },
    ]);
  });
  it("„Miete:6 = 6“", () => {
    expect(liesZeilen(["Miete:6 = 6"])).toEqual([
      { nr: 1, wert: 6, namen: ["miete"], zahlen: [6, 6], paare: [
        { links: 6, rechts: 6, text: "6" },
      ] },
    ]);
  });
  it("„Wh = -300 V; 3 − 5 = 5“", () => {
    expect(liesZeilen(["Wh = -300 V; 3 − 5 = 5"])).toEqual([
      { nr: 1, wert: 5, namen: [], zahlen: [300, 3, 5, 5], paare: [
        { links: null, rechts: -300, text: "Wh" },
        { links: -2, rechts: 5, text: "3 − 5" },
      ] },
    ]);
  });
  it("„x : 0,29 V = 0 % ca. 3; · -60 V = 55“", () => {
    expect(liesZeilen(["x : 0,29 V = 0 % ca. 3; · -60 V = 55"])).toEqual([
      { nr: 1, wert: 55, namen: [], zahlen: [0.29, 0, 3, 60, 55], paare: [
        { links: null, rechts: 0, text: "x : 0,29 V" },
        { links: -0, rechts: 55, text: "0 · -60 V" },
      ] },
    ]);
  });
  it("„x : 5 Euro = 0,01 kW“", () => {
    expect(liesZeilen(["x : 5 Euro = 0,01 kW"])).toEqual([
      { nr: 1, wert: 0.01, namen: [], zahlen: [5, 0.01], paare: [
        { links: null, rechts: 0.01, text: "x : 5 Euro" },
      ] },
    ]);
  });
});
