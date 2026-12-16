import { describe, expect, it } from "vitest";
import { FELDER } from "./felder.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil, brauchtBestaetigung } from "./vorschlag.ts";

const FRAGE = {
  typ: "felder", spalten: ["Verfahren", "Wert"], zeilen: [
    [{ fest: "RAID 1" }, { id: "t", art: "text", punkte: 2, begriffe: [["Spiegelung", "gespiegelt"]], muster: "Spiegelung der Daten" }],
    [{ id: "a", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 0 },
     { id: "z", art: "zahl", punkte: 1, loesung: [1.125], einheit: "€" }],
  ],
};
const befunde = (f: Record<string, unknown>): string[] => {
  const aus: string[] = [];
  FELDER.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const mitZelle = (z: Record<string, unknown>) => ({ ...FRAGE, zeilen: [[{ fest: "x" }, z]] });

describe("felder", () => {
  it("Musterantwort erreicht das Maximum, falsche nicht, Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(FRAGE);
    expect(befunde(FRAGE)).toEqual([]);
    expect(neuMaximum(FRAGE)).toBe(4);
    expect(neuGrade(FRAGE, neuLoesung(FRAGE))).toBe(true);
    expect(neuUrteile(FRAGE, neuFalsch(FRAGE)).map((u) => u.vorschlag)).toEqual([false, false, false]);
    expect(JSON.stringify(FRAGE)).toBe(vorher);
  });
  it("leer und kaputt: alles sicher falsch, Anteil 0, kein Wurf", () => {
    for (const a of [undefined, null, 5, {}, { werte: [] }, { werte: { t: " ", a: "0", z: 3 } }]) {
      const u = neuUrteile(FRAGE, a);
      expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([[false, true], [false, true], [false, true]]);
      expect(anteil(u, { t: true }, 4)).toBe(0);
    }
    for (const f of [{ typ: "felder" }, { typ: "felder", zeilen: [null, [1, null]] }]) {
      expect(neuUrteile(f, { werte: {} })).toEqual([]);
      expect(neuGrade(f, { werte: {} })).toBe(false);
      expect(befunde(f).length).toBeGreaterThan(0);
    }
  });
  it("Text zaehlt erst bestaetigt, Zahl und Auswahl sofort und nicht drehbar", () => {
    const u = neuUrteile(FRAGE, { werte: { t: "wird gespiegelt", a: 1, z: "1,125 €" } });
    expect(brauchtBestaetigung(u)).toBe(true);
    expect(anteil(u, {}, 4)).toBe(0.25);
    expect(anteil(u, { t: true, a: true }, 4)).toBe(0.75);
    expect(neuUrteile(FRAGE, { werte: { z: "1125" } })[2]?.vorschlag).toBe(false);
  });
  it("meldet kaputte und noch nicht gebaute Felder", () => {
    const ok = { id: "z", art: "zahl", punkte: 1, loesung: [3] };
    expect(befunde(mitZelle(ok))).toEqual([]);
    for (const x of [{ punkte: 0 }, { punkte: 0.3 }, { id: "" }, { fest: "a" }, { loesung: [] }, { loesung: ["3"] }, { toleranz: -1 }, { loesung: [0.02] }, { art: "adresse" }, { art: "mehrfach" }])
      expect(befunde(mitZelle({ ...ok, ...x })), JSON.stringify(x)).toHaveLength(1);
    const wahl = { id: "a", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 1 };
    for (const x of [{ optionen: ["ja"] }, { optionen: ["ja", "ja"] }, { optionen: ["", "ja"] }, { loesungIndex: 2 }, { loesungIndex: 0.5 }])
      expect(befunde(mitZelle({ ...wahl, ...x })), JSON.stringify(x)).toHaveLength(1);
    expect(befunde(mitZelle({ id: "t", art: "text", punkte: 1, begriffe: ["Redundanz"], muster: "Katze" }))).toHaveLength(1);
    expect(befunde(mitZelle({ ...ok, loesung: [0.02], toleranz: 0 }))).toEqual([]);
    expect(befunde({ ...FRAGE, zeilen: [[{ fest: "x", art: "text", punkte: 2 }, ok]] })).toHaveLength(1);
    expect(befunde({ ...FRAGE, zeilenFrei: true }).length).toBeGreaterThan(0);
    expect(befunde({ ...FRAGE, spalten: ["eine"] })).toHaveLength(1);
  });
});
