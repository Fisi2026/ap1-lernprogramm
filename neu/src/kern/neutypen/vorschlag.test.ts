import { expect, it } from "vitest";
import { pruefePunkteliste } from "./punkteliste.ts";
import { neuUrteile } from "./register.ts";
import { leseAntwort } from "./vertrag.ts";
import { anteil, brauchtBestaetigung, erreicht } from "./vorschlag.ts";

const u = (id: string, punkte: number, vorschlag: boolean, sicher: boolean) => ({ id, punkte, vorschlag, sicher });

it("anteil: leer, Maximum 0, Deckel, Bruchteile", () => {
  expect(anteil([], {}, 3)).toBe(0);
  expect(anteil([u("a", 1, true, true)], {}, 0)).toBe(0);
  expect(anteil([u("a", 2, true, true), u("b", 2, true, true)], {}, 3)).toBe(1);
  expect(erreicht([u("a", 2, true, true), u("b", 2, true, true)], {}, 3)).toBe(3);
  expect(anteil(Array.from({ length: 6 }, (_, i) => u("f" + i, 1 / 3, true, true)), {}, 2)).toBe(1);
  expect(anteil([u("a", 1, false, false), u("b", 1, true, false)], { a: true, b: false }, 2)).toBe(0.5);
  expect(anteil([u("toString", 1, true, false)], {}, 1)).toBe(0);
  expect(brauchtBestaetigung([u("a", 1, true, true)])).toBe(false);
});
it("leseAntwort und alte Typen", () => {
  expect(leseAntwort("x")).toEqual({ werte: undefined, bestaetigt: {}, fertig: false });
  expect(leseAntwort({ werte: 1, bestaetigt: { a: true, b: 1 }, fertig: 1 })).toEqual({ werte: 1, bestaetigt: { a: true }, fertig: false });
  expect(neuUrteile({ typ: "mc" }, { werte: {} })).toEqual([]);
});
it("pruefePunkteliste", () => {
  const zahl = (l: unknown): number => { let n = 0; pruefePunkteliste(l, (_f, ok) => { if (!ok) n++; }); return n; };
  const p = { id: "p1", text: "a c", punkte: 1.5, begriffe: [["a", "b"], "c"] };
  expect(zahl({ punkte: [p] })).toBe(0);
  expect(zahl({ nennungen: 1, punkte: [p] })).toBe(0);
  for (const l of [{ nennungen: 0, punkte: [p] }, { nennungen: 2, punkte: [p] }, { punkte: [p, p] }, { punkte: [{ ...p, punkte: 0.3 }] },
    { punkte: [{ ...p, begriffe: [] }] }, { punkte: [{ ...p, text: " " }] }, { punkte: [] }]) expect(zahl(l), JSON.stringify(l)).toBe(1);
  expect(zahl(null)).toBe(1);
});
