/* A140 (15.12.2026): Adressen (vier Punktgruppen, auch mit „/nn“) werden nie als Zahl verglichen, nur als Text;
   KiB/MiB/GiB/TiB sind eigene Einheiten in `EINHEITEN`. */
import { describe, expect, it } from "vitest";
import { gradeKalkulation, gradeLuecke, gradeLueckentext, gradeRechenassistent, zahlMitEinheit } from "./bewertung";
import type { BewertbareFrage } from "./bewertung";

const kalk = (l: string, e: string): boolean => gradeKalkulation({ zeilen: [[{ loesung: [l] }]] } as unknown as BewertbareFrage, { "0,0": e });
const luecke = (l: string[], e: string): boolean => gradeLueckentext({ luecken: [l] } as unknown as BewertbareFrage, [e]);

describe("A140: Adressform ist keine Zahl", () => {
  it.each([
    ["192.168.201.1", "192.168.20.11"], ["192.168.21.1", "192.168.2.11"], ["10.0.0.0", "100.0.0"], ["10.0.0.0", "10.000"],
    ["10.0.0.0", "10000"], ["192.168.100.200", "192168100200"], ["10.0.0.0/8", "10.0.0.08"],
  ])("Loesung „%s“, Eingabe „%s“ ist falsch (Kalkulation und Lueckentext)", (l, e) => {
    expect(kalk(l, e)).toBe(false);
    expect(luecke([l], e)).toBe(false);
    expect(gradeLuecke([l], e)).toBe(false);
  });
  it.each([["10.0.0.0", "10.0.0.0"], ["10.0.0.0", " 10.0.0.0 "], ["192.168.201.1", "192.168.201.1"], ["10.0.0.0/8", "10.0.0.0/8"]])(
    "richtige Adresse „%s“ = „%s“", (l, e) => {
      expect(kalk(l, e)).toBe(true);
      expect(luecke([l], e)).toBe(true);
    });
  it("M04-121: Luecke „10.0.0.0“/„10.0.0.0/8“", () => {
    const l = ["10.0.0.0", "10.0.0.0/8"];
    for (const e of ["10.0.0.0", "10.0.0.0/8"]) expect(luecke(l, e)).toBe(true);
    for (const e of ["100.0.0", "10.000", "10000", "1.0.0.0", "10.0.0.0/24", "10.0.0"]) expect(luecke(l, e)).toBe(false);
  });
  it("Rechenassistent: Adresseingabe trifft keinen Zahlenwert", () => {
    const f = { schritte: [{ wert: 10000 }] } as unknown as BewertbareFrage;
    expect(gradeRechenassistent(f, ["10.0.0.0"])).toBe(false);
    expect(gradeRechenassistent(f, ["10.000"])).toBe(true);   /* Tausenderpunkt bleibt */
    expect(gradeRechenassistent(f, ["10000"])).toBe(true);
  });
  it("zahlMitEinheit: Adressform ergibt null", () => {
    expect(zahlMitEinheit("192.168.201.1", true)).toBeNull();
    expect(zahlMitEinheit("10.0.0.0/8")).toBeNull();
  });
  it("bestehende Zahlfaelle bleiben", () => {
    expect(kalk("1019.60", "1.019.60")).toBe(true);
    expect(kalk("3000", "3.000")).toBe(true);
    expect(kalk("1234567", "1.234.567")).toBe(true);
    expect(zahlMitEinheit("1.019.60", true)).toEqual({ wert: 1019.6, einheit: "" });
    /* vier Tausendergruppen bleiben eine Zahl (istIp-Regel), eine echte Adresse mit dreistelligen Gruppen nicht */
    expect(zahlMitEinheit("1.000.000.000")).toEqual({ wert: 1e9, einheit: "" });
    expect(kalk("1000000000", "1.000.000.000")).toBe(true);
    expect(kalk("1.000.000.000", "1000000000")).toBe(true);
    expect(kalk("192.168.100.200", "192168100200")).toBe(false);
    expect(zahlMitEinheit("1.234.567.8", true)).toEqual({ wert: 1234567.8, einheit: "" });   /* Gruppe 567 > 255: keine Adresse */
  });
});

describe("A140: KiB/MiB/GiB/TiB", () => {
  it.each(["45 KiB", "45 kib", "45KiB", "45 Kibibyte"])("„%s“ = 45", (e) => {
    expect(gradeLuecke(["45"], e)).toBe(true);
    expect(gradeLuecke(["45 KiB"], e)).toBe(true);
  });
  it("Binaerpraefix ist eine eigene Einheit", () => {
    expect(gradeLuecke(["45 KiB"], "45 KB")).toBe(false);
    expect(gradeLuecke(["45 KB"], "45 KiB")).toBe(false);
    expect(gradeLuecke(["7,45 GiB"], "7,45 GB")).toBe(false);
    expect(gradeLuecke(["7,45 GiB"], "7,45")).toBe(true);
    expect(zahlMitEinheit("2 MiB")).toEqual({ wert: 2, einheit: "mib" });
    expect(zahlMitEinheit("1 TiB")).toEqual({ wert: 1, einheit: "tib" });
    expect(zahlMitEinheit("3 Gibibyte")).toEqual({ wert: 3, einheit: "gib" });
  });
});

describe("„GByte“ ist dieselbe Einheit wie „GB“", () => {
  const schritt = (einheit: string, e: string): boolean =>
    gradeRechenassistent({ schritte: [{ wert: 5, einheit }] } as unknown as BewertbareFrage, [e]);
  it.each([["KB", "KByte"], ["MB", "MByte"], ["GB", "GByte"], ["TB", "TByte"]])("%s: Lücke und Rechenschritt nehmen „%s“", (kurz, lang) => {
    expect(gradeLuecke([`6 ${kurz}`], `6 ${lang}`)).toBe(true);
    expect(gradeLuecke([`6 ${lang}`], `6 ${kurz}`)).toBe(true);
    expect(schritt(kurz, `5 ${lang}`)).toBe(true);
  });
  it("eine andere Größe bleibt falsch, auch ausgeschrieben", () => {
    expect(schritt("MB", "5 GByte")).toBe(false);
    expect(gradeLuecke(["6 TB"], "6 GByte")).toBe(false);
    expect(gradeLuecke(["45 KiB"], "45 KByte")).toBe(false);
  });
  it("nie verwechselt: jede Schreibweise trifft nur ihre eigene Einheit (Gibibyte ist nicht Gigabyte, nicht Megabyte)", () => {
    const formen = [["KB", "KByte", "Kilobyte"], ["MB", "MByte", "Megabyte"], ["GB", "GByte", "Gigabyte"], ["TB", "TByte", "Terabyte"],
      ["KiB", "Kibibyte"], ["MiB", "Mebibyte"], ["GiB", "Gibibyte"], ["TiB", "Tebibyte"]];
    formen.forEach((soll, i) => formen.forEach((ist, j) => soll.forEach((a) => ist.forEach((b) => {
      expect(gradeLuecke([`6 ${a}`], `6 ${b}`), `Lücke ${a}, Eingabe ${b}`).toBe(i === j);
      expect(schritt(a, `5 ${b}`), `Schritt ${a}, Eingabe ${b}`).toBe(i === j);
    }))));
  });
});
