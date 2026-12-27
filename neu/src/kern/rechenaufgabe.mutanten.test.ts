/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `rechenaufgabe.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Gleichwertige und nicht erreichbare Aenderungen stehen in docs/befunde/folge_2026-12/funde/N8.md.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { evalFormel, instanziiere, rechneAufgabe } from "./rechenaufgabe";

describe("evalFormel", () => {
  it("ein Minus vor einer Zahl dreht das Vorzeichen", () => {
    expect(evalFormel("2*-3")).toBe(-6);
    expect(evalFormel("-a+5", { a: 3 })).toBe(2);
  });
  it.each(["a?", "2 % 5 €", "?"])("ein unbekanntes Zeichen am Ende nennt Grund und Formel: %s", (formel) => {
    expect(() => evalFormel(formel, { a: 3 })).toThrow(`Formel: unerlaubtes Zeichen in '${formel}'`);
  });
  it.each(["g*g", "-g*g"])("ein unendliches Ergebnis ist ein Fehler, keine Loesung: %s", (formel) => {
    expect(() => evalFormel(formel, { g: 1e308 })).toThrow(`Formel: kein endliches Ergebnis in '${formel}'`);
  });
});

describe("Rechenaufgabe wuerfeln", () => {
  const frage = { frage: "{a} PCs?", variablen: { a: { min: 4, max: 4 } } };
  const null0 = () => 0;
  it("ohne Schritte nennt der Fehler, was fehlt", () => {
    expect(() => rechneAufgabe(frage, null0)).toThrow("Schritte der Rechenaufgabe");
  });
  it.each([[undefined], [""], [["a"]]])("ein Schritt ohne Rechenformel (%j) behaelt seinen Text und bekommt keine Loesung", (formel) => {
    const { schritte } = rechneAufgabe({ ...frage, schritte: [{ text: "Notieren Sie {a}.", formel }] }, null0);
    expect(schritte[0]!.text).toBe("Notieren Sie 4.");
    expect(schritte[0]).not.toHaveProperty("wert");
    expect(schritte[0]).not.toHaveProperty("loesung");
  });
  it("Variablen ohne Schritte: die Frage kommt aus den Varianten", () => {
    expect(instanziiere({ ...frage, varianten: [{ frage: "V1" }] }, null0).frage).toBe("V1");
  });
  it("kaputte Variablen (Text statt Tabelle): die Frage kommt aus den Varianten", () => {
    expect(instanziiere({ ...frage, variablen: "a", schritte: [{ formel: "2*3" }], varianten: [{ frage: "V1" }] }, null0).frage).toBe("V1");
  });
});
