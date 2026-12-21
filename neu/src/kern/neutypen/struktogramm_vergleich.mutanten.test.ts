import { describe, expect, it } from "vitest";
import type { Knoten, SollKnoten } from "./struktogramm_baum.ts";
import { ordne } from "./struktogramm_vergleich.ts";

const a = (text: string): Knoten => ({ art: "anweisung", text, zweige: [] });
const s = (text: string, punkte?: number): SollKnoten => ({ art: "anweisung", text, zweige: [], ...(punkte === undefined ? {} : { punkte }) });
const BAUSTEINE = new Set(["x", "falsch"]);

describe("ordne – Gewicht einer Paarung", () => {
  it.each<[string, string, number]>([
    ["richtiger Text", "x", 0.011], ["falscher Baustein", "falsch", 0.01], ["leer", "", 0.01], ["freier Text", "frei", 0.0105],
  ])("%s", (_n, text, wert) => {
    expect(ordne([s("x")], [a(text)], BAUSTEINE).wert).toBeCloseTo(wert, 9);
  });
  it("Punkte zaehlen voll bei richtigem Text, sonst nur als Gleichstandsregel", () => {
    expect(ordne([s("x", 2)], [a("x")], BAUSTEINE).wert).toBeCloseTo(2.0112, 9);
    expect(ordne([s("x", 2)], [a("falsch")], BAUSTEINE).wert).toBeCloseTo(0.0102, 9);
  });
  it("bei gleich guten Bloecken bekommt der erste den Platz", () => {
    const erster = a("x"), zweiter = a("x");
    const { paare } = ordne([s("x")], [erster, zweiter], BAUSTEINE);
    expect(paare).toHaveLength(1);
    expect(paare[0]?.[1]).toBe(erster);
  });
});
