import { describe, expect, it } from "vitest";
import { zuordnung } from "./felder_zuordnung.ts";

const gleich = [[0, 0]];

describe("zuordnung: folge", () => {
  it("eine gueltige folge entscheidet den Gleichstand", () => expect(zuordnung(gleich, 2, [1, 0])).toEqual([1]));
  it("eine ungueltige folge wird nicht genommen", () => {
    for (const folge of [[1, 0, 0], [1.5, 0], [1, -1], [2, 0], [1, 1]])
      expect(zuordnung(gleich, 2, folge), JSON.stringify(folge)).toEqual([0]);
    expect(zuordnung([[0, 0], [0, 0]], 2, [1, 5])).toEqual([0, 1]);
  });
});

describe("zuordnung: Ergebnis", () => {
  it("solange eine Soll-Zeile frei ist, bekommt die Zeile eine", () => {
    expect(zuordnung([[0], [5]], 1)).toEqual([0, -1]);
  });
  it("erreicht die beste Summe (gegen vollstaendige Suche)", () => {
    let saat = 7;
    const zufall = (): number => (saat = (saat * 48271) % 2147483647) % 4;
    const beste = (p: number[][], l: number, frei: number[]): number =>
      l >= p.length ? 0 : Math.max(...frei.map((s) => p[l]![s]! + beste(p, l + 1, frei.filter((x) => x !== s))));
    for (let lauf = 0; lauf < 200; lauf++) {
      const soll = 2 + (lauf % 3), zeilen = 1 + (lauf % soll);
      const p = Array.from({ length: zeilen }, () => Array.from({ length: soll }, zufall));
      const ziel = zuordnung(p, soll);
      expect(new Set(ziel).size).toBe(zeilen);
      expect(ziel.reduce((n, s, l) => n + p[l]![s]!, 0)).toBe(beste(p, 0, [...Array(soll).keys()]));
    }
  });
});
