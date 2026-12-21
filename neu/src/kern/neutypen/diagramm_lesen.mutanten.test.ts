/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm_lesen.ts. */
import { describe, expect, it } from "vitest";
import { elemente, kardText, leseSoll } from "./diagramm_lesen.ts";

const frage = (palette: string, knoten: unknown[], kanten: unknown[] = [], mehr = {}) => ({ typ: "diagramm", palette, soll: { knoten, kanten }, ...mehr });
const titel = (f: Record<string, unknown>) => Object.fromEntries(elemente(f).map((e) => [e.id, e.titel]));
const loesung = (f: Record<string, unknown>) => Object.fromEntries(elemente(f).map((e) => [e.id, e.loesung]));

describe("diagramm_lesen", () => {
  it("leseSoll laesst Nicht-Texte, falsche Kardinalitaeten und unbekannte Arten weg", () => {
    const s = leseSoll(frage("er", [{ id: "k1", art: "entitaet", name: [1, "a", null] }, { id: "k2", art: "nix", name: [] }],
      [{ id: "r1", kard: ["1", "2", "3"] }, { id: "r2", kard: ["1"] }]));
    expect(s.knoten[0]?.namen).toEqual(["a"]);
    expect(s.knoten[1]?.listen).toEqual([]);
    expect(s.kanten.map((k) => k.kard)).toEqual([null, null]);
    expect(leseSoll(frage("gibtsnicht", [{ id: "k1", art: "entitaet" }])).knoten[0]?.listen).toEqual([]);
  });
  it("kardText schneidet Leerzeichen und ersetzt Leeres durch ?", () => {
    expect(kardText([" 1 ", "n"])).toBe("1 : n");
    expect(kardText(["  ", ""])).toBe("? : ?");
  });
  it("ohne bekannte Palette: Art statt Titel, „Kardinalität“", () => {
    const f = frage("x", [{ id: "k1", art: "ding", name: [] }, { id: "k2", art: "ding", name: ["B"] }],
      [{ id: "r1", art: "rel", von: "k1", nach: "k2", kard: ["1", "n"] }]);
    expect(titel(f)).toEqual({ k1: "ding ", k2: "ding B", r1: "rel ding – B", "r1.kard": "Kardinalität ding – B" });
  });
  it("Titel und Loesung von Knoten, Attributen und Kanten", () => {
    const f = frage("er", [{ id: "k1", art: "entitaet", name: ["A", "Alt"], attribute: [{ name: ["Nr", "Id"], schluessel: true }, { name: ["X"] }, { name: [] }] },
      { id: "k2", art: "entitaet", name: ["B"] }],
    [{ id: "r1", art: "beziehung", von: "k1", nach: "k2", name: ["hat", "besitzt"], kard: ["1", "n"] }, { id: "r2", art: "beziehung", von: "k1", nach: "k9", name: [] }]);
    expect(titel(f)).toEqual({ k1: "Entität A", "k1.attr0": "Attribut Nr (A)", "k1.attr1": "Attribut X (A)", "k1.attr2": "Attribut  (A)",
      k2: "Entität B", r1: "Beziehung A – B", "r1.kard": "Kardinalität A – B", r2: "Beziehung A – k9" });
    expect(loesung(f)).toEqual({ k1: "A / Alt", "k1.attr0": "Nr / Id – Schlüssel", "k1.attr1": "X", "k1.attr2": "", k2: "B",
      r1: "A – B: hat / besitzt", "r1.kard": "A – B = 1 : n", r2: "A – k9" });
  });
  it("namenloser Knoten heisst nach Vorgaenger, sonst Nachfolger; Selbstkanten zaehlen nicht", () => {
    const k = (id: string, art: string, name: string[] = []) => ({ id, art, name });
    const f = (von: string, nach: string, i: number) => ({ id: `f${i}`, art: "fluss", von, nach });
    const a = k("a", "aktion", ["Los"]), e = k("e", "entscheidung");
    const t = (kanten: unknown[]) => titel(frage("aktivitaet", [a, e], kanten)).e;
    expect(t([])).toBe("Entscheidung");
    expect(t([f("e", "e", 0)])).toBe("Entscheidung");
    expect(t([f("e", "e", 0), f("e", "a", 1)])).toBe("Entscheidung vor „Los“");
    expect(t([f("e", "e", 0), f("a", "e", 1)])).toBe("Entscheidung nach „Los“");
    expect(t([f("e", "a", 0), f("a", "e", 1)])).toBe("Entscheidung nach „Los“");
    expect(t([f("z9", "e", 0)])).toBe("Entscheidung nach „z9“");
    expect(t([f("e", "z9", 0)])).toBe("Entscheidung vor „z9“");
  });
});
