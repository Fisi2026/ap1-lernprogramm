/* I13 (Nutzer-Entscheid 26.12.2026): Das einfache ER-Modell ist AP1-Stoff (Katalog T1-04.08) und kommt beim Ueben, in der
   Bereitschaft und in der Simulation vor; SQL und Normalformen bleiben AP2. */
import { describe, expect, it } from "vitest";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { kandidaten, uebenPasst } from "./auswahl.ts";
import { leererStand } from "./stand.ts";
import { baueAP1Pruefung, simBewertbar, type SimFall, type SimFrage } from "./pruefung.ts";
import { bereitschaftsGewicht, themenGewichte } from "./wichtigkeit.ts";

const ER = FRAGEN.filter((f) => f.thema === "ER-Modell & Datenbanken");
const SQL = FRAGEN.filter((f) => f.thema === "SQL & Normalformen");
const ap1 = { ...leererStand(), uebenAP: "ap1" as const };

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

describe("ER-Modell in der AP1", () => {
  it("Ueben im AP1-Modus: alle ER-Fragen passen, keine SQL-Frage", () => {
    expect(ER.length).toBeGreaterThanOrEqual(13);
    expect(SQL.map((f) => f.id).sort()).toEqual(["M04-988", "M04-989"]);
    expect(ER.filter((f) => !uebenPasst(ap1, f)).map((f) => f.id)).toEqual([]);
    expect(SQL.filter((f) => uebenPasst(ap1, f)).map((f) => f.id)).toEqual([]);
    const nurEr = kandidaten({ ...ap1, themen: ["M04|ER-Modell & Datenbanken"] }, FRAGEN);
    expect(nurEr.length).toBeGreaterThan(0);
    expect(nurEr.every((id) => ER.some((f) => f.id === id))).toBe(true);
  });

  it("Bereitschaft AP1: das ER-Modell hat Gewicht, SQL nicht", () => {
    const g = themenGewichte(FRAGEN, "ap1");
    expect(g["M04|ER-Modell & Datenbanken"]).toBeGreaterThan(0);
    expect(g["M04|SQL & Normalformen"] ?? 0).toBe(0);
    expect(bereitschaftsGewicht(FRAGEN, "ap1")("M04", "ER-Modell & Datenbanken")).toBeGreaterThan(0);
  });

  it("Simulation: ER-Fragen sind zugelassen und werden gezogen, SQL nie", () => {
    /* Der Typ `beschriftung` ist in der Simulation allgemein nicht zugelassen (`simtypen.ts`), darum fehlt M04-562.
       I14 (26.12.2026): `hotspot` und `kreuztabelle` sind dort ebenfalls nicht zugelassen, darum fehlen M04-138 und M04-139. */
    const erSim = ER.filter((f) => simBewertbar(f as unknown as SimFrage));
    expect(ER.filter((f) => !erSim.includes(f)).map((f) => f.typ + " " + f.id).sort())
      .toEqual(["beschriftung M04-562", "hotspot M04-138", "kreuztabelle M04-139"]);
    const pool = FRAGEN as unknown as SimFrage[], faelle = FAELLE as unknown as SimFall[];
    let benutzt: string[] = [], mitEr = 0;
    const gezogen = new Set<string>();
    for (let s = 1; s <= 300; s++) {
      const p = baueAP1Pruefung({ pool, faelle, benutzt, anzahl: 40, rng: seed(s) });
      benutzt = p.benutzt;
      const er = p.fragen.filter((f) => f.thema === "ER-Modell & Datenbanken");
      if (er.length) mitEr++;
      er.forEach((f) => gezogen.add(f.id));
      expect(p.fragen.some((f) => f.thema === "SQL & Normalformen")).toBe(false);
    }
    expect(mitEr).toBeGreaterThan(30);
    expect(erSim.every((f) => gezogen.has(f.id))).toBe(true);
  });
});
