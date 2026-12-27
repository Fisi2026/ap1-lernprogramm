/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `diagramm_anordnung.ts`
   Geprueft wird, was der Lerner sieht: wo die Kaesten stehen und in welcher Reihenfolge die Linien ansetzen.
   Feste Masse: Rand 8, nebeneinander 28, zwischen den Schichten 60.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { ordneAn, type Kasten, type Linie } from "./diagramm_anordnung.ts";

const K = (id: string, breite: number, hoehe = 40): Kasten => ({ id, breite, hoehe });
const beziehung = (id: string, a: string, b: string): Linie[] => [{ knoten: a, kante: id }, { knoten: b, kante: id }];
const orte = (kaesten: Kasten[], linien: Linie[]) => {
  const a = ordneAn(kaesten, linien);
  return { a, x: Object.fromEntries([...a.plaetze.values()].map((p) => [p.id, Math.round(p.x)])) };
};

describe("ER-Bild: Kunde und Artikel haengen ueber zwei Beziehungen am Auftrag", () => {
  const kaesten = [K("kunde", 90), K("auftrag", 120), K("artikel", 90), K("erteilt", 60), K("enthaelt", 60)];
  const linien = [...beziehung("erteilt", "kunde", "auftrag"), ...beziehung("enthaelt", "auftrag", "artikel")];
  const { a, x } = orte(kaesten, linien);
  it("jeder Kasten hat seinen festen Platz, das Bild seine Breite", () => {
    expect(x).toEqual({ auftrag: 52, erteilt: 38, enthaelt: 126, kunde: 8, artikel: 126 });
    expect([a.breite, a.hoehe]).toEqual([224, 256]);
  });
  it("die Linien am Auftrag verlassen ihn links zur linken und rechts zur rechten Beziehung", () => {
    expect([a.wege[1]?.punkte[0]?.x, a.wege[2]?.punkte[0]?.x]).toEqual([92, 132]);
  });
  it("ohne Linien-Ende im Bild wird nur diese Linie weggelassen", () => {
    const b = ordneAn(kaesten, [{ knoten: "lieferant", kante: "erteilt" }, ...linien]);
    expect(b.wege).toHaveLength(linien.length);
  });
});

describe("die Linien setzen in der Reihenfolge ihrer Gegenstuecke an, nicht in der Reihenfolge des Eintippens", () => {
  /* Die rechte Beziehung zuerst verbunden. */
  const a = ordneAn([K("auftrag", 120), K("e1", 60), K("e2", 60)], [{ knoten: "auftrag", kante: "e1" }, { knoten: "auftrag", kante: "e2" }]);
  const b = ordneAn([K("auftrag", 120), K("e1", 60), K("e2", 60)], [{ knoten: "auftrag", kante: "e2" }, { knoten: "auftrag", kante: "e1" }]);
  it.each([["so herum", a], ["andersherum", b]])("%s: keine Linien ueber Kreuz", (_n, bild) => {
    const paare = bild.wege.map((w) => [w.punkte[0]!.x, w.punkte[3]!.x]).sort((p, q) => p[0]! - q[0]!);
    expect(paare).toEqual([[62, 38], [102, 126]]);
  });
});

describe("eine Reihe wird nach dem Wunschplatz unter ihren Nachbarn sortiert", () => {
  /* Zwei Entitaeten unter vier Beziehungen: „lager“ wird zuerst gefunden, gehoert im Mittel aber nach rechts. */
  const { x } = orte([K("artikel", 300), K("lager", 80), K("lieferant", 80), K("r1", 60), K("r2", 60), K("r3", 60), K("r4", 60)],
    [...beziehung("r1", "artikel", "lager"), ...beziehung("r2", "artikel", "lieferant"),
      ...beziehung("r3", "artikel", "lager"), ...beziehung("r4", "artikel", "lager")]);
  it("„lieferant“ steht links von „lager“", () => {
    expect(x.lieferant).toBeLessThan(x.lager!);
  });
});

describe("ganze Bilder mit mehreren Beziehungen: Plaetze und Linienansaetze bleiben fest", () => {
  const bild = (entitaeten: number, rel: ReadonlyArray<readonly [number, number]>) => {
    const a = ordneAn([...Array.from({ length: entitaeten }, (_, i) => K(`k${i}`, 120)), ...rel.map((_, i) => K(`e${i}`, 60))],
      rel.flatMap(([p, q], i) => beziehung(`e${i}`, `k${p}`, `k${q}`)));
    return { breite: a.breite, orte: [...a.plaetze.values()].map((p) => `${p.id} ${Math.round(p.x)}/${p.y}`),
      ansaetze: a.wege.map((w) => [Math.round(w.punkte[0]!.x), Math.round(w.punkte[3]!.x)]) };
  };
  it("Dreieck aus drei Entitaeten", () => {
    expect(bild(3, [[0, 1], [2, 1], [0, 2]])).toEqual({ breite: 284,
      orte: ["k0 82/8", "e0 68/108", "e2 156/108", "k1 8/208", "k2 156/208", "e1 112/308"],
      ansaetze: [[122, 98], [68, 98], [216, 152], [68, 132], [162, 186], [216, 186]] });
  });
  it("zwei Beziehungen zwischen denselben Entitaeten", () => {
    expect(bild(3, [[1, 0], [1, 2], [1, 2]])).toEqual({ breite: 290,
      orte: ["k1 104/8", "e0 46/108", "e1 134/108", "e2 222/108", "k0 8/208", "k2 156/208"],
      ansaetze: [[134, 76], [68, 76], [164, 164], [196, 164], [194, 252], [236, 252]] });
  });
  it("vier Beziehungen, eine davon auf sich selbst", () => {
    expect(bild(2, [[0, 1], [0, 1], [1, 1], [0, 1]])).toEqual({ breite: 340,
      orte: ["k1 110/8", "e0 8/108", "e1 96/108", "e2 184/108", "e3 272/108", "k0 95/208"],
      ansaetze: [[125, 38], [130, 38], [155, 126], [150, 126], [170, 204], [190, 224], [185, 302], [210, 302]] });
  });
  it("Selbstbeziehungen an beiden Entitaeten", () => {
    expect(bild(2, [[1, 1], [1, 0], [0, 0]])).toEqual({ breite: 194,
      orte: ["k0 52/8", "e1 38/108", "e2 126/108", "k1 8/208", "e0 38/308"],
      ansaetze: [[48, 58], [88, 78], [68, 68], [82, 68], [112, 146], [142, 166]] });
  });
});
