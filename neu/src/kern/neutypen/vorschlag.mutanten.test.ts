import { describe, expect, it } from "vitest";
import { anteil, erreicht, zaehlt } from "./vorschlag.ts";

const u = (id: string, punkte: number, vorschlag = true, sicher = true) => ({ id, punkte, vorschlag, sicher });

describe("erreicht", () => {
  it("nicht gezaehlte Elemente bringen keine Punkte", () => {
    expect(erreicht([u("a", 1), u("b", 5, false), u("c", 3, true, false)], {}, 100)).toBe(1);
    expect(erreicht([u("a", 1), u("c", 3, false, false)], { c: true }, 100)).toBe(4);
  });
  it("hoechstens n: die punktstaerksten zuerst, gleich in welcher Reihenfolge", () => {
    expect(erreicht([u("a", 1), u("b", 3), u("c", 2)], {}, 100, 2)).toBe(5);
    expect(erreicht([u("a", 3), u("b", 2), u("c", 1)], {}, 100, 1)).toBe(3);
    expect(erreicht([u("a", 1), u("b", 2)], {}, 100, 0)).toBe(0);
  });
  it("sicher ohne Vorschlag zaehlt auch mit Bestaetigung nicht", () => expect(zaehlt(u("a", 1, false), { a: true })).toBe(false));
});

describe("anteil: Grenzen", () => {
  it("leere Liste und Maximum 0 oder negativ → 0", () => {
    expect(anteil([], {}, 0)).toBe(0);
    expect(anteil([u("a", 1)], {}, -1)).toBe(0);
  });
  it("genau 1e-9 unter der Haelfte bleibt, knapp daneben wird nicht gerundet", () => {
    expect(anteil([u("a", 0.5 - 1e-9)], {}, 1)).toBe(0.5 - 1e-9);
    expect(anteil([u("a", 0.5 + 1e-10)], {}, 1)).toBe(0.5);
  });
  it("Rundungsreste unter 1 werden 1, spuerbar weniger bleibt", () => {
    expect(anteil([u("a", 1 - 1e-9)], {}, 1)).toBe(1);
    expect(anteil([u("a", 1 - 1e-8)], {}, 1)).toBe(1 - 1e-8);
  });
});
