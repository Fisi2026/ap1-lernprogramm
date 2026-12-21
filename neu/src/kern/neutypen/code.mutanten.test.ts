import { describe, expect, it } from "vitest";
import { CODE } from "./code.ts";

type F = Record<string, unknown>;
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  CODE.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const el = (id: unknown, soll: unknown, o: F = {}): F => ({ id, soll, punkte: 1, ...o });
const sql = (elemente: unknown[], musterloesung?: string): F => ({ sprache: "sql", sql: { elemente }, musterloesung });
const pseudo = (zeilen: unknown[], musterloesung?: string, vorgabe?: string): F => ({ sprache: "pseudocode", zeilen, musterloesung, vorgabe });
const sicher = (f: F, text: string) => CODE.bewerte(f, text).map((u) => u.sicher);
const trifft = (f: F, text: string) => CODE.bewerte(f, text).map((u) => u.vorschlag);

const MUSTER = "i = 1\nwhile i <= n\n i = i + 1\nend";
const SCHLEIFE = pseudo([el("a", ["while i <= n"]), el("b", ["i = i + 1", "i++"])], MUSTER, "i = 1\nwhile i < n\nend");

describe("code: pseudocode", () => {
  it("ohne Musterloesung ist eine Antwort nie sicher und die Musterantwort leer", () => {
    const f = pseudo([el("a", ["i++"])]);
    expect(sicher(f, "i++")).toEqual([false]);
    expect(CODE.loesung(f)).toBe("");
  });
  it("ein Element ohne Treffer nimmt keinem anderen die Zeile weg", () => {
    expect(trifft(pseudo([el("a", ["x"]), el("b", ["y"])], "y"), "z\ny")).toEqual([false, true]);
  });
  it("kaputte soll-Eintraege werfen nicht", () => expect(trifft(pseudo([el("a", [5, "x"])], "x"), "x")).toEqual([true]));
  it("eine laengere Antwort als die Musterloesung ist nicht sicher", () => {
    expect(sicher(SCHLEIFE, MUSTER)).toEqual([true, true]);
    expect(sicher(SCHLEIFE, "i = 1\nwhile i <= n\n i++\n i = i + 1\nend")).toEqual([false, false]);
  });
  it("eine unbekannte Zeile macht die Treffer unsicher", () => {
    expect(sicher(SCHLEIFE, "i = 1\nwhile i <= n\n foo\nend")).toEqual([false, false]);
  });
});

describe("code: sql", () => {
  const elemente = [el("s", [["a"]], { klausel: "select" }), el("f", [["t"]], { klausel: "from" }),
    el("w", [["x"]], { klausel: "where" }), el("j", [["u"]], { klausel: "join" })];
  it("eine Klausel zaehlt nur unter ihrem Namen", () => {
    expect(trifft(sql([el("f", [["a"]], { klausel: "from" })], "select a"), "select a")).toEqual([false]);
  });
  it("eine Klausel oefter als es Elemente dafuer gibt ist nicht sicher", () => {
    const f = sql(elemente, "select a from t join u join v where x");
    expect(CODE.bewerte(f, "select a from t join u join v").filter((u) => u.vorschlag && u.sicher)).toEqual([]);
  });
});

describe("code: pruefe", () => {
  const gut = sql([el("s", [["a"]], { klausel: "select" })], "select a");
  const klausel = "klausel (leftJoin, rightJoin, fullJoin, join, deleteFrom, insertInto, groupBy, orderBy, select, from, where, having, values, update, set)";
  const soll = "soll (Liste aus Listen von Teilen)";
  const muster = "musterloesung (muss jedes Element treffen und darf nichts ohne Element enthalten)";
  const ohneMuster = (b: string[]) => b.filter((x) => x !== muster);

  it("eine gute Frage hat keine Befunde", () => {
    expect(befunde(gut)).toEqual([]);
    expect(befunde(SCHLEIFE)).toEqual([]);
    expect(CODE.falsch(gut)).toBe("###falsch");
  });
  it("jede Formregel hat ihre Meldung", () => {
    const punkte = "punkte (> 0, Summe ein Vielfaches von 0,5)";
    expect(befunde({ sprache: "c", vorgabe: 5, sql: 1, zeilen: [], musterloesung: "x" })).toEqual(
      ["sprache (sql oder pseudocode)", "vorgabe (Text)", "sql (gehoert nicht zu pseudocode)", "zeilen (nicht leer)", punkte]);
    expect(befunde({ sprache: "pseudocode", musterloesung: "x" })).toEqual(["zeilen (nicht leer)", punkte]);
    expect(befunde({ sprache: "sql", zeilen: [], musterloesung: "x" })).toEqual(
      ["zeilen (gehoert nicht zu sql)", "sql.elemente (nicht leer)", punkte]);
  });
  it("ids muessen gefuellt sein", () => {
    expect(ohneMuster(befunde(pseudo([el(" ", ["x"])], "x")))).toEqual(["id (eindeutig, nicht leer)"]);
  });
  it("jede klausel muss bekannt sein", () => {
    const zwei = (k: unknown) => sql([el("s", [["a"]], { klausel: "select" }), el("t", [["a"]], { klausel: k })], "select a");
    expect(ohneMuster(befunde(zwei("foo")))).toEqual([klausel]);
    expect(ohneMuster(befunde(zwei(5)))).toEqual([klausel]);
  });
  it("jedes soll ist eine nicht leere Liste gefuellter Eintraege", () => {
    const zweiSql = (s: unknown) => sql([el("s", [["a"]], { klausel: "select" }), el("t", s, { klausel: "from" })], "select a");
    expect(ohneMuster(befunde(zweiSql([])))).toEqual([soll]);
    expect(ohneMuster(befunde(zweiSql([["a", ""]])))).toEqual([soll]);
    for (const s of [undefined, "ab", [], ["x", ""]])
      expect(ohneMuster(befunde(pseudo([el("a", ["x"]), el("b", s)], "x"))), JSON.stringify(s)).toEqual(["soll (Liste von Zeilen)"]);
  });
  it("die Musterloesung muss JEDES Element treffen", () => {
    expect(befunde(pseudo([el("a", ["x"]), el("b", ["y"])], "x"))).toEqual([muster]);
  });
});
