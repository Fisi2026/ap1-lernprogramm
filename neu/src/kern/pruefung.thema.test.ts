/* ============================================================================
   GW1 (22.12.2026): DIE PRUEFUNGSSIMULATION ZIEHT NACH THEMEN-RELEVANZ
   Vorher zog jede Frage mit gleicher Chance; Themen mit vielen Pool-Fragen kamen dadurch zu oft (gemessen: 17 von
   100 Punkten lagen beim falschen Thema). Soll: 25 Punkte je Aufgabe, darin nach `THEMA_RELEVANZ`.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { aufgabeVon, baueAP1Pruefung, istFallTeil, nachThema, simBewertbar, wuerfelPunkte, type SimFall, type SimFrage } from "./pruefung.ts";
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
  /* Relevanz 3 mit wenigen Fragen gegen Relevanz 1 mit vielen (seit N6 „Marktformen …“: „KI im Störungsmanagement“ wiegt jetzt 2) */
  const TOPF = [...thema("Scrum & Wasserfall", 6), ...thema("Marktformen & Marktsituation", 60), ...thema("unbekannt", 20)];

  it("jedes Thema bekommt seinen Sollwert auf- oder abgerundet (Relevanz 3 : 1 : Vorgabe 2, sechs Plaetze)", () => {
    for (let s = 1; s <= 200; s++) {
      expect(zaehle(nachThema(TOPF, 6, seed(s))), "s=" + s)
        .toEqual({ "M01|Scrum & Wasserfall": 3, "M01|Marktformen & Marktsituation": 1, "M01|unbekannt": 2 });
    }
  });

  it("ein volles Thema gibt seinen Rest ab; die Zahl stimmt immer, nichts kommt doppelt", () => {
    expect(zaehle(nachThema(TOPF, 30, seed(1)))).toEqual({ "M01|Scrum & Wasserfall": 6, "M01|Marktformen & Marktsituation": 8, "M01|unbekannt": 16 });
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
  const TOPF = [...thema("Scrum & Wasserfall", 6), ...thema("Marktformen & Marktsituation", 60)];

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

describe("Schreibtischtest in der Simulation (N5, Nutzer-Entscheid 26.12.2026)", () => {
  const pool = FRAGEN as unknown as SimFrage[];
  const faelle = FAELLE as unknown as SimFall[];
  const istTest = (f: SimFrage) => f.typ === "trace" && f.modul === "M04" && !istFallTeil(f);
  const tests = pool.filter(istTest);

  it("alle Fragen des Typs sind zugelassen; als Schreibtischtest zaehlen nur die aus M04", () => {
    const alle = pool.filter((f) => f.typ === "trace");
    expect(alle.every((f) => simBewertbar(f))).toBe(true);
    expect(alle.filter((f) => !istTest(f)).map((f) => f.id)).toEqual(["M01-050", "M01-514", "M03-315"]);
    expect(tests.length).toBeGreaterThanOrEqual(21);
    expect(tests.every((f) => aufgabeVon(f) === 1 && imTeil(f, "ap1"))).toBe(true);
    expect(simBewertbar({ id: "x", typ: "struktogramm" })).toBe(false);
  });

  it("1.000 Pruefungen hintereinander, mit Fallaufgaben: immer einer oder zwei, jeder kommt vor, nichts doppelt", () => {
    const zahl: Record<number, number> = {}, gezogen = new Set<string>();
    let benutzt: string[] = [];
    for (let s = 1; s <= 1000; s++) {
      const p = baueAP1Pruefung({ pool, faelle, benutzt, anzahl: 40, punkte: wuerfelPunkte(4, 20, 30, 100, seed(s)), rng: seed(s) });
      benutzt = p.benutzt;
      const drin = p.fragen.filter(istTest);
      zahl[drin.length] = (zahl[drin.length] ?? 0) + 1;
      drin.forEach((f) => gezogen.add(f.id));
      expect(new Set(p.fragen.map((f) => f.id)).size).toBe(p.fragen.length);
    }
    expect(Object.keys(zahl)).toEqual(["1", "2"]);
    expect(gezogen.size).toBe(tests.length);
  });

  it("K2: auch kurze Pruefungen haben einen, wenn der Fall die 2. Aufgabe fuellt", () => {
    for (const anzahl of [12, 16, 20, 24]) for (let s = 1; s <= 200; s++) {
      const p = baueAP1Pruefung({ pool, faelle, anzahl, punkte: wuerfelPunkte(4, 20, 30, 100, seed(s)), rng: seed(s) });
      const drin = p.fragen.filter(istTest).length;
      expect(drin >= 1 && drin <= 2, `${String(anzahl)} Fragen, Startzahl ${String(s)}: ${String(drin)}`).toBe(true);
    }
  });

  /* Gebaute Toepfe: `Praxisszenarien` hat keinen Schreibtischtest; Zahl je Thema und Zahl der Fragen bleiben. */
  const frage = (id: string, name: string, typ = "mc"): SimFrage => ({ id, modul: "M04", thema: name, typ });
  const reihe = (n: number, id: string, name: string, typ?: string) => Array.from({ length: n }, (_x, i) => frage(id + i, name, typ));
  const aufgabe2 = (topf: SimFrage[], benutzt: string[] = [], s = 1) => baueAP1Pruefung({ pool: topf, faelle: [], anzahl: 40, benutzt, rng: seed(s) }).fragen;
  const UML = "UML & Schreibtischtest", ANDERES = "Praxisszenarien";   // Relevanz 3 (seit N6) und 2

  it("fehlt einer, tauscht er mit einer Frage seines Themas; zu viele weichen anderen Fragen ihres Themas", () => {
    for (let s = 1; s <= 50; s++) {
      const wenig = aufgabe2([...reihe(60, "u", UML), ...reihe(60, "l", ANDERES), frage("t", UML, "trace")], [], s);
      expect(wenig.filter(istTest).map((f) => f.id), "s=" + s).toEqual(["t"]);
      expect(zaehle(wenig), "s=" + s).toEqual({ ["M04|" + UML]: 6, ["M04|" + ANDERES]: 4 });
      const viel = aufgabe2([...reihe(5, "u", UML), ...reihe(60, "l", ANDERES), ...reihe(60, "t", UML, "trace")], [], s);
      expect(viel.filter(istTest).length, "s=" + s).toBeLessThanOrEqual(2);
      expect(viel.filter(istTest).length, "s=" + s).toBeGreaterThan(0);
      expect(zaehle(viel), "s=" + s).toEqual({ ["M04|" + UML]: 6, ["M04|" + ANDERES]: 4 });
    }
  });

  it("ein ungesehener geht vor, danach der, der am laengsten her ist; weichen muss, was zuletzt dran war", () => {
    const topf = [...reihe(60, "u", UML), ...reihe(60, "l", ANDERES), frage("a", UML, "trace"), frage("b", UML, "trace")];
    for (let s = 1; s <= 30; s++) {
      expect(aufgabe2(topf, ["a"], s).filter(istTest).map((f) => f.id)).toContain("b");
      const alt = aufgabe2(topf, ["b", "a"], s).filter(istTest).map((f) => f.id);
      expect(alt).toEqual(["b"]);
    }
  });

  it("ohne Schreibtischtest im Bestand oder ohne Ersatz bleibt die Ziehung, wie sie ist", () => {
    expect(aufgabe2(reihe(20, "u", UML)).length).toBe(10);
    const nur = aufgabe2(reihe(20, "t", UML, "trace"));
    expect(nur.length).toBe(10);
    expect(new Set(nur.map((f) => f.id)).size).toBe(10);
  });
});
