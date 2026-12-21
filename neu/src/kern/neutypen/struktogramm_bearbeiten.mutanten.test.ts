import { describe, expect, it } from "vitest";
import type { Knoten } from "./struktogramm_baum.ts";
import { behaelter, entfernen, neuerBlock, schieben, setzeText, startBaum, versetzen, vorsatz } from "./struktogramm_bearbeiten.ts";

const a = (text: string, k: number): Knoten => ({ art: "anweisung", text, k, zweige: [] });
const texte = (l: readonly Knoten[]) => l.map((x) => x.text);

describe("struktogramm – Namen und neue Bloecke", () => {
  it("Vorsatz eines Zweigs; unbekannter Zweig bleibt namenlos", () => {
    expect(vorsatz("3", "wenn", 0)).toBe("3-ja.");
    expect(vorsatz("3", "wenn", 5)).toBe("3-.");
  });
  it("Behaelter: oberste Ebene und Zweige, auch bei unbekannter Art", () => {
    const fremd: Knoten = { art: "nix", text: "", k: 1, zweige: [[]] };
    expect(behaelter([fremd]).map((b) => [b.name, b.schluessel])).toEqual([["Oberste Ebene", ""], ["Block 1: ", "1:0"]]);
  });
  it("neuer Block: naechste Nummer und leere Zweige je Art", () => {
    expect(neuerBlock([a("x", 4)], "wenn")).toEqual({ art: "wenn", text: "", k: 5, zweige: [[], []] });
    expect(neuerBlock([], "nix")).toEqual({ art: "nix", text: "", k: 1, zweige: [] });
  });
});

describe("struktogramm – Handgriffe", () => {
  const eins = a("1", 1), zwei = a("2", 2);
  const baum = [eins, zwei];
  it("am Rand und bei fremdem Block aendert schieben nichts", () => {
    expect(schieben(baum, eins, -1)).toEqual(baum);
    expect(schieben(baum, zwei, 1)).toEqual(baum);
    expect(schieben(baum, a("fremd", 9), 1)).toEqual(baum);
    expect(texte(schieben(baum, eins, 1))).toEqual(["2", "1"]);
  });
  it("entfernen, versetzen und Text setzen treffen genau den Block", () => {
    expect(texte(entfernen(baum, eins))).toEqual(["2"]);
    expect(texte(versetzen(baum, eins, baum))).toEqual(["2", "1"]);
    expect(texte(setzeText(baum, zwei, "neu"))).toEqual(["1", "neu"]);
  });
  it("die Vorgabe steht auch in den Zweigen fest und durchnummeriert", () => {
    const [w] = startBaum({ art: "folge", kinder: [{ art: "solange", bed: "b", rumpf: [{ art: "anweisung", text: "r" }] }] });
    expect(w?.zweige).toEqual([[{ art: "anweisung", text: "r", k: 2, fest: true, zweige: [] }]]);
  });
});
