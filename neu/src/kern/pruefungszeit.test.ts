/* U3 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): die Zeit je Aufgabe – gemessen beim Wechsel der Frage, gezeigt nach der Abgabe. */
import { bildMitId } from "@/daten/karten";
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { SimKarte } from "@/daten/typen";
import { liesLetzte, merkeLetzte } from "./letztepruefung";
import { zeitBilanz } from "./pruefungszeit";
import { restZeit, simSchritt, simStart, werteAus, type Lauf, type SimAktion } from "./simablauf";
import { liesAbgelaufen, liesLauf, merkeLauf, SIM_LAUF_SCHLUESSEL } from "./simmerker";
import { aufgabeVon, verbucheSimulation } from "./simulation";
import { leererStand } from "./stand";

const T0 = 1_000_000;
const MC = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2");
const inAufgabe = (nr: number, n: number): SimKarte[] => MC.filter((f) => aufgabeVon(f) === nr).slice(0, n);
/** Zwei Fragen in Aufgabe 1, zwei in Aufgabe 2; 90 Minuten, zusammen 50 Punkte. */
const LAUF: Lauf = {
  fragen: [...inAufgabe(0, 2), ...inAufgabe(1, 2)], antworten: {}, markiert: {}, idx: 0, dauerMin: 45, startTs: T0,
  punkte: [24, 26, 25, 25], zeit: { seit: T0, ms: {} },
};
const fahre = (l: Lauf, ...a: SimAktion[]): Lauf => a.reduce(simSchritt, { ...simStart(leererStand()), lauf: l }).lauf!;
const sprung = (i: number, sek: number): SimAktion => ({ art: "sprung", i, jetzt: T0 + sek * 1000 });
const gibAb = (l: Lauf, sek: number) => werteAus(l, restZeit(l, T0 + sek * 1000));
function ablage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, removeItem: (k: string) => { m.delete(k); } };
}

describe("U3: Zeit je Frage", () => {
  it("zählt beim Wechsel und bei der Abgabe, mehrere Besuche zusammen; die Summe ist die benötigte Zeit", () => {
    const a = gibAb(fahre(LAUF, sprung(1, 60), sprung(0, 100), sprung(2, 130)), 200);
    expect(a.zeiten).toEqual([90, 40, 70, 0]);
    expect(a.zeitSek).toBe(200);
  });

  it("nach dem Ende der Prüfung zählt nichts mehr", () => {
    expect(gibAb(fahre(LAUF, sprung(3, 600)), 5 * 3600).zeiten).toEqual([600, 0, 0, 45 * 60 - 600]);
    expect(gibAb(fahre(LAUF, sprung(3, 9000), sprung(1, 9500)), 9999).zeiten).toEqual([2700, 0, 0, 0]);
  });

  it("eine zurückgestellte Uhr zieht nichts ab", () => {
    expect(fahre(LAUF, sprung(1, 60), sprung(2, 30)).zeit!.ms).toEqual({ 0: 60_000, 1: 0 });
  });

  it("die Zwischenkopie nimmt die Zeiten mit, auch wenn die Zeit inzwischen um ist", () => {
    const sp = ablage();
    const l = fahre(LAUF, sprung(1, 60));
    merkeLauf(l, sp);
    expect(liesLauf(T0 + 100_000, sp)).toEqual(l);
    expect(gibAb(liesAbgelaufen(T0 + 9e6, sp)!, 9000).zeiten).toEqual([60, 2640, 0, 0]);
  });

  it("eine Kopie ohne oder mit kaputten Zeiten bleibt lesbar, nur ohne Zeit je Aufgabe", () => {
    const { zeit: _, ...alt } = LAUF;
    for (const roh of [alt, { ...LAUF, zeit: 5 }, { ...LAUF, zeit: { seit: "x", ms: {} } }]) {
      const sp = ablage();
      sp.setItem(SIM_LAUF_SCHLUESSEL, JSON.stringify(roh));
      const a = gibAb(fahre(liesLauf(T0, sp)!, sprung(1, 60)), 100);
      expect(a.zeiten).toBeUndefined();
      expect(zeitBilanz(a)).toBeNull();
    }
  });

  it("die abgelegte Prüfung behält die Zeiten; Kaputtes fällt weg, die Auswertung bleibt", () => {
    const a = gibAb(fahre(LAUF, sprung(1, 60)), 100);
    const s = merkeLetzte(verbucheSimulation(leererStand(), a.fragen, a.teil, a.erg, a.zeitSek, T0), a);
    const da = liesLetzte(JSON.parse(JSON.stringify(s)), bildMitId)!;
    expect([da.zeiten, da.dauerMin]).toEqual([[60, 40, 0, 0], 45]);
    for (const zeiten of [[1], "x", [60, 40, 0, null]]) {
      const l = liesLetzte({ ...s, letztePruefung: { ...s.letztePruefung, zeiten } }, bildMitId)!;
      expect(l.zeiten).toBeUndefined();
      expect(l.fragen).toHaveLength(4);
    }
  });
});

describe("U3: was die Auswertung daraus macht", () => {
  const b = zeitBilanz(gibAb(fahre(LAUF, sprung(1, 60), sprung(2, 100), sprung(3, 400)), 500))!;

  it("je Aufgabe Zeit und Richtwert: die Prüfungszeit geteilt durch alle Punkte", () => {
    expect(b.minutenJePunkt).toBe(0.9);
    expect(b.je).toEqual({ 1: { sek: 100, richtwertMin: 21.6 }, 2: { sek: 400, richtwertMin: 23.4 } });
  });

  it("die drei längsten Fragen, die längste zuerst, ohne ungeöffnete", () => {
    expect(b.laengste).toEqual([{ i: 2, sek: 300 }, { i: 3, sek: 100 }, { i: 0, sek: 60 }]);
    expect(zeitBilanz(gibAb(LAUF, 30))!.laengste).toEqual([{ i: 0, sek: 30 }]);
  });
});
