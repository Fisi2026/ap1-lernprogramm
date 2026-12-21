import { describe, expect, it } from "vitest";
import { saubereZahl } from "./zahlfeld.ts";

describe("saubereZahl: Leerraum", () => {
  it.each<[string, string, number | null]>([
    ["1\u00a0500", "", 1500], ["1  500", "", 1500], ["1 2", "", null],
    ["  12 Std.  ", "Std.", 12], ["12\u00a0\u00a0Std.", "Std.", 12], ["12 \u00a0 Std.", "  Std.  ", 12],
  ])("%j im Feld %j → %s", (e, u, soll) => expect(saubereZahl(e, u)).toBe(soll));
});

describe("saubereZahl: Einheit vergleichen", () => {
  it.each<[string, string, number | null]>([
    ["5 MByte", "MB", 5], ["5 MBytes", "MB", 5], ["5 MByte", "M", null], ["5 Mbits", "Mb", 5], ["5 Mbit", "M", null],
    ["5 MB/ms", "Mb/ms", null], ["5 mb/ms", "MB/ms", 5],
    ["5 Tage", "Personen", null], ["5 personen", "Personen", 5], ["5 PERSONEN", "Personen", 5],
    ["100 mb", "MB", 100], ["100 Mb", "Mb", 100],
  ])("%j im Feld %j → %s", (e, u, soll) => expect(saubereZahl(e, u)).toBe(soll));
});

describe("saubereZahl: ungueltige Zahl vor der richtigen Einheit", () => {
  it.each<[string, string, number | null]>([
    ["1,2,3 €", "€", null], ["1,2,3 Stk", "Stk", null], ["5.5 €", "€", 5.5], ["5.5 Stk", "Stk", 5.5],
    ["1.200.150.100 Stk", "Stk", 1200150100], ["1a €", "€", null], ["1 x €", "€", null],
  ])("%j im Feld %j → %s", (e, u, soll) => expect(saubereZahl(e, u)).toBe(soll));
});

describe("saubereZahl: ohne Angabe der Einheit", () => {
  it("jede bekannte Einheit zaehlt", () => expect(saubereZahl("12 €")).toBe(12));
});
