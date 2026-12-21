/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm.ts (Loesung, Pruefung, Falschantwort). */
import { describe, expect, it } from "vitest";
import { DIAGRAMM } from "./diagramm.ts";

type F = Record<string, unknown>;
const befunde = (f: F): string[] => { const aus: string[] = []; DIAGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); }); return aus; };
const frage = (palette: string, knoten: unknown[], kanten: unknown[] = [], mehr: F = {}): F => ({ typ: "diagramm", palette, soll: { knoten, kanten }, ...mehr });
const k = (id: string, art: string, name: string[] = [], mehr: F = {}) => ({ id, art, name, punkte: 1, ...mehr });
const e = (id: string, name: string, mehr: F = {}) => k(id, "entitaet", [name], mehr);
const r = (id: string, art: string, von: string, nach: string, mehr: F = {}) => ({ id, art, von, nach, punkte: 1, ...mehr });
const v = (knoten: unknown[], kanten: unknown[] = []) => ({ vorgabe: { knoten, kanten } });
const vk = (id: string, art: string, name = "") => ({ id, art, name });
const rel = (id: string, von: string, nach: string, mehr: F = {}) => r(id, "beziehung", von, nach, mehr);
const AB = [e("k1", "A"), e("k2", "B"), e("k3", "C")];
const DOPPELT = "name (parallele Kanten mit eigenen Namen)", AUSWAHL = "name (Auswahltexte in „von“/„nach“ eindeutig)";

describe("diagramm: loesung und falsch", () => {
  it("leere Listen fehlen, fehlende Namen werden leere Texte", () => {
    const f = frage("klasse", [k("k1", "klasse", ["A"], { attribute: [{ name: [], punkte: 1 }, { name: [], schluessel: true, punkte: 1 }] }),
      k("k2", "klasse", [], { methoden: [] })]);
    expect(DIAGRAMM.loesung(f)).toStrictEqual({ knoten: [{ id: "k1", art: "klasse", name: "A", attribute: [{ name: "" }, { name: "", schluessel: true }] },
      { id: "k2", art: "klasse", name: "" }], kanten: [] });
  });
  it("falsch nimmt die erste Art der Palette, sonst leer", () => {
    expect(DIAGRAMM.falsch(frage("usecase", []))).toEqual({ knoten: [{ id: "falsch", art: "anwendungsfall", name: "###falsch" }], kanten: [] });
    expect(DIAGRAMM.falsch(frage("x", []))).toEqual({ knoten: [{ id: "falsch", art: "", name: "###falsch" }], kanten: [] });
  });
});

describe("diagramm: pruefe Grundform", () => {
  it("Palette und Mindestinhalt mit Feldnamen", () => {
    expect(befunde(frage("x", []))).toEqual(["palette"]);
    expect(befunde(frage("er", []))).toContain("soll (mindestens ein Element)");
    expect(befunde({ typ: "diagramm", palette: "er" })).toContain("soll (knoten, kanten: Listen)");
    expect(befunde(frage("er", [e("k1", "A")], [], v([null])))).toContain("vorgabe (knoten, kanten: Listen)");
  });
  it("ids: Buchstabe zuerst", () => {
    expect(befunde(frage("er", [e("1a", "A")]))).toEqual(["id (eindeutig, Buchstabe und Ziffern)"]);
    expect(befunde(frage("er", [e("a1", "A")]))).toEqual([]);
  });
  it("nur Listen der eigenen Art, auch bei unbekannter Art kein Wurf", () => {
    const fremd = "knoten (nur Listen ihrer Art)";
    expect(befunde(frage("er", [e("k1", "A", { methoden: [{ name: ["m"], punkte: 1 }] })]))).toContain(fremd);
    expect(befunde(frage("er", [k("k1", "nix", ["A"], { attribute: [{ name: ["m"], punkte: 1 }] })]))).toContain(fremd);
    expect(befunde(frage("er", [e("k1", "A", { attribute: [{ name: ["m"], punkte: 1 }] })]))).toEqual([]);
  });
});

describe("diagramm: pruefe Knoten", () => {
  it("Namen je Art eindeutig, auch gegen die Vorgabe", () => {
    const feld = "name (je Entität eigene Namen)";
    expect(befunde(frage("er", [e("k1", "A"), e("k2", "a")]))).toContain(feld);
    expect(befunde(frage("er", [e("k1", "A")], [], v([vk("v1", "entitaet", "a")])))).toContain(feld);
    expect(befunde(frage("usecase", [k("k1", "akteur", ["A"]), k("k2", "anwendungsfall", ["B"])], [], v([vk("v1", "akteur", "B")])))).not.toContain("name (je Akteur eigene Namen)");
  });
  it("benannte Arten brauchen mindestens einen echten Namen", () => {
    expect(befunde(frage("er", [k("k1", "entitaet", [])]))).toContain("k1.name");
    expect(befunde(frage("er", [k("k1", "entitaet", ["A", "…"])]))).toEqual(["k1.name"]);
    expect(befunde(frage("er", [k("k1", "nix", ["A"])]))).toContain("k1.art");
    expect(befunde(frage("er", [e("k1", "A", { attribute: [{ name: [], punkte: 1 }] })]))).toContain("k1.attribute (Namen)");
  });
  it("Vorgabe: benannt braucht Namen, namenlos keinen, unbekannte Art ist ein Befund ohne Wurf", () => {
    const feld = "vorgabe.knoten (art, name)", a = [k("k1", "aktion", ["A"])];
    expect(befunde(frage("aktivitaet", a, [], v([vk("v1", "start")])))).toEqual([]);
    expect(befunde(frage("aktivitaet", a, [], v([vk("v1", "start", "x")])))).toContain(feld);
    expect(befunde(frage("aktivitaet", a, [], v([vk("v1", "aktion", " ")])))).toContain(feld);
    expect(befunde(frage("aktivitaet", a, [], v([vk("v1", "nix")])))).toContain(feld);
  });
  it("Auswahltexte: namenlose Vorgaben heissen wie ihre Art", () => {
    expect(befunde(frage("aktivitaet", [k("k1", "aktion", ["A"])], [], v([vk("v1", "start"), vk("v2", "ende")])))).not.toContain(AUSWAHL);
    expect(befunde(frage("aktivitaet", [k("k1", "aktion", ["A"])], [], v([vk("v1", "start", "  "), vk("v2", "start")])))).toContain(AUSWAHL);
    expect(befunde(frage("aktivitaet", [k("k1", "aktion", ["Startknoten (vorgegeben)"])], [], v([vk("v1", "start")])))).toContain(AUSWAHL);
  });
});

describe("diagramm: pruefe Kanten", () => {
  it("Art und Enden muessen passen", () => {
    expect(befunde(frage("er", AB, [rel("r1", "k1", "k9")]))).toContain("r1 (art, von, nach)");
    expect(befunde(frage("er", AB, [r("r1", "nix", "k1", "k2", { name: ["x"] })]))).toContain("r1 (art, von, nach)");
  });
  it("Name und Kardinalitaet", () => {
    expect(befunde(frage("er", AB, [rel("r1", "k1", "k2", { name: [""] })]))).toContain("r1.name");
    expect(befunde(frage("er", AB, [r("r1", "nix", "k1", "k2", { kard: ["1", "n"], kardPunkte: 1 })]))).toContain("r1.kard");
    const uc = [k("k1", "anwendungsfall", ["A"]), k("k2", "anwendungsfall", ["B"])];
    expect(befunde(frage("usecase", uc, [r("r1", "include", "k1", "k2", { kard: ["1", "n"], kardPunkte: 1 })]))).toContain("r1.kard");
  });
  it("parallele Kanten: nur gleiche Enden und gleicher Name stoeren", () => {
    const x = { name: ["x"] };
    expect(befunde(frage("er", AB, [rel("r1", "k1", "k2", x), rel("r2", "k1", "k3", x)]))).toEqual([]);
    expect(befunde(frage("er", AB, [rel("r1", "k1", "k2", x), rel("r2", "k2", "k1", x)]))).toContain(DOPPELT);
    const uc = [k("k1", "anwendungsfall", ["A"]), k("k2", "anwendungsfall", ["B"]), k("k3", "anwendungsfall", ["C"])];
    const inc = (id: string, von: string, nach: string) => r(id, "include", von, nach, x);
    expect(befunde(frage("usecase", uc, [inc("r1", "k1", "k2"), inc("r2", "k2", "k1")]))).not.toContain(DOPPELT);
    expect(befunde(frage("usecase", uc, [inc("r1", "k1", "k2"), inc("r2", "k1", "k3")]))).not.toContain(DOPPELT);
  });
  it("vorgegebene Kanten zaehlen bei parallelen Namen mit, namenlose nicht", () => {
    const basis = [e("k1", "A")], knoten = [vk("v1", "entitaet", "V"), vk("v2", "entitaet", "W")];
    const vr = (name?: string) => ({ art: "beziehung", von: "v1", nach: "v2", name });
    expect(befunde(frage("er", basis, [], v(knoten, [vr(), vr()])))).toEqual([]);
    expect(befunde(frage("er", basis, [], v(knoten, [vr("x"), vr("x")])))).toContain(DOPPELT);
    expect(befunde(frage("er", basis, [rel("r1", "v1", "v2", { name: ["x"] })], v(knoten, [vr("x")])))).toContain(DOPPELT);
  });
});

describe("diagramm: pruefe Punkte", () => {
  const SAMMEL = "sammel (punkte Vielfaches von 0,5, elemente nicht leer)", BEKANNT = "sammel.elemente (bekannt, jedes nur einmal)";
  const ohne = [k("k1", "entitaet", ["A"], { punkte: undefined })];
  const mit = (sammel: unknown) => befunde(frage("er", ohne, [], { sammel }));
  it("Blockform", () => {
    expect(mit([{ punkte: 1, elemente: ["k1"] }])).toEqual([]);
    expect(mit([{ punkte: 0.3, elemente: ["k1"] }])).toContain(SAMMEL);
    expect(mit([{ punkte: 1, elemente: [] }])).toContain(SAMMEL);
    expect(mit([{ punkte: 1, elemente: "k1" }])).toContain(SAMMEL);
    expect(mit([{ punkte: 1 }])).toContain(SAMMEL);
    expect(mit([{ punkte: 1 }])).not.toContain(BEKANNT);
    expect(befunde(frage("er", [e("k1", "A")], [], { sammel: 5 }))).toEqual([SAMMEL]);
    expect(befunde(frage("er", [e("k1", "A")]))).toEqual([]);
  });
  it("die Musterantwort muss eindeutig sein", () => {
    expect(befunde(frage("er", AB, [rel("r1", "k1", "k2"), rel("r2", "k1", "k2")]))).toEqual(["soll (die Musterantwort ist eindeutig)"]);
  });
});
