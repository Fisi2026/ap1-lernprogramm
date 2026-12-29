/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `pruefung.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { baueAP1Pruefung, type SimFrage } from "./pruefung.ts";

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const reihe = (n: number, id: string, modul: string, thema: string): SimFrage[] =>
  Array.from({ length: n }, (_x, i) => ({ id: id + String(i), modul, thema, typ: "mc" }));
const ziehe = (pool: SimFrage[], s: number, benutzt: string[] = []) =>
  baueAP1Pruefung({ pool, faelle: [], anzahl: 40, benutzt, rng: seed(s) }).fragen.map((f) => f.id);

describe("Schreibtischtest in der Simulation", () => {
  it("eine Netzplan-Tabelle aus M01 ist kein Schreibtischtest: Sie kommt nicht in jeder Prüfung vor", () => {
    const pool = [...reihe(60, "n", "M01", "Netzplantechnik"), { id: "tabelle", modul: "M01", thema: "Netzplantechnik", typ: "trace" }];
    const mit = Array.from({ length: 60 }, (_x, s) => ziehe(pool, s + 1)).filter((ids) => ids.includes("tabelle")).length;
    expect(mit).toBeLessThan(30);   // bei gleicher Chance rund 10 von 60
  });
  it("kommt er nachträglich hinein, weicht die zuletzt gesehene Frage seines Themas, nicht die älteste", () => {
    const UML = "UML & Schreibtischtest", alte = reihe(6, "u", "M04", UML);
    const pool = [...alte, ...reihe(60, "l", "M04", "Praxisszenarien"), { id: "t", modul: "M04", thema: UML, typ: "trace" }];
    const benutzt = [...alte.map((f) => f.id), "t"];   // u0 ist am laengsten her, dann u1 … u5, zuletzt der Schreibtischtest
    for (let s = 1; s <= 30; s++) {
      expect(ziehe(pool, s, benutzt).filter((id) => !id.startsWith("l")).sort(), "s=" + String(s)).toEqual(["t", "u0", "u1", "u2", "u3", "u4"]);
    }
  });
});
