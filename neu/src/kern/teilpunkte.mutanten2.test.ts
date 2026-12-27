/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `teilpunkte.ts und folgewerte.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Gleichwertige und nicht erreichbare Aenderungen stehen in docs/befunde/folge_2026-12/funde/N8.md.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { instanziiere } from "./rechenaufgabe";
import { teilPunkte } from "./teilpunkte";

describe("Reihenfolge: nur eine Liste mit jedem Schritt genau einmal zaehlt", () => {
  const frage = { typ: "reihenfolge", schritte: ["a", "b", "c"] };
  it.each([[[0, 1, 2, 3]], [[1, 0, 2, 2]]])("%j ist zu lang: 0 Punkte", (antwort) => { expect(teilPunkte(frage, antwort)).toBe(0); });
  it("richtig lang: je Schritt am Platz", () => { expect(teilPunkte(frage, [0, 2, 1])).toBeCloseTo(1 / 3); });
});

it("Schreibtischtest: nur eine Liste von Zeilen ist eine Antwort", () => {
  const frage = { typ: "trace", zeilen: [["1", "2"], ["3", "4"]] };
  expect(teilPunkte(frage, [["1", "2"]])).toBe(0.5);
  expect(teilPunkte(frage, { 0: ["1", "2"] })).toBe(0);
});

describe("Rechenassistent: Folgefehler", () => {
  it("die gewuerfelten Zahlen der Aufgabe gelten auch beim Weiterrechnen", () => {
    /* Geraete 600, Montage 3 · 50 dazu = 750; Lerner: 500, richtig weiter 650 */
    const frage = instanziiere({ typ: "rechenassistent", variablen: { n: { min: 3, max: 3 } }, schritte: [{ formel: "n*200" }, { formel: "s1+n*50" }] });
    expect(teilPunkte(frage, ["500", "650"])).toBe(0.5);
    expect(teilPunkte(frage, ["500", "640"])).toBe(0);
  });
  it("dieselbe Zahl in jedem ausgefuellten Feld ist geraten, auch wenn ein Feld leer bleibt", () => {
    const frage = { typ: "rechenassistent", schritte: [{ wert: 10 }, { wert: 10, formel: "s1" }, { wert: 20, formel: "s1+s2" }] };
    expect(teilPunkte(frage, ["7", "7", ""])).toBe(0);
  });
  it("ein Folgewert von genau 0,1 zaehlt noch, kleiner nicht", () => {
    const frage = { typ: "rechenassistent", schritte: [{ wert: 2 }, { wert: 0.2, formel: "s1/10" }] };
    expect(teilPunkte(frage, ["1", "0,1"])).toBe(0.5);
    expect(teilPunkte(frage, ["0,9", "0,09"])).toBe(0);
  });
});
