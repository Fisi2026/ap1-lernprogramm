/* N6 (Nutzer-Entscheid 26.12.2026): Die Simulation gewichtet nach den letzten fuenf AP1-Terminen (Herbst 2024 bis Herbst 2026).
   Vier oder fuenf Termine = 3, zwei oder drei = mindestens 2, seltener = Wert bleibt; nur erhoeht, nie gesenkt. */
import { describe, expect, it } from "vitest";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { baueAP1Pruefung, istFallTeil, simBewertbar, wuerfelPunkte, type SimFall, type SimFrage } from "./pruefung.ts";
import { THEMA_RELEVANZ } from "./tabellen/gebiete.ts";
import { imTeil } from "./wichtigkeit.ts";

const pool = FRAGEN as unknown as SimFrage[], faelle = FAELLE as unknown as SimFall[];
const ER = "ER-Modell & Datenbanken";

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

describe("Gewichtung nach den letzten fuenf Terminen", () => {
  it("die vier Themen haben ihren neuen Wert", () => {
    expect({
      uml: THEMA_RELEVANZ["UML & Schreibtischtest"], er: THEMA_RELEVANZ[ER],
      subnetting: THEMA_RELEVANZ["Subnetting"], ki: THEMA_RELEVANZ["KI im Störungsmanagement"],
    }).toEqual({ uml: 3, er: 3, subnetting: 2, ki: 2 });
  });

  it("1.000 Pruefungen hintereinander: ER in mindestens jeder dritten, kein Thema faellt weg, Schreibtischtest ein- oder zweimal", () => {
    const themen = new Set(pool.filter((f) => f.modul !== "M08" && f.modul !== "M09" && simBewertbar(f) && imTeil(f, "ap1")).map((f) => f.modul + "|" + f.thema));
    const gezogen = new Set<string>(), schreibtisch = new Set<number>();
    let benutzt: string[] = [], mitEr = 0, mitSubnetting = 0;
    for (let s = 1; s <= 1000; s++) {
      const rng = seed(s), punkte = wuerfelPunkte(4, 20, 30, 100, rng);
      const p = baueAP1Pruefung({ pool, faelle, benutzt, anzahl: 40, punkte, rng });
      benutzt = p.benutzt;
      const ausPool = p.fragen.filter((f) => !istFallTeil(f));
      ausPool.forEach((f) => gezogen.add(f.modul + "|" + f.thema));
      if (ausPool.some((f) => f.thema === ER)) mitEr++;
      if (ausPool.some((f) => f.thema === "Subnetting")) mitSubnetting++;
      schreibtisch.add(ausPool.filter((f) => f.typ === "trace" && f.modul === "M04").length);
    }
    expect(mitEr).toBeGreaterThanOrEqual(334);
    expect(mitSubnetting).toBeGreaterThan(300);   // vorher rund 200
    expect([...themen].filter((t) => !gezogen.has(t))).toEqual([]);
    expect([...schreibtisch].sort()).toEqual([1, 2]);
  });
});
