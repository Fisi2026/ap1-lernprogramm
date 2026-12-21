import { describe, expect, it } from "vitest";
import { neuFalsch, neuLoesung, neuMaximum } from "./register.ts";

describe("register: unbekannter Typ", () => {
  it("Maximum 0, leere Antworten, kein Wurf", () => {
    for (const typ of ["mc", undefined, "gibtsnicht"]) {
      expect(neuMaximum({ typ })).toBe(0);
      expect(neuLoesung({ typ })).toEqual({ werte: undefined });
      expect(neuFalsch({ typ })).toEqual({ werte: undefined });
    }
  });
});
