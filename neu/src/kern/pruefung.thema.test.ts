/* ============================================================================
   GW1 (22.12.2026): DIE PRUEFUNGSSIMULATION ZIEHT NACH THEMEN-RELEVANZ
   Vorher zog jede Frage mit gleicher Chance; Themen mit vielen Pool-Fragen kamen dadurch zu oft (gemessen: 17 von
   100 Punkten lagen beim falschen Thema). Soll: 25 Punkte je Aufgabe, darin nach `THEMA_RELEVANZ`.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { aufgabeVon, baueAP1Pruefung, nachThema, simBewertbar, type SimFrage } from "./pruefung.ts";
import { THEMA_RELEVANZ } from "./tabellen/gebiete.ts";
import { imTeil } from "./wichtigkeit.ts";

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const key = (f: SimFrage) => f.modul + "|" + f.thema;
const zaehle = (fragen: readonly SimFrage[]) => {
  const z: Record<string, number> = {};
  fragen.forEach((f) => { z[key(f)] = (z[key(f)] ?? 0) + 1; });
  return z;
};
const thema = (name: string, n: number): SimFrage[] =>
  Array.from({ length: n }, (_x, i) => ({ id: name + i, modul: "M01", thema: name, typ: "mc" }));

describe("nachThema", () => {
  /* Relevanz 3 mit wenigen Fragen gegen Relevanz 1 mit vielen */
  const TOPF = [...thema("Scrum & Wasserfall", 6), ...thema("KI im Störungsmanagement", 60), ...thema("unbekannt", 20)];

  it("jedes Thema bekommt seinen Sollwert auf- oder abgerundet (Relevanz 3 : 1 : Vorgabe 2, sechs Plaetze)", () => {
    for (let s = 1; s <= 200; s++) {
      expect(zaehle(nachThema(TOPF, 6, seed(s))), "s=" + s)
        .toEqual({ "M01|Scrum & Wasserfall": 3, "M01|KI im Störungsmanagement": 1, "M01|unbekannt": 2 });
    }
  });

  it("ein volles Thema gibt seinen Rest ab; die Zahl stimmt immer, nichts kommt doppelt", () => {
    expect(zaehle(nachThema(TOPF, 30, seed(1)))).toEqual({ "M01|Scrum & Wasserfall": 6, "M01|KI im Störungsmanagement": 8, "M01|unbekannt": 16 });
    for (let n = -1; n <= TOPF.length + 2; n++) {
      for (let s = 1; s <= 20; s++) {
        const g = nachThema(TOPF, n, seed(s));
        expect(g.length, `n=${n} s=${s}`).toBe(Math.max(0, Math.min(n, TOPF.length)));
        expect(new Set(g.map((f) => f.id)).size).toBe(g.length);
      }
    }
    expect(nachThema([], 5, seed(1))).toEqual([]);
  });

  it("innerhalb des Themas entscheidet der Zufall: jede Frage kommt vor", () => {
    const ids = new Set<string>();
    for (let s = 1; s <= 600; s++) nachThema(TOPF, 6, seed(s)).forEach((f) => ids.add(f.id));
    expect(ids.size).toBe(TOPF.length);
  });
});

describe("die Simulation am echten Bestand", () => {
  const pool = FRAGEN as unknown as SimFrage[];
  const basis = pool.filter((f) => f.modul !== "M08" && f.modul !== "M09" && simBewertbar(f) && imTeil(f, "ap1"));

  it("300 Pruefungen: hoechstens 3 von 100 Punkten beim falschen Thema (vorher 17), kein Thema faellt aus", () => {
    const rel = (f: SimFrage) => THEMA_RELEVANZ[String(f.thema)] || 2;
    const jeThema = new Map(basis.map((f) => [key(f), f]));
    const summe = [0, 0, 0, 0], block = [0, 0, 0, 0];
    jeThema.forEach((f) => { summe[aufgabeVon(f)]! += rel(f); });
    const alle: SimFrage[] = [];
    for (let s = 1; s <= 300; s++) alle.push(...baueAP1Pruefung({ pool, faelle: [], anzahl: 40, rng: seed(s) }).fragen);
    alle.forEach((f) => { block[aufgabeVon(f)]!++; });
    const ist = zaehle(alle);
    let falsch = 0;
    jeThema.forEach((f, k) => {
      expect(ist[k] ?? 0, k).toBeGreaterThan(0);
      const b = aufgabeVon(f);
      falsch += Math.abs(25 * (ist[k] ?? 0) / block[b]! - 25 * rel(f) / summe[b]!) / 2;
    });
    expect(falsch).toBeLessThan(3);
  });

  /* S5 (Nutzer-Entscheid 25.12.2026 Nr. 12) loest den alten Vorrang ab. Vorher hielt dieser Test fest: „frische Fragen gehen vor, auch wenn ein ganzes
     Thema schon benutzt ist“ – dadurch verschwanden Themen mit wenigen Fragen nach etwa zwoelf Pruefungen ganz. */
  it("die Zahl je Thema steht zuerst fest: ein ganz benutztes Thema kommt so oft wie sonst", () => {
    const benutzt = basis.filter((f) => f.thema === "Scrum & Wasserfall").map((f) => f.id);
    const zahl = (b: string[]) => {
      let n = 0;
      for (let s = 1; s <= 300; s++) {
        n += baueAP1Pruefung({ pool, faelle: [], benutzt: b, anzahl: 40, rng: seed(s) }).fragen.filter((f) => f.thema === "Scrum & Wasserfall").length;
      }
      return n / 300;
    };
    expect(zahl([])).toBeGreaterThan(0.5);
    expect(Math.abs(zahl(benutzt) - zahl([]))).toBeLessThan(0.15);
  });

  it("40 Folgen zu 20 Pruefungen: in der letzten liegen wie in der ersten hoechstens 5 von 40 Fragen beim falschen Thema (vorher rund 7)", () => {
    const FOLGEN = 40, je: Array<Record<string, number>> = Array.from({ length: 20 }, () => ({}));
    for (let c = 0; c < FOLGEN; c++) {
      let benutzt: string[] = [];
      for (const z of je) {
        const p = baueAP1Pruefung({ pool, faelle: [], benutzt, anzahl: 40, rng: seed(c * 100 + je.indexOf(z) + 1) });
        benutzt = p.benutzt;
        p.fragen.forEach((f) => { z[key(f)] = (z[key(f)] ?? 0) + 1; });
      }
    }
    const abstand = (a: Record<string, number>, b: Record<string, number>) =>
      [...new Set([...Object.keys(a), ...Object.keys(b)])].reduce((n, k) => n + Math.abs((a[k] ?? 0) - (b[k] ?? 0)), 0) / 2 / FOLGEN;
    for (const z of je.slice(1)) expect(abstand(je[0]!, z)).toBeLessThan(5);
  });
});

describe("neue Fragen zuerst, aber nur innerhalb des Themas (S5)", () => {
  const TOPF = [...thema("Scrum & Wasserfall", 6), ...thema("KI im Störungsmanagement", 60)];

  it("jedes Thema behaelt seine Zahl; Neues geht vor, danach kommt, was am laengsten her ist", () => {
    const zuletzt = { "Scrum & Wasserfall0": 5, "Scrum & Wasserfall1": 2, "Scrum & Wasserfall2": 9, "Scrum & Wasserfall3": 1, "Scrum & Wasserfall4": 7 };
    for (let s = 1; s <= 100; s++) {
      const scrum = nachThema(TOPF, 4, seed(s), zuletzt).map((f) => f.id).filter((id) => id.startsWith("Scrum")).sort();
      expect(scrum, "s=" + s).toEqual(["Scrum & Wasserfall1", "Scrum & Wasserfall3", "Scrum & Wasserfall5"]);
    }
  });

  it("das Gedaechtnis zaehlt den letzten Einsatz, nicht den ersten", () => {
    const pool = thema("Scrum & Wasserfall", 4);
    const id = (i: number) => "Scrum & Wasserfall" + i;
    const p = baueAP1Pruefung({ pool, faelle: [], anzahl: 1, benutzt: [id(0), id(1), id(2), id(3), id(0)], rng: seed(1) });   // Aufgabe 1: drei Fragen
    expect(p.fragen.map((f) => f.id).sort()).toEqual([id(1), id(2), id(3)]);
  });
});

describe("Pseudocode in der Simulation (S5, Nutzer-Entscheid 25.12.2026 Nr. 12)", () => {
  const code = (FRAGEN as unknown as SimFrage[]).filter((f) => f.typ === "code");

  it("alle Pseudocode-Fragen der AP1 sind dabei, SQL nie – auch nicht als Teil einer Fallaufgabe", () => {
    const an = code.filter((f) => simBewertbar(f));
    expect(an.map((f) => f.id)).toEqual(code.filter((f) => f.sprache === "pseudocode").map((f) => f.id));
    expect(an.length).toBeGreaterThanOrEqual(3);   // Entscheid F4: ab 3 Pool-Fragen
    expect(an.every((f) => imTeil(f, "ap1") && aufgabeVon(f) === 1)).toBe(true);
    expect(code.some((f) => f.sprache === "sql")).toBe(true);
    expect(simBewertbar({ id: "x", typ: "code", sprache: "sql" })).toBe(false);
    expect(simBewertbar({ id: "x", typ: "code" })).toBe(false);
  });

  it("sie werden wirklich gezogen", () => {
    const gezogen = new Set<string>();
    for (let s = 1; s <= 300; s++) baueAP1Pruefung({ pool: FRAGEN as unknown as SimFrage[], faelle: [], anzahl: 40, rng: seed(s) }).fragen.forEach((f) => { if (f.typ === "code") gezogen.add(f.id); });
    expect(gezogen.size).toBeGreaterThanOrEqual(5);
  });
});
