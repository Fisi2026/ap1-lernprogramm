/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm_zeilen.ts. */
import { describe, expect, it } from "vitest";
import type { Kante, Knoten, Modell } from "./diagramm_lesen.ts";
import { istLeer, kanteAus, knotenAus, kuerze, kuerzeListe, neueId, nurWennVoll } from "./diagramm_zeilen.ts";

const n = (id: string, name = "", mehr: Partial<Knoten> = {}): Knoten => ({ id, art: "aktion", name, ...mehr });
const k = (von = "", nach = "", mehr: Partial<Kante> = {}): Kante => ({ von, nach, art: "fluss", ...mehr });

describe("diagramm_zeilen", () => {
  it("neueId nimmt die naechste freie Nummer", () => {
    expect(neueId([])).toBe("n1");
    expect(neueId(["n1", "n2"])).toBe("n3");
  });
  it("nurWennVoll laesst leere Zusatzfelder weg", () => {
    expect(nurWennVoll(k("a", "b", { name: "", kard: ["", ""] }))).toStrictEqual(k("a", "b"));
    expect(nurWennVoll(k("a", "b"))).toStrictEqual(k("a", "b"));
    for (const kard of [["", "n"], ["1", ""]] as const) expect(nurWennVoll(k("a", "b", { kard }))).toStrictEqual(k("a", "b", { kard }));
    expect(nurWennVoll(k("a", "b", { name: "x" }))).toStrictEqual(k("a", "b", { name: "x" }));
  });
  it("kuerzeListe: nur EINE leere letzte Zeile faellt weg", () => {
    expect(kuerzeListe([{ name: "a" }, { name: "" }])).toEqual([{ name: "a" }]);
    expect(kuerzeListe([{ name: "" }])).toEqual([]);
    expect(kuerzeListe([{ name: "a" }])).toEqual([{ name: "a" }]);
    expect(kuerzeListe([{ name: "", schluessel: false }])).toEqual([]);
    expect(kuerzeListe([{ name: "", schluessel: true }])).toEqual([{ name: "", schluessel: true }]);
    expect(kuerzeListe([{ name: "" }, { name: "" }])).toHaveLength(2);
    expect(kuerzeListe([{ name: "a" }, { name: "" }, { name: "b" }])).toHaveLength(3);
    expect(kuerzeListe([])).toEqual([]);
  });
  it("istLeer: Name, Attribut, Ende, Kantenname oder Kardinalitaet zaehlen als Eintrag", () => {
    const leer: Modell = { knoten: [n("n1")], kanten: [k()] };
    expect(istLeer(leer)).toBe(true);
    for (const m of [
      { knoten: [n("n1", "x")], kanten: [] }, { knoten: [n("n1", "", { attribute: [{ name: "a" }] })], kanten: [] },
      { knoten: [n("n1", "", { methoden: [{ name: "a" }] })], kanten: [] }, { knoten: [], kanten: [k("a")] }, { knoten: [], kanten: [k("", "a")] },
      { knoten: [], kanten: [k("", "", { name: "x" })] }, { knoten: [], kanten: [k("", "", { kard: ["1", "n"] })] },
    ]) expect(istLeer(m), JSON.stringify(m)).toBe(false);
    expect(istLeer({ knoten: [n("n1", "", { attribute: [{ name: "" }] })], kanten: [] })).toBe(true);
    expect(istLeer(leer, "aktion")).toBe(true);
    expect(istLeer(leer, "ende")).toBe(false);
  });
  it("kuerze: leere letzte Zeilen weg, ausser eine Kante zeigt auf den Knoten", () => {
    expect(kuerze({ knoten: [n("n1", "a"), n("n2")], kanten: [k("n1", "n1"), k()] })).toEqual({ knoten: [n("n1", "a")], kanten: [k("n1", "n1")] });
    for (const kante of [k("n2", ""), k("", "n2")]) expect(kuerze({ knoten: [n("n1", "a"), n("n2")], kanten: [kante] }).knoten).toHaveLength(2);
    expect(kuerze({ knoten: [n("n1")], kanten: [k()] }, "aktion", "fluss")).toEqual({ knoten: [], kanten: [] });
  });
  it("knotenAus loest nur das betroffene Ende, kanteAus nur die eine Kante", () => {
    const m: Modell = { knoten: [n("a"), n("b"), n("c")], kanten: [k("a", "b"), k("b", "c"), k("c", "a")] };
    expect(knotenAus(m, 1)).toEqual({ knoten: [n("a"), n("c")], kanten: [k("a", ""), k("", "c"), k("c", "a")] });
    expect(knotenAus(m, 7)).toEqual(m);
    expect(kanteAus(m, 1)).toEqual({ knoten: m.knoten, kanten: [k("a", "b"), k("c", "a")] });
  });
});
