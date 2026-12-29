/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `generatoren.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { genSubnetting } from "./generatoren";

/** Fester Zufall, damit jeder Lauf dieselben Aufgaben sieht. */
function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const viele = <T>(gen: (r: () => number) => T): T[] => Array.from({ length: 300 }, (_, i) => gen(seed(i)));

/** Lehrbuchtabelle der kleinen Netze: nutzbare Hosts, Praefix, Maske. Aufsteigend, damit das erste passende das kleinste ist. */
const NETZE: [number, string, string][] = [
  [2, "/30", "255.255.255.252"], [6, "/29", "255.255.255.248"], [14, "/28", "255.255.255.240"],
  [30, "/27", "255.255.255.224"], [62, "/26", "255.255.255.192"], [126, "/25", "255.255.255.128"], [254, "/24", "255.255.255.0"],
];

describe("Zufallsaufgabe „Maske für n Hosts“", () => {
  const aufgaben = viele(genSubnetting).flatMap((a) => {
    const n = /mindestens (\d+) Hosts/.exec(a.frage ?? "")?.[1];
    return n === undefined ? [] : [{ a, hosts: Number(n) }];
  });
  it("richtig sind Maske und Präfix des kleinsten Netzes, das reicht, wie in der Lehrbuchtabelle", () => {
    expect(new Set(aufgaben.map((x) => x.hosts)).size).toBeGreaterThan(8);
    for (const { a, hosts } of aufgaben) {
      const [nutzbar, praefix, maske] = NETZE.find(([n]) => n >= hosts)!;
      expect(a.antwort2, `${String(hosts)} Hosts`).toEqual([[maske, praefix], [String(nutzbar)]]);
    }
  });
  it("der Rechenweg für 31 Hosts zeigt alle vier Schritte: 30 reichen nicht, also 6 Hostbits", () => {
    expect(aufgaben.find((x) => x.hosts === 31)?.a.weg).toEqual([
      "Benötigte Hostbits: 2^h − 2 ≥ 31 → h = 6 (2^6 − 2 = 62)",
      "Präfix = 32 − 6 = /26",
      "Maske: letztes Oktett = 256 − 2^6 = 192 → 255.255.255.192",
      "Nutzbare Hosts: 2^6 − 2 = 62",
    ]);
  });
});
