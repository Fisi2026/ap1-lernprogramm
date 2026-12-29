/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `letztepruefung.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { SimKarte } from "@/daten/typen";
import { liesLetzte, merkeLetzte, verluste, zieheLetzteNach } from "./letztepruefung";
import { mitSelbst, werteAus, type Lauf } from "./simablauf";
import { aufgabeVon, verbucheSimulation } from "./simulation";
import { leererStand, type Lernstand } from "./stand";
import { bestaetigbar, istOffen } from "./teilpunkte";

const JETZT = new Date(2026, 11, 28, 9).getTime();
const buche = (s: Lernstand, fragen: SimKarte[], antworten: Lauf["antworten"] = {}, zeitSek = 60) => {
  const a = werteAus({ fragen, antworten, markiert: {}, idx: 0, dauerMin: 20, startTs: JETZT, punkte: [25, 25, 25, 25] }, zeitSek);
  return { stand: merkeLetzte(verbucheSimulation(s, a.fragen, a.teil, a.erg, a.zeitSek, JETZT, a.selbst, a.antworten), a), a };
};
const MC = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2");
const offene = FRAGEN.find((f) => istOffen(f) && !bestaetigbar(f))!;
const ohneBild = () => undefined;

describe("Letzte Prüfung im Lernstand", () => {
  it("zwei Tabs geben je eine Prüfung auf demselben Platz ab: Eine Selbstbewertung der einen ersetzt die andere nicht", () => {
    const hier = buche(leererStand(), MC.slice(0, 8), {}, 60), dort = buche(leererStand(), MC.slice(8, 16), {}, 75);
    expect(dort.stand.letztePruefung?.platz).toBe(0);
    expect(zieheLetzteNach(dort.stand, { ...hier.a, platz: 0 })).toBe(dort.stand);
  });
  it("die Selbstbewertung „teilweise“ bleibt nach dem Neuladen, ein unbekannter Wert aus einer fremden Datei zählt nicht", () => {
    const { stand } = buche(leererStand(), [offene, ...MC.slice(0, 7)], { 0: { text: "Ein Satz" } });
    const halb = zieheLetzteNach(stand, { ...mitSelbst(liesLetzte(stand, ohneBild)!, 0, 0.5), platz: 0 });
    expect(liesLetzte(halb, ohneBild)?.selbst).toEqual({ 0: 0.5 });
    const fremd = { ...halb, letztePruefung: { ...halb.letztePruefung, selbst: { 0: 7, 1: "ja" } } };
    expect(liesLetzte(fremd, ohneBild)?.selbst).toEqual({});
  });
  it("kaputte Angaben zum Fehler-Deck aus einer fremden Datei fallen weg, gültige bleiben", () => {
    const { stand } = buche(leererStand(), MC.slice(0, 8));
    const deckSpur = { gut: { davor: null, danach: null }, a: { davor: 5, danach: null }, b: { davor: null, danach: "x" }, c: 7 };
    const mit = { ...stand, letztePruefung: { ...stand.letztePruefung, deckSpur } };
    expect(Object.keys(liesLetzte(mit, ohneBild)?.deckSpur ?? {})).toEqual(["gut"]);
  });
});

describe("Wo die Punkte blieben", () => {
  /* Zwei Themen derselben Aufgabe: Jede Frage ist gleich viel wert, drei verlorene wiegen also mehr als eine. */
  const themen = [...new Set(MC.filter((f) => aufgabeVon(f) === aufgabeVon(MC[0]!)).map((f) => f.thema))]
    .map((t) => MC.filter((f) => f.thema === t && aufgabeVon(f) === aufgabeVon(MC[0]!))).filter((g) => g.length >= 3);
  const [x, y] = [themen[0]!, themen[1]!];
  it("das Thema mit dem größten Verlust steht oben, unabhängig von Reihenfolge und Namen", () => {
    for (const [gross, klein] of [[x, y], [y, x]] as const) for (const fragen of [[...gross.slice(0, 3), klein[0]!], [klein[0]!, ...gross.slice(0, 3)]]) {
      const v = verluste(buche(leererStand(), fragen).a);
      expect(v.map((e) => e.titel)).toEqual([gross[0]!.thema, klein[0]!.thema]);
      expect(v[0]!.punkte).toBeGreaterThan(v[1]!.punkte);
    }
  });
  it("wird gekürzt, fällt der kleinste Verlust weg, nicht der größte", () => {
    expect(verluste(buche(leererStand(), [y[0]!, ...x.slice(0, 3)]).a, 1).map((e) => e.titel)).toEqual([x[0]!.thema]);
  });
});
