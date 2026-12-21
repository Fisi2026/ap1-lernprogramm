import { describe, expect, it } from "vitest";
import { alle, leseBaum, leseSoll, norm } from "./struktogramm_baum.ts";

const anw = { art: "anweisung", text: "a" };
const lies = (...kinder: unknown[]) => leseSoll({ art: "folge", kinder });

/** `n` Bloecke ineinander (Solange-Schleifen). */
const sollTurm = (n: number): unknown => ({ art: "solange", bed: "b", rumpf: n > 1 ? [sollTurm(n - 1)] : [] });
const istTurm = (n: number): unknown => ({ art: "solange", text: "b", zweige: [n > 1 ? [istTurm(n - 1)] : []] });

describe("norm", () => {
  it("Gross/Klein, Leerraum und Zuweisungsschreibweise sind gleich", () => {
    expect(norm("X  :=\t1")).toBe("x=1");
    expect(norm("x ← 1")).toBe("x=1");
  });
});

describe("leseSoll", () => {
  it.each<[string, unknown]>([
    ["unbekannte Art", { art: "nix", text: "a" }], ["Text keine Zeichenkette", { art: "anweisung", text: 5 }],
    ["leerer Text", { art: "anweisung", text: "   " }], ["Zweig fehlt", { art: "solange", bed: "b" }],
    ["Zweig mit kaputtem Block", { art: "solange", bed: "b", rumpf: [7] }], ["fall ausserhalb", { art: "fall", fall: "1", kinder: [] }],
  ])("%s → null", (_n, k) => {
    expect(lies(anw, k)).toBeNull();
  });
  it("kinder keine Liste → null", () => {
    expect(leseSoll({ art: "folge", kinder: 5 })).toBeNull();
    expect(leseSoll({ art: "folge" })).toBeNull();
  });
  it("Schachtelung bis Tiefe 12, tiefer ist ungueltig", () => {
    expect(alle(lies(sollTurm(13)) ?? [])).toHaveLength(13);
    expect(lies(sollTurm(14))).toBeNull();
  });
});

describe("leseBaum", () => {
  it("unbekannte Art und ein Fall ausserhalb der Fallauswahl fallen weg", () => {
    expect(leseBaum([{ art: "nix", text: "a" }, { art: "fall", text: "1" }])).toEqual([]);
  });
  it("Schachtelung wird nach Tiefe 12 abgeschnitten", () => {
    expect(alle(leseBaum([istTurm(13)]))).toHaveLength(13);
    expect(alle(leseBaum([istTurm(20)]))).toHaveLength(13);
  });
});
