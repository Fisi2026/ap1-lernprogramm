/* T3 (PLAN_IHK_TYPEN 4.3, 9, 14 Nr. 6): der Bewerter des Rechenwegs – je Schreibweise auf Papier ein Fall. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { termWert } from "./rechenweg_zeile.ts";
import { anteil, brauchtBestaetigung } from "./vorschlag.ts";
import type { ElementUrteil } from "./vertrag.ts";

/* Ausgedacht (kein Pruefungsinhalt): Schulung 6 · 300 €, dreimal; Ergebnis 3.600 + z2 + 1.800. */
const FRAGE = {
  typ: "rechenweg", einheit: "€",
  zwischen: [{ id: "z1", name: "Schulung", wert: 1800, punkte: 1 }, { id: "z2", wert: 5400, punkte: 1, folge: "z1*3" }],
  ergebnis: { id: "e", wert: 10800, punkte: 2, folge: "3600+z2+1800" },
  wege: [{ z2: "z1", e: 7200 }],
  musterweg: ["6 · 300 € = 1.800 €", "1.800 € · 3 = 5.400 €", "3.600 € + 5.400 € + 1.800 € = 10.800 €"],
};
type Frage = Record<string, unknown>;
const urteile = (f: Frage, zeilen: string[], ergebnis = ""): Record<string, ElementUrteil> =>
  Object.fromEntries(neuUrteile(f, { werte: { zeilen, ergebnis } }).map((u) => [u.id, u]));
const punkte = (f: Frage, zeilen: string[], ergebnis = ""): number => {
  const u = neuUrteile(f, { werte: { zeilen, ergebnis } });
  return anteil(u, {}, neuMaximum(f)) * neuMaximum(f);
};
const kurz = (u: ElementUrteil | undefined) => [u?.vorschlag, u?.sicher];
const befunde = (f: Frage): string[] => {
  const aus: string[] = [];
  RECHENWEG.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};

describe("rechenweg: Grundfaelle", () => {
  it("Musterantwort erreicht das Maximum, die falsche nicht, die Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(FRAGE);
    expect(befunde(FRAGE)).toEqual([]);
    expect(neuMaximum(FRAGE)).toBe(4);
    expect(neuGrade(FRAGE, neuLoesung(FRAGE))).toBe(true);
    expect(neuUrteile(FRAGE, neuFalsch(FRAGE)).map((u) => u.vorschlag)).toEqual([false, false, false]);
    expect(JSON.stringify(FRAGE)).toBe(vorher);
  });
  it("leer und kaputt: alles sicher falsch, Anteil 0, kein Wurf", () => {
    for (const a of [undefined, null, 5, {}, { werte: [] }, { werte: { zeilen: "1800", ergebnis: 10800 } }, { werte: { zeilen: ["", " "], ergebnis: " " } }]) {
      const u = neuUrteile(FRAGE, a);
      expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([[false, true], [false, true], [false, true]]);
      expect(anteil(u, { z1: true }, 4)).toBe(0);
    }
    for (const f of [{ typ: "rechenweg" }, { typ: "rechenweg", zwischen: [null, 3], ergebnis: "x" }]) {
      expect(neuUrteile(f, { werte: { zeilen: ["1"], ergebnis: "1" } })).toEqual([]);
      expect(neuGrade(f, neuLoesung(f))).toBe(false);
      expect(befunde(f).length).toBeGreaterThan(0);
    }
  });
  it("nur das Ergebnis richtig: 2 von 4, sicher", () => {
    expect(punkte(FRAGE, [], "10800")).toBe(2);
    expect(brauchtBestaetigung(neuUrteile(FRAGE, { werte: { zeilen: [], ergebnis: "10.800 €" } }))).toBe(false);
    expect(kurz(urteile(FRAGE, [], "10800 falsch").e)).toEqual([false, true]);
  });
});

describe("rechenweg: Reihenfolge und Mehrfachmenge", () => {
  it("die Zeilen duerfen in jeder Reihenfolge stehen", () => {
    expect(punkte(FRAGE, [...FRAGE.musterweg].reverse(), "10.800 €")).toBe(4);
    expect(punkte(FRAGE, ["5.400", "1.800"], "10800")).toBe(4);
  });
  it("jede Zeile zaehlt hoechstens einmal; gleiche Werte als Mehrfachmenge", () => {
    const gleich = { typ: "rechenweg", zwischen: [{ id: "a", wert: 50, punkte: 1 }, { id: "b", wert: 50, punkte: 1 }], ergebnis: { id: "e", wert: 100, punkte: 1 } };
    expect(punkte(gleich, ["50"], "100")).toBe(2);
    expect(punkte(gleich, ["50", "50"], "100")).toBe(3);
  });
});

describe("rechenweg: Folgefehler", () => {
  it("falscher Zwischenwert ohne Term: die Folgeschritte punkten", () => {
    const u = urteile(FRAGE, ["1.900", "1.900 · 3 = 5.700"], "11.100 €");
    expect(kurz(u.z1)).toEqual([false, true]);
    expect(kurz(u.z2)).toEqual([true, true]);
    expect(u.z2?.grund).toBe("Folgefehler aus Zeile 1.");
    expect(kurz(u.e)).toEqual([true, true]);
    expect(u.e?.grund).toBe("Folgefehler aus Zeile 2.");
  });
  it("eine ✗-Zeile (Term weicht ab) ist Kandidat: nur der eigene Schritt kostet", () => {
    const u = urteile(FRAGE, ["6 · 300 = 1.900", "1.900 · 3 = 5.700"], "11100");
    expect(kurz(u.z1)).toEqual([false, true]);
    expect(u.z1?.grund).toBe("Zeile 1: 6 · 300 ergibt 1.800, nicht 1.900.");
    expect(kurz(u.z2)).toEqual([true, true]);
    expect(u.e?.vorschlag).toBe(true);
  });
  it("falsches Weiterrechnen bleibt falsch", () => {
    expect(kurz(urteile(FRAGE, ["1.900", "5.000"], "11100").z2)).toEqual([false, true]);
  });
  it("Weg 7.200 € (Plan 14 Nr. 6): eine Zeile 1.800 und Ergebnis 7.200 = volle Punkte", () => {
    expect(punkte(FRAGE, ["1.800"], "7.200 €")).toBe(4);
    expect(punkte(FRAGE, ["1.800", "5.400"], "7.200 €")).toBe(4);
    expect(punkte(FRAGE, [], "7.200 €")).toBe(2);
  });
});

describe("rechenweg: Schreibweisen auf Papier", () => {
  it("Tausenderpunkt: 5.400 ist fuenftausendvierhundert", () => {
    expect(kurz(urteile(FRAGE, ["5.400"]).z2)).toEqual([true, true]);
    expect(kurz(urteile(FRAGE, ["1.800 · 3 = 5.400"]).z2)).toEqual([true, true]);
  });
  it("€ vor und hinter der Zahl", () => {
    expect(kurz(urteile(FRAGE, ["€ 1.800 · 3 = 5.400 €"]).z2)).toEqual([true, true]);
  });
  it("Zahl + Wort: „9.000 € Schulung“ ist 9000, nicht 9", () => {
    const f = { typ: "rechenweg", einheit: "€", zwischen: [{ id: "s", name: "Schulung", wert: 9000, punkte: 1 }],
      ergebnis: { id: "e", wert: 10800, punkte: 1, folge: "s+1800" } };
    expect(kurz(urteile(f, ["9.000 € Schulung"]).s)).toEqual([true, true]);
    expect(kurz(urteile(f, ["9 € Schulung"]).s)).toEqual([false, true]);
  });
  it("Zahl + Std.: Einheiten im Term stoeren nicht", () => {
    const f = { typ: "rechenweg", einheit: "€", zwischen: [{ id: "h", wert: 24, punkte: 1 }], ergebnis: { id: "k", wert: 1440, punkte: 1, folge: "h*60" } };
    const u = urteile(f, ["3 · 8 Std. = 24 Std.", "24 Std. · 60 €/Std. = 1.440 €"], "1.440 €");
    expect(kurz(u.h)).toEqual([true, true]);
    expect(kurz(u.k)).toEqual([true, true]);
    expect(kurz(urteile(f, ["3 · 8 Std. = 25 Std."]).h)).toEqual([false, true]);
  });
  it("Malzeichen ·, x, × und *", () => {
    for (const z of ["1.800 · 3 = 5.400", "1.800 x 3 = 5.400", "3 X 1.800 = 5.400", "1.800 × 3 = 5.400", "1800*3=5400"])
      expect(kurz(urteile(FRAGE, [z]).z2), z).toEqual([true, true]);
  });
  it("Prozentaufschlag „+ 19 %“ und Abschlag „− 3 %“", () => {
    const f = { typ: "rechenweg", einheit: "€", zwischen: [{ id: "b", wert: 2142, punkte: 1 }], ergebnis: { id: "e", wert: 4284, punkte: 1, folge: "b*2" } };
    expect(kurz(urteile(f, ["1.800 € + 19 % = 2.142 €"]).b)).toEqual([true, true]);
    expect(kurz(urteile(f, ["1.800 € + 19 % = 2.000 €"], "4000").b)).toEqual([false, true]);
    expect(termWert("2.000 € − 3 %", new Map())).toBeCloseTo(1940, 9);
    expect(termWert("1.800 · 19 %", new Map())).toBeCloseTo(342, 9);
  });
  it("Kette a = b = c: jede Gleichung einzeln, Zeilenwert ist der letzte Teil", () => {
    expect(kurz(urteile(FRAGE, ["1.800 · 3 = 5.400 = 5.400 €"]).z2)).toEqual([true, true]);
    const u = urteile(FRAGE, ["1.800 · 3 = 5.500 = 5.400"]).z2;
    expect(kurz(u)).toEqual([false, true]);
    expect(u?.grund).toBe("Zeile 1: 1.800 · 3 ergibt 5.400, nicht 5.500.");
  });
  it("benannte Groesse: Name oder id einer anderen Zeile steht fuer ihren Zeilenwert", () => {
    for (const zeilen of [["Schulung = 6 · 300 = 1.800", "Schulung · 3 = 5.400"], ["Schulung: 1.800 €", "3 · Schulung = 5.400"],
      ["z1 = 1.800", "z1 · 3 = 5.400"], ["schulung · 3 = 5.400", "1.800 € Schulung"]]) {
      const u = urteile(FRAGE, zeilen);
      expect([kurz(u.z1), kurz(u.z2)], zeilen.join(" | ")).toEqual([[true, true], [true, true]]);
    }
  });
  it("abweichender Term: ✗ sicher mit Grund", () => {
    const u = urteile(FRAGE, ["1.800", "3 · 1.800 = 9.000"]).z2;
    expect(kurz(u)).toEqual([false, true]);
    expect(u?.grund).toBe("Zeile 2: 3 · 1.800 ergibt 5.400, nicht 9.000.");
  });
  it("nicht auswertbarer Term: Treffer ist nur ein Vorschlag (unsicher)", () => {
    const alle = neuUrteile(FRAGE, { werte: { zeilen: ["Kosten je Kurs · 3 = 5.400"], ergebnis: "" } });
    const u = alle.find((x) => x.id === "z2");
    expect(kurz(u)).toEqual([true, false]);
    expect(u?.grund).toContain("Zeile 1");
    expect(brauchtBestaetigung(alle)).toBe(true);
    expect(anteil(alle, {}, 4)).toBe(0);
    expect(anteil(alle, { z2: true }, 4)).toBe(0.25);
  });
  it("ohne „=“ ist die Zeile nur ein Wert und zaehlt sicher", () => {
    expect(kurz(urteile(FRAGE, ["5.400 €"]).z2)).toEqual([true, true]);
  });
});

describe("rechenweg: weiterer Rechenschritt (F5)", () => {
  it("eine in sich richtige, nicht zugeordnete Zeile macht hoechstens einen offenen Schritt unsicher", () => {
    const alle = neuUrteile(FRAGE, { werte: { zeilen: ["1.800", "2 · 1.000 = 2.000", "4 · 1.000 = 4.000"], ergebnis: "" } });
    const offen = alle.filter((x) => !x.sicher);
    expect(offen.map((x) => [x.id, x.vorschlag])).toEqual([["z2", false]]);
    expect(offen[0]?.grund).toContain("Zeile 2");
    expect(neuUrteile(FRAGE, { werte: { zeilen: ["1.800", "2 · 1.000 = 2.000"], ergebnis: "" } }).filter((x) => !x.sicher)).toHaveLength(1);
  });
  it("sind alle Schritte getroffen, entfaellt er; eine Zeile mit dem Ergebniswert ist keiner", () => {
    expect(brauchtBestaetigung(neuUrteile(FRAGE, { werte: { zeilen: [...FRAGE.musterweg, "2 · 1.000 = 2.000"], ergebnis: "10.800" } }))).toBe(false);
    expect(brauchtBestaetigung(neuUrteile(FRAGE, { werte: { zeilen: ["1.800", "5.400", "3.600 + 5.400 + 1.800 = 10.800"], ergebnis: "" } }))).toBe(false);
  });
});

describe("rechenweg: pruefe", () => {
  const mit = (x: Frage): Frage => ({ ...FRAGE, ...x });
  it("meldet kaputte Schritte, Wege und Folgen", () => {
    expect(befunde(mit({ zwischen: [{ id: "z1", wert: 1800, punkte: 1 }, { id: "z2", wert: 5400, punkte: 1, folge: "z1*2" }] }))).toHaveLength(1);
    expect(befunde(mit({ zwischen: [{ id: "z 1", wert: 1800, punkte: 1 }] }))).not.toEqual([]);
    expect(befunde(mit({ zwischen: [{ id: "e", wert: 1800, punkte: 1 }] }))).not.toEqual([]);
    expect(befunde(mit({ zwischen: [{ id: "z1", wert: 1800, punkte: 0.3 }] }))).not.toEqual([]);
    expect(befunde(mit({ wege: [{ e: "z1" }] }))).toHaveLength(1);
    expect(befunde(mit({ wege: [{ x: 3 }] }))).toHaveLength(1);
    expect(befunde(mit({ wege: [{ z2: "z1", e: { wert: 7000, folge: "3600+z2+1800" } }] }))).toHaveLength(1);
    expect(befunde(mit({ wege: [{ z2: "z1", e: { wert: 7200, folge: "3600+z2+1800" } }] }))).toEqual([]);
    expect(befunde(mit({ musterweg: [""] }))).toHaveLength(1);
    expect(befunde(mit({ einheit: " " }))).toHaveLength(1);
    expect(befunde(mit({ zwischen: [], ergebnis: { id: "e", wert: 3, punkte: 1 }, wege: undefined }))).toEqual([]);
  });
});
