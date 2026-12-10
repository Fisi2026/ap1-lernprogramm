/* ============================================================================
   A130 Teil F (09.12.2026): R5 „Umlauf“ – PLAN_BEWERTUNG.md Abschnitt 3 (ZI V2, V5, V6; ZI V8 gehoert zu Teil D).
   Prueft die neuen Zusagen von `deckPick` (lernen.ts) und `aufStufeFiltern`/`stufeTiefer`/`kandidaten` (auswahl.ts).
   Die Abweichung von logik.js haelt `lernen.gleichheit.test.ts` fest; hier stehen die Regeln selbst.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { deckPick } from "./lernen.ts";
import { aufStufeFiltern, kandidaten, stufeTiefer } from "./auswahl.ts";
import { CONFIG } from "./tabellen/konfig.ts";
import { platzImZyklus } from "./ziehen.ts";
import { leererStand, type Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Spielt deckPick wie die App: `seen` und `lastShown` (50) fortschreiben. */
function spiele(ids: string[], zuege: number, gw?: (id: string) => number, r = seed(3)): string[] {
  let seen: Record<string, unknown> = {};
  const last: string[] = [];
  const folge: string[] = [];
  for (let i = 0; i < zuege; i++) {
    const z = deckPick(ids, seen, last, null, r, gw);
    seen = { ...z.seen, [z.id!]: true };
    last.push(z.id!); if (last.length > 50) last.shift();
    folge.push(z.id!);
  }
  return folge;
}

describe("deckPick – R5 Umlauf", () => {
  it("ZI V6: nie zweimal hintereinander, auch bei 2 und 3 Kandidaten und Frist 10", () => {
    for (const n of [2, 3, 4, 7]) {
      const ids = Array.from({ length: n }, (_, i) => "q" + i);
      const f = spiele(ids, 300, (id) => (id === "q0" ? 9 : 1));
      for (let i = 1; i < f.length; i++) expect(f[i], `n ${n}, Zug ${i}`).not.toBe(f[i - 1]);
    }
  });

  it("ZI V6: die einzige ungesehene ist die gerade gezeigte (Fehler-Deck setzt kein seen) -> neu mischen statt Wiederholung", () => {
    const z = deckPick(["a", "b", "c"], { a: true, b: true }, ["a", "b", "c"], null, seed(1));
    expect(z.deckReset).toBe(true);
    expect(z.id).not.toBe("c");
  });

  it("ZI V6: nach dem Neumischen sperrt die Frist hoechstens Kandidaten − 1", () => {
    /* logik.js sperrte alle 3 (Frist 10) und liess dann ALLE frei – auch die eben gezeigte */
    for (let s = 1; s <= 50; s++) {
      const z = deckPick(["a", "b", "c"], { a: true, b: true, c: true }, ["c", "a", "b"], null, seed(s));
      expect(z.deckReset).toBe(true);
      expect(["c"]).toContain(z.id);   /* gesperrt sind die letzten 2 (a, b) – frei bleibt nur c */
    }
  });

  it("ohne Gewicht: weiter jede Kandidatin genau einmal je Runde", () => {
    const ids = Array.from({ length: 40 }, (_, i) => "q" + i);
    const f = spiele(ids, 40);
    expect(new Set(f).size).toBe(40);
  });

  it("ZI V2: das Gewicht wirkt auf die Haeufigkeit – schwer gewichtete kommen in der Runde wieder, leichte nicht", () => {
    const ids = Array.from({ length: 120 }, (_, i) => "q" + i);
    const gw = (id: string) => (Number(id.slice(1)) < 20 ? 4 : 1);   // 20 schwere, 100 leichte
    const f = spiele(ids, 120, gw);
    const zaehl = (x: string) => f.filter((y) => y === x).length;
    const schwer = ids.slice(0, 20).reduce((a, x) => a + zaehl(x), 0) / 20;
    const leicht = ids.slice(20).reduce((a, x) => a + zaehl(x), 0) / 100;
    expect(schwer, `schwer ${schwer}, leicht ${leicht}`).toBeGreaterThan(1.5);
    expect(leicht).toBeLessThan(1);
    for (const x of ids.slice(20)) expect(zaehl(x), x).toBeLessThanOrEqual(1);   /* unter dem Mittel: hoechstens einmal je Runde */
    /* die eigene Sperre einer schweren Frage: round(49 / r) Zuege, r = 4 / Mittel(1,5) */
    const sperre = Math.round(CONFIG.umlaufFenster / (4 / 1.5));
    for (const x of ids.slice(0, 20)) {
      const pos = f.flatMap((y, i) => (y === x ? [i] : []));
      for (let i = 1; i < pos.length; i++) expect(pos[i]! - pos[i - 1]!, x).toBeGreaterThan(sperre);
    }
  });

  it("ZI V2: alle gleich schwer -> keine Wiederkehr in der Runde (Abdeckung wie vorher)", () => {
    const ids = Array.from({ length: 60 }, (_, i) => "q" + i);
    expect(new Set(spiele(ids, 60, () => 3)).size).toBe(60);
  });
});

describe("Stufe weich – R5 (ZI V5)", () => {
  const frage = (id: string, thema: string, schwierigkeit: number): Frage =>
    ({ id, modul: "M07", thema, schwierigkeit, typ: "mc" } as unknown as Frage);

  it.each([3, 5])("stufeTiefer: Anteil 1 − p = 15 %, auch auf den Regel-Plaetzen des Zyklus (Fehler-Deck-Quote %i)", (quote) => {
    let alle = 0, frei = 0, freiTief = 0;
    for (let z = 1; z <= 20000; z++) {
      const t = stufeTiefer(z);
      if (t) alle++;
      if (platzImZyklus(z, quote) === "regel") { frei++; if (t) freiTief++; }
    }
    expect(frei).toBeGreaterThan(0);
    expect(alle / 20000).toBeCloseTo(1 - CONFIG.stufeAnteil, 2);
    expect(freiTief / frei).toBeCloseTo(1 - CONFIG.stufeAnteil, 2);
  });

  it("aufStufeFiltern tiefer: das Thema eine Stufe tiefer, mit minN aufgefuellt; Stufe 1 bleibt 1", () => {
    const s: Lernstand = { ...leererStand(), levelModus: "auto", themaLevel: { "M07|A": 4, "M07|B": 1 } };
    const menge = [frage("a4", "A", 4), frage("a3a", "A", 3), frage("a3b", "A", 3), frage("a3c", "A", 3), frage("a2", "A", 2),
      frage("b1", "B", 1), frage("b2", "B", 2)];
    expect(aufStufeFiltern(s, menge).map((f) => f.id)).toEqual(["a4", "a3a", "a3b", "a3c", "b1"]);
    expect(aufStufeFiltern(s, menge, true).map((f) => f.id)).toEqual(["a3a", "a3b", "a3c", "b1"]);
  });

  it("aufStufeFiltern tiefer: ist die tiefere Stufe eines Themas leer, gilt seine EIGENE Stufe (pruefer F2)", () => {
    const s: Lernstand = { ...leererStand(), levelModus: "auto", themaLevel: { "M07|A": 4, "M07|B": 2 } };
    const menge = [frage("a4", "A", 4), frage("b1", "B", 1), frage("b2", "B", 2)];
    /* A: Stufe 3..1 leer -> eigene Stufe 4 (vorher fiel A ganz weg); B: eine tiefer = 1 */
    expect(aufStufeFiltern(s, menge, true).map((f) => f.id)).toEqual(["a4", "b1"]);
    /* nur A, tiefer leer: eigene Stufe 4 – nicht alle Stufen der Menge */
    const nurA = [frage("a4", "A", 4), frage("x4", "A", 4)];
    expect(aufStufeFiltern(s, nurA, true).map((f) => f.id)).toEqual(["a4", "x4"]);
  });

  it("kandidaten: im Modus auto folgt die Stufe dem Zaehler, im Modus manuell nie", () => {
    const tief = Array.from({ length: 50 }, (_, i) => i).find((z) => stufeTiefer(z + 1))!;
    const hoch = Array.from({ length: 50 }, (_, i) => i).find((z) => !stufeTiefer(z + 1))!;
    const menge = [frage("x4", "A", 4), frage("x3", "A", 3)];
    const auto = (z: number): Lernstand => ({ ...leererStand(), uebenAP: "beide", levelModus: "auto", themaLevel: { "M07|A": 4 }, uebenZaehler: z });
    expect(kandidaten(auto(hoch), menge)).toEqual(["x4", "x3"]);   /* minN 3: x3 rueckt ohnehin nach */
    expect(kandidaten(auto(tief), menge)).toEqual(["x3"]);
    const manuell: Lernstand = { ...leererStand(), uebenAP: "beide", levelModus: "manuell", level: 4, uebenZaehler: tief };
    expect(kandidaten(manuell, menge)).toEqual(["x4", "x3"]);
  });
});
