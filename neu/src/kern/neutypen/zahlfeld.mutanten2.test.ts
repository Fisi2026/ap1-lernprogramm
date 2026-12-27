/* ============================================================================
   N7 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/zahlfeld.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Jede Zeile trennt mindestens eine dort genannte Aenderung vom heutigen Code; geprueft wird, was der Lerner
   merkt: Eingabe und Punkte.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { betragLesbar, einzigeZahl, ohneWorte, saubereZahl, zeitpunkt } from "./zahlfeld.ts";

describe("Zahlenfeld", () => {
  it("„01.024“ mit Leerzeichen am Ende ist 1,024, keine 1024", () => expect(saubereZahl("01.024 ", "")).toBe(1.024));
  it.each<[string, number | null]>([
    ["14. Tag", 14],
    ["4 Tag 5", null],
    ["4. Tag a", null],
    ["4.Tage", 4],
    ["Tag 12,25", 12.25],
    ["Tag4", 4],
    ["Woche 2", null],
    ["am4. Tag", null],
  ])("Zeitpunkt in Tagen: „%s“ ist %s", (ein, soll) => {
    expect(zeitpunkt(ein, "Tage")).toBe(soll);
  });
  it.each<[string, string]>([
    ["1.530,-- €", "1.530 €"],
    ["12 v. H. mehr", "12 % mehr"],
    ["12 v.H.", "12 %"],
    ["120 v. H", "120 %"],
    ["120v. H.", "120 %"],
    ["14 T €", "14000 €"],
    ["14 T€uro", "14 T€uro"],
  ])("uebliche Schreibweise „%s“ wird „%s“", (ein, soll) => {
    expect(betragLesbar(ein)).toBe(soll);
  });
  it.each<[string, string, string]>([
    ["-1 € im Monat", "€", "-1 € im Monat"],
    ["18 Stuned", "h", "18"],
    ["7.5.", "Mbit", "7.5"],
    ["~ 5 Euro", "€", "5"],
  ])("genau eine Zahl: „%s“ im Feld „%s“ wird „%s“", (ein, einheit, soll) => {
    expect(einzigeZahl(ein, einheit)).toBe(soll);
  });
  it.each<[string, string]>([
    ["5 MB in 3 h", "5 MB in 3 h"],
    ["5 € in Euro", "5 € in Euro"],
    ["7,5 % a. a.", "7,5 %"],
    ["EUR = 5", "EUR = 5"],
    ["GP = 4 Tage lang", "4 Tage"],
    ["GP=4 Tage", "4 Tage"],
    ["ca 5 € teurer", "ca 5 € teurer"],
  ])("Worte um das Ergebnis: „%s“ wird „%s“", (ein, soll) => {
    expect(ohneWorte(ein)).toBe(soll);
  });
});
