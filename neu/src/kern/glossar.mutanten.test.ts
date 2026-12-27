/* N9 (26.12.2026): Tests gegen ueberlebende Mutanten in `glossar.ts` – Begriff aus dem Fragetext
   und Dopplungen im Lexikon, an gebauten Faellen. */
import { describe, expect, it } from "vitest";
import type { Frage } from "@/daten/typen";
import { begriffAus, begriffe } from "./glossar";

const frage = (text: string) => ({ id: "X", typ: "erklaeren", modul: "M01", thema: "T", frage: text, musterloesung: "D" }) as unknown as Frage;

describe("Begriff aus dem Fragetext", () => {
  it.each([
    ["Erkläre Hashwert", "Hashwert"],
    ["Erkläre  den Begriff:  Prokura.", "Prokura"],
    ["Erkläre das Prinzip: Vier Augen", "Vier Augen"],
    ["Erkläre Prokura .", "Prokura"],
    ["Erkläre Datei.txt", "Datei.txt"],
    ["Erkläre den Begriff: NAS. Nenne auch ein Beispiel.", "NAS"],
    ["Erkläre  den Begriff: NAS.  Nenne auch ein Beispiel.", "NAS"],
  ])("„%s“ gibt „%s“", (text, soll) => { expect(begriffAus(frage(text))).toBe(soll); });
  it("„Erkläre die“ mitten im Satz ist kein Vorspann", () => {
    expect(begriffAus(frage("Bitte Erkläre die Firewall"))).toBe("Bitte Erkläre die Firewall");
  });
  it("eine Rueckfrage hinter dem Begriff macht keinen Eintrag", () => {
    expect(begriffAus(frage("Erkläre den Begriff: NAS. Wozu dient es?"))).toBeNull();
  });
  it("auch ein Fragezeichen ganz vorn schliesst aus", () => {
    expect(begriffAus(frage("Erkläre ???"))).toBeNull();
  });
});

describe("Dopplungen", () => {
  const klausur = (...namen: string[]) => ({ GLOSSAR_M09_BEGRIFFE: namen, GLOSSAR_TIPS: Object.fromEntries(namen.map((n) => [n, "Tipp"])) });
  const fach = (...namen: string[]) => namen.map((term) => ({ term, def: "Fach", modul: "M01" }));
  const terme = (pool: string[], f: string[]) => begriffe([], klausur(...pool), fach(...f)).map((b) => b.term);

  it("ein Klausurbegriff steht auch bei anderer Schreibung nur einmal da", () => {
    expect(terme(["Audit", "audit"], [])).toEqual(["Audit"]);
  });
  it("ein Fachbegriff, der schon als Klausurbegriff da ist, kommt nicht dazu", () => {
    expect(terme(["Audit"], ["AUDIT"])).toEqual(["Audit"]);
  });
  it("in der Fachliste selbst gewinnt der erste", () => {
    expect(terme([], ["Audit", "audit"])).toEqual(["Audit"]);
  });
  it.each(["Kritischer Weg (kritischer Pfad)", "Kritischer Weg(Pfad)", "Kritischer Weg  (Pfad)"])(
    "der Klammerzusatz an „%s“ zaehlt nicht", (lang) => {
      expect(terme([lang], ["Kritischer Weg"])).toEqual([lang]);
    });
  it.each(["Bezugspreis (netto)", "Bezugspreis(netto)"])("auch am Fachbegriff „%s“ zaehlt er nicht", (lang) => {
    expect(terme(["Bezugspreis"], [lang])).toEqual(["Bezugspreis"]);
  });
});
