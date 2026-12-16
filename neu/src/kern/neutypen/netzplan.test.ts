import { describe, expect, it } from "vitest";
import { NETZPLAN } from "./netzplan.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil, brauchtBestaetigung } from "./vorschlag.ts";

/* A(3) → B(2), C(4) → D(1). Soll: A 0/3/0/3 GP0 FP0, B 3/5/5/7 GP2 FP2, C 3/7/3/7 GP0 FP0, D 7/8/7/8; Dauer 8; kritisch A, C, D. */
const VORGAENGE = [
  { id: "A", name: "Analyse", dauer: 3, vorgaenger: [] },
  { id: "B", name: "Bestellung", dauer: 2, vorgaenger: ["A"] },
  { id: "C", dauer: 4, vorgaenger: ["A"] },
  { id: "D", name: "Doku", dauer: 1, vorgaenger: ["B", "C"] },
];
const FRAGE = {
  typ: "netzplan", vorgaenge: VORGAENGE, gegeben: { A: { faz: 0 } },
  abfrage: { felder: ["faz", "fez", "saz", "sez", "gp"], kritischerPfad: true, projektdauer: true },
  gewichte: { vorgang: { A: 1 }, vorgangSonst: 2, kritischerPfad: 2, projektdauer: 1 },
};
type F = Record<string, unknown>;
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  NETZPLAN.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const urteile = (f: F, werte: unknown) => neuUrteile(f, { werte });
const nachId = (f: F, werte: unknown) => Object.fromEntries(urteile(f, werte).map((u) => [u.id, u]));
const voll = (f: F, werte: unknown): number => {
  const u = urteile(f, werte);
  return anteil(u, {}, neuMaximum(f));
};

describe("netzplan – Musterantwort, Maximum, Punkte", () => {
  it("Musterantwort erreicht das Maximum, die falsche nicht; die Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(FRAGE);
    expect(befunde(FRAGE)).toEqual([]);
    expect(neuMaximum(FRAGE)).toBe(1 + 2 * 3 + 2 + 1);
    expect(neuGrade(FRAGE, neuLoesung(FRAGE))).toBe(true);
    expect(neuGrade(FRAGE, neuFalsch(FRAGE))).toBe(false);
    expect(urteile(FRAGE, neuFalsch(FRAGE).werte).filter((u) => !u.vorschlag).map((u) => u.id)).toEqual(["A.fez"]);
    expect(JSON.stringify(FRAGE)).toBe(vorher);
    expect(neuLoesung(FRAGE).werte).toEqual({
      felder: {
        A: { fez: "3", saz: "0", sez: "3", gp: "0" },
        B: { faz: "3", fez: "5", saz: "5", sez: "7", gp: "2" },
        C: { faz: "3", fez: "7", saz: "3", sez: "7", gp: "0" },
        D: { faz: "7", fez: "8", saz: "7", sez: "8", gp: "0" },
      },
      kritischerPfad: ["A", "C", "D"], projektdauer: "8",
    });
  });
  it("vorgegebene Felder sind keine Elemente; der Kasten verteilt seine Punkte gleich", () => {
    const u = nachId(FRAGE, {});
    expect(u["A.faz"]).toBeUndefined();
    expect(u["A.fez"]?.punkte).toBeCloseTo(1 / 4);
    expect(u["B.gp"]?.punkte).toBeCloseTo(2 / 5);
    expect(u.kritischerPfad?.punkte).toBe(2);
    expect(u.projektdauer?.punkte).toBe(1);
    expect(urteile(FRAGE, {}).every((x) => x.sicher)).toBe(true);
  });
  it("gesamt verteilt sich auf alle Elemente; 5 von 6 Feldern richtig gibt den Bruchteil", () => {
    const f = { ...FRAGE, gegeben: undefined, abfrage: { felder: ["faz", "fez"] }, vorgaenge: VORGAENGE.slice(0, 3), gewichte: { gesamt: 2 } };
    expect(befunde(f)).toEqual([]);
    expect(neuMaximum(f)).toBe(2);
    const werte = { felder: { A: { faz: "0", fez: "3" }, B: { faz: "3", fez: "5" }, C: { faz: "3", fez: "99" } } };
    expect(voll(f, werte) * 2).toBeCloseTo(5 / 3);
  });
  it("fp wird abgefragt und gerechnet (netzplanBerechne setzt es)", () => {
    const f = { ...FRAGE, gegeben: {}, abfrage: { felder: ["fp"] }, gewichte: { vorgangSonst: 1 } };
    expect(befunde(f)).toEqual([]);
    expect(neuLoesung(f).werte).toEqual({ felder: { A: { fp: "0" }, B: { fp: "2" }, C: { fp: "0" }, D: { fp: "0" } } });
  });
});

describe("netzplan – richtig, falsch, gleichwertig, leer", () => {
  it("leere Antwort: alles sicher falsch, Anteil 0, nichts zu bestaetigen", () => {
    for (const w of [undefined, {}, { felder: {} }, { felder: { A: { fez: "" } } }]) {
      const u = urteile(FRAGE, w);
      expect(u.every((x) => !x.vorschlag && x.sicher)).toBe(true);
      expect(brauchtBestaetigung(u)).toBe(false);
      expect(anteil(u, {}, neuMaximum(FRAGE))).toBe(0);
    }
  });
  it("gleichwertig andere Schreibweisen: Zahl, Leerzeichen, Komma, Pfad in anderer Reihenfolge", () => {
    const u = nachId(FRAGE, { felder: { A: { fez: 3, sez: " 3 " }, B: { fez: "5,0" } }, kritischerPfad: ["D", "A", "C"], projektdauer: 8 });
    expect([u["A.fez"]?.vorschlag, u["A.sez"]?.vorschlag, u["B.fez"]?.vorschlag, u.kritischerPfad?.vorschlag, u.projektdauer?.vorschlag])
      .toEqual([true, true, true, true, true]);
    expect(u["A.fez"]?.grund).toBeUndefined();
  });
  it("falsch: Unsinn, falsche Zahl, falscher Pfad (zu viel oder zu wenig)", () => {
    const u = nachId(FRAGE, { felder: { A: { fez: "drei" }, B: { faz: "4" } }, kritischerPfad: ["A", "B", "C", "D"] });
    expect([u["A.fez"]?.vorschlag, u["B.faz"]?.vorschlag, u.kritischerPfad?.vorschlag]).toEqual([false, false, false]);
    expect(nachId(FRAGE, { kritischerPfad: ["A", "C"] }).kritischerPfad?.vorschlag).toBe(false);
  });
});

describe("netzplan – Folgefehler (Plan 4.4: gegen die Vorwerte DES LERNERS)", () => {
  it("ein falsches FEZ am Anfang: alles danach Folgerichtige zaehlt, mit Grund", () => {
    /* A.fez 4 statt 3 → B 4/6, C 4/8, D 8/9, Dauer 9; rueckwaerts D 8/9, C 4/8, B 6/8, A sez 4 saz 0? (sez = min(6,4) = 4, saz = 4−3 = 1) */
    const werte = {
      felder: {
        A: { fez: "4", sez: "4", saz: "1", gp: "1" },
        B: { faz: "4", fez: "6", sez: "8", saz: "6", gp: "2" },
        C: { faz: "4", fez: "8", sez: "8", saz: "4", gp: "0" },
        D: { faz: "8", fez: "9", sez: "9", saz: "8", gp: "0" },
      },
      kritischerPfad: ["C", "D"], projektdauer: "9",
    };
    const u = nachId(FRAGE, werte);
    expect(u["A.fez"]?.vorschlag).toBe(false);
    const rest = Object.values(u).filter((x) => x.id !== "A.fez");
    expect(rest.filter((x) => !x.vorschlag).map((x) => x.id)).toEqual([]);
    expect(u["D.fez"]?.grund).toMatch(/Folgefehler/);
    expect(u.kritischerPfad?.grund).toMatch(/Folgefehler/);
    expect(u.projektdauer?.grund).toMatch(/Folgefehler/);
    expect(u["B.gp"]?.grund).toBeUndefined();   // 2 ist auch das Soll
  });
  it("ein Folgefeld, das auch aus den eigenen Vorwerten nicht folgt, bleibt falsch", () => {
    const u = nachId(FRAGE, { felder: { A: { fez: "4" }, B: { faz: "5" } } });
    expect(u["B.faz"]?.vorschlag).toBe(false);
  });
  it("SEZ am Ende folgt dem eigenen groessten FEZ, nicht einer erfundenen Projektdauer (pruefer T4)", () => {
    expect(nachId(FRAGE, { felder: { D: { fez: "10", sez: "10" } } })["D.sez"]?.vorschlag).toBe(true);
    const u = nachId(FRAGE, { felder: { D: { sez: "20" } }, projektdauer: "20" });
    expect([u["D.sez"]?.vorschlag, u.projektdauer?.vorschlag]).toEqual([false, false]);
  });
  it("GP folgt auch aus SEZ − FEZ (pruefer T4)", () => {
    /* B: FEZ 6 statt 5 (falsch), SEZ 7 → GP = 7 − 6 = 1 ist folgerichtig. */
    const u = nachId(FRAGE, { felder: { B: { fez: "6", sez: "7", gp: "1" } } });
    expect([u["B.fez"]?.vorschlag, u["B.gp"]?.vorschlag, u["B.gp"]?.grund]).toEqual([false, true, expect.stringMatching(/Folgefehler/)]);
  });
  it("Dezimaldauern: kritischer Pfad mit Toleranz, Loesung ohne Rundungsrest", () => {
    const f = { typ: "netzplan", vorgaenge: [{ id: "A", dauer: 0.1, vorgaenger: [] }, { id: "B", dauer: 0.2, vorgaenger: ["A"] }],
      abfrage: { felder: ["fez"], kritischerPfad: true }, gewichte: { vorgangSonst: 1, kritischerPfad: 1 } };
    expect(befunde(f)).toEqual([]);
    expect(neuLoesung(f).werte).toEqual({ felder: { A: { fez: "0,1" }, B: { fez: "0,3" } }, kritischerPfad: ["A", "B"] });
    expect(nachId(f, { kritischerPfad: ["A", "B"] }).kritischerPfad?.grund).toBeUndefined();
  });
  it("leere Vorwerte zaehlen als Soll – kein Folgefehler aus Luecken", () => {
    expect(nachId(FRAGE, { felder: { B: { faz: "4" } } })["B.faz"]?.vorschlag).toBe(false);
  });
});

describe("netzplan – kaputte Daten werfen nicht, pruefe meldet sie", () => {
  const kaputt: Array<[string, F]> = [
    ["Zyklus", { ...FRAGE, gegeben: {}, vorgaenge: [{ id: "A", dauer: 1, vorgaenger: ["B"] }, { id: "B", dauer: 1, vorgaenger: ["A"] }] }],
    ["unbekannter Vorgaenger", { ...FRAGE, gegeben: {}, vorgaenge: [{ id: "A", dauer: 1, vorgaenger: ["X"] }] }],
    ["leere Liste", { ...FRAGE, gegeben: {}, vorgaenge: [] }],
    ["kein Array", { ...FRAGE, vorgaenge: "A" }],
    ["negative Dauer", { ...FRAGE, gegeben: {}, vorgaenge: [{ id: "A", dauer: -1, vorgaenger: [] }] }],
    ["doppelte id", { ...FRAGE, gegeben: {}, vorgaenge: [{ id: "A", dauer: 1, vorgaenger: [] }, { id: "A", dauer: 2, vorgaenger: [] }] }],
  ];
  it.each(kaputt)("%s", (_n, f) => {
    const vorher = JSON.stringify(f);
    expect(() => urteile(f, { felder: { A: { faz: "0" } }, projektdauer: "1" })).not.toThrow();
    expect(urteile(f, neuLoesung(f).werte).every((u) => !u.vorschlag)).toBe(true);
    expect(befunde(f).length).toBeGreaterThan(0);
    expect(JSON.stringify(f)).toBe(vorher);
  });
  it("kaputte werte werfen nicht", () => {
    for (const w of [null, 7, "x", [], { felder: 3 }, { felder: { A: null } }, { kritischerPfad: "A" }, { projektdauer: {} }]) {
      expect(() => urteile(FRAGE, w)).not.toThrow();
      expect(urteile(FRAGE, w).every((u) => !u.vorschlag)).toBe(true);
    }
  });
  it("meldet falsche Abfrage, Gegebenes gegen die Loesung und Gewichte", () => {
    expect(befunde({ ...FRAGE, abfrage: { felder: ["faz", "xyz"] } })).toContain("abfrage.felder (faz, fez, saz, sez, gp, fp; ohne Doppel)");
    expect(befunde({ ...FRAGE, gegeben: { A: { faz: 1 } } })).toContain("gegeben.A (passt zur Loesung)");
    expect(befunde({ ...FRAGE, gegeben: { X: { faz: 0 } } })).toContain("gegeben.X (bekannter Vorgang)");
    expect(befunde({ ...FRAGE, abfrage: { felder: [] } })).toContain("abfrage (mindestens ein Feld, Pfad oder Dauer)");
    expect(befunde({ ...FRAGE, gewichte: undefined })).toContain("gewichte");
    expect(befunde({ ...FRAGE, gewichte: { ...FRAGE.gewichte, vorgangSonst: 0.3 } }).join()).toMatch(/vorgangSonst/);
    expect(befunde({ ...FRAGE, gewichte: { gesamt: 9, vorgangSonst: 1 } }).join()).toMatch(/gesamt steht allein/);
    expect(befunde({ ...FRAGE, gewichte: { vorgang: { A: 1 }, vorgangSonst: 2, projektdauer: 1 } }).join()).toMatch(/kritischerPfad/);
    expect(befunde({ ...FRAGE, abfrage: { felder: ["faz"] }, gewichte: { vorgangSonst: 1, kritischerPfad: 1 } }).join()).toMatch(/kritischerPfad/);
    expect(befunde({ ...FRAGE, gewichte: { ...FRAGE.gewichte, vorgang: { A: 1, Z: 1 } } })).toContain("gewichte.vorgang.Z (Vorgang mit abgefragten Feldern)");
    /* Alle Kaesten mit eigenem Gewicht: vorgangSonst waere ohne Wirkung. */
    expect(befunde({ ...FRAGE, gewichte: { vorgang: { A: 1, B: 1, C: 1, D: 1 }, vorgangSonst: 2, kritischerPfad: 2, projektdauer: 1 } }))
      .toContain("gewichte.vorgangSonst (ohne Wirkung)");
  });
});
