/* S3 (Nutzer-Entscheid 25.12.2026 Nr. 3): Folgefehler in Kalkulation und Schreibtischtest kosten nur einmal. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { folgeformelFehler, folgeformelWert, zellenZahl } from "./folgewerte.ts";
import { teilPunkte } from "./teilpunkte.ts";
import { gradeSim, type BewertbareFrage } from "./bewertung.ts";

const l = (...loesung: string[]) => ({ loesung });
const v = (x: string) => ({ v: x });
/* 2.000 − 15 % = 1.700, − 2 % Skonto (34) = 1.666, + 84 = 1.750 */
const bezug: BewertbareFrage = {
  typ: "kalkulation", kopf: ["Position", "EUR"],
  zeilen: [[v("Liste"), v("2.000,00")], [v("Rabatt"), l("300,00", "300")], [v("Ziel"), l("1.700,00")], [v("Skonto"), l("34,00", "34")],
    [v("Bar"), l("1.666,00")], [v("Bezugskosten"), v("84,00")], [v("Bezugspreis"), l("1.750,00")]],
  folgeformeln: { z3s2: "z1s2 - z2s2", z4s2: "z3s2 * 0.02", z5s2: "z3s2 - z4s2", z7s2: "z5s2 + z6s2" },
};
const kalk = (f: BewertbareFrage, zeilen: number[], ...a: string[]) => teilPunkte(f, Object.fromEntries(zeilen.map((r, i) => [`${String(r)},1`, a[i]])));
const teil = (...a: string[]) => kalk(bezug, [1, 2, 3, 4, 6], ...a);

describe("Kalkulation: Folgefehler", () => {
  it("nur die erste falsche Zelle kostet", () => {
    expect(teil("300", "1700", "34", "1666", "1750")).toBe(1);
    expect(teil("200", "1800", "36", "1764", "1848")).toBeCloseTo(4 / 5, 9);
    expect(teil("200,00 €", "1.800 EUR", "= 36", "1.764,00", "1848")).toBeCloseTo(4 / 5, 9);
    expect(teil("€ 200", "€ 1.800", "€ 36", "€ 1.764", "€ 1.848")).toBeCloseTo(4 / 5, 9);
  });
  it("ein zweiter eigener Fehler kostet wieder, der Rest folgt ihm", () => {
    expect(teil("200", "1800", "40", "1760", "1844")).toBeCloseTo(3 / 5, 9);
  });
  it("mit dem richtigen Wert weiter zaehlt ebenso", () => {
    expect(teil("200", "1700", "34", "1666", "1750")).toBeCloseTo(4 / 5, 9);
  });
  it("Vorgaenger leer oder Text: nichts zum Weiterrechnen", () => {
    expect(teil("", "1800", "36", "", "1848")).toBeCloseTo(1 / 5, 9);   // 36 folgt aus 1800, der Rest aus nichts
    expect(teil("abc", "1800", "", "", "")).toBe(0);
  });
  it("geraten: ueberall dieselbe Zahl, winzig oder falsches Vorzeichen", () => {
    expect(teil("0", "0", "0", "0", "0")).toBe(0);
    expect(teil("5", "5", "5", "5", "5")).toBe(0);
    expect(teil("1999", "1", "0,02", "", "")).toBeCloseTo(1 / 5, 9);     // 0,02 traefe die Toleranz blind
    expect(teil("3000", "-1000", "", "", "")).toBe(0);
  });
  it("ohne Formeln wie bisher je Zelle", () => {
    expect(kalk({ ...bezug, folgeformeln: undefined }, [1, 2, 3, 4, 6], "200", "1800", "36", "1764", "1848")).toBe(0);
  });
  it("die Einheit aus dem Zeilennamen gilt auch bei Teilpunkten und Folgewerten", () => {
    const f: BewertbareFrage = { typ: "kalkulation", kopf: ["", ""], zeilen: [[v("Verbrauch am Tag (kWh)"), l("9,6")], [v("Verbrauch im Monat (kWh)"), l("288")]], folgeformeln: { z2s2: "z1s2 * 30" } };
    expect(kalk(f, [0, 1], "9,6 kWh", "1")).toBe(0.5);
    expect(kalk(f, [0, 1], "9 kWh", "270 kWh")).toBe(0.5);
    expect(kalk(f, [0, 1], "9 kWh", "270 Wh")).toBe(0);
  });
  it("gerundet wird ein Folgewert nur so grob wie die Loesung", () => {
    const f: BewertbareFrage = { typ: "kalkulation", kopf: ["", ""], zeilen: [[v("s"), l("4.800")], [v("h"), l("1,33", "1,3")], [v("x2"), l("9.600")]], folgeformeln: { z2s2: "z1s2 / 3600", z3s2: "z1s2 * 2" } };
    expect(kalk(f, [0, 1, 2], "4.000", "1,11", "8.000")).toBeCloseTo(2 / 3, 9);
    expect(kalk(f, [0, 1, 2], "4.000", "1,1", "8.000")).toBeCloseTo(2 / 3, 9);
    expect(kalk(f, [0, 1, 2], "4.000", "1", "")).toBe(0);
    expect(kalk(f, [0, 1, 2], "4.000,4", "", "8.001")).toBe(0);         // 8.000,8 ist nicht gerundet verlangt
  });
  it("Prozentzelle: der Folgewert gilt mit und ohne Zeichen", () => {
    const f: BewertbareFrage = { typ: "kalkulation", kopf: ["", ""], zeilen: [[v("Abw."), l("1.500")], [v("Quote"), l("7,5 %", "7,5")]], folgeformeln: { z2s2: "z1s2 / 20000 * 100" } };
    expect(kalk(f, [0, 1], "1.000", "5 %")).toBe(0.5);
    expect(kalk(f, [0, 1], "1.000", "5")).toBe(0.5);
  });
  it("eine Null zaehlt nur, wenn sie aus Werten ungleich 0 entsteht", () => {
    const f: BewertbareFrage = { typ: "kalkulation", kopf: ["", ""], zeilen: [[v("SAZ"), l("5")], [v("FAZ"), l("3")], [v("GP"), l("2")]], folgeformeln: { z3s2: "z1s2 - z2s2" } };
    expect(kalk(f, [0, 1, 2], "3", "3", "0")).toBeCloseTo(2 / 3, 9);
    expect(kalk(f, [0, 1, 2], "0", "0", "0,0")).toBe(0);
  });
});

it("die Einheit der Loesung gilt auch beim Folgewert", () => {
  const f = (e: string): BewertbareFrage => ({ typ: "kalkulation", kopf: ["", ""], zeilen: [[v("Netto"), l("3 " + e)], [v("Brutto"), l("6 " + e)]], folgeformeln: { z2s2: "z1s2 * 2" } });
  expect(folgeformelFehler(f("TB"))).toBe("");
  expect(kalk(f("TB"), [0, 1], "4 TB", "8 GB")).toBe(0);
  expect(kalk(f("TB"), [0, 1], "4 TB", "8 TB")).toBe(0.5);
  expect(kalk(f("Sekunden"), [0, 1], "7 Sekunden", "14 Sekunden")).toBe(0.5);
});

describe("Schreibtischtest: Folgefehler", () => {
  const trace: BewertbareFrage = { typ: "trace", zeilen: [["1", "1", "1"], ["2", "3", "3"], ["3", "6", "6"]],
    folgeformeln: { z1s3: "z1s2", z2s2: "z1s2 + z2s1", z2s3: "z2s2", z3s2: "z2s2 + z3s1", z3s3: "z3s2" } };
  it("eine Null aus einer mitgerechneten Null zaehlt (M04-947: nur zahl im 1. Durchlauf falsch)", () => {
    const f = (FRAGEN as readonly BewertbareFrage[]).find((x) => Reflect.get(x, "id") === "M04-947")!;
    expect(teilPunkte(f, [["1", "3", "1", "3"], ["2", "1", "0", "1"], ["3", "0", "0", "0"]])).toBeCloseTo(11 / 12, 9);
    expect(teilPunkte(f, [["1", "0", "0", "0"], ["2", "0", "0", "0"], ["3", "0", "0", "0"]])).toBeLessThanOrEqual(6 / 12);
  });
  it("nur die Zaehlspalte richtig, sonst ueberall dieselbe Zahl: geraten, kein Folgefehler", () => {
    expect(teilPunkte(trace, [["1", "5", "5"], ["2", "5", "5"], ["3", "5", "5"]])).toBeCloseTo(3 / 9, 9);
  });
  it("Z2 Nr. 2: gleiche Zahlen aus richtigem Weiterrechnen sind nicht geraten (M04-944, M04-945)", () => {
    const hole = (id: string) => (FRAGEN as readonly BewertbareFrage[]).find((x) => Reflect.get(x, "id") === id)!;
    /* Start mit 1 statt 3: Danach bleibt 1 der kleinste Wert. Nur diese eine Zelle ist falsch. */
    expect(teilPunkte(hole("M04-944"), [["2", "3", "1", "1"], ["3", "9", "1", "1"], ["4", "2", "1", "1"], ["5", "5", "1", "1"]])).toBeCloseTo(15 / 16, 9);
    expect(teilPunkte(hole("M04-945"), [["2", "8", "12", "12"], ["3", "3", "12", "12"], ["4", "10", "12", "12"], ["5", "6", "12", "12"]])).toBeCloseTo(15 / 16, 9);
    /* Ohne die abgelesenen Werte bleibt es geraten; „1, 1, 1 …“ bei M04-901 auch. */
    expect(teilPunkte(hole("M04-944"), [["2", "1", "1", "1"], ["3", "1", "1", "1"], ["4", "1", "1", "1"], ["5", "1", "1", "1"]])).toBeCloseTo(4 / 16, 9);
    expect(teilPunkte(hole("M04-901"), [["1", "5", "5"], ["2", "5", "5"], ["3", "5", "5"], ["4", "5", "5"]])).toBeCloseTo(4 / 12, 9);
  });
  it("Formeln im Kreis halten an", () => {
    expect(teilPunkte({ typ: "trace", zeilen: [["1", "2", "3"]], folgeformeln: { z1s1: "z1s2", z1s2: "z1s1" } }, [["0", "0", "3"]])).toBeCloseTo(1 / 3, 9);
  });
  it("falscher Start, richtig weiter: nur eine Zelle fehlt", () => {
    expect(teilPunkte(trace, [["1", "2", "2"], ["2", "4", "4"], ["3", "7", "7"]])).toBeCloseTo(8 / 9, 9);
    expect(teilPunkte(trace, [["1", "1", "1"], ["2", "3", "3"], ["3", "6", "6"]])).toBe(1);
  });
  it("ein weiterer Fehler kostet wieder; fehlende Zeilen und kaputte Antworten geben nichts", () => {
    expect(teilPunkte(trace, [["1", "2", "2"], ["2", "5", "5"], ["3", "8", "8"]])).toBeCloseTo(7 / 9, 9);
    expect(teilPunkte(trace, [["1", "2", "2"]])).toBeCloseTo(2 / 9, 9);
    expect(teilPunkte(trace, "x")).toBe(0);
  });
});

describe("Formeln und Zahlen", () => {
  it("min, max, div, mod, auch verschachtelt", () => {
    const w = { z1s1: 17, z1s2: 5 };
    expect(folgeformelWert("div(z1s1, z1s2)", w)).toBe(3);
    expect(folgeformelWert("mod(z1s1, z1s2) + 1", w)).toBe(3);
    expect(folgeformelWert("min(z1s1, max(z1s2, 9))", w)).toBe(9);
    expect(folgeformelWert("max(-3, -4)", w)).toBe(-3);
    expect(folgeformelWert("10 - min(-3, z1s1) * 2", w)).toBe(16);
    expect(() => folgeformelWert("mod(z1s1, 0)", w)).toThrow("Division durch 0");
    expect(() => folgeformelWert("wurzel(z1s1, 2)", w)).toThrow();
  });
  it("zellenZahl liest Einheit, Vorzeichen und Gleichheitszeichen, keine Adressen und keinen Text", () => {
    expect(["= 1.800,50 €", "−5", "9,6 kWh", "5 %", "+3"].map(zellenZahl)).toEqual([1800.5, -5, 9.6, 5, 3]);
    expect(["", "10.0.0.0", "a=6, b=18", "–", undefined, "2,5,8,1 x3"].map(zellenZahl)).toEqual([NaN, NaN, NaN, NaN, NaN, NaN]);
  });
});

describe("folgeformelFehler (Pool-Pruefung)", () => {
  const mit = (folgeformeln: unknown) => folgeformelFehler({ ...bezug, folgeformeln });
  it("richtige Formeln: kein Fehler", () => { expect(folgeformelFehler(bezug)).toBe(""); });
  it.each([
    [{}, "kein Objekt"], [null, "kein Objekt"], [{ z1s2: "z2s2" }, "keine Lösungszelle"], [{ z9s9: "z2s2" }, "keine Lösungszelle"],
    [{ z2s2: "300" }, "ohne andere Zelle"], [{ z2s2: 5 }, "ohne andere Zelle"], [{ z3s2: "z1s2 - z2s2 * 2" }, "ergibt 1400, nicht 1.700,00"],
    [{ z3s2: "z5s2 + z4s2", z5s2: "z3s2 - z4s2" }, "im Kreis"], [{ z3s2: "z1s2 - z2s2 +" }, "Formel"], [{ z3s2: "z1s1 - z2s2" }, "unbekannte Variable"],
  ])("%j", (formeln, meldung) => { expect(mit(formeln)).toContain(meldung); });
});

describe("Pool: Fragen mit Folgeformeln", () => {
  const mit = (FRAGEN as readonly BewertbareFrage[]).filter((f) => f.folgeformeln !== undefined);
  it("mindestens je zwei Kalkulationen und Schreibtischtests", () => {
    expect(mit.filter((f) => f.typ === "kalkulation").length).toBeGreaterThanOrEqual(2);
    expect(mit.filter((f) => f.typ === "trace").length).toBeGreaterThanOrEqual(2);
  });
  it("jede Formel stimmt, die Musterloesung bleibt ganz richtig, leer gibt 0", () => {
    for (const f of mit) {
      expect(folgeformelFehler(f)).toBe("");
      const muster = f.typ === "trace" ? f.zeilen : Object.fromEntries(f.zeilen!.flatMap((row, r) => (row as Array<{ loesung?: string[] }>).flatMap((x, c) => (x.loesung ? [[`${String(r)},${String(c)}`, x.loesung[0]]] : []))));
      expect(gradeSim(f, muster)).toBe(true);
      expect(teilPunkte(f, f.typ === "trace" ? [] : {})).toBe(0);
    }
  });
});
