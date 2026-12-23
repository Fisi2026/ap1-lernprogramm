import { describe, expect, it } from "vitest";
import { lage, liesZeilen, termWert, zahlText, type Zeile } from "./rechenweg_zeile.ts";

const term = (s: string, namen: Array<[string, number]> = []) => termWert(s, new Map(namen));
const zeile = (s: string): Zeile => liesZeilen([s])[0]!;

describe("termWert: Schreibweisen", () => {
  it.each<[string, number | null]>([
    ["€500 + 1", 501], ["€ 500 + 1", 501], ["1 + €500", 501], ["500 € + 1 €", 501],
    ["1.800 Euro x 3", 5400], ["3 Std. x 60 €/Std.", 180], ["6 X 300", 1800], ["(2+1) x 3", 9],
    ["5 Std Std Std Std + 1", null],
    ["100 + 19 %", 119], ["100+19%", 119], ["100 +19 %", 119], ["100 + 19%", 119], ["100 − 3 %", 97], ["100 - 3 %", 97],
    ["100 + 7,25 %", 107.25], ["100 + 2,5 %", 102.5], ["200 + 100 + 10 %", 330],
    ["20 % von 1.800 €", 360], ["20% VON 100", 20],
    ["", null], ["   ", null], ["Miete + 500", null], ["2 + abc", null], ["1800", 1800],
  ])("%j → %s", (s, soll) => {
    const v = term(s);
    if (soll === null) expect(v).toBeNull(); else expect(v).toBeCloseTo(soll, 9);
  });
  it("Aufschlag gilt nur am Ende", () => expect(term("100 + 19 % + 5")).toBeCloseTo(105.19, 9));
  it("der laengste Name gewinnt, gleich in welcher Reihenfolge er bekannt ist", () => {
    expect(term("netto kosten * 2", [["kosten", 7], ["netto kosten", 100]])).toBe(200);
    expect(term("netto kosten * 2", [["netto kosten", 100], ["kosten", 7]])).toBe(200);
    expect(term("Kosten * 2", [["kosten", 7]])).toBe(14);
    expect(term("Kostenart * 2", [["kosten", 7]])).toBeNull();
  });
  it("hinter einer Zahl ist ein Name eine Einheit", () => {
    expect(term("12.600 Wh / 1.000", [["wh", 3]])).toBeCloseTo(12.6, 9);
    expect(term("Wh / 1", [["wh", 3]])).toBe(3);
  });
});

describe("liesZeilen: Wert", () => {
  it.each<[string, number | null]>([
    ["= +5", 5], ["= −5", -5], ["= –5", -5], ["= - 5", -5], ["= 9.000 € Schulung", 9000], ["1.800", 1800],
    ["ohne Zahl", null], ["x = ", null],
  ])("%j → %s", (s, soll) => expect(zeile(s).wert).toBe(soll));
  it("eine riesige Zahl ist kein Wert", () => expect(zeile("= " + "9".repeat(400)).wert).toBeNull());
  it("leere Zeilen fallen weg, zaehlen aber bei der Nummer mit", () => {
    expect(liesZeilen(["", "   ", "=", "5"]).map((z) => z.nr)).toEqual([4]);
    expect(liesZeilen(["abc", "5"]).map((z) => z.nr)).toEqual([1, 2]);
  });
});

describe("liesZeilen: Namen", () => {
  it.each<[string, string[]]>([
    ["Schulung = 5", ["schulung"]], ["Schulung: 6 · 300 = 1.800", ["schulung"]], ["Netto  Kosten = 100", ["netto kosten"]],
    ["Netto\u00a0Kosten = 100", ["netto kosten"]], ["Max = 5", ["max"]], ["a x = 5", []], ["x = 5", []], ["X = 5", []],
    ["2 + 3 = 5", []], ["Schulung", []], ["5 Schulung", ["schulung"]], ["= 1.800 Schulung!!", ["schulung"]],
    ["= 1.800 Schulung.", ["schulung"]], ["5 ca. Schulung", ["schulung"]], ["5 Std. Schulung", ["schulung"]],
    ["5 € Schulung", ["schulung"]], ["5 SCHULUNG", ["schulung"]], ["5 Euro", []], ["5 neue Server", ["neue server"]],
    ["5 abcde. Server", ["server"]], ["5 A x", []], ["SCHULUNG = 5", ["schulung"]], ["SCHULUNG: 5", ["schulung"]],
  ])("%j → %j", (s, namen) => expect(zeile(s).namen).toEqual(namen));
  it("Name gilt in anderen Zeilen; die naechste darueber gewinnt", () => {
    const z = liesZeilen(["K = 1", "K = 2", "K * 10 = 20", "K = 3"]);
    expect(z[2]!.paare[0]!.links).toBe(20);
    const oben = liesZeilen(["K * 10 = 30", "K = 3", "K = 4"]);
    expect(oben[0]!.paare[0]!.links).toBe(30);
    expect(liesZeilen(["K = 3", "L = 1", "K * 10 = 30"])[2]!.paare[0]!.links).toBe(30);
  });
  it("die eigene Zeile zaehlt nicht", () => expect(liesZeilen(["K: K * 1 = 5"])[0]!.paare[0]!.links).toBeNull());
  it("Zeile ohne Wert gibt keinen Namen weiter", () => {
    expect(liesZeilen(["K = 5", "K: leer", "K + 1 = 6"])[2]!.paare[0]!.links).toBe(6);
  });
});

describe("liesZeilen: Gleichungen", () => {
  it("Kette: jede Gleichung einzeln, rechts am Ende die erste Zahl", () => {
    expect(zeile("2 + 3 = viel Geld = 5 € Summe").paare).toEqual([{ links: 5, rechts: null, text: "2 + 3" }, { links: null, rechts: 5, text: "viel Geld" }]);
    expect(zeile("2 + 3 = 1 + 4 = 5 €").paare).toEqual([{ links: 5, rechts: 5, text: "2 + 3" }, { links: 5, rechts: 5, text: "1 + 4" }]);
    expect(zeile("2 + 3 = viel").paare).toEqual([{ links: 5, rechts: null, text: "2 + 3" }]);
    expect(zeile("5").paare).toEqual([]);
  });
  it("Semikolon-Ketten rechnen mit dem Stueck davor weiter", () => {
    expect(zeile("2 · 3 = 6; · 2 = 12").paare.map((p) => [p.links, p.rechts])).toEqual([[6, 6], [12, 12]]);
  });
  it("ohne Trennzeichen keine Ersatzlesart, mit Etikett die passende", () => {
    expect(zeile("Mit 25 % Reserve: 100 + 25 = 125").paare).toEqual([{ links: 125, rechts: 125, text: "100 + 25" }]);
    expect(zeile("Mit 25 % Reserve: 100 + 25 = 130").paare[0]!.links).toBeNull();
    expect(zeile("300 Euro : 2 = 150").paare[0]!.links).toBeNull();
    expect(zeile("FEZ (FAZ + Dauer): 6 + 5 = 11").namen).toEqual(["fez"]);
    expect(zeile("Bei 24 V: I = 10 W / 24 V = 0,42 A").paare).toHaveLength(1);
  });
});

describe("zahlText und lage", () => {
  it("deutsche Schreibweise", () => { expect(zahlText(5400)).toBe("5.400"); expect(zahlText(1234.567)).toBe("1.234,57"); });
  const z = (links: number | null, rechts: number | null): Zeile => ({ nr: 3, wert: 1, namen: [], zahlen: [], paare: [{ links, rechts, text: "t" }] });
  it("Toleranz: mindestens 0,01, sonst die groessere", () => {
    expect(lage(z(1, 1.009), 0).art).toBe("ok");
    expect(lage(z(1, 1.05), 0).art).toBe("abweichend");
    expect(lage(z(1, 1.05), 0.1).art).toBe("ok");
    expect(lage(z(1, 1.2), 0.1).art).toBe("abweichend");
    expect(lage(z(0, 0.5 + 1e-9), 0.5).art).toBe("ok");
  });
  it("Gruende und unklar", () => {
    expect(lage(z(1800, 1900), 0)).toEqual({ art: "abweichend", grund: "Zeile 3: t ergibt 1.800, nicht 1.900." });
    expect(lage(z(null, 5), 0)).toEqual({ art: "unklar" });
    expect(lage(z(5, null), 0)).toEqual({ art: "unklar" });
    expect(lage({ nr: 1, wert: 1, namen: [], zahlen: [], paare: [] }, 0)).toEqual({ art: "ok" });
  });
});

describe("liesZeilen: Semikolon-Ketten und Etikett", () => {
  const paare = (s: string) => zeile(s).paare.map((p) => [p.links, p.rechts]);
  it("ein Stueck mit Rechenzeichen rechnet mit dem Ergebnis davor weiter, andere nicht", () => {
    expect(paare("5 + 5 = 10 €; · 2 = 20")).toEqual([[10, 10], [20, 20]]);
    expect(paare("5 + 5 = 10; 2 + 2 = 4")).toEqual([[10, 10], [4, 4]]);
    expect(zeile("5 + 5 = viel; · 2 = 20").paare[1]!.links).toBeNull();
  });
  it("Semikolon ohne „=“ in jedem Stueck trennt nicht", () => {
    expect(paare("2 + 2 = 4; fertig")).toEqual([[4, 4]]);
  });
  const etikett = (s: string) => zeile(s).paare[0]!.links;
  it("Etikett nur mit Wort davor, Leerzeichen nach dem Doppelpunkt und stimmiger Rechnung", () => {
    expect(etikett("Mit 25 % Reserve: 100 + 25 = 125")).toBe(125);
    expect(etikett("Mit 25 % Reserve:100 + 25 = 125")).toBeNull();
    expect(etikett("Fall-Nr. 3: 100 + 25 = 125")).toBeNull();
    expect(etikett("Ist-Kosten: 500 + 504 = 1.000")).toBe(1004);
    expect(etikett("Ist-Kosten: 500 + 506 = 1.000")).toBeNull();
  });
  it("Name vor der Klammer nur, wenn er ein Name ist", () => {
    expect(zeile("FEZ-2 (FAZ): 6 + 5 = 11").namen).toEqual([]);
    expect(zeile("FEZ (FAZ): 6 + 5 = 11").namen).toEqual(["fez"]);
  });
  it("die benannte Groesse vor dem ersten „=“ ist keine Rechnung", () => {
    expect(paare("Bei 24 V: I = 10 W / 24 V = 0,4167 A")).toEqual([[10 / 24, 0.4167]]);
  });
});
