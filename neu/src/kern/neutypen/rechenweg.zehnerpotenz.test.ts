/* Z416 (23.12.2026): „12 TB = 1,2 · 10^13 Byte“ las die App als 1,2 – richtige Rechnungen bekamen 0,33. Dazu „31 Höheneinheiten“ im HE-Feld. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { lage, liesZeilen } from "./rechenweg_zeile.ts";
import { saubereZahl } from "./zahlfeld.ts";
import type { NeuFrage } from "./vertrag.ts";

const lies = (z: string) => liesZeilen([z])[0]!;
const video: NeuFrage = {
  id: "TEST-Z1", typ: "rechenweg", einheit: "GB", frage: "Ein Video hat 16 Mbit/s und dauert 2.400 Sekunden. Berechne Bit, Byte und GB.",
  zwischen: [{ id: "bit", name: "Bit", wert: 38400000000, punkte: 1 }, { id: "byte", name: "Byte", wert: 4800000000, punkte: 1, folge: "bit/8" }],
  ergebnis: { id: "e", name: "GB", wert: 4.8, punkte: 1, folge: "byte/1000000000" },
};
const vorschlaege = (zeilen: string[]) => RECHENWEG.bewerte(video, { zeilen, ergebnis: "4,8 GB" }).map((u) => u.vorschlag);

describe("Z416: Zehnerpotenz als Ergebnis einer Zeile", () => {
  it.each([
    ["12 * 1000^4 = 1,2*10^13 Byte", 1.2e13], ["12 · 1.000^4 = 1,2 · 10^13", 1.2e13], ["12 x 10^12 = 1,2 x 10^13 B", 1.2e13],
    ["Byte: 4,8*10^9", 4.8e9], ["12*10^12 = 1,2e13 Byte", 1.2e13], ["12*10^12 = 1,2 · 10¹³ Byte", 1.2e13], ["1000^3 = 10^9 Byte", 1e9],
    ["12*1000^4 = 1,2*10^13.", 1.2e13], ["12*1000^4 = 1,2*10^13 Byte (dezimal)", 1.2e13],
  ])("„%s“", (z, wert) => { expect(lies(z).wert).toBe(wert); expect(lage(lies(z), 0.01).art).toBe("ok"); });
  it("1,2e13 links vom Gleichheitszeichen", () => { expect(lage(lies("1,2e13 / 1099511627776 = 10,91"), 0.01).art).toBe("ok"); });
  it.each(["12 * 1000^4 = 1,2*10^12 Byte", "12 * 1000^4 = 12*10^13", "6 / 3 * 10^2 = 2"])("„%s“ bleibt ein Rechenfehler", (z) => { expect(lage(lies(z), 0.01).art).toBe("abweichend"); });
  it("die Rechenreihenfolge bleibt: 6 / 3 · 10^2 ist 200", () => {
    expect(lage(lies("6 / 3 · 10^2 = 200"), 0.01).art).toBe("ok");
    expect(lage(lies("6 : 3 · 10^2 = 200"), 0.01).art).not.toBe("abweichend");
  });
  it("gibt der richtigen Antwort alle Punkte und der falschen Potenz keine", () => {
    expect(vorschlaege(["16*10^6*2400 = 3,84*10^10 Bit", "3,84*10^10 / 8 = 4,8*10^9 Byte"])).toEqual([true, true, true]);
    expect(vorschlaege(["16*10^6*2400 = 3,84*10^9 Bit"])[0]).toBe(false);
  });
});

describe("Z416: Höheneinheiten ausgeschrieben", () => {
  it.each(["31 HE", "31 Höheneinheiten", "31"])("„%s“", (z) => { expect(saubereZahl(z, "HE")).toBe(31); });
  it("eine andere Einheit nicht", () => { expect(saubereZahl("31 Stunden", "HE")).toBeNull(); });
});
