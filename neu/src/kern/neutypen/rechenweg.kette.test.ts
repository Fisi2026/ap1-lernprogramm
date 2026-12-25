/* Z315 (23.12.2026): fortlaufende Rechenkette und gerundetes Zeilenende – richtige Rechnungen in einer Zeile bekamen 0,25 bis 0,67. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { lage, liesZeilen } from "./rechenweg_zeile.ts";
import type { NeuFrage } from "./vertrag.ts";

const bild: NeuFrage = {
  id: "TEST-K1", typ: "rechenweg", einheit: "KB", frage: "Ein Bild hat 1.200 × 900 Pixel bei 16 Bit Farbtiefe. Berechne alle Schritte.",
  zwischen: [{ id: "px", name: "Pixelzahl", wert: 1080000, punkte: 1 }, { id: "bit", name: "Bit", wert: 17280000, punkte: 1, folge: "px*16" }, { id: "byte", name: "Byte", wert: 2160000, punkte: 1, folge: "bit/8" }],
  ergebnis: { id: "e", name: "KB", wert: 2160, punkte: 1, folge: "byte/1000" },
};
const platte: NeuFrage = {
  id: "TEST-K2", typ: "rechenweg", einheit: "GiB", frage: "Eine 6-TB-Festplatte. Berechne die Byte-Zahl und die Anzeige in GiB (auf eine Nachkommastelle).",
  zwischen: [{ id: "byte", name: "Byte", wert: 6e12, punkte: 1 }], ergebnis: { id: "e", name: "GiB", wert: 5587.9, punkte: 2, toleranz: 0.1, folge: "byte/1073741824" },
};
const urteil = (f: NeuFrage, zeilen: string[], ergebnis: string) => Object.fromEntries(RECHENWEG.bewerte(f, { zeilen, ergebnis }).map((u) => [u.id, u]));
const art = (z: string) => lage(liesZeilen([z])[0]!, 0.01).art;

describe("Z315: fortlaufende Rechenkette", () => {
  it("schlaegt jeden Zwischenwert der Kette vor, der Lerner bestaetigt", () => {
    const u = urteil(bild, ["1.200 · 900 = 1.080.000 Pixel · 16 = 17.280.000 Bit / 8 = 2.160.000 Byte / 1.000 = 2.160 KB"], "2.160 KB");
    for (const id of ["px", "bit", "byte"]) expect(u[id]).toMatchObject({ vorschlag: true, sicher: false });
  });
  it.each(["5 · 4 = 20 · 3 = 60", "100 - 20 = 80 + 5 = 85", "12.600 / 1.000 = 12,6 · 0,5 = 6,3"])("„%s“ ist stimmig", (z) => { expect(art(z)).toBe("ok"); });
  it.each(["5 · 4 = 21 · 3 = 63", "5 · 4 = 20 · 3 = 70", "5 · 4 = 3 · 20 · 2 = 120", "5 · 4 = 4 · 6 = 24", "0,05 · 0,1 = 0,01 · 100 = 1", "1 / 200 = 0,01 · 5.000 = 50", "2 / 3 = 0,66 · 1.000 = 660"])("„%s“ bleibt ein Rechenfehler", (z) => { expect(art(z)).toBe("abweichend"); });
  it("eine echte Gleichung „a = b = c“ bleibt stimmig", () => { expect(art("20 · 3 = 6 · 10 = 60")).toBe("ok"); });
  it("nach einem Rechenfehler in der Kette wird kein Zwischenwert vorgeschlagen", () => {
    expect(urteil(bild, ["1.200 · 900 = 1.080.000 · 16 = 17.280.000 / 8 = 2.200.000"], "2.200")["px"]).toMatchObject({ vorschlag: false });
  });
});

describe("Z315: Zeilenende gerundet, wie die Frage es verlangt", () => {
  const zeile = (ende: string) => [`6 TB = 6.000.000.000.000 Byte; 6.000.000.000.000 / 1.024^3 = ${ende} GiB`];
  it("die Rundung nimmt dem Zwischenwert nichts", () => { expect(urteil(platte, zeile("5.587,9"), "5.587,9")["byte"]).toMatchObject({ vorschlag: true, sicher: false }); });
  it.each(["1.000 / 3 = 333,3", "2.000 / 3 = 666,7"])("„%s“ ist richtig gerundet", (z) => { expect(art(z)).toBe("ok"); });
  it.each(["1.000 / 3 = 333,4", "1.000 / 3 = 333", "1.000 / 3 = 333,35", "0,35 - 0,07 = 0,3", "3.600 / 24.000 = 0,2"])("„%s“ ist falsch", (z) => { expect(art(z)).toBe("abweichend"); });
  it("ein falsches Zeilenende schon", () => { expect(urteil(platte, zeile("5.500"), "5.500")["byte"]).toMatchObject({ vorschlag: false }); });
});
