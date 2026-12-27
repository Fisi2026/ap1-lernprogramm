/* N9 (26.12.2026): Stellen aus dem Mutationslauf zu v2.15.0 in `lernplan.ts` – Grenzen, Reihenfolge und der Abstand der
   Simulationen, an erfundenen Themen. */
import { describe, expect, it } from "vitest";
import { entwicklung, staerken, tagesvorschlag, tempo, type PlanThema } from "./lernplan";
import { dayKey } from "./lernen";
import { leererStand, type Lernstand } from "./stand";

const HEUTE = new Date(2026, 11, 23, 12).getTime();
const tagPlus = (n: number) => dayKey(new Date(2026, 11, 23 + n));
const thema = (name: string, punkte: number, quote: number | null, antworten: number, ziehbar = true): PlanThema =>
  ({ key: "M01|" + name, modul: "M01", thema: name, punkte, quote, antworten, ziehbar });
const namen = (t: readonly PlanThema[]) => t.map((x) => x.thema);
const stand = (mehr: Partial<Lernstand> = {}): Lernstand => ({ ...leererStand(), pruefungsdatum: tagPlus(60), tagesziel: 40, ...mehr });
const KEINE = { faellig: 0, imDeck: 0 };

describe("staerken", () => {
  it("genau 60 und genau 80 sind weder schwach noch stark; ohne Quote kein Urteil", () => {
    const s = staerken([thema("a", 1, 60, 5), thema("b", 1, 80, 5), thema("c", 1, 59, 5), thema("d", 1, 81, 5), thema("e", 1, null, 5)]);
    expect([namen(s.schwach), namen(s.stark)]).toEqual([["c"], ["d"]]);
  });
  it("starke nach Gewicht, schwache nach dem, was noch zu holen ist", () => {
    expect(namen(staerken([thema("klein", 1, 90, 5), thema("gross", 5, 85, 5)]).stark)).toEqual(["gross", "klein"]);
    expect(namen(staerken([thema("fast", 5, 59, 5), thema("null", 4, 0, 5)]).schwach)).toEqual(["null", "fast"]);
  });
  it("mehr als drei Antworten zaehlen nicht mehr als drei", () => {
    /* offen: 10·(1−0,5) = 5 gegen 6·(1−0,1) = 5,4 */
    expect(namen(staerken([thema("viel", 10, 50, 10), thema("wenig", 6, 10, 3)]).schwach)).toEqual(["wenig", "viel"]);
    expect(namen(staerken([thema("viel", 6, 10, 10), thema("wenig", 10, 50, 3)]).schwach)).toEqual(["viel", "wenig"]);
  });
});

describe("tempo", () => {
  it("drei Antworten schliessen ein Thema ab, zwei nicht", () => {
    const t = tempo(stand(), [thema("fertig", 1, 50, 3), thema("offen", 1, 50, 2)], KEINE, HEUTE)!;
    expect([t.themenOffen, t.antwortenOffen]).toEqual([1, 1]);
  });
});

describe("tagesvorschlag", () => {
  const plan = (s: Lernstand, t: PlanThema[]) => tagesvorschlag(s, t, KEINE, HEUTE).schritte;
  const sim = (s: Partial<Lernstand>, t = [thema("a", 1, 90, 5)]) => plan(stand(s), t).some((x) => x.art === "simulation");
  const lauf = (tage: number | null, prozent = 50) => ({ datum: tage === null ? undefined : tagPlus(-tage), prozent }) as unknown as Lernstand["simHistorie"][number];

  it("offene Themen: erst das, wo am meisten zu holen ist, und nur, was bis drei Antworten fehlt", () => {
    const s = plan(stand({ pruefungsdatum: "" }), [thema("klein", 1, null, 0), thema("gross", 5, 100, 1)]);
    expect(s.filter((x) => x.art === "thema").map((x) => [x.thema.thema, x.n])).toEqual([["gross", 2], ["klein", 3]]);
  });
  it("schwache Themen: bis genau 80 Prozent, hoechstens zwei am Tag, die mit dem meisten Rest zuerst", () => {
    const s = plan(stand(), [thema("a", 1, 80, 5), thema("b", 3, 40, 5), thema("c", 9, 81, 5), thema("d", 2, 40, 5)]);
    expect(s.filter((x) => x.art === "thema").map((x) => [x.thema.thema, x.n, x.grund])).toEqual([["b", 5, "schwach"], ["d", 5, "schwach"]]);
    expect(plan(stand(), [thema("a", 1, 80, 5)]).filter((x) => x.art === "thema")).toHaveLength(1);
  });
  it("ist das Tagesziel voll, steht kein Schritt mit null Fragen da", () => {
    expect(plan(stand({ tagesziel: 5 }), [thema("b", 3, 40, 5), thema("d", 2, 40, 5)]).filter((x) => x.art === "thema")).toHaveLength(1);
  });
  it("die erste Simulation kommt, sobald genau die Haelfte des Stoffs geuebt ist", () => {
    expect(sim({}, [thema("a", 1, 90, 5), thema("b", 1, null, 0)])).toBe(true);
    expect(sim({}, [thema("a", 1, 90, 5), thema("b", 2, null, 0)])).toBe(false);
  });
  it("danach zaehlt der Abstand zur letzten: 14 Tage, die juengste gilt", () => {
    expect(sim({ simHistorie: [lauf(14)] })).toBe(true);
    expect(sim({ simHistorie: [lauf(13)] })).toBe(false);
    expect(sim({ simHistorie: [lauf(30), lauf(2)] })).toBe(false);
    expect(sim({ simHistorie: [lauf(0)] })).toBe(false);
  });
  it("leer abgegebene, undatierte und kuenftige Laeufe zaehlen nicht", () => {
    expect(sim({ simHistorie: [lauf(30), lauf(2, 0)] })).toBe(true);
    expect(sim({ simHistorie: [lauf(30), lauf(null)] })).toBe(true);
    expect(sim({ simHistorie: [lauf(30), lauf(-3)] })).toBe(true);
    /* nur solche Laeufe: es gilt die Regel fuer die erste Simulation */
    expect(sim({ simHistorie: [lauf(2, 0), lauf(null), lauf(-3)] })).toBe(true);
  });
});

describe("entwicklung", () => {
  const themen = Array.from({ length: 5 }, (_x, i) => thema("t" + i, 1, 50, 10));
  const e = (v: number[]) => entwicklung({ themaVerlauf: Object.fromEntries(themen.map((t) => [t.key, v])) } as Pick<Lernstand, "themaVerlauf">, themen)!;
  it("es zaehlen die letzten zehn Antworten je Thema", () => {
    const x = e([0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]);
    expect([x.frueher, x.zuletzt, x.themen]).toEqual([100, 0, 5]);
  });
  it("deutlich ist erst, was der Zufall nicht mehr erklaert (25 Antworten je Haelfte: rund 23 Punkte)", () => {
    expect(e([1, 1, 0, 0, 0, 1, 1, 1, 0, 0]).deutlich).toBe(false);   // 40 gegen 60
    expect(e([1, 1, 0, 0, 0, 1, 1, 1, 1, 0]).deutlich).toBe(true);    // 40 gegen 80
    expect(e([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]).deutlich).toBe(false);
  });
});
