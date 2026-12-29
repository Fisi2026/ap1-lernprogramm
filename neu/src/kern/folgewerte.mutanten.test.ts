/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `folgewerte.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import type { BewertbareFrage } from "./bewertung.ts";
import { teilPunkte } from "./teilpunkte.ts";

const l = (...loesung: string[]) => ({ loesung });
const v = (x: string) => ({ v: x });
const tabelle = (zeilen: unknown[][], folgeformeln: Record<string, string>) =>
  ({ typ: "kalkulation", kopf: ["", ""], zeilen, folgeformeln }) as BewertbareFrage;
/** Antworten von oben nach unten in Spalte 2; gezaehlt wird in richtigen Zellen. */
const richtige = (f: BewertbareFrage, ...a: string[]) =>
  Math.round((teilPunkte(f, Object.fromEntries(a.map((x, i) => [`${String(i)},1`, x]))) ?? NaN) * a.length);

describe("Kalkulation: Folgefehler, die Punkte behalten", () => {
  it("darf die Lösung gerundet sein („1,3“ neben „1,33“), darf es der eigene Folgewert auch: 6.000 s sind 1,7 h", () => {
    const f = tabelle([[v("s"), l("4.800")], [v("h"), l("1,33", "1,3")]], { z2s2: "z1s2 / 3600" });
    expect(richtige(f, "6.000", "1,67")).toBe(1);
    expect(richtige(f, "6.000", "1,7")).toBe(1);
  });
  it("ist das richtige Ergebnis 0, zählt ein eigener Folgewert mit jedem Vorzeichen", () => {
    const f = tabelle([[v("SAZ"), l("3")], [v("FAZ"), l("3")], [v("Puffer"), l("0")]], { z3s2: "z1s2 - z2s2" });
    expect(richtige(f, "3", "5", "-2")).toBe(2);
    expect(richtige(f, "5", "3", "2")).toBe(2);
  });
  it("0 Stück zu 6 € sind 0 €: Eine Null, die mit einem Wert ungleich 0 gerechnet ist, ist nicht geraten – auch wenn beide Vorwerte falsch sind", () => {
    const f = tabelle([[v("Stück"), l("4")], [v("Preis"), l("5")], [v("Summe"), l("20")]], { z3s2: "z1s2 * z2s2" });
    expect(richtige(f, "0", "6", "0")).toBe(1);
  });
  it("überall dieselbe Zahl ist geraten, auch wenn Felder leer bleiben", () => {
    const f = tabelle([[v("Netto"), l("7")], [v("Faktor"), l("1")], [v("Brutto"), l("7")], [v("Rest"), l("3")]], { z3s2: "z1s2 * 1" });
    expect(richtige(f, "9", "", "9", "")).toBe(0);
    expect(richtige(f, "9", "", "9", "4")).toBe(1);
  });
});
