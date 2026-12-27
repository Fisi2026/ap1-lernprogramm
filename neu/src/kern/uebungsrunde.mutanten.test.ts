/* N9 (26.12.2026): Stellen aus dem Mutationslauf zu v2.15.0 in `uebungsrunde.ts` – Reihenfolge der Themen, Runde und
   aehnliche Aufgabe an kleinen, erfundenen Bestaenden. */
import { describe, expect, it } from "vitest";
import type { Frage } from "@/daten/typen";
import type { DeckEintrag } from "./fehlerdeck";
import { leererStand, type Lernstand } from "./stand";
import { aehnlicheAufgabe, deckNachThema, planRunde, themenRunde, type RundenKontext } from "./uebungsrunde";

const HEUTE = 1_800_000_000_000, TAG = 86_400_000;
const frage = (id: string, mehr: object = {}): Frage =>
  ({ id, modul: "M01", thema: "T", typ: "mc", schwierigkeit: 2, pruefungsteil: "AP1", ...mehr }) as unknown as Frage;
const mitPunkt = (id: string, schwierigkeit: number, naehe = "kern", mehr: object = {}) => frage(id, { schwierigkeit, wissenspunkt: { id: "p", naehe }, ...mehr });
const kontext = (alle: Frage[], stand: Partial<Lernstand> = {}): RundenKontext => ({
  stand: { ...leererStand(), ...stand }, alle, nachId: (id) => alle.find((f) => f.id === id),
  nachPunkt: (p) => alle.filter((f) => f.wissenspunkt?.id === p), heute: HEUTE, rng: () => 0,
});
const faellig = { streak: 0, due: HEUTE - TAG };

describe("deckNachThema", () => {
  const e = (thema: string, n: number) => Array.from({ length: n }, (_x, i) => ({ id: thema + i, frage: frage(thema + i, { thema }) }) as unknown as DeckEintrag);
  const namen = (faelligListe: DeckEintrag[], spaeter: DeckEintrag[]) => deckNachThema({ faellig: faelligListe, spaeter }).map((t) => t.thema);
  it("meiste faellige zuerst, dann meiste spaetere, dann nach dem Alphabet", () => {
    expect(namen([...e("Bohne", 1), ...e("Apfel", 1), ...e("Zebra", 3)], [])).toEqual(["Zebra", "Apfel", "Bohne"]);
    expect(namen([...e("Apfel", 1), ...e("Bohne", 1), ...e("Zebra", 1)], [...e("Apfel", 1), ...e("Zebra", 2)])).toEqual(["Zebra", "Apfel", "Bohne"]);
    expect(namen([...e("Apfel", 1), ...e("Bohne", 2)], e("Apfel", 4))).toEqual(["Bohne", "Apfel"]);
    expect(namen([], [...e("Zebra", 1), ...e("Ärger", 1), ...e("Bohne", 1)])).toEqual(["Ärger", "Bohne", "Zebra"]);
  });
  it("eine Karte ohne Frage im Pool zaehlt zu keinem Thema", () => {
    expect(namen([{ id: "weg", frage: undefined } as unknown as DeckEintrag, ...e("Apfel", 1)], [])).toEqual(["Apfel"]);
  });
});

describe("themenRunde", () => {
  it("die Karte selbst kommt ohne `fuer`, ein Gegenstueck mit", () => {
    expect(themenRunde(kontext([frage("a")], { fehlerDeck: { a: faellig } }), null)).toEqual([{ id: "a" }]);
    expect(themenRunde(kontext([mitPunkt("a", 2), mitPunkt("b", 2)], { fehlerDeck: { a: faellig } }), null)).toEqual([{ id: "b", fuer: "a" }]);
  });
  it("zwei Karten, ein Gegenstueck: jede Frage hoechstens einmal, keine leere Karte", () => {
    const r = themenRunde(kontext([mitPunkt("a", 2), mitPunkt("b", 2), mitPunkt("c", 2)], { fehlerDeck: { a: faellig, b: faellig } }), null);
    expect(new Set(r.map((x) => x.id)).size).toBe(r.length);
    expect(r.every((x) => typeof x.id === "string")).toBe(true);
    expect(r.length).toBeGreaterThan(0);
  });
});

describe("aehnlicheAufgabe", () => {
  const f = mitPunkt("f", 2);
  const suche = (andere: Frage[], stand: Partial<Lernstand> = {}, von = f) => aehnlicheAufgabe(kontext([von, ...andere], stand), von);
  it("die naechste Schwierigkeit gewinnt, nach unten wie nach oben", () => {
    expect(suche([mitPunkt("weit", 4), mitPunkt("nah", 1)])).toBe("nah");
    expect(suche([mitPunkt("unten", 1), mitPunkt("gleich", 2)])).toBe("gleich");
  });
  it("Kern geht vor Rand, auch wenn die Schwierigkeit weiter weg ist", () => {
    expect(suche([mitPunkt("rand", 2, "rand"), mitPunkt("kern", 4)])).toBe("kern");
    expect(suche([mitPunkt("randWeit", 4, "rand"), mitPunkt("randNah", 2, "rand")])).toBe("randNah");
  });
  it("gesperrt sind genau die letzten zehn", () => {
    const zehn = Array.from({ length: 10 }, (_x, i) => "x" + i);
    expect(suche([mitPunkt("b", 2)], { lastShown: ["b", ...zehn] })).toBe("b");
    expect(suche([mitPunkt("b", 2)], { lastShown: [...zehn, "b"] })).toBeNull();
    expect(suche([mitPunkt("b", 2)], { lastShown: ["b", ...zehn.slice(1)] })).toBeNull();
  });
  it("eine Fehler-Karte kommt nicht, eine Nachpruefung schon", () => {
    expect(suche([mitPunkt("b", 2)], { fehlerDeck: { b: faellig } })).toBeNull();
    expect(suche([mitPunkt("b", 2)], { fehlerDeck: { b: { ...faellig, art: "pruefung" } } })).toBe("b");
  });
  it("ohne Wissenspunkt oder ohne Nachschlagen: null", () => {
    const ohne = frage("f");
    expect(aehnlicheAufgabe({ ...kontext([ohne]), nachPunkt: () => [mitPunkt("b", 2)] }, ohne)).toBeNull();
    const { nachPunkt: _weg, ...rest } = kontext([f, mitPunkt("b", 2)]);
    expect(aehnlicheAufgabe(rest, f)).toBeNull();
  });
});

describe("planRunde", () => {
  const alle = [frage("a1", { thema: "A" }), frage("a2", { thema: "A" }), frage("b1", { thema: "B" }), frage("b2", { thema: "B" })];
  it("bleibt im Thema und stellt jede Frage einmal, auch wenn mehr verlangt sind", () => {
    expect(planRunde(kontext(alle), "M01|A", 9).map((x) => x.id).sort()).toEqual(["a1", "a2"]);
    expect(planRunde(kontext(alle), null, 3)).toHaveLength(3);
  });
  it("der Schwerpunkt Wirtschaft aus dem Üben gilt hier nicht", () => {
    expect(planRunde(kontext(alle, { wirtschaftNur: true }), null, 4)).toHaveLength(4);
  });
  it("der Lernstand selbst bleibt unberuehrt, eine faellige Karte kommt einmal", () => {
    const k = kontext(alle, { fehlerDeck: { a1: { ...faellig } } });
    const vorher = JSON.stringify(k.stand);
    expect(planRunde(k, null, 4).filter((x) => x.id === "a1")).toHaveLength(1);
    expect(JSON.stringify(k.stand)).toBe(vorher);
  });
});
