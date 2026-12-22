/* BR4 (22.12.2026): Zahleneingaben im Rechenassistenten – eigene Einheit, Gleichheitszeichen, falsche Einheit. */
import { describe, expect, it } from "vitest";
import { gradeKalkulation, gradeRechenassistent } from "./bewertung.ts";
import { saubereZahl } from "./neutypen/zahlfeld.ts";
import { instanziiere } from "./rechenaufgabe.ts";
import { teilPunkte } from "./teilpunkte.ts";

const schritt = (wert: number, einheit?: string, dezimalen = 2) => (eingabe: string) =>
  gradeRechenassistent({ schritte: [{ wert, einheit, dezimalen }] }, [eingabe]);

describe("gradeRechenassistent: Zahl mit Einheit", () => {
  it.each(["1.000 W", "1000 W", "1.000W", "1.000 w", "1.000 Watt", "= 1.000 W", "=1000", "1.000,00 W", "1.000 W."])("„%s“ ist 1.000 W", (t) => {
    expect(schritt(1000, "W")(t)).toBe(true);
  });
  it.each([["6.400 Mbit", 6400, "Mbit"], ["1.024 Stunden", 1024, "Stunden"], ["12.000 €", 12000, "EUR"], ["1.500 EUR", 1500, "€"], ["1.200 Mbit/s", 1200, "Mbit/s"]])(
    "„%s“", (t, wert, einheit) => { expect(schritt(wert, einheit)(t)).toBe(true); });
  it("eine andere bekannte Einheit macht den Wert falsch", () => {
    expect(schritt(5, "MB")("5 GB")).toBe(false);
    expect(schritt(5, "GiB")("5 GB")).toBe(false);
    expect(schritt(40, "Byte")("40 Bit")).toBe(false);
    expect(schritt(5, "MB")("5 Megabyte")).toBe(true);
  });
  it("ebenso bei Einheiten, die nicht in der Liste der Lueckentexte stehen", () => {
    expect(schritt(12800, "Mbit")("12.800 GB")).toBe(false);
    expect(schritt(13650, "kWh")("13.650 W")).toBe(false);
    expect(schritt(6300, "Wh")("6.300 kWh")).toBe(false);
    expect(schritt(2400, "kWh")("2400 Wh")).toBe(false);
    expect(schritt(5, "MB")("5 Gbit")).toBe(false);
    expect(schritt(5, "MB")("5 MB/s")).toBe(false);
    expect(schritt(9120, "EUR")("9.120 Mio")).toBe(false);
    expect(schritt(6300, "Wh")("6.300 Wh")).toBe(true);
    expect(schritt(50, "Mbit/s")("50 Mbit/s")).toBe(true);
    expect(schritt(254, "Adressen")("254 Hosts")).toBe(true);
    for (const e of ["800 Mb/s", "800 Mbit", "800 Mb", "800 MBit/s"]) expect(schritt(800, "Mbit/s")(e), e).toBe(true);
    expect(schritt(6400, "Mbit")("6.400 Mb")).toBe(true);
    expect(schritt(800, "Mbit/s")("800 MB/s")).toBe(false);
    expect(schritt(800, "Mbit")("800 MB")).toBe(false);
    expect(schritt(25, "GB")("25 G")).toBe(true);
    expect(schritt(0.25)("25 %")).toBe(true);
  });
  it("unbekannte Woerter dahinter schaden weiter nicht, ein falscher Wert bleibt falsch", () => {
    expect(schritt(5, "Tage")("5 AT")).toBe(true);
    expect(schritt(1000, "W")("1 W")).toBe(false);
    expect(schritt(1000, "W")("1,000 W")).toBe(false);
    expect(schritt(0.05, "%")("0,05 %")).toBe(true);
    expect(schritt(5)("=")).toBe(false);
  });
});

it("gradeKalkulation: ein fuehrendes Gleichheitszeichen schadet nicht", () => {
  const zeilen = [[{ loesung: ["1.250"] }]];
  expect(gradeKalkulation({ zeilen }, { "0,0": "= 1.250 €" })).toBe(true);
  expect(gradeKalkulation({ zeilen }, { "0,0": "= 1.251" })).toBe(false);
});

it("saubereZahl (Rechenweg, Feldertabelle): ein fuehrendes Gleichheitszeichen schadet nicht", () => {
  expect(saubereZahl("= 1.250 €", "€")).toBe(1250);
  expect(saubereZahl("=7,6")).toBe(7.6);
  expect(saubereZahl("=")).toBeNull();
  expect(saubereZahl("== 5")).toBeNull();
});

describe("Rechenassistent in der Simulation: Folgefehler kosten nur einmal (BEWERTUNG.md Regel 4)", () => {
  /* netto = 3 · 200 = 600, Steuer = 114, brutto = 714 */
  const frage = instanziiere({
    typ: "rechenassistent", variablen: { n: { min: 3, max: 3, schritt: 1 } },
    schritte: [{ text: "netto", einheit: "EUR", formel: "n*200" }, { text: "Steuer", einheit: "EUR", formel: "s1*0.19" }, { text: "brutto", einheit: "EUR", formel: "s1+s2" }],
  });
  const teil = (...a: string[]) => teilPunkte(frage, a);
  it("alles richtig, alles falsch, leer", () => {
    expect(teil("600", "114", "714")).toBe(1);
    expect(teil("1", "2", "4")).toBe(0);
    expect(teil("", "", "")).toBe(0);
  });
  it("erster Schritt falsch, danach richtig weitergerechnet: nur der erste fehlt", () => {
    expect(teil("500", "95", "595")).toBeCloseTo(2 / 3, 9);
    expect(teil("500 €", "95 EUR", "= 595")).toBeCloseTo(2 / 3, 9);
  });
  it("ein zweiter eigener Fehler kostet wieder", () => {
    expect(teil("500", "90", "590")).toBeCloseTo(1 / 3, 9);
    expect(teil("500", "95", "600")).toBeCloseTo(1 / 3, 9);
  });
  it("mit dem richtigen Wert weitergerechnet zaehlt ebenso", () => {
    expect(teil("500", "114", "714")).toBeCloseTo(2 / 3, 9);
  });
  it("ueberall 0 oder mit falschem Vorzeichen: kein Folgefehler (Regel 5)", () => {
    expect(teil("0", "0", "0")).toBe(0);
    expect(teil("-500", "-95", "-595")).toBe(0);
  });
  it("dieselbe Zahl ueberall oder winzige Werte: kein Folgefehler", () => {
    const kette = instanziiere({ typ: "rechenassistent", variablen: { n: { min: 4, max: 4, schritt: 1 } },
      schritte: [{ text: "a", formel: "n*10" }, { text: "b", formel: "n*5" }, { text: "c", formel: "s1/s2" }] });
    expect(teilPunkte(kette, ["1", "1", "1"])).toBe(0);
    expect(teilPunkte(kette, ["1", "1,0", "1"])).toBe(0);
    expect(teilPunkte(kette, ["30", "10", "3"])).toBeCloseTo(1 / 3, 9);
    expect(teil("0,02", "0,01", "0,03")).toBe(0);
  });
  it("Vorgaenger leer: nichts zum Weiterrechnen", () => {
    expect(teil("", "95", "595")).toBe(0);
  });
  it("ohne Formeln wie bisher je Schritt", () => {
    expect(teilPunkte({ typ: "rechenassistent", schritte: [{ wert: 10 }, { wert: 20 }] }, ["11", "20"])).toBe(0.5);
  });
});
