/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `tippfehler.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Gleichwertige und nicht erreichbare Aenderungen stehen in docs/befunde/folge_2026-12/funde/N8.md.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { enthaeltTippfehler, istTippfehler, lueckeMitTippfehler, ohneArtikel } from "./tippfehler";

describe("istTippfehler: ein Fehler je Wort", () => {
  it.each<[string, string, boolean, string]>([
    ["praefix", "paerfix", true, "Buchstabe vor dem Umlaut vertauscht"],
    ["muehe", "uemhe", true, "dasselbe am Wortanfang"],
    ["uebel", "uebel", false, "gleiches Wort ist kein Fehler"],
    ["nutzen", "untzen", true, "nur eines der Woerter beginnt scheinbar mit einer Vorsilbe"],
    ["mikro", "mikgro", true, "Vorsilbe selbst vertippt"],
  ])("%s / %s: %s (%s)", (soll, ist, erwartet) => { expect(istTippfehler(soll, ist)).toBe(erwartet); });
});

describe("enthaeltTippfehler: Beugung und Zusammensetzung", () => {
  it.each<[string, string, boolean, string]>([
    ["vertrag", "vertagn", true, "gleich lang, Fehler und Endung"],
    ["import", "iports", true, "Wort mit genau 6 Buchstaben"],
    ["zugang", "zuugangen", true, "drei Buchstaben mehr bei kurzem Wort"],
    ["oeffnung", "oeffdungliste", true, "Wort mit genau 8 Buchstaben am Anfang einer Zusammensetzung"],
    ["server", "setrvers", true, "ein Buchstabe zu viel, dazu die Endung"],
    ["verschluesselt", "verschlsseltplan", true, "Umlaut ganz vergessen, dazu ein zweites Wort"],
  ])("%s / %s: %s (%s)", (soll, wort, erwartet) => { expect(enthaeltTippfehler(soll, wort)).toBe(erwartet); });
});

describe("lueckeMitTippfehler: gleiche Woerter in gleicher Reihenfolge", () => {
  it.each<[string, string, boolean, string]>([
    ["kabel", " kabel", true, "Leerzeichen davor"],
    ["kabel mikro", "kbel  mikro", true, "zwei Leerzeichen"],
    ["kein - treue", "kein-treut", false, "kurzes Wort mit falschem Buchstaben, auch mit Bindestrich"],
    ["", "", false, "leer gegen leer"],
    ["", "*", false, "nur Satzzeichen"],
  ])("„%s“ / „%s“: %s (%s)", (soll, ist, erwartet) => { expect(lueckeMitTippfehler(soll, ist)).toBe(erwartet); });
});

it("ohneArtikel: nur der Artikel ganz vorn faellt weg", () => {
  expect(ohneArtikel("die artvollmacht")).toBe("artvollmacht");
  expect(ohneArtikel("aus der cloud")).toBe("aus der cloud");
});
