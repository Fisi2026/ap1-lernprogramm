import { describe, expect, it } from "vitest";
import beispiele from "../../../../tools/batches/neu_gantt.json";
import { GANTT } from "./gantt.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil, brauchtBestaetigung } from "./vorschlag.ts";

/* A(3) → B(2), C(4) → D(1). Soll: A 1–3, B 4–5, C 4–7, D 8–8. */
const VORGAENGE = [
  { id: "A", name: "Analyse", dauer: 3, vorgaenger: [] },
  { id: "B", name: "Bestellung", dauer: 2, vorgaenger: ["A"] },
  { id: "C", dauer: 4, vorgaenger: ["A"] },
  { id: "D", name: "Doku", dauer: 1, vorgaenger: ["B", "C"] },
];
const FRAGE = {
  typ: "gantt", zeitachse: { von: 1, bis: 10, einheit: "Tag" }, vorgaenge: VORGAENGE, gegeben: ["A"],
  abfrage: { balken: true, abhaengigkeiten: true }, gewichte: { balken: 1, abhaengigkeit: 0.5 },
};
const OHNE = { ...FRAGE, abfrage: { balken: true }, gewichte: { balken: 1 } };
type F = Record<string, unknown>;
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  GANTT.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const urteile = (f: F, werte: unknown) => neuUrteile(f, { werte });
const nachId = (f: F, werte: unknown) => Object.fromEntries(urteile(f, werte).map((u) => [u.id, u]));
const richtige = (f: F, werte: unknown) => urteile(f, werte).filter((u) => u.vorschlag).map((u) => u.id);
const zeit = (start: unknown, ende: unknown) => ({ start, ende });

describe("gantt – Musterantwort, Maximum", () => {
  it("Musterantwort erreicht das Maximum, die falsche nicht; die Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(FRAGE);
    expect(befunde(FRAGE)).toEqual([]);
    expect(neuMaximum(FRAGE)).toBe(3 + 4 * 0.5);
    expect(neuLoesung(FRAGE).werte).toEqual({
      zeiten: { B: zeit("4", "5"), C: zeit("4", "7"), D: zeit("8", "8") },
      vorgaenger: { B: ["A"], C: ["A"], D: ["B", "C"] },
    });
    expect(neuGrade(FRAGE, neuLoesung(FRAGE))).toBe(true);
    expect(neuGrade(FRAGE, neuFalsch(FRAGE))).toBe(false);
    expect(urteile(FRAGE, neuFalsch(FRAGE).werte).filter((u) => !u.vorschlag).map((u) => u.id)).toEqual(["B.balken"]);
    expect(JSON.stringify(FRAGE)).toBe(vorher);
  });
  it("nur Abhaengigkeiten: die falsche Antwort leert eine Zeile", () => {
    const f = { ...FRAGE, gegeben: undefined, abfrage: { balken: false, abhaengigkeiten: true }, gewichte: { abhaengigkeit: 1 } };
    expect(befunde(f)).toEqual([]);
    expect(neuGrade(f, neuLoesung(f))).toBe(true);
    expect(neuGrade(f, neuFalsch(f))).toBe(false);
  });
  it("die drei Beispielfragen sind gueltig und ihre Musterantwort erreicht das Maximum", () => {
    expect(beispiele.length).toBe(3);
    for (const f of beispiele) {
      expect(befunde(f)).toEqual([]);
      expect(neuGrade(f, neuLoesung(f))).toBe(true);
      expect(neuGrade(f, neuFalsch(f))).toBe(false);
    }
  });
});

describe("gantt – richtig, falsch, gleichwertig, leer", () => {
  it("leere Antwort: alles sicher falsch, nichts zu bestaetigen", () => {
    for (const w of [undefined, {}, { zeiten: {} }, { zeiten: { B: zeit("", "") }, vorgaenger: { B: [] } }]) {
      const u = urteile(FRAGE, w);
      expect(u.every((x) => !x.vorschlag && x.sicher)).toBe(true);
      expect(brauchtBestaetigung(u)).toBe(false);
      expect(anteil(u, {}, neuMaximum(FRAGE))).toBe(0);
    }
  });
  it("gleichwertige Schreibweisen: Zahl, Leerzeichen, Komma, Einheit; fremde Einheit ist falsch", () => {
    expect(richtige(OHNE, { zeiten: { B: zeit(4, " 5 "), C: zeit("4,0", "7 Tage"), D: zeit("8", "8 €") } })).toEqual(["B.balken", "C.balken"]);
  });
  it("Start UND Ende muessen stimmen", () => {
    expect(richtige(OHNE, { zeiten: { B: zeit("4", "6"), C: zeit("5", "7"), D: { ende: "8" } } })).toEqual([]);
  });
  it("Abhaengigkeiten je Paar; ueberzaehlige Kreuze heben in der Zeile auf", () => {
    expect(richtige(FRAGE, { vorgaenger: { D: ["C"], B: ["A"] } })).toEqual(["B.nach.A", "D.nach.C"]);
    const alle = { vorgaenger: { B: ["A", "C", "D"], C: ["A", "B", "D"], D: ["A", "B", "C"] } };
    expect(richtige(FRAGE, alle)).toEqual(["D.nach.B"]);
    expect(nachId(FRAGE, alle)["B.nach.A"]?.grund).toMatch(/Abzug/);
  });
  it("alles ankreuzen bringt nie volle Punkte; die Musterkreuze plus eines zu viel verlieren je Zeile ein Paar", () => {
    const alle = { vorgaenger: { B: ["A", "C", "D"], C: ["A", "B", "D"], D: ["A", "B", "C"] } };
    const punkte = (w: unknown) => urteile(FRAGE, w).filter((u) => u.vorschlag).reduce((n, u) => n + u.punkte, 0);
    expect(neuGrade(FRAGE, { werte: alle })).toBe(false);
    expect(punkte(alle)).toBe(0.5);   // nur D.nach.B, von 2,0 aus den Paaren
    expect(punkte(alle)).toBeLessThan(2);
    /* B und C haben nur den Vorgaenger A: ein Kreuz zu viel hebt ihn auf; D ({B,C}) behaelt eines. */
    const einsZuViel = { vorgaenger: { B: ["A", "C"], C: ["A", "B"], D: ["B", "C", "A"] } };
    expect(richtige(FRAGE, einsZuViel)).toEqual(["D.nach.B"]);
    /* genau die Muster-Kreuze: alle drei Zeilen voll */
    expect(punkte({ vorgaenger: { B: ["A"], C: ["A"], D: ["B", "C"] } })).toBe(2);
  });
});

describe("gantt – Zeitachse ab 0", () => {
  const NULL = { ...FRAGE, zeitachse: { von: 0, bis: 10, einheit: "Tag" } };
  it("von 0 ist gueltig; gerechnet wird ab Tag 1, Tag 0 ist nie richtig", () => {
    expect(befunde(NULL)).toEqual([]);
    expect(neuLoesung(NULL).werte).toEqual(neuLoesung(FRAGE).werte);
    expect(neuGrade(NULL, neuLoesung(NULL))).toBe(true);
    expect(richtige({ ...NULL, abfrage: { balken: true }, gewichte: { balken: 1 } }, { zeiten: { B: zeit("3", "4"), C: zeit("3", "6"), D: zeit("9", "9") } })).toEqual([]);   // um einen Tag verschoben: B, C falsch, D weder richtig (8) noch max(4, 6)+1
    const ohneA = { ...OHNE, zeitachse: NULL.zeitachse, gegeben: undefined };
    expect(richtige(ohneA, { zeiten: { A: zeit("0", "2") } })).toEqual([]);
    expect(richtige(ohneA, { zeiten: { A: zeit("1", "3") } })).toEqual(["A.balken"]);
  });
});

describe("gantt – Folgefehler", () => {
  it("falscher Anfang, folgerichtig weitergerechnet, zaehlt mit Grund", () => {
    /* B eine Stufe zu spaet (5–6), C richtig, D = max(6, 7)+1; dann C zu spaet (6–9) → D 10. */
    const u = nachId(OHNE, { zeiten: { B: zeit("5", "6"), C: zeit("6", "9"), D: zeit("10", "10") } });
    expect([u["B.balken"]?.vorschlag, u["C.balken"]?.vorschlag, u["D.balken"]?.vorschlag]).toEqual([false, false, true]);
    expect(u["D.balken"]?.grund).toMatch(/Folgefehler/);
  });
  it("Ende muss zur Dauer passen; ein Vorgang ohne Vorgaenger beginnt immer an Tag 1", () => {
    expect(richtige(OHNE, { zeiten: { B: zeit("5", "6"), C: zeit("6", "9"), D: zeit("10", "11") } })).toEqual([]);
    const f = { ...OHNE, gegeben: undefined };
    expect(richtige(f, { zeiten: { A: zeit("2", "4") } })).toEqual([]);
    expect(richtige(f, { zeiten: { A: zeit("2", "4"), B: zeit("5", "6") } })).toEqual(["B.balken"]);
  });
  it("mit Abhaengigkeits-Abfrage zaehlen die angekreuzten Vorgaenger; ohne Kreuz kein Folgefehler", () => {
    const zeiten = { B: zeit("5", "6"), D: zeit("7", "7") };
    expect(richtige(FRAGE, { zeiten: { B: zeit("1", "2") } })).toEqual([]);
    expect(richtige(FRAGE, { zeiten, vorgaenger: { D: ["B"] } })).toEqual(["D.balken", "D.nach.B"]);
  });
});

describe("gantt – kaputte Daten werfen nicht, pruefe meldet sie", () => {
  const kaputt: Array<[string, F]> = [
    ["Zyklus", { ...FRAGE, gegeben: [], vorgaenge: [{ id: "A", dauer: 1, vorgaenger: ["B"] }, { id: "B", dauer: 1, vorgaenger: ["A"] }] }],
    ["unbekannter Vorgaenger", { ...FRAGE, gegeben: [], vorgaenge: [{ id: "A", dauer: 1, vorgaenger: ["X"] }] }],
    ["leere Liste", { ...FRAGE, gegeben: [], vorgaenge: [] }],
    ["kein Array", { ...FRAGE, vorgaenge: "A" }],
    ["Dauer 0", { ...FRAGE, gegeben: [], vorgaenge: [{ id: "A", dauer: 0, vorgaenger: [] }] }],
    ["halbe Dauer", { ...FRAGE, gegeben: [], vorgaenge: [{ id: "A", dauer: 1.5, vorgaenger: [] }] }],
    ["riesige Dauer", { ...FRAGE, gegeben: [], vorgaenge: [{ id: "A", dauer: 1e9, vorgaenger: [] }] }],
  ];
  it.each(kaputt)("%s", (_n, f) => {
    const vorher = JSON.stringify(f);
    expect(() => urteile(f, { zeiten: { A: zeit("1", "1") } })).not.toThrow();
    expect(urteile(f, neuLoesung(f).werte).every((u) => !u.vorschlag)).toBe(true);
    expect(befunde(f).length).toBeGreaterThan(0);
    expect(JSON.stringify(f)).toBe(vorher);
  });
  it("kaputte werte werfen nicht", () => {
    for (const w of [null, 7, "x", [], { zeiten: 3 }, { zeiten: { B: null } }, { vorgaenger: { B: "A" } }, { vorgaenger: 1 }]) {
      expect(() => urteile(FRAGE, w)).not.toThrow();
      expect(urteile(FRAGE, w).every((u) => !u.vorschlag)).toBe(true);
    }
  });
  it("meldet Zeitachse, gegeben, Abfrage und Gewichte", () => {
    expect(befunde({ ...FRAGE, zeitachse: { von: 1, bis: 5, einheit: "Tag" } })).toContain("zeitachse.bis (reicht bis zum Projektende)");
    expect(befunde({ ...FRAGE, zeitachse: { von: 2, bis: 900, einheit: " " } }).length).toBe(3);
    expect(befunde({ ...FRAGE, zeitachse: undefined })).toContain("zeitachse");
    expect(befunde({ ...FRAGE, gegeben: ["X"] })).toContain("gegeben (bekannte Vorgaenge ohne Doppel)");
    expect(befunde({ ...FRAGE, abfrage: { balken: false } })).toContain("abfrage (mindestens ein Balken oder eine Abhaengigkeit)");
    expect(befunde({ ...FRAGE, gewichte: undefined })).toContain("gewichte");
    expect(befunde({ ...OHNE, gewichte: { balken: 1, abhaengigkeit: 1 } }).join()).toMatch(/gewichte\.abhaengigkeit/);
    expect(befunde({ ...FRAGE, gewichte: { balken: 0.3, abhaengigkeit: 1, x: 1 } }).length).toBe(2);
  });
});
