import { describe, expect, it } from "vitest";
import { ordneAn, type Kasten, type Linie } from "./diagramm_anordnung.ts";

function netz(knoten: number, kanten: ReadonlyArray<readonly [number, number]>) {
  const kaesten: Kasten[] = [...Array.from({ length: knoten }, (_, i) => ({ id: `k${i}`, breite: 90 + (i % 3) * 40, hoehe: 30 + (i % 4) * 25 })),
    ...kanten.map((_, i) => ({ id: `e${i}`, breite: 60, hoehe: 40 }))];
  return { kaesten, linien: kanten.flatMap(([a, b], i): Linie[] => [{ knoten: `k${a}`, kante: `e${i}` }, { knoten: `k${b}`, kante: `e${i}` }]) };
}
const FAELLE = {
  leer: netz(0, []), einzeln: netz(3, []), selbst: netz(1, [[0, 0]]), doppelt: netz(2, [[0, 1], [0, 1]]), dreieck: netz(3, [[0, 1], [1, 2], [2, 0]]),
  stern: netz(7, [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]]), teile: netz(6, [[0, 1], [2, 3], [3, 4]]),
  dicht: netz(6, [0, 1, 2, 3, 4, 5].flatMap((a) => [0, 1, 2, 3, 4, 5].filter((b) => b > a).map((b) => [a, b] as const))),
};

describe("ordneAn", () => {
  for (const [name, { kaesten, linien }] of Object.entries(FAELLE)) it(`${name}: kein Kasten ueberdeckt einen anderen, alles im Bild, keine Linie durch einen fremden Kasten`, () => {
    const a = ordneAn(kaesten, linien), p = [...a.plaetze.values()];
    expect(p).toHaveLength(kaesten.length);
    expect(a.wege).toHaveLength(linien.length);
    for (const x of p) expect(x.x >= 0 && x.y >= 0 && x.x + x.breite <= a.breite && x.y + x.hoehe <= a.hoehe, x.id).toBe(true);
    for (const [i, x] of p.entries()) for (const y of p.slice(i + 1))
      expect(x.x + x.breite <= y.x || y.x + y.breite <= x.x || x.y + x.hoehe <= y.y || y.y + y.hoehe <= x.y, `${x.id}/${y.id}`).toBe(true);
    a.wege.forEach((w, i) => w.punkte.slice(1).forEach((q, j) => {
      const v = w.punkte[j]!;
      for (const x of p) {
        if (x.id === linien[i]!.knoten || x.id === linien[i]!.kante) continue;
        for (let t = 0; t <= 1; t += 0.05) {
          const px = v.x + (q.x - v.x) * t, py = v.y + (q.y - v.y) * t;
          expect(px > x.x && px < x.x + x.breite && py > x.y && py < x.y + x.hoehe, `${name} Linie ${i} durch ${x.id}`).toBe(false);
        }
      }
    }));
  });
});
