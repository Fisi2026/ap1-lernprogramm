/* A142 (21.12.2026): Tests gegen ueberlebende Mutanten in diagramm_paletten.ts. */
import { describe, expect, it } from "vitest";
import { istNamenlos } from "./diagramm_paletten.ts";

describe("diagramm_paletten", () => {
  it("ohne Palette ist nichts namenlos", () => {
    expect(istNamenlos(undefined, "start")).toBe(false);
  });
});
