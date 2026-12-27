/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `zahlen.ts`
   Grundlage: docs/befunde/folge_2026-12/ueberlebende.txt. Geprueft wird, was der Lerner merkt:
   getippte Zahl und gelesener Wert.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { ohneTage, zahlAusText, zahlFuerSoll } from "./zahlen";

describe("Betraege mit Waehrung und mehreren Punkten", () => {
  it.each<[string, number]>([
    ["3.000 EUR", 3000],
    ["EUR 1.234", 1234],
    ["12.019.60", 12019.6],
    ["250.000.50", 250000.5],
  ])("„%s“ ist %d", (ein, soll) => {
    expect(zahlAusText(ein)).toBe(soll);
  });
});

describe("Prozentzeichen: nur eine reine Prozentzahl wird zum Anteil", () => {
  it.each<[string, number, number]>([
    ["nicht 25 %", 0.25, NaN],
    ["-\t25 %", -0.25, -0.25],
    ["25 %o", 0.25, 25],
    ["50 % + 10", 0.5, 50],
    ["1 %", 1, 1],
  ])("„%s“ bei Sollwert %d: %d", (ein, soll, wert) => {
    expect(zahlFuerSoll(ein, soll)).toBe(wert);
  });
});

describe("Zeitpunkt in Tagen: diese Schreibweisen meinen die Zahl", () => {
  it.each<[string, string]>([
    ["am Tag 4", "4"],
    ["am  Tag 4", "4"],
    ["Tag4", "4"],
    ["Tag  4", "4"],
    ["Tag 12", "12"],
    ["12 Tage", "12"],
    ["3,5 Tage", "3,5"],
    ["1,25 Tage", "1,25"],
    ["3Tage", "3"],
    ["3  Tage", "3"],
  ])("„%s“ ist „%s“", (ein, soll) => {
    expect(ohneTage(ein)).toBe(soll);
  });
});

describe("Zeitpunkt in Tagen: mehr Text als eine Tagesangabe bleibt stehen", () => {
  it.each(["Freitag 4", "Tag 4 bis 6", "2 + 3 Tage", "4 Tage und 2 Stunden"])("„%s“", (ein) => {
    expect(ohneTage(ein)).toBe(ein);
  });
});

describe("Fund N8: ein Satzzeichen hinter dem Prozentzeichen aendert die Zahl nicht", () => {
  it.each(["25 %.", "25%!", "25 % ;"])("%s ist ein Anteil von 0,25", (ein) => { expect(zahlFuerSoll(ein, 0.25)).toBe(0.25); });
  it("bei einem Sollwert ab 1 bleibt es 25", () => { expect(zahlFuerSoll("25 %.", 25)).toBe(25); });
});
