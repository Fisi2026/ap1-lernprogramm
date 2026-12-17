/* Runde 426 (Typanalyse R2-2): welche Fragen Pruefformen sind, und dass die Ziehung sie wie eingestellt bevorzugt. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { leererStand, MIGRATIONEN, type Lernstand } from "./stand";
import { istPruefform, kandidaten, nurPruefform, pruefformTeil, PRUEFFORM_ANTEIL, uebenUndAuswahl } from "./auswahl";
import { klausurSicht } from "./klausur";
import { nachDemZiehen, ziehe } from "./ziehen";

const f = (x: object): Frage => ({ id: "X", modul: "M01", thema: "T", frage: "?", ...x }) as unknown as Frage;
const nachId = new Map(FRAGEN.map((q) => [q.id, q]));

describe("istPruefform", () => {
  it("Text nur mit Punkteliste, Pruefformen ja, Auswahlformen nein, bild nach unterTyp", () => {
    expect(istPruefform(f({ typ: "freitext" }))).toBe(false);
    expect(istPruefform(f({ typ: "erklaeren" }))).toBe(false);
    expect(istPruefform(f({ typ: "freitext", punkteliste: { nennungen: 1, punkte: [] } }))).toBe(true);
    expect(istPruefform(f({ typ: "erklaeren", punkteliste: { nennungen: 1, punkte: [] } }))).toBe(true);
    for (const typ of ["felder", "rechenweg", "kalkulation", "diagramm", "netzplan", "lueckentext", "trace", "gantt", "code"]) {
      expect(istPruefform(f({ typ })), typ).toBe(true);
    }
    for (const typ of ["mc", "mehrfach", "dropdown", "hotspot", "zuordnung", "reihenfolge", "konsole", "struktogramm"]) {
      expect(istPruefform(f({ typ })), typ).toBe(false);
    }
    expect(istPruefform(f({ typ: "bild", unterTyp: "mc" }))).toBe(false);
    expect(istPruefform(f({ typ: "bild" }))).toBe(false);
  });
});

describe("Weg B: Schalter „Prüfungsform“", () => {
  const anP = { ...leererStand(), pruefungsform: true } as Lernstand;

  it("aus: nie nur Pruefformen; an: genau PRUEFFORM_ANTEIL der Zuege", () => {
    expect(PRUEFFORM_ANTEIL).toBe(0.5);
    const aus = leererStand() as Lernstand;
    let an = 0;
    for (let z = 1; z <= 1000; z++) {
      expect(nurPruefform(aus, z)).toBe(false);
      if (nurPruefform(anP, z)) an++;
    }
    expect(an).toBeGreaterThanOrEqual(490);
    expect(an).toBeLessThanOrEqual(510);
  });

  it("Pruefform-Zug: nur Pruefformen der eigenen Stufe; keine da -> null (pruefer F2)", () => {
    const s1 = { ...anP, levelModus: "manuell", level: 2, uebenZaehler: [0, 1, 2, 3].find((n) => nurPruefform(anP, n + 1))! } as Lernstand;
    const alle = kandidaten(s1, FRAGEN);
    const teil = pruefformTeil(s1, alle, (id) => nachId.get(id))!;
    expect(teil.length).toBeGreaterThan(0);
    expect(teil.every((id) => istPruefform(nachId.get(id)!) && alle.includes(id))).toBe(true);
    expect(pruefformTeil(s1, alle.filter((id) => !istPruefform(nachId.get(id)!)), (id) => nachId.get(id))).toBeNull();
    expect(pruefformTeil({ ...s1, pruefungsform: false }, alle, (id) => nachId.get(id))).toBeNull();
  });

  it("erschoepftes Teil-Deck mischt nur sich neu, das uebrige `seen` bleibt (pruefer F1)", () => {
    const s0 = { ...anP, levelModus: "manuell", level: 2 } as Lernstand;
    const z = [0, 1, 2, 3].find((n) => nurPruefform(s0, n + 1))!;
    const teil = pruefformTeil({ ...s0, uebenZaehler: z } as Lernstand, kandidaten(s0, FRAGEN), (id) => nachId.get(id))!;
    const andere = kandidaten(s0, FRAGEN).find((id) => !teil.includes(id))!;
    const seen = Object.fromEntries([...teil, andere].map((id) => [id, true]));
    const s1 = { ...s0, uebenZaehler: z, seen } as Lernstand;
    const zug = ziehe({ stand: s1, alle: FRAGEN, nachId: (id) => nachId.get(id), letzteThemen: [], serie: [], heute: 0,
      rng: () => 0.5, generatorMoeglich: false }, (q) => uebenUndAuswahl(s1, q));
    expect(teil).toContain(zug.id);
    expect(zug.seen[andere]).toBe(true);
    expect(teil.some((id) => zug.seen[id])).toBe(false);
    expect(zug.deckNeu).toBe(false);
  });

  it("die Klausur-Sicht schaltet den Schalter ab", () => {
    expect(klausurSicht(anP).pruefungsform).toBe(false);
  });

  it("die Ziehung: an zieht auf Stufe 2 rund die Haelfte Pruefformen, aus nicht", () => {
    const lauf = (pruefungsform: boolean): number => {
      let stand = { ...leererStand(), levelModus: "manuell", level: 2, pruefungsform } as Lernstand;
      let x = 11;
      const rng = (): number => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
      let pruef = 0;
      for (let i = 0; i < 400; i++) {
        const z = ziehe({ stand, alle: FRAGEN, nachId: (id) => nachId.get(id), letzteThemen: [], serie: [], heute: 0, rng,
          generatorMoeglich: false }, (q) => uebenUndAuswahl(stand, q));
        const q = z.id ? nachId.get(z.id) : undefined;
        stand = nachDemZiehen(stand, z, q);
        if (q && istPruefform(q)) pruef++;
      }
      return pruef / 400;
    };
    /* gemessen (Probe 426, 10 000 Zuege, Stufe 2): aus 8 %, an 52 % */
    expect(lauf(false)).toBeLessThan(0.2);
    expect(lauf(true)).toBeGreaterThan(0.4);
  });

  it("Migration 4 -> 5 setzt den Schalter aus und laesst einen gesetzten Wert stehen", () => {
    expect(MIGRATIONEN[4]!({ version: 4 }).pruefungsform).toBe(false);
    expect(MIGRATIONEN[4]!({ version: 4, pruefungsform: true }).pruefungsform).toBe(true);
    expect(leererStand().pruefungsform).toBe(false);
  });
});
