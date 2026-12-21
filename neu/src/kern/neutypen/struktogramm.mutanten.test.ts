import { describe, expect, it } from "vitest";
import { STRUKTOGRAMM, ueberzaehlige } from "./struktogramm.ts";
import type { Knoten } from "./struktogramm_baum.ts";

type F = Record<string, unknown>;
const anw = (text: string, id?: string, punkte = 1) => ({ art: "anweisung", text, ...(id === undefined ? {} : { id, punkte }) });
const schleife = (bed: string, id: string, punkte = 1) => ({ art: "solange", bed, id, punkte, rumpf: [] });
const folge = (...kinder: unknown[]) => ({ art: "folge", kinder });
const a = (text: string): Knoten => ({ art: "anweisung", text, zweige: [] });
const FRAGE = { bausteine: ["a", "b"], soll: folge(anw("a", "1"), anw("b", "2")) };
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  STRUKTOGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const richtige = (f: F, baum: Knoten[]) => STRUKTOGRAMM.bewerte(f, { baum }).filter((u) => u.vorschlag).map((u) => u.id);

describe("struktogramm – der passendste Baum", () => {
  it("bei Gleichstand gilt der erste (soll)", () => {
    const f = { ...FRAGE, alternativ: [folge(anw("a", "2"), anw("b", "1"))] };
    expect(richtige(f, [a("a")])).toEqual(["1"]);
  });
  it("sichere Punkte schlagen unsichere Zuordnungen", () => {
    const f = { bausteine: ["a"], soll: folge(anw("a", "1", 2)), alternativ: [folge(schleife("c", "1", 2))] };
    expect(richtige(f, [a("a"), { art: "solange", text: "frei", zweige: [[]] }])).toEqual(["1"]);
  });
  it("sonst gewinnt der Baum, in dem weniger Bloecke zu viel sind", () => {
    const f = { ...FRAGE, soll: folge(anw("a", "1")), alternativ: [folge(anw("a", "1"), anw("g"))] };
    expect(ueberzaehlige(f, { baum: [a("a"), a("g")] })).toBe(0);
  });
  it("eine kaputte Alternative wird uebergangen und von pruefe gemeldet", () => {
    const f = { ...FRAGE, alternativ: [{ art: "folge" }] };
    expect(richtige(f, [a("a"), a("b")])).toEqual(["1", "2"]);
    expect(befunde(f)).toContain("alternativ (Liste gueltiger Baeume mit denselben id und punkte)");
  });
  it("ohne Bausteine ist kein Text sicher", () => {
    const f = { soll: folge(anw("Stryker was here", "1")) };
    expect(STRUKTOGRAMM.bewerte(f, { baum: [a("Stryker was here")] })[0]?.sicher).toBe(false);
  });
  it("Ueberzaehliges macht Treffer fraglich, mit Grund", () => {
    const u = STRUKTOGRAMM.bewerte(FRAGE, { baum: [a("a"), a("b"), a("a")] });
    expect(u[0]).toEqual({ id: "1", punkte: 1, vorschlag: true, sicher: false, grund: "Andere Blöcke sind zu viel oder falsch eingeordnet – stimmt dieser Teil trotzdem?" });
  });
  it("kaputtes soll: leere Muster- und falsche Antwort", () => {
    expect(STRUKTOGRAMM.loesung({})).toEqual({ baum: [] });
    expect(STRUKTOGRAMM.falsch(FRAGE)).toEqual({ baum: [] });
  });
});

describe("struktogramm – pruefe meldet genau", () => {
  it("die Grundfrage ist gueltig", () => {
    expect(befunde(FRAGE)).toEqual([]);
  });
  it("soll und vorgabe muessen Folgen sein", () => {
    expect(befunde({ ...FRAGE, soll: 1, vorgabe: 1 })).toEqual(["soll (Folge gueltiger Bloecke)", "vorgabe (Folge gueltiger Bloecke)"]);
  });
  it.each([[[anw("a", ""), anw("b", "2")]], [[anw("a", "1"), anw("b", "1")]]])("id eindeutig und nicht leer", (kinder) => {
    expect(befunde({ ...FRAGE, soll: folge(...kinder) })).toContain("soll.id (eindeutig, nicht leer)");
  });
  it("Punkte groesser 0 und in halben Schritten", () => {
    expect(befunde({ ...FRAGE, soll: folge(anw("a", "1", 0), anw("b", "2")) })).toContain("soll.punkte (genau bei Bloecken mit id, > 0)");
    expect(befunde({ ...FRAGE, soll: folge(anw("a", "1", 0.3)) })).toContain("soll.punkte (Summe ein Vielfaches von 0,5)");
  });
  it.each([
    ["andere Punkte", [anw("a", "1", 2), anw("b", "2")]],
    ["andere id", [anw("a", "1"), anw("b", "3")]],
    ["zusammengezogene id", [anw("a", "1:12")]],
  ])("Alternative: %s", (_n, kinder) => {
    expect(befunde({ ...FRAGE, alternativ: [folge(...kinder)] })).toContain("alternativ (Liste gueltiger Baeume mit denselben id und punkte)");
  });
  it("vorgabe: jeder Block im soll, auch nicht oefter", () => {
    const meldung = "vorgabe (jeder Block steht auch im soll)";
    const soll = folge(anw("v"), schleife("a", "1"));
    expect(befunde({ ...FRAGE, soll, vorgabe: folge(anw("fremd")) })).toContain(meldung);
    expect(befunde({ ...FRAGE, soll, vorgabe: folge(anw("v"), anw("v")) })).toContain(meldung);
    expect(befunde({ ...FRAGE, soll, vorgabe: folge(anw("v")) })).toEqual([]);
  });
  it("Vorgegebenes gibt keine Punkte", () => {
    expect(befunde({ ...FRAGE, vorgabe: folge(anw("a")) })).toContain("vorgabe (Vorgegebenes gibt keine Punkte: dort im soll id und punkte weglassen)");
  });
});
