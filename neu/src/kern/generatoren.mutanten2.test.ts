/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `generatoren.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Gleichwertige und nicht erreichbare Aenderungen stehen in docs/befunde/folge_2026-12/funde/N8.md.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { genDatenmengen, genRaid, genUebertragung, genZahlensysteme } from "./generatoren";

/** Fester Zufall, damit jeder Lauf dieselben Aufgaben sieht. */
function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const viele = <T>(gen: (r: () => number) => T): T[] => Array.from({ length: 200 }, (_, i) => gen(seed(i)));

describe("Zufallsaufgaben: welche Schreibweisen gelten", () => {
  it("Uebertragung: Sekunden auch als „sek“", () => {
    for (const a of viele(genUebertragung)) expect(a.antwort).toEqual(expect.arrayContaining([a.antwort![0]! + "sek", a.antwort![0]! + " sek"]));
  });

  it("RAID: GB immer, TB nur bei vollen TB, nichts doppelt", () => {
    let voll = 0, krumm = 0;
    for (const a of viele(genRaid)) {
      const gb = a.antwort![0]!, tb = Number(gb) / 1000;
      const mitTb = Number.isInteger(tb) ? [`${String(tb)}tb`, `${String(tb)} tb`] : [];
      if (mitTb.length) voll++; else krumm++;
      expect(a.antwort).toEqual([gb, ...mitTb, gb + "gb", gb + " gb"]);
    }
    expect(Math.min(voll, krumm)).toBeGreaterThan(10);
  });

  it("Zahlensysteme: je Zielsystem genau seine Schreibweisen", () => {
    const gesehen = { hex: 0, bin: 0, dez: 0 };
    for (const a of viele(genZahlensysteme)) {
      const z = a.antwort![0]!, k = z.toLowerCase();
      if (/Hexa[^()]*\)$/.test(a.frage ?? "")) { gesehen.hex++; expect(a.antwort).toEqual([z, k, "0x" + z, "0x" + k, z + "h", k + "h"]); }
      else if (/(?:Dual|Bin)[^()]*\)$/.test(a.frage ?? "")) {
        gesehen.bin++;
        const byte = z.padStart(8, "0");
        expect(a.antwort).toEqual(expect.arrayContaining([z, byte, byte.slice(0, 4) + " " + byte.slice(4)]));
        if (z.length === 8) expect(a.antwort).toEqual([z, z, z.slice(0, 4) + " " + z.slice(4)]);
      } else { gesehen.dez++; expect(a.antwort).toEqual([z, z]); }
    }
    expect(Math.min(...Object.values(gesehen))).toBeGreaterThan(10);
  });

  it("Datenmengen: bei Gibit/s gilt auch „Gibit“", () => {
    const gibit = viele(genDatenmengen).filter((a) => a.einheit === "Gibit/s");
    expect(gibit.length).toBeGreaterThan(5);
    for (const a of gibit) expect(a.antwort).toEqual(expect.arrayContaining([a.antwort![0]! + "gibit", a.antwort![0]! + " gibit"]));
  });
});
