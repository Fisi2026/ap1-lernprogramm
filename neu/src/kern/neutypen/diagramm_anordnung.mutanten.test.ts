/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm_anordnung.ts – feste Masse: Rand 8, neben 28, zwischen 60, Stummel 18. */
import { describe, expect, it } from "vitest";
import { ordneAn, type Kasten } from "./diagramm_anordnung.ts";

const K = (id: string, breite = 60, hoehe = 40): Kasten => ({ id, breite, hoehe });
const L = (knoten: string, kante: string) => ({ knoten, kante });
type A = ReturnType<typeof ordneAn>;
const xy = (a: A) => Object.fromEntries([...a.plaetze.values()].map((p) => [p.id, [p.x, p.y]]));
const punkte = (a: A, i: number) => a.wege[i]?.punkte.map((p) => [p.x, p.y]);

describe("ordneAn: Koordinaten", () => {
  it("leer und ein Knoten mit einer Kante", () => {
    expect(ordneAn([], [])).toMatchObject({ breite: 0, hoehe: 8 });
    const a = ordneAn([K("a", 100, 40), K("e", 60, 30)], [L("a", "e")]);
    expect(xy(a)).toEqual({ a: [8, 8], e: [28, 108] });
    expect([a.breite, a.hoehe]).toEqual([116, 146]);
    expect(a.wege).toEqual([{ richtung: 1, punkte: [{ x: 58, y: 48 }, { x: 58, y: 66 }, { x: 58, y: 90 }, { x: 58, y: 108 }] }]);
  });
  it("zwei Kanten: Reihe mittig zurueckgeschoben, Hoehen mittig, Linie nach oben, Anschluesse gedrittelt", () => {
    const a = ordneAn([K("a", 100, 40), K("b", 60, 20), K("e", 60, 60)], [L("a", "e"), L("b", "e")]);
    expect(a.plaetze.get("e")?.y).toBe(108);
    expect(a.plaetze.get("b")?.y).toBe(228);
    expect(a.wege[1]?.richtung).toBe(-1);
    expect(punkte(a, 1)).toEqual([[58, 228], [58, 210], [58, 186], [58, 168]]);
    const zwei = ordneAn([K("a", 90, 40), K("e1"), K("e2")], [L("a", "e2"), L("a", "e1")]);
    expect(zwei.plaetze.get("a")?.x).toBe(37);
    expect(xy(zwei).e2).toEqual([8, 108]);
    expect(xy(zwei).e1).toEqual([96, 108]);
    expect(zwei.wege.map((w) => w.punkte[0]?.x)).toEqual([67, 97]);
  });
  it("Anschluesse folgen der Lage des Gegenstuecks, nicht der Reihenfolge der Linien", () => {
    const a = ordneAn([K("a", 90), K("b"), K("c"), K("e1"), K("e2")], [L("a", "e1"), L("a", "e2"), L("c", "e2"), L("b", "e1")]);
    const g = ordneAn([K("a", 90), K("e1"), K("e2")], [L("a", "e1"), L("a", "e2")]);
    expect((g.wege[0]?.punkte[0]?.x ?? 0) < (g.wege[1]?.punkte[0]?.x ?? 0)).toBe(true);
    expect((a.plaetze.get("e1")?.x ?? 0) < (a.plaetze.get("e2")?.x ?? 0)).toBe(true);
    expect((a.plaetze.get("b")?.x ?? 0) < (a.plaetze.get("c")?.x ?? 0)).toBe(true);
  });
  it("Selbstbeziehung: gleiche Gegenstuecke in Reihenfolge der Linien", () => {
    const a = ordneAn([K("a", 90), K("e", 60)], [L("a", "e"), L("a", "e")]);
    const x = a.plaetze.get("a")!.x, y = a.plaetze.get("e")!.x;
    expect(a.wege.map((w) => [w.punkte[0]?.x, w.punkte[3]?.x])).toEqual([[x + 30, y + 20], [x + 60, y + 40]]);
  });
  it("Teilgraphen liegen nebeneinander, der meistverbundene Knoten zuerst", () => {
    const a = ordneAn([K("x"), K("h"), K("y"), K("z"), K("e0"), K("e1"), K("e2")],
      [L("x", "e0"), L("h", "e1"), L("h", "e2"), L("y", "e1"), L("z", "e2")]);
    expect(a.plaetze.get("h")?.y).toBe(8);
    expect(a.plaetze.get("x")?.y).toBe(8);
    expect(a.plaetze.get("y")?.y).toBe(208);
    const rechts = Math.max(...["h", "y", "z", "e1", "e2"].map((id) => a.plaetze.get(id)!.x + 60));
    expect(Math.min(a.plaetze.get("x")!.x, a.plaetze.get("e0")!.x)).toBe(rechts + 28);
    expect(a.breite).toBe(rechts + 28 + 60 + 8);
  });
  it("unbekannte Kasten-ids werfen nicht und zeichnen keine Linie", () => {
    const a = ordneAn([K("a")], [L("a", "fehlt")]);
    expect(a.wege).toEqual([]);
    expect(xy(a)).toEqual({ a: [8, 8] });
  });
  it("Reihen werden nach dem Wunschplatz sortiert", () => {
    /* b wird zuerst entdeckt (ueber e1), haengt aber im Mittel weiter rechts als c (nur e2). */
    const a = ordneAn([K("a", 300), K("b"), K("c"), K("e1"), K("e2"), K("e3"), K("e4")],
      [L("a", "e1"), L("a", "e2"), L("a", "e3"), L("a", "e4"), L("b", "e1"), L("c", "e2"), L("b", "e3"), L("b", "e4")]);
    expect(a.plaetze.get("c")!.x).toBeLessThan(a.plaetze.get("b")!.x);
    expect(a.plaetze.get("b")!.x - a.plaetze.get("c")!.x).toBeGreaterThanOrEqual(88);
  });
});
