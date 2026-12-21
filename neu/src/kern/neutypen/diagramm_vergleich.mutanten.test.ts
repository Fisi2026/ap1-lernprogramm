/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm_vergleich.ts. */
import { describe, expect, it } from "vitest";
import type { Palette } from "./diagramm_paletten.ts";
import { istKard, vergleiche } from "./diagramm_vergleich.ts";

type F = Record<string, unknown>;
const frage = (palette: string, knoten: unknown[], kanten: unknown[] = [], vorgabe?: { knoten: unknown[]; kanten: unknown[] }): F =>
  ({ typ: "diagramm", palette, soll: { knoten, kanten }, vorgabe });
const s = (id: string, art: string, name: string[] = [], mehr: F = {}) => ({ id, art, name, punkte: 1, ...mehr });
const e = (id: string, ...name: string[]) => s(id, "entitaet", name);
const sk = (id: string, art: string, von: string, nach: string, mehr: F = {}) => ({ id, art, von, nach, punkte: 1, ...mehr });
const rel = (id: string, von: string, nach: string, mehr: F = {}) => sk(id, "beziehung", von, nach, mehr);
const k = (id: string, art: string, name = "", mehr: F = {}) => ({ id, art, name, ...mehr });
const en = (id: string, name: string, mehr: F = {}) => k(id, "entitaet", name, mehr);
const v = (von: string, nach: string, art: string, mehr: F = {}) => ({ von, nach, art, ...mehr });
const b = (von: string, nach: string, mehr: F = {}) => v(von, nach, "beziehung", mehr);

function lauf(f: F, knoten: unknown[], kanten: unknown[] = [], palette?: Palette) {
  const { urteile, offen } = vergleiche(f, { knoten, kanten }, palette);
  const u = new Map(urteile.map((x) => [x.id, x]));
  const z = Object.fromEntries(urteile.map((x) => [x.id, (x.vorschlag ? "✓" : "✗") + (x.sicher ? "" : "?")]));
  return { z, offen, grund: (id: string) => u.get(id)?.grund };
}

describe("Zuordnung ueber Namen", () => {
  it("ein exakt vergebener Name gilt nicht zusaetzlich als Tippfehler eines anderen", () => {
    const f = frage("er", [e("k1", "Bestellung"), e("k2", "Bestellunge")]);
    expect(lauf(f, [en("a", "Bestellung")]).z).toEqual({ k1: "✓", k2: "✗" });
  });
  it("ein belegtes Ziel nimmt keinen Tippfehler mehr an", () => {
    const r = lauf(frage("er", [e("k1", "Bestellung")]), [en("a", "Bestellung"), en("b", "Bestelung")]);
    expect(r.z).toEqual({ k1: "✓" });
    expect(r.offen).toEqual(["Entität „Bestelung“"]);
  });
  it("Tippfehler erst ab sechs Zeichen, nie mit Ziffern, nie zwischen zwei Kandidaten", () => {
    const tipp = (ziele: unknown[], eigen: string) => lauf(frage("er", ziele), [en("a", eigen)]).z.k1;
    expect(tipp([e("k1", "Tour")], "Tor")).toBe("✗?");
    expect(tipp([e("k1", "Kunden")], "Kundn")).toBe("✓?");
    expect(tipp([e("k1", "Server2")], "Server")).toBe("✗?");
    expect(tipp([e("k1", "Server")], "Server2")).toBe("✗?");
    expect(tipp([e("k1", "Lieferant"), e("k2", "Lieferand")], "Lieferanx")).toBe("✗?");
  });
  it("Tippfehler-Grund nennt den Begriff ohne Randleerzeichen", () => {
    expect(lauf(frage("er", [e("k1", "Bestellung")]), [en("a", "  Bestelung ")]).grund("k1")).toContain("Du hast „Bestelung“.");
  });
});

describe("Kardinalitaet", () => {
  it("istKard: ganze Angabe, auch mehrstellig", () => {
    for (const x of ["1", "n", "m", "*", "0..1", "10..20", "1..10", "(0,n)", "[1;5]"]) expect(istKard(x), x).toBe(true);
    for (const x of ["", "x1..n", "0..nx", "a0,n", "1,", "2"]) expect(istKard(x), x).toBe(false);
  });
  const f = frage("er", [e("k1", "Kunde"), e("k2", "Auftrag")], [rel("r1", "k1", "k2", { kard: ["1", "n"], kardPunkte: 1 })]);
  const mit = (kard: string[] | undefined) => lauf(f, [en("a", "Kunde"), en("b", "Auftrag")], [b("a", "b", { kard })]);
  it("leer eingetragen ist sicher falsch ohne Grund, halb eingetragen falsch mit Grund", () => {
    for (const kard of [["", ""], ["  ", ""], ["", "  "], undefined]) {
      const r = mit(kard);
      expect(r.z["r1.kard"], JSON.stringify(kard)).toBe("✗");
      expect(r.grund("r1.kard")).toBeUndefined();
    }
    expect(mit(["", "n"]).grund("r1.kard")).toBe("Du hast ? : n eingetragen.");
    expect(mit(["1", ""]).grund("r1.kard")).toBe("Du hast 1 : ? eingetragen.");
  });
  it("beide Seiten muessen stimmen", () => {
    expect(mit(["1", "n"]).z["r1.kard"]).toBe("✓");
    expect(mit(["1", "1"]).z["r1.kard"]).toBe("✗?");
    expect(mit(["n", "n"]).z["r1.kard"]).toBe("✗?");
  });
  it("Soll ohne Kardinalitaet: eine eingetragene stoert nicht", () => {
    const g = frage("er", [e("k1", "Kunde"), e("k2", "Auftrag")], [rel("r1", "k1", "k2")]);
    expect(lauf(g, [en("a", "Kunde"), en("b", "Auftrag")], [b("a", "b", { kard: ["1", "n"] })]).z).toEqual({ k1: "✓", k2: "✓", r1: "✓" });
  });
  it("falsche Kardinalitaet laesst Fehlendes offen", () => {
    const g = frage("er", [e("k1", "Kunde"), e("k2", "Auftrag"), e("k3", "Artikel")], [rel("r1", "k1", "k2", { kard: ["1", "n"], kardPunkte: 1 })]);
    const eigen = [en("a", "Kunde"), en("b", "Auftrag")];
    expect(lauf(g, eigen, [b("a", "b", { kard: ["1", "1"] })]).z.k3).toBe("✗?");
    expect(lauf(g, eigen, [b("a", "b", { kard: ["1", "n"] })]).z.k3).toBe("✗");
  });
});

describe("Arten werden getrennt zugeordnet", () => {
  const f = frage("usecase", [s("k1", "anwendungsfall", ["Buchen"]), s("k2", "akteur", ["Gast"])], [],
    { knoten: [k("v1", "anwendungsfall", "Zahlen")], kanten: [] });
  it("gleicher Name, andere Art: kein Treffer", () => {
    const r = lauf(f, [k("a", "akteur", "Buchen"), k("b", "anwendungsfall", "Gast"), k("c", "akteur", "Zahlen")]);
    expect(r.z).toEqual({ k1: "✗?", k2: "✗?" });
    expect(r.offen).toEqual(["Anwendungsfall „Gast“", "Akteur „Buchen“", "Akteur „Zahlen“"].sort((x, y) => r.offen.indexOf(x) - r.offen.indexOf(y)));
    expect(r.offen).toHaveLength(3);
  });
  it("die vorgegebene id zaehlt nicht als eigener Knoten", () => {
    const r = lauf(f, [k("v1", "anwendungsfall", "Unsinn")]);
    expect(r.offen).toEqual([]);
    expect(r.z).toEqual({ k1: "✗", k2: "✗" });
  });
  it("Hinweis mit getrimmtem Namen, leerer Name ist keiner", () => {
    expect(lauf(f, [k("a", "akteur", "  Koch "), k("b", "akteur", "   ")]).offen).toEqual(["Akteur „Koch“"]);
  });
});

describe("Attribute", () => {
  const attr = (name: string, mehr: F = {}) => ({ name: [name], punkte: 1, ...mehr });
  const f = frage("er", [s("k1", "entitaet", ["Tour"], { attribute: [attr("Startdatum"), attr("Nummer", { schluessel: true })] }), e("k2", "Fahrer")]);
  const t = (attribute: unknown[], name = "Tour") => lauf(f, [en("a", name, { attribute })]);
  it("Hinweis nennt getrimmtes Attribut und Knoten, leere Zeilen zaehlen nicht", () => {
    expect(t([{ name: "  " }, { name: " Farbe " }], " Tour ").offen).toEqual(["Attribut „Farbe“ (Tour)"]);
    expect(t([{ name: "Farbe" }], "").offen).toEqual(["Attribut „Farbe“ (ohne Namen)"]);
  });
  it("Tippfehler im Attribut laesst Fehlendes offen", () => {
    expect(t([{ name: "Startdatumm" }]).z).toEqual({ k1: "✓", "k1.attr0": "✓?", "k1.attr1": "✗?", k2: "✗?" });
    expect(t([{ name: "Startdatum" }]).z).toEqual({ k1: "✓", "k1.attr0": "✓", "k1.attr1": "✗", k2: "✗" });
  });
  it("doppelt eingetragen ist nicht eindeutig; ein markierter von zweien genuegt als Schluessel", () => {
    expect(t([{ name: "Startdatum" }, { name: "startdatum" }]).z["k1.attr0"]).toBe("✓?");
    expect(t([{ name: "Nummer" }, { name: "Nummer", schluessel: true }]).z["k1.attr1"]).toBe("✓?");
  });
});

describe("Kanten", () => {
  const knoten = [en("a", "Kunde"), en("b", "Auftrag")];
  const soll = [e("k1", "Kunde"), e("k2", "Auftrag")];
  const f = frage("er", soll, [rel("r1", "k1", "k2", { name: ["erteilt"], kard: ["1", "n"], kardPunkte: 1 })]);
  it("zwei Kanten fuer eine Soll-Kante: nicht sicher, die benannte bleibt zugeordnet", () => {
    const g = frage("er", soll, [rel("r1", "k1", "k2")]);
    expect(lauf(g, knoten, [b("a", "b"), b("a", "b")]).z.r1).toBe("✓?");
    expect(lauf(f, knoten, [b("a", "b", { name: "erteilt" }), b("a", "b", { name: "anders" })]).z.r1).toBe("✓");
    expect(lauf(f, knoten, [b("a", "b", { name: "erteilt" }), b("a", "b", { name: "erteilt" })]).z.r1).toBe("✓?");
  });
  it("Gruende zum Namen", () => {
    for (const name of [undefined, "   "]) {
      const r = lauf(f, knoten, [b("a", "b", { name, kard: ["1", "n"] })]);
      expect(r.grund("r1")).toBe("Der Name fehlt.");
      expect(r.z).toMatchObject({ r1: "✗?", "r1.kard": "✓" });
    }
    const r = lauf(f, knoten, [b("a", "b", { name: " bestellt ", kard: ["1", "n"] })]);
    expect(r.grund("r1")).toBe("Verbindung stimmt, dein Name weicht ab: „bestellt“.");
    expect(r.z).toMatchObject({ r1: "✓?", "r1.kard": "✓?" });
  });
  it("Hinweise: halbe Kante nur mit Name, unbekanntes Ende als ?", () => {
    const h = (kante: unknown) => lauf(f, knoten, [kante]).offen;
    expect(h(b("", "b"))).toEqual([]);
    expect(h(b("a", ""))).toEqual([]);
    expect(h(b("", "b", { name: " x " }))).toEqual(["Beziehung ? – Auftrag („x“)"]);
    expect(h(b("a", "", { name: "x" }))).toEqual(["Beziehung Kunde – ? („x“)"]);
    expect(h(b("zz", "b"))).toEqual(["Beziehung ? – Auftrag"]);
    expect(h(v("a", "b", "nix"))).toEqual(["nix Kunde – Auftrag"]);
  });
  const vorgabe = (kante: F) => ({ knoten: [en("v1", "Kunde"), en("v2", "Auftrag")], kanten: [b("v1", "v2", kante)] });
  it("eine nachgezeichnete Vorgabe-Kante ist kein Hinweis und erfuellt keine Soll-Kante", () => {
    const g = frage("er", [], [rel("r1", "v1", "v2", { name: ["neu"] })], vorgabe({ name: "alt" }));
    const r = lauf(g, [], [b("v1", "v2", { name: "alt" })]);
    expect(r.offen).toEqual([]);
    expect(r.z).toEqual({ r1: "✗" });
    const h = frage("er", [], [rel("r1", "v1", "v2", { kard: ["1", "n"], kardPunkte: 1 })], vorgabe({ kard: ["1", "1"] }));
    expect(lauf(h, [], [b("v1", "v2", { kard: ["1", "1"] })]).z).toEqual({ r1: "✗", "r1.kard": "✗" });
  });
  it("eine nicht eindeutige Vorgabe-Kante macht Fehlendes nicht unsicher", () => {
    const g = frage("er", [e("k1", "Artikel")], [], vorgabe({}));
    expect(lauf(g, [en("a", "Kunde"), en("c", "Kunde")], [b("a", "v2")]).z).toEqual({ k1: "✗" });
  });
});

describe("namenlose Knoten", () => {
  const akt = (id: string, name: string) => s(id, "aktion", [name]);
  const ent = (id: string) => s(id, "entscheidung");
  const fl = (id: string, von: string, nach: string) => sk(id, "fluss", von, nach);
  const f = (von: string, nach: string) => v(von, nach, "fluss");
  const A = k("a", "aktion", "A"), B = k("b", "aktion", "B"), C = k("c", "aktion", "C");
  const E = (id: string, name = "") => k(id, "entscheidung", name);
  const frg = (knoten: unknown[], kanten: unknown[] = []) => frage("aktivitaet", knoten, kanten);

  it("Hinweise fuer ueberzaehlige, mit und ohne Text", () => {
    expect(lauf(frg([]), [E("x"), E("y", " ja ")]).offen).toEqual(["Entscheidung", "Entscheidung „ja“"]);
  });
  it("ein Soll-Knoten wird nur einmal vergeben", () => {
    const r = lauf(frg([akt("a1", "A"), ent("e1")], [fl("f1", "a1", "e1")]), [A, E("x"), E("y")], [f("a", "x")]);
    expect(r.z.e1).toBe("✓");
    expect(r.offen).toEqual(["Entscheidung"]);
  });
  it("ein Lerner-Knoten wird nur einmal vergeben", () => {
    const r = lauf(frg([akt("a1", "A"), ent("e1"), ent("e2")], [fl("f1", "a1", "e1")]), [A, E("x")], [f("a", "x")]);
    expect(r.z).toMatchObject({ e1: "✓", e2: "✗" });
  });
  it("zwei Soll-Kandidaten oder zwei Lerner ohne Nachbarn: nichts zugeordnet", () => {
    const r = lauf(frg([akt("a1", "A"), ent("e1"), ent("e2")], [fl("f1", "a1", "e1"), fl("f2", "a1", "e2")]), [A, E("x")], [f("a", "x")]);
    expect(r.z).toMatchObject({ e1: "✗?", e2: "✗?" });
    expect(lauf(frg([ent("e1"), ent("e2")]), [E("x")]).z).toEqual({ e1: "✗?", e2: "✗?" });
    expect(lauf(frg([ent("e1")]), [E("x"), E("y")]).z).toEqual({ e1: "✗?" });
  });
  it("je Art genau eines: alle Arten werden zugeordnet, aber nie sicher", () => {
    const soll = [s("s1", "start"), s("x1", "ende")];
    expect(lauf(frg(soll), [k("p", "start"), k("q", "ende")]).z).toEqual({ s1: "✓?", x1: "✓?" });
    expect(lauf(frg([s("x1", "ende")]), [k("p", "start")]).z).toEqual({ x1: "✗?" });
  });
  it("sicher nur, wenn wirklich alle Nachbarn gleich sind", () => {
    const g = frg([akt("a1", "A"), akt("b1", "B"), akt("c1", "C"), ent("e1")], [fl("f1", "a1", "e1"), fl("f2", "e1", "b1")]);
    expect(lauf(g, [A, B, C, E("x")], [f("a", "x"), f("x", "b")]).z.e1).toBe("✓");
    expect(lauf(g, [A, B, C, E("x")], [f("a", "x"), f("x", "c")]).z.e1).toBe("✓?");
  });
  it("Richtung zaehlt beim Fluss", () => {
    const g = frg([akt("a1", "A"), ent("e1")], [fl("f1", "a1", "e1")]);
    expect(lauf(g, [A, E("x")], [f("x", "a")]).z.e1).toBe("✓?");
  });
  it("Selbstschleife zaehlt nicht als Nachbar", () => {
    const g = frg([akt("a1", "A"), ent("e1")], [fl("f1", "a1", "e1"), fl("f2", "e1", "e1")]);
    expect(lauf(g, [A, E("x")], [f("a", "x")]).z.e1).toBe("✓");
  });
  it("noch nicht zugeordnete Nachbarn zaehlen nicht", () => {
    const g = frg([akt("b1", "B"), ent("e1")], [fl("f1", "e1", "b1")]);
    expect(lauf(g, [C, E("x")], [f("x", "c")]).z.e1).toBe("✓?");
  });
  it("ungerichtete Kanten: Zeichenrichtung egal; unbekannte Kantenart stoert nicht", () => {
    const palette: Palette = {
      knoten: new Map([["aktion", { titel: "A", listen: [] }], ["entscheidung", { titel: "E", listen: [], namenlos: true }]]),
      kanten: new Map([["fluss", { titel: "F", gerichtet: false, kard: false, erlaubt: [] }]]),
    };
    const g = frg([akt("a1", "A"), ent("e1")], [fl("f1", "a1", "e1")]);
    for (const kante of [f("a", "x"), f("x", "a")]) expect(lauf(g, [A, E("x")], [kante], palette).z.e1).toBe("✓");
    expect(lauf(g, [A, E("x")], [v("a", "a", "nix"), f("a", "x")], palette).z.e1).toBe("✓");
  });
});
