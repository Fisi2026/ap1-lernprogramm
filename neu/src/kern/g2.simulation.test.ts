/* ============================================================================
   G2 (16.12.2026, PLAN_IHK_TYPEN 2.3, 3, 6 Nr. 3): Simulation und Teilpunkte fuer bestaetigbare Fragen
   (neue Typen, Freitext mit Punkteliste) und fuer fuenf alte Typen.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { bestaetigbar, istOffen, offenNeu, teilPunkte } from "./teilpunkte.ts";
import { neuLoesung } from "./neutypen/register.ts";
import { bewerte, ergebnis, offeneFragen, verbucheBestaetigung, verbucheSimulation, wartet } from "./simulation.ts";
import { mitBestaetigt, mitSelbst, simSchritt, werteAus, type Lauf } from "./simablauf.ts";
import { leererStand, type Lernstand } from "./stand";
import type { SimKarte } from "@/daten/typen";

const JETZT = Date.UTC(2026, 11, 16, 9);
const stand = leererStand() as Lernstand;

/* Felder: `t` Text (unsicher, sobald gefuellt), `a` Auswahl und `z` Zahl (sicher). Maximum 4. */
const FELDER = {
  id: "F1", typ: "felder", frage: "Tabelle", thema: "T", modul: "M01", spalten: ["Verfahren", "Wert"], zeilen: [
    [{ fest: "RAID 1" }, { id: "t", art: "text", punkte: 2, begriffe: [["Spiegelung", "gespiegelt"]], muster: "Spiegelung der Daten" }],
    [{ id: "a", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 0 },
     { id: "z", art: "zahl", punkte: 1, loesung: [1.125], einheit: "€" }],
  ],
};
const muster = (): Record<string, unknown> => {
  const w = neuLoesung(FELDER).werte;
  return w && typeof w === "object" ? { ...w } : {};
};
/* Punkteliste: „nennen Sie 2“, Maximum = die zwei staerksten = 3. */
const LISTE = {
  id: "P1", typ: "erklaeren", frage: "Nennen Sie zwei.", thema: "T", modul: "M01", musterloesung: "…",
  punkteliste: { nennungen: 2, punkte: [
    { id: "p1", text: "A", punkte: 2, begriffe: ["a"] },
    { id: "p2", text: "B", punkte: 1, begriffe: ["b"] },
    { id: "p3", text: "C", punkte: 1, begriffe: ["c"] },
  ] },
};
const karte = (f: object): SimKarte => JSON.parse(JSON.stringify(f));
const mc = (id: string): SimKarte => karte({ id, typ: "mc", frage: "?", thema: "T", modul: "M01", loesungIndex: 0 });
const PUNKTE = [25, 25, 25, 25];

describe("teilPunkte: neue Typen (vor der 0,99-Kappung)", () => {
  it("S1: der Vorschlag zaehlt vorlaeufig mit, eine Entscheidung gilt sofort, abgeschlossen nur Bestaetigtes; volle 1 statt 0,99", () => {
    const werte = muster();
    const vorher = JSON.stringify(FELDER);
    expect(teilPunkte(FELDER, { werte })).toBe(1);                                            // a + z sicher, t vorgeschlagen (vor S1: 0,5)
    expect(teilPunkte(FELDER, { werte: { ...werte, t: "Unsinn" } })).toBe(0.5);                // nichts erkannt: nichts vorlaeufig
    expect(offenNeu(FELDER, { werte })).toBe(true);
    expect(teilPunkte(FELDER, { werte, bestaetigt: { t: false }, fertig: false })).toBe(0.5);  // abgelehnt: gilt vor dem Abschluss
    expect(teilPunkte(FELDER, { werte: { ...werte, t: "Unsinn" }, bestaetigt: { t: true }, fertig: false })).toBe(1);
    expect(teilPunkte(FELDER, { werte, fertig: true })).toBe(0.5);                              // abgeschlossen ohne Entscheid: kein Vorschlag mehr
    expect(offenNeu(FELDER, { werte, bestaetigt: { t: true }, fertig: false })).toBe(true);
    expect(teilPunkte(FELDER, { werte, bestaetigt: { t: true }, fertig: true })).toBe(1);
    expect(offenNeu(FELDER, { werte, bestaetigt: { t: true }, fertig: true })).toBe(false);
    expect(teilPunkte(FELDER, { werte, bestaetigt: { t: false }, fertig: true })).toBe(0.5);
    expect(JSON.stringify(FELDER)).toBe(vorher);
  });

  it("leer: 0 und nichts zu bestaetigen; nur sichere Felder: sofort gewertet; kaputt: wirft nicht", () => {
    expect(teilPunkte(FELDER, undefined)).toBe(0);
    expect(offenNeu(FELDER, undefined)).toBe(false);
    expect(teilPunkte(FELDER, { werte: {} })).toBe(0);
    expect(offenNeu(FELDER, { werte: {} })).toBe(false);
    const { t: _t, ...sicher } = muster();
    expect(offenNeu(FELDER, { werte: sicher })).toBe(false);
    expect(teilPunkte(FELDER, { werte: sicher })).toBe(0.5);
    expect(teilPunkte(FELDER, "kaputt")).toBe(0);
    expect(teilPunkte({ ...FELDER, zeilen: ["kaputt"] }, { werte: { t: "x" } })).toBe(0);
  });

  it("bestaetigbar: neue Typen und Freitext MIT Punkteliste; Freitext ohne bleibt bei der Selbstbewertung", () => {
    expect(bestaetigbar(FELDER)).toBe(true);
    expect(bestaetigbar(LISTE)).toBe(true);
    expect(bestaetigbar({ typ: "erklaeren" })).toBe(false);
    expect(bestaetigbar({ typ: "mc" })).toBe(false);
    expect(bestaetigbar(null)).toBe(false);
    expect(istOffen(LISTE)).toBe(true);   // unveraendert (10.6)
    expect(teilPunkte({ typ: "erklaeren" }, { text: "x", selbst: true })).toBe(0);
  });
});

describe("teilPunkte: Punkteliste", () => {
  it("Anteil aus den bestaetigten Kernpunkten, Nenner = n punktstaerkste, hoechstens 1", () => {
    const a = (bestaetigt: Record<string, boolean>, fertig = true) => ({ text: "A\nB", bestaetigt, fertig });
    expect(teilPunkte(LISTE, a({ p1: true, p2: true }))).toBe(1);
    expect(teilPunkte(LISTE, a({ p2: true, p3: true }))).toBeCloseTo(2 / 3, 9);
    expect(teilPunkte(LISTE, a({ p1: true, p2: true, p3: true }))).toBe(1);
    /* je Nennung hoechstens ein Kernpunkt: drei kleine Haken bei „nennen Sie 2“ zaehlen nur zwei (pruefer-Fund 1) */
    const vier = { ...LISTE, punkteliste: { nennungen: 2, punkte: [...LISTE.punkteliste.punkte, { id: "p4", text: "D", punkte: 1, begriffe: ["d"] }] } };
    expect(teilPunkte(vier, a({ p2: true, p3: true, p4: true }))).toBeCloseTo(2 / 3, 9);
    expect(teilPunkte(LISTE, a({ p1: true }, false))).toBe(1);                       // S1: B ist vorgeschlagen
    expect(teilPunkte(LISTE, a({ p1: true, p2: false }, false))).toBeCloseTo(2 / 3, 9);
    expect(offenNeu(LISTE, a({ p1: true }, false))).toBe(true);
    expect(offenNeu(LISTE, a({ p1: true }))).toBe(false);
  });

  it("ohne Eingabe: 0 und nichts zu bestaetigen (alle sicher ✗, PLAN 14 Nr. 9); Nennungen zaehlen als Eingabe", () => {
    expect(teilPunkte(LISTE, { text: "  ", bestaetigt: { p1: true }, fertig: true })).toBe(0);
    expect(offenNeu(LISTE, { text: "" })).toBe(false);
    expect(offenNeu(LISTE, { text: "", nennungen: ["", "B"] })).toBe(true);
    const ohneN = { ...LISTE, punkteliste: { punkte: LISTE.punkteliste.punkte } };   // ohne `nennungen`: alle zaehlen
    expect(teilPunkte(ohneN, { text: "x", bestaetigt: { p1: true, p2: true }, fertig: true })).toBe(0.75);
  });
});

describe("teilPunkte: fuenf alte Typen (PLAN 6 Nr. 3)", () => {
  it("matrix je Element", () => {
    const f = { typ: "matrix", elemente: [{ quadrant: 0 }, { quadrant: 1 }, { quadrant: 2 }, { quadrant: 3 }] };
    expect(teilPunkte(f, { 0: 0, 1: 1, 2: 0, 3: 3 })).toBe(0.75);
    expect(teilPunkte(f, { 0: 0, 1: 1, 2: 2, 3: 3 })).toBe(1);
    expect(teilPunkte(f, "x")).toBe(0);
  });
  it("beschriftung und baukasten je Ziel", () => {
    for (const typ of ["beschriftung", "baukasten"]) {
      const f = { typ, ziele: [{ loesung: "A" }, { loesung: "B" }] };
      expect(teilPunkte(f, { 0: "A", 1: "X" })).toBe(0.5);
      expect(teilPunkte(f, { 0: "A", 1: "B" })).toBe(1);
      expect(teilPunkte(f, {})).toBe(0);
    }
  });
  it("bild mit unterTyp beschriftung", () => {
    const f = { typ: "bild", unterTyp: "beschriftung", ziele: [{ loesung: "A" }, { loesung: "B" }] };
    expect(teilPunkte(f, { 0: "A" })).toBe(0.5);
  });
  it("trace je Zelle; fehlende Zeile zaehlt falsch", () => {
    const f = { typ: "trace", zeilen: [["1", "2"], ["3", "4"]] };
    expect(teilPunkte(f, [["1", "2"], ["3", "x"]])).toBe(0.75);
    expect(teilPunkte(f, [["1", "2"]])).toBe(0.5);
    expect(teilPunkte(f, [["1", "2"], ["3", "4"]])).toBe(1);
    expect(teilPunkte(f, "x")).toBe(0);
  });
  it("reihenfolge je richtig platziertem Schritt; falsche Laenge = 0", () => {
    const f = { typ: "reihenfolge", schritte: ["a", "b", "c", "d"] };
    expect(teilPunkte(f, [0, 1, 2, 3])).toBe(1);
    expect(teilPunkte(f, [0, 1, 2])).toBe(0);
    expect(teilPunkte(f, [3, 1, 2, 0])).toBe(0.5);
    expect(teilPunkte(f, [3, 2, 1, 0])).toBe(0);
  });
  /* BR3 (22.12.2026): vorher 0 bzw. 0,5 – ein verrutschter Schritt nahm alle folgenden mit. */
  it("reihenfolge: ein einzelner verrutschter Schritt kostet genau einen Schritt", () => {
    const f = { typ: "reihenfolge", schritte: ["a", "b", "c", "d", "e"] };
    expect(teilPunkte(f, [1, 2, 3, 4, 0])).toBe(0.8);
    expect(teilPunkte(f, [4, 0, 1, 2, 3])).toBe(0.8);
    expect(teilPunkte(f, [0, 1, 2, 4, 3])).toBe(0.8);
    expect(teilPunkte(f, [1, 0, 2, 4, 3])).toBe(0.2);
    expect(teilPunkte({ typ: "reihenfolge", schritte: ["a", "b", "c"] }, [1, 2, 0])).toBe(0);   // bei drei Schritten waere fast alles „ein Schritt“
  });
  it("reihenfolge: doppelte oder fremde Nummern geben nichts", () => {
    const f = { typ: "reihenfolge", schritte: ["a", "b", "c", "d"] };
    expect(teilPunkte(f, [0, 1, 1, 2])).toBe(0);
    expect(teilPunkte(f, [1, 2, 3, 9])).toBe(0);
    expect(teilPunkte(f, [-1, 0, 1, 2])).toBe(0);
    expect(teilPunkte(f, [0.5, 1, 2, 3])).toBe(0);
    expect(teilPunkte(f, ["0", "1", "2", "3"])).toBe(0);
  });
  it("nicht ganz richtig bleibt unter 1 (Kappung)", () => {
    const f = { typ: "matrix", elemente: Array.from({ length: 200 }, () => ({ quadrant: 0 })) };
    const a = Object.fromEntries(f.elemente.map((_, i) => [i, i === 0 ? 1 : 0]));
    expect(teilPunkte(f, a)).toBe(0.99);
  });
});

describe("Simulation: Bestaetigung nach der Abgabe", () => {
  const fr = [karte(FELDER), karte(LISTE), mc("C"), karte({ ...LISTE, id: "O", punkteliste: undefined })];
  const antworten = (): Record<number, unknown> => ({ 0: { werte: muster() }, 1: { text: "A\nB" }, 2: 0 });

  it("bewerte, wartet und offeneFragen: unfertig zaehlen die Vorschlaege vorlaeufig (S1); offene Aufgabe wartet auf die Selbstbewertung", () => {
    expect(bewerte(fr, antworten())).toEqual([1, 1, 1, 0]);
    expect(offeneFragen(fr, {}, antworten())).toEqual([0, 1, 3]);
    expect(offeneFragen(fr, { 3: 1 }, antworten())).toEqual([0, 1]);
    expect(wartet(fr[2]!, 2, {}, antworten())).toBe(false);
    expect(bewerte(fr, antworten(), { 1: 1, 3: 1 })).toEqual([1, 1, 1, 1]);   // Selbstbewertung gilt fuer die Punkteliste nicht
  });

  it("verbucheSimulation ueberspringt unfertige Bestaetigungen, bucht aber sicher falsche sofort", () => {
    const teil = bewerte(fr, antworten());
    const s = verbucheSimulation(stand, fr, teil, ergebnis(fr, teil, PUNKTE), 60, JETZT, {}, antworten());
    expect(Object.keys(s.fehlerDeck)).toEqual([]);
    /* nur sichere Felder, alle falsch → kein Bestaetigen, Anteil 0 → Deck */
    const falsch = { 0: { werte: { a: 1, z: "9" } } };
    const t2 = bewerte(fr.slice(0, 1), falsch);
    expect(t2).toEqual([0]);
    const s2 = verbucheSimulation(stand, fr.slice(0, 1), t2, ergebnis(fr.slice(0, 1), t2, PUNKTE), 60, JETZT, {}, falsch);
    expect(Object.keys(s2.fehlerDeck)).toEqual(["F1"]);
  });

  it("verbucheBestaetigung: ins Deck einmal beim Abschluss unter ½, die Historie zieht bei jeder Entscheidung mit (S1)", () => {
    const teil = bewerte(fr, antworten());
    const s0 = verbucheSimulation(stand, fr, teil, ergebnis(fr, teil, PUNKTE), 60, JETZT, {}, antworten());
    const vorher = { text: "A\nB" };
    const neu = { text: "A\nB", bestaetigt: { p3: true }, fertig: true };
    const t1 = bewerte(fr, { ...antworten(), 1: neu });
    expect(t1[1]).toBeCloseTo(1 / 3, 9);
    const erg = ergebnis(fr, t1, PUNKTE);
    const s1 = verbucheBestaetigung(s0, fr[1]!, vorher, neu, t1[1]!, erg, JETZT);
    expect(Object.keys(s1.fehlerDeck)).toEqual(["P1"]);
    expect(s1.simHistorie[0]!.prozent).toBe(erg.prozent);
    expect(s1.simHistorie.length).toBe(1);
    /* kein Wechsel auf „fertig“ → nichts gebucht, gleicher Stand */
    expect(verbucheBestaetigung(s1, fr[1]!, neu, neu, t1[1]!, erg, JETZT)).toBe(s1);
    /* S1: Entscheidung ohne Abschluss: Ergebnis im Eintrag, weiter vorlaeufig, nichts im Deck */
    const zwischen = verbucheBestaetigung(s0, fr[1]!, vorher, { ...neu, fertig: false }, 0, { ...erg, vorlaeufig: true }, JETZT);
    expect(zwischen.simHistorie[0]).toMatchObject({ prozent: erg.prozent, vorlaeufig: true });
    expect(zwischen.fehlerDeck).toEqual({});
    expect(verbucheBestaetigung(zwischen, fr[1]!, vorher, neu, t1[1]!, erg, JETZT).simHistorie[0]).not.toHaveProperty("vorlaeufig");
    /* ab ½: kein Deck, aber Historie */
    const voll = { text: "A\nB", bestaetigt: { p1: true }, fertig: true };
    const s3 = verbucheBestaetigung(s0, fr[1]!, vorher, voll, 2 / 3, erg, JETZT);
    expect(Object.keys(s3.fehlerDeck)).toEqual([]);
    expect(s3.simHistorie[0]!.prozent).toBe(erg.prozent);
  });
});

describe("simablauf: Aktion `bestaetigt`", () => {
  const fr = [karte(FELDER), mc("C")];
  const lauf = (): Lauf => ({ fragen: fr, antworten: { 0: { werte: muster() }, 1: 0 }, markiert: {}, idx: 0, dauerMin: 1, startTs: JETZT, punkte: PUNKTE });

  it("uebernimmt nur bestaetigt/fertig, rechnet Punkte neu, friert nach dem Abschluss ein", () => {
    const a = werteAus(lauf(), 0);
    expect(a.teil).toEqual([1, 1]);
    expect(a.erg.vorlaeufig).toBe(true);
    const nein = mitBestaetigt(a, 0, { werte: { t: "anders" }, bestaetigt: { t: false }, fertig: false, extra: 1 });
    expect(nein.antworten[0]).toEqual({ werte: muster(), bestaetigt: { t: false }, fertig: false });
    expect(nein.teil).toEqual([0.5, 1]);
    expect(nein.erg.vorlaeufig).toBe(true);
    const fertig = mitBestaetigt(nein, 0, { bestaetigt: { t: true }, fertig: true });
    expect(fertig.teil).toEqual([1, 1]);
    expect(fertig.erg).not.toHaveProperty("vorlaeufig");
    expect(fertig.erg.punkte).toBeGreaterThan(nein.erg.punkte);
    expect(mitBestaetigt(fertig, 0, { bestaetigt: {}, fertig: false })).toBe(fertig);   // eingefroren
    expect(mitBestaetigt(a, 1, { bestaetigt: {}, fertig: true })).toBe(a);              // alter Typ
    expect(mitBestaetigt(a, 9, {})).toBe(a);                                            // keine Frage
  });

  it("EF1: eine Selbstbewertung bleibt erhalten, wenn danach eine andere Frage bestaetigt wird", () => {
    const offen = karte({ id: "O1", typ: "erklaeren", frage: "Erklaere.", thema: "T", modul: "M01", musterloesung: "…" });
    const a = mitSelbst(werteAus({ ...lauf(), fragen: [karte(FELDER), offen], antworten: { 0: { werte: muster() }, 1: "Text" } }, 0), 1, 1);
    expect(a.teil).toEqual([1, 1]);
    const b = mitBestaetigt(a, 0, { bestaetigt: { t: false }, fertig: true });
    expect(b.teil).toEqual([0.5, 1]);
    expect(b.erg.punkte).toBeLessThan(a.erg.punkte);
  });

  it("simSchritt: `bestaetigt` aendert die Auswertung; ohne Auswertung nichts", () => {
    const z0 = { lauf: null, fertig: werteAus(lauf(), 0), anzahl: 40, restSek: 0 };
    const z1 = simSchritt(z0, { art: "bestaetigt", i: 0, antwort: { bestaetigt: { t: true }, fertig: true } });
    expect(z1.fertig!.teil).toEqual([1, 1]);
    const leer = { ...z0, fertig: null };
    expect(simSchritt(leer, { art: "bestaetigt", i: 0, antwort: {} })).toBe(leer);
  });
});
