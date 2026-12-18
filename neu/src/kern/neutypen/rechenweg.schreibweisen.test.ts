/* FQ-2 (Nutzer-Entscheid 18.12.2026, Fragen-Audit): Schreibweisen, die die App vorher nicht nachrechnen konnte – auch in
   22 von 92 Musterloesungen. U1 Etikett vor „:“ ohne reinen Namen · U2 „;“-Ketten · U3 Einheit = Name einer anderen Zeile ·
   U5 „% von“ · Name vor einer Klammer. Dazu die Sicherungen: eine Ersatzlesart wird nur genommen, wenn sie stimmt. */
import { describe, expect, it } from "vitest";
import { lage, liesZeilen } from "./rechenweg_zeile.ts";

const art = (zeilen: string[], nr = 1): string => lage(liesZeilen(zeilen).find((z) => z.nr === nr)!, 0.01).art;

describe("U1 Etikett vor dem Doppelpunkt", () => {
  it.each([
    "Mit 25 % Reserve: 1.200 W · 1,25 = 1.500 W",
    "4 Jahre: 372,6 kWh · 4 = 1.490,4 kWh",
    "Ist-Kosten: 48 h · 90 €/h = 4.320 €",
    "Ausfallanteil 0,3 %: 43.200 min · 0,003 = 129,6 min",
    "Bei 24 V: I = 10 W / 24 V = 0,42 A",
    "6 TB: 6 · 10^12 = 6.000.000.000.000 Byte",
  ])("%s → ok", (z) => expect(art([z])).toBe("ok"));
  it("falsches Ergebnis hinter einem Etikett bleibt unklar (kein falsches ok)", () => {
    expect(art(["Mit 25 % Reserve: 1.200 W · 1,25 = 1.400 W"])).toBe("unklar");
  });
  it("„:“ als Geteilt-Zeichen wird nicht als Etikett abgeschnitten (sonst „2 = 150“ abweichend)", () => {
    expect(art(["Preis 300 Euro : 2 = 150"])).toBe("unklar");
  });
});

describe("U2 Ketten mit „;“", () => {
  it("rechnet mit dem Wert davor weiter", () => {
    expect(art(["A: 6.000 € · 0,88 = 5.280 €; · 0,98 = 5.174,40 €"])).toBe("ok");
    expect(art(["Strom A: 55 W · 2.000 h · 5 / 1.000 = 550 kWh; 550 kWh · 0,32 €/kWh = 176 €"])).toBe("ok");
  });
  it("ein falscher zweiter Schritt ist abweichend", () => {
    expect(art(["A: 6.000 € · 0,88 = 5.280 €; · 0,98 = 5.000 €"])).toBe("abweichend");
  });
  it("ohne „=“ in jedem Stueck bleibt die Zeile eine Kette (Semikolon im Text)", () => {
    expect(art(["Kosten; netto: 6 · 300 = 1.800"])).toBe("ok");
  });
});

describe("U3 Einheit gleich dem Namen einer anderen Zeile", () => {
  it("„Wh“/„kWh“ hinter einer Zahl sind Einheiten", () => {
    const zeilen = ["kWh: 12.600 Wh / 1.000 = 12,6 kWh", "Kosten: 12,6 kWh · 0,34 €/kWh = 4,28 €"];
    expect(art(zeilen, 1)).toBe("ok");
    expect(art(zeilen, 2)).toBe("ok");
  });
  it("als Wort ohne Zahl davor bleibt es ein Name", () => {
    expect(art(["Byte: 17.280.000 / 8 = 2.160.000", "KB = Byte / 1.000 = 2.160"], 2)).toBe("ok");
  });
});

describe("U5 „% von“ und Name vor einer Klammer", () => {
  it("„20 % von 1.800 €“", () => {
    expect(art(["Restwert: 20 % von 1.800 € = 360 €"])).toBe("ok");
    expect(art(["Restwert: 20 % von 1.800 € = 300 €"])).toBe("abweichend");
  });
  it("„FEZ (FAZ + Dauer): …“ benennt die Zeile", () => {
    const zeilen = ["FEZ (FAZ + Dauer): 6 + 5 = 11", "SEZ (SAZ + Dauer): 10 + 5 = 15", "GP = SEZ − FEZ = 15 − 11 = 4"];
    expect(zeilen.map((_, i) => art(zeilen, i + 1))).toEqual(["ok", "ok", "ok"]);
  });
});
