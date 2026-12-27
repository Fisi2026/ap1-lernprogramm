/* N9 (26.12.2026): Stellen aus dem Mutationslauf zu v2.15.0 in `verbuchen.ts` – wem ein Treffer gutgeschrieben wird, wenn
   Fragen einen Wissenspunkt teilen. Die Modultabellen (`NACHPRUEF_TYPEN`, `EIGENES_URTEIL`) fallen schon in den alten Tests auf. */
import { describe, expect, it } from "vitest";
import { leererStand, type Lernstand } from "./stand";
import { verbuche, type VerbuchbareFrage } from "./verbuchen";

const HEUTE = 1_800_000_000_000, TAG = 86_400_000;
const frage = (id: string, punkt?: string): VerbuchbareFrage =>
  ({ id, modul: "M01", thema: "T", typ: "mc", ...(punkt ? { wissenspunkt: { id: punkt, naehe: "kern" as const } } : {}) });
const karte = (mehr: object = {}) => ({ streak: 0, due: HEUTE - TAG, seit: HEUTE - 3 * TAG, ...mehr });
const mit = (...ids: string[]): Lernstand => ({ ...leererStand(), fehlerDeck: Object.fromEntries(ids.map((i) => [i, karte()])) });
const zu = (...f: VerbuchbareFrage[]) => (id: string) => f.find((x) => x.id === id);
const gut = (s: Lernstand, id: string) => s.fehlerDeck[id]?.gut ?? 0;

describe("Gegenstueck: der Treffer geht an die Karte, fuer die es kam", () => {
  const k = frage("K", "p"), g = frage("G", "p");
  it("mit gleichem Punkt wird gutgeschrieben, auch wenn die Frage ihren Punkt nur im Pool hat", () => {
    expect(gut(verbuche(mit("K"), g, true, { heute: HEUTE, deckFuer: "K", frageZu: zu(k, g) }), "K")).toBeGreaterThan(0);
    expect(gut(verbuche(mit("K"), frage("G"), true, { heute: HEUTE, deckFuer: "K", frageZu: zu(k, g) }), "K")).toBeGreaterThan(0);
  });
  it.each<[string, VerbuchbareFrage, VerbuchbareFrage[] | null]>([
    ["ein anderer Punkt", frage("G", "q"), [k, frage("G", "q")]],
    ["die Karte ohne Punkt", g, [frage("K"), g]],
    ["die Frage ohne Punkt", frage("G"), [k, frage("G")]],
    ["die Karte fehlt im Pool", g, [g]],
    ["die Frage fehlt im Pool", frage("G"), [k]],
    ["kein Pool zum Nachschlagen", g, null],
    ["kein Pool und kein Punkt", frage("G"), null],
  ])("%s: die Karte bleibt, wie sie war", (_name, f, pool) => {
    const vorher = mit("K");
    for (const korrekt of [true, false]) {
      const s = verbuche(vorher, f, korrekt, { heute: HEUTE, deckFuer: "K", keinFehlerDeck: true, frageZu: pool ? zu(...pool) : undefined });
      expect(s.fehlerDeck["K"], String(korrekt)).toEqual(vorher.fehlerDeck["K"]);
    }
  });
  it("die Karte als ihr eigenes Gegenstueck bucht nur einmal", () => {
    for (const korrekt of [true, false]) {
      const opt = { heute: HEUTE, frageZu: zu(k) };
      expect(verbuche(mit("K"), k, korrekt, { ...opt, deckFuer: "K" })).toEqual(verbuche(mit("K"), k, korrekt, opt));
    }
  });
});

describe("Gutschrift an die uebrigen Karten desselben Punkts", () => {
  const f = frage("F", "p");
  const pool = zu(f, frage("A", "p"), frage("B", "q"), frage("C"));
  it("nur A bekommt etwas: B hat einen anderen Punkt, C keinen, D steht nicht im Pool", () => {
    const vorher = mit("A", "B", "C", "D");
    for (const dran of [f, frage("F")]) {   // auch, wenn der Punkt der Frage nur im Pool steht
      const s = verbuche(vorher, dran, true, { heute: HEUTE, frageZu: pool });
      expect(gut(s, "A")).toBeGreaterThan(0);
      expect(s.fehlerDeck["A"]!.due).toBe(vorher.fehlerDeck["A"]!.due);
      for (const id of ["B", "C", "D"]) expect(s.fehlerDeck[id], id).toEqual(vorher.fehlerDeck[id]);
    }
  });
  it("eine Frage ohne Punkt oder ausserhalb des Pools schreibt niemandem gut", () => {
    const vorher = mit("A", "C");
    for (const id of ["C2", "weg"]) {
      expect(verbuche(vorher, frage(id), true, { heute: HEUTE, keinFehlerDeck: true, frageZu: zu(frage("C2"), frage("A", "p"), frage("C")) }).fehlerDeck).toEqual(vorher.fehlerDeck);
    }
  });
});

describe("Die eigene Karte", () => {
  it("eine Karte mit `art: fehler` behaelt bei „falsch“ ihren ersten Tag, eine Nachpruefung beginnt neu", () => {
    const s = (art: "fehler" | "pruefung") => verbuche({ ...leererStand(), fehlerDeck: { F: karte({ art }) } }, frage("F"), false, { heute: HEUTE }).fehlerDeck["F"]!;
    expect(s("fehler").seit).toBe(HEUTE - 3 * TAG);
    expect(s("pruefung").seit).toBe(HEUTE);
  });
  it("Punkt nur im Pool: der zweite Treffer in Folge nimmt die Karte nicht ueber die Serie heraus", () => {
    const alt = { ...leererStand(), fehlerDeck: { F: karte({ streak: 5, seit: HEUTE - 30 * TAG }) } };
    expect(verbuche(alt, frage("F"), true, { heute: HEUTE, frageZu: zu(frage("F", "p")) }).fehlerDeck["F"]).toBeDefined();
    expect(verbuche(alt, frage("F"), true, { heute: HEUTE, frageZu: zu() }).fehlerDeck["F"]).toBeUndefined();
  });
  it("der Verlauf eines neuen Themas beginnt mit genau dieser Antwort", () => {
    expect(verbuche(leererStand(), frage("F"), true, { heute: HEUTE }).themaVerlauf).toEqual({ "M01|T": [1] });
  });
});
