import { describe, expect, it } from "vitest";
import BATCH from "../../../../tools/batches/neu_diagramm.json";
import { DIAGRAMM } from "./diagramm.ts";
import { vergleiche } from "./diagramm_vergleich.ts";
import type { Palette } from "./diagramm_paletten.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil } from "./vorschlag.ts";

const e = (id: string, name: string[], mehr = {}) => ({ id, art: "entitaet", name, punkte: 1, ...mehr });
const b = (id: string, mehr = {}) => ({ id, art: "beziehung", von: "v1", nach: "k1", punkte: 1, ...mehr });
const FRAGE = {
  typ: "diagramm", palette: "er", vorgabe: { knoten: [{ id: "v1", art: "entitaet", name: "Kunde" }], kanten: [] },
  soll: {
    knoten: [e("k1", ["Bestellung", "Auftrag"], { attribute: [{ name: ["BestNr"], schluessel: true }, { name: ["Datum"], punkte: 1 }] })],
    kanten: [b("r1", { name: ["gibt auf"], kard: ["1", "n"], kardPunkte: 1 })],
  },
  sammel: [{ id: "ps", punkte: 1, elemente: ["k1.attr0"] }],
};
const mitSoll = (knoten: unknown[], kanten: unknown[]) => ({ ...FRAGE, sammel: undefined, soll: { knoten, kanten } });
const befunde = (f: Record<string, unknown>): string[] => { const aus: string[] = []; DIAGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); }); return aus; };
const k = (id: string, name: string, attribute?: unknown[]) => ({ id, art: "entitaet", name, attribute });
const r = (von: string, nach: string, kard?: string[], name?: string) => ({ von, nach, art: "beziehung", kard, name });
const kurz = (f: Record<string, unknown>, knoten: unknown[], kanten: unknown[] = []) =>
  Object.fromEntries(neuUrteile(f, { werte: { knoten, kanten } }).map((u) => [u.id, (u.vorschlag ? "✓" : "✗") + (u.sicher ? "" : "?")]));
const ATTR = [{ name: "best-nr.", schluessel: true }, { name: "Datum" }];

describe("diagramm: Bewertung", () => {
  it("Musterantwort voll und sicher, falsche nicht; Frage bleibt unveraendert", () => {
    for (const f of [FRAGE, ...BATCH]) {
      const vorher = JSON.stringify(f);
      expect(befunde(f)).toEqual([]);
      expect(neuGrade(f, neuLoesung(f))).toBe(true);
      expect(neuUrteile(f, neuLoesung(f)).every((u) => u.sicher)).toBe(true);
      expect(neuUrteile(f, neuFalsch(f)).some((u) => u.vorschlag)).toBe(false);
      expect(JSON.stringify(f)).toBe(vorher);
    }
    expect(neuMaximum(FRAGE)).toBe(5);
  });
  it("leer und kaputt: alles sicher falsch, kein Wurf", () => {
    for (const w of [undefined, null, 5, {}, { knoten: 3, kanten: [null] }, { knoten: [{}, k("n1", " ")], kanten: [r("v1", "")] }]) {
      const u = neuUrteile(FRAGE, { werte: w });
      expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([1, 2, 3, 4, 5].map(() => [false, true]));
      expect(anteil(u, {}, 5)).toBe(0);
    }
    for (const f of [{ typ: "diagramm" }, { typ: "diagramm", palette: "er", soll: { knoten: [null, 1], kanten: {} } }]) {
      expect(neuUrteile(f, { werte: { knoten: [k("n1", "x")] } })).toEqual([]);
      expect(befunde(f).length).toBeGreaterThan(0);
    }
  });
  it("andere Schreibweise, Synonym und gedrehte Beziehung sind sicher", () => {
    const voll = { k1: "✓", "k1.attr0": "✓", "k1.attr1": "✓", r1: "✓", "r1.kard": "✓" };
    for (const name of ["bestellung", "Auftrag"]) {
      expect(kurz(FRAGE, [k("n1", name, ATTR)], [r("n1", "v1", ["N", "1"], "Gibt auf")]), name).toEqual(voll);
    }
    /* Die Vorgabe noch einmal abgetippt: dieselbe Entitaet. */
    expect(kurz(FRAGE, [k("n1", "Kunde"), k("n2", "Auftrag", ATTR)], [r("n1", "n2", ["1", "m"], "gibt auf")])).toEqual(voll);
  });
  it("Tippfehler: vorgeschlagen, aber zu bestaetigen – samt allem, was daran haengt", () => {
    expect(kurz(FRAGE, [k("n1", "Bestelung", ATTR)], [r("n1", "v1", ["N", "1"], "gibt auf")]))
      .toEqual({ k1: "✓?", "k1.attr0": "✓?", "k1.attr1": "✓?", r1: "✓?", "r1.kard": "✓?" });
    const ausleihe = mitSoll([e("k1", ["Ausleihe"]), e("k2", ["Person"])], []);
    const u = neuUrteile(ausleihe, { werte: { knoten: [k("n1", "Ausleiher")] } });
    /* „Ausleiher“ kann die Person meinen: auch sie bleibt offen. */
    expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([[true, false], [false, false]]);
    expect(u[0]?.grund).toContain("„Ausleiher“");
    /* Nur ein Attribut oder nur der Name der Beziehung (samt Kardinalitaet) vertippt: der Rest bleibt sicher. */
    const attribut = mitSoll([e("k1", ["Tour"], { attribute: [{ name: ["Startdatum"], punkte: 1 }] })], []);
    expect(kurz(attribut, [k("n1", "Tour", [{ name: "Startdatumm" }])])).toEqual({ k1: "✓", "k1.attr0": "✓?" });
    expect(kurz(FRAGE, [k("n1", "Bestellung", ATTR)], [r("v1", "n1", ["1", "n"], "gibt auff")]))
      .toEqual({ k1: "✓", "k1.attr0": "✓", "k1.attr1": "✓", r1: "✓?", "r1.kard": "✓?" });
  });
  it("Teilwort ist kein Treffer: alles Ungetroffene bestaetigt der Lerner", () => {
    expect(kurz(FRAGE, [k("n1", "Bestellungsliste", ATTR)])).toEqual({ k1: "✗?", "k1.attr0": "✗?", "k1.attr1": "✗?", r1: "✗?", "r1.kard": "✗?" });
    expect(vergleiche(FRAGE, { knoten: [k("n1", "Bestellungsliste", ATTR)], kanten: [r("v1", "n1")] }).offen)
      .toEqual(["Attribut „best-nr.“ (Bestellungsliste)", "Attribut „Datum“ (Bestellungsliste)", "Entität „Bestellungsliste“", "Beziehung Kunde – Bestellungsliste"]);
  });
  it("nichts Eigenes uebrig: Fehlendes ist sicher falsch", () => {
    expect(kurz(FRAGE, [k("n1", "Bestellung", [ATTR[0]])])).toEqual({ k1: "✓", "k1.attr0": "✓", "k1.attr1": "✗", r1: "✗", "r1.kard": "✗" });
  });
  it("Schluessel, Name und Kardinalitaet falsch → unsicher mit Grund", () => {
    const werte = { knoten: [k("n1", "Bestellung", [{ name: "BestNr" }, { name: "Datum", schluessel: true }])], kanten: [r("v1", "n1", ["n", "1"], "bestellt")] };
    const u = neuUrteile(FRAGE, { werte });
    expect(u.map((x) => [x.id, x.vorschlag, x.sicher, !!x.grund])).toEqual([
      ["k1", true, true, false], ["k1.attr0", false, false, true], ["k1.attr1", false, false, true], ["r1", true, false, true], ["r1.kard", false, false, true]]);
    expect(u.at(-1)?.grund).toBe("Du hast n : 1 eingetragen.");
    expect(kurz(FRAGE, werte.knoten, [r("v1", "n1", ["1", "n"])])).toMatchObject({ r1: "✗?", "r1.kard": "✓" });
    /* „0..n“ und „(0,n)“ zaehlen an verschiedenen Enden: nicht gleichsetzen. */
    const minmax = mitSoll([e("k1", ["Tour"])], [b("r1", { kard: ["(0,n)", "(1,1)"], kardPunkte: 1 })]);
    expect(kurz(minmax, [k("n1", "Tour")], [r("v1", "n1", ["0,N", "1;1"])])["r1.kard"]).toBe("✓");
    expect(kurz(minmax, [k("n1", "Tour")], [r("v1", "n1", ["0..*", "1..1"])])["r1.kard"]).toBe("✗?");
  });
  it("doppelte Entitaet ist nicht eindeutig, auch fuer ihre Attribute und Kanten", () => {
    expect(kurz(FRAGE, [k("n1", "Bestellung", ATTR), k("n2", "Auftrag")], [r("v1", "n2", ["1", "n"], "gibt auf")]))
      .toEqual({ k1: "✓?", "k1.attr0": "✓?", "k1.attr1": "✓?", r1: "✓?", "r1.kard": "✓?" });
  });
  it("zwei Beziehungen zwischen denselben Entitaeten: der Name entscheidet, sonst die Kardinalitaet", () => {
    const f = BATCH[2]!, knoten = [k("a", "Fahrer"), k("b", "Tour")];
    expect(kurz(f, knoten, [r("b", "a", ["0,1", "0,n"], "vertritt"), r("a", "b", ["0,n", "1,1"], "fährt")]))
      .toMatchObject({ r1: "✓", "r1.kard": "✓", r2: "✓", "r2.kard": "✓" });
    expect(kurz(f, knoten, [r("a", "b", ["0,n", "0,1"], "x"), r("a", "b", ["0,n", "1,1"], "y")]))
      .toMatchObject({ r1: "✓?", "r1.kard": "✓?", r2: "✓?", "r2.kard": "✓?" });
    expect(kurz(f, knoten, [r("a", "b", undefined, "fährt")])).toMatchObject({ r1: "✓", "r1.kard": "✗", r2: "✗", "r2.kard": "✗" });
  });
  it("geratene Beziehung laesst die andere offen; Ziffer ist kein Tippfehler; gemeinsames Synonym faellt auf", () => {
    const f = BATCH[2]!;
    expect(kurz(f, [k("a", "Fahrer"), k("b", "Tour")], [r("a", "b", undefined, "ersetzt")])).toMatchObject({ r1: "✓?", r2: "✗?" });
    expect(kurz(FRAGE, [k("n1", "Bestellung2")])).toMatchObject({ k1: "✗?" });
    expect(befunde(mitSoll([e("k1", ["Tour"])], [b("r1", { name: ["fährt", "hat"] }), b("r2", { von: "k1", nach: "v1", name: ["vertritt", "hat"] })]))).toHaveLength(1);
  });
  it("Beziehung einer Entitaet mit sich selbst; gerichtete Arten unterscheiden die Richtung", () => {
    const selbst = mitSoll([e("k1", ["Mitarbeiter"])], [b("r1", { von: "k1", kard: ["1", "n"], kardPunkte: 1 })]);
    expect(befunde(selbst)).toEqual([]);
    for (const kard of [["1", "n"], ["n", "1"]]) expect(kurz(selbst, [k("n1", "Mitarbeiter")], [r("n1", "n1", kard)])["r1.kard"]).toBe("✓");
    const palette: Palette = { knoten: new Map([["entitaet", { titel: "E", listen: [] }]]),
      kanten: new Map([["beziehung", { titel: "P", gerichtet: true, kard: false, erlaubt: [] }]]) };
    const f = mitSoll([e("k1", ["Tour"])], [b("r1")]);
    const r1 = (kante: unknown) => vergleiche(f, { knoten: [k("n1", "Tour")], kanten: [kante] }, palette).urteile.find((u) => u.id === "r1")?.vorschlag;
    expect([r1(r("v1", "n1")), r1(r("n1", "v1"))]).toEqual([true, false]);
  });
});

describe("diagramm: pruefe", () => {
  it("meldet kaputte Fragen", () => {
    const gut = mitSoll([e("k1", ["Tour"])], [b("r1")]);
    expect(befunde(gut)).toEqual([]);
    const schlecht: Array<Record<string, unknown>> = [
      { ...gut, palette: "usecase" }, { ...gut, soll: { knoten: [], kanten: [] } }, mitSoll([e("k1", ["Kunde"])], []), mitSoll([e("v1", ["Tour"])], []),
      mitSoll([e("k 1", ["Tour"])], []), mitSoll([e("k1", ["…"])], []), mitSoll([e("k1", ["Tour"], { art: "x" })], []), mitSoll([e("k1", ["Tour"], { punkte: 0 })], []),
      mitSoll([e("k1", ["Tour"])], [b("r1", { nach: "k9" })]), mitSoll([e("k1", ["Tour"])], [b("r1", { kard: ["1", "viele"], kardPunkte: 1 })]),
      mitSoll([e("k1", ["Tour"])], [b("r1", { kardPunkte: 1 })]), mitSoll([e("k1", ["Tour"])], [b("r1"), b("r2")]),
      mitSoll([e("k1", ["Tour"], { attribute: [{ name: ["A"], punkte: 1 }, { name: ["a"], punkte: 1 }] })], []),
      { ...FRAGE, sammel: [{ id: "ps", punkte: 1, elemente: ["k1.attr0", "k1.attr1"] }] }, { ...FRAGE, sammel: [{ id: "ps", punkte: 1, elemente: ["k1.attr7"] }] },
      { ...FRAGE, sammel: undefined }, { ...gut, vorgabe: { knoten: [null], kanten: [] } },
    ];
    for (const f of schlecht) expect(befunde(f).length, JSON.stringify(f)).toBeGreaterThan(0);
  });
});

describe("diagramm: Aufwand", () => {
  it("waechst nicht exponentiell: 60 gleichnamige Entitaeten und 400 parallele Beziehungen", () => {
    const viele = (n: number) => Array.from({ length: n }, (_, i) => i);
    const f = mitSoll(viele(60).map((i) => e(`k${i}`, ["Bestellungen"])), viele(400).map((i) => b(`r${i}`, { von: "k0", kard: ["1", "n"], kardPunkte: 1 })));
    const werte = { knoten: viele(60).map((i) => k(`n${i}`, "Bestelungen")), kanten: viele(400).map(() => r("n0", "n0", ["n", "m"])) };
    const t = performance.now();
    expect(neuUrteile(f, { werte })).toHaveLength(860);
    expect(neuUrteile(f, neuLoesung(f))).toHaveLength(860);
    expect(performance.now() - t).toBeLessThan(20000);
  });
});
