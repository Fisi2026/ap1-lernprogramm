/* G1 (16.12.2026, PLAN_IHK_TYPEN 2.7, 3): eine Feldertabelle von der Karte bis in Fehler-Deck und Statistik – DOM-frei.
   Der Ablauf wie der Schirm (`useKartenbuchung`): erst `zuBuchen` fragen, dann schalten, dann „gebucht“; gebucht wird
   mit dem echten `verbuche`. Richtige, falsche, teilweise, leere und aufgegebene Antworten. */
import { describe, it, expect } from "vitest";
import type { Frage } from "@/daten/typen";
import { leererStand, type Lernstand } from "./stand";
import { verbuche, typpunkte, type Buchung } from "./verbuchen";
import {
  beurteilerFuer, kartenSchritt, kartenStart, mitAufgegeben, neuesUrteil, zuBuchen,
  type KartenAktion, type KartenZustand,
} from "./kartenablauf";

/* Zwei sichere Felder (Zahl, Auswahl) und ein unsicheres (Text) – je 1 Punkt. */
const MIT_TEXT = {
  id: "M01-990", pruefungsteil: "AP1", modul: "M01", thema: "Test", gebiet: "A1", typ: "felder", schwierigkeit: 1,
  frage: "Fülle aus.", erklaerungKurz: "x", spalten: ["Gerät", "Zweck", "Anzahl", "Nötig"],
  zeilen: [[{ fest: "Drucker" }, { id: "t", art: "text", punkte: 1, begriffe: ["Papier"], muster: "bedruckt Papier" },
    { id: "z", art: "zahl", punkte: 1, loesung: [2] }, { id: "w", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 1 }]],
} as unknown as Frage;
/* Nur sichere Felder: 2 + 1 + 1 Punkte. */
const NUR_SICHER = {
  ...MIT_TEXT, id: "M01-991", spalten: ["Gerät", "A", "B", "C"],
  zeilen: [[{ fest: "x" }, { id: "a", art: "zahl", punkte: 2, loesung: [4] }, { id: "b", art: "zahl", punkte: 1, loesung: [1] },
    { id: "c", art: "auswahl", punkte: 1, optionen: ["ja", "nein"], loesungIndex: 0 }]],
} as unknown as Frage;

function fahre(frage: Frage, aktionen: KartenAktion[]) {
  const beurteile = beurteilerFuer(frage);
  let z: KartenZustand = kartenStart(false);
  let stand: Lernstand = leererStand();
  const buchungen: Buchung[] = [];
  for (const a of aktionen) {
    const b = zuBuchen(z, a, beurteile);
    z = kartenSchritt(z, a);
    if (!b) continue;
    buchungen.push(b);
    z = kartenSchritt(z, { art: "gebucht" });
    stand = verbuche(stand, frage, b.korrekt, { keinFehlerDeck: b.keinFehlerDeck, heute: Date.UTC(2026, 11, 16, 12) });
  }
  return { z, stand, buchungen };
}
const antwort = (a: unknown): KartenAktion => ({ art: "antwort", antwort: a });
const PRUEFEN: KartenAktion = { art: "pruefen" };
const imDeck = (s: Lernstand, id: string) => Object.hasOwn(s.fehlerDeck, id);

describe("nur sichere Elemente: gebucht wird sofort beim Pruefen", () => {
  it("richtig → Statistik +1/1, nicht im Fehler-Deck", () => {
    const { stand, buchungen } = fahre(NUR_SICHER, [antwort({ werte: { a: "4", b: "1", c: 0 } }), PRUEFEN]);
    expect(buchungen).toEqual([{ korrekt: true, keinFehlerDeck: false }]);
    expect(stand.statistik.M01).toEqual({ richtig: 1, gesamt: 1 });
    expect(imDeck(stand, "M01-991")).toBe(false);
  });
  it("die Haelfte (2 von 4) → nicht richtig, kein Fehler-Deck", () => {
    const { stand, buchungen } = fahre(NUR_SICHER, [antwort({ werte: { a: "4", b: "9", c: 1 } }), PRUEFEN]);
    expect(buchungen).toEqual([{ korrekt: false, keinFehlerDeck: true }]);
    expect(stand.statistik.M01).toEqual({ richtig: 0, gesamt: 1 });
    expect(imDeck(stand, "M01-991")).toBe(false);
  });
  it("falsch (1 von 4) → Statistik 0/1 und im Fehler-Deck", () => {
    const { stand, buchungen } = fahre(NUR_SICHER, [antwort({ werte: { b: "1", c: 1 } }), PRUEFEN]);
    expect(buchungen).toEqual([{ korrekt: false, keinFehlerDeck: false }]);
    expect(stand.statistik.M01).toEqual({ richtig: 0, gesamt: 1 });
    expect(imDeck(stand, "M01-991")).toBe(true);
  });
  it("⛔ genau einmal: Aenderungen nach der Buchung buchen nicht nach", () => {
    const { buchungen } = fahre(NUR_SICHER, [antwort({ werte: { a: "1" } }), PRUEFEN, antwort({ werte: { a: "4", b: "1", c: 0 }, fertig: true })]);
    expect(buchungen).toHaveLength(1);
  });
});

describe("mit unsicherem Element: erst nach der Bestaetigung", () => {
  const ALLES = { t: "bedruckt Papier", z: "2", w: 1 };
  it("⛔ Pruefen bucht nichts, Haekchen auch nicht – erst `fertig`", () => {
    const { buchungen, stand } = fahre(MIT_TEXT, [antwort({ werte: ALLES }), PRUEFEN, antwort({ werte: ALLES, bestaetigt: { t: true } })]);
    expect(buchungen).toEqual([]);
    expect(stand.statistik.M01).toBeUndefined();
    expect(imDeck(stand, "M01-990")).toBe(false);
  });
  it("bestaetigt und fertig → richtig, Statistik 1/1", () => {
    const { buchungen, stand } = fahre(MIT_TEXT, [
      antwort({ werte: ALLES }), PRUEFEN, antwort({ werte: ALLES, bestaetigt: { t: true } }),
      antwort({ werte: ALLES, bestaetigt: { t: true }, fertig: true }),
    ]);
    expect(buchungen).toEqual([{ korrekt: true, keinFehlerDeck: false }]);
    expect(stand.statistik.M01).toEqual({ richtig: 1, gesamt: 1 });
  });
  it("Text abgelehnt (2 von 3) → nicht richtig, kein Fehler-Deck", () => {
    const { buchungen, stand } = fahre(MIT_TEXT, [antwort({ werte: ALLES }), PRUEFEN, antwort({ werte: ALLES, bestaetigt: { t: false }, fertig: true })]);
    expect(buchungen).toEqual([{ korrekt: false, keinFehlerDeck: true }]);
    expect(imDeck(stand, "M01-990")).toBe(false);
  });
  it("⛔ leerer Text ist sicher ✗: nichts zu bestaetigen, sofort gebucht (hier 1 von 3 → Fehler-Deck)", () => {
    const { buchungen, stand } = fahre(MIT_TEXT, [antwort({ werte: { z: "2" } }), PRUEFEN]);
    expect(buchungen).toEqual([{ korrekt: false, keinFehlerDeck: false }]);
    expect(imDeck(stand, "M01-990")).toBe(true);
  });
});

describe("Aufgeben (F9)", () => {
  it("⛔ ohne Eingabe: falsch und ins Fehler-Deck; Zustand traegt `aufgegeben`", () => {
    const { buchungen, stand, z } = fahre(MIT_TEXT, [{ art: "aufgeben" }]);
    expect(buchungen).toEqual([{ korrekt: false, keinFehlerDeck: false }]);
    expect(stand.statistik.M01).toEqual({ richtig: 0, gesamt: 1 });
    expect(imDeck(stand, "M01-990")).toBe(true);
    expect(z).toMatchObject({ geprueft: true, aufgegeben: true, gebucht: true });
  });
  it("⛔ auch mit voll richtiger Eingabe: falsch", () => {
    expect(fahre(NUR_SICHER, [antwort({ werte: { a: "4", b: "1", c: 0 } }), { art: "aufgeben" }]).buchungen)
      .toEqual([{ korrekt: false, keinFehlerDeck: false }]);
  });
  it("Pruefen setzt `aufgegeben` nicht", () => {
    expect(fahre(NUR_SICHER, [antwort({ werte: { a: "4" } }), PRUEFEN]).z.aufgegeben).toBe(false);
  });
});

describe("Verlauf: `aufgegeben` neben der Antwort", () => {
  it("mitAufgegeben haengt die Marke an und laesst die Antwort stehen", () => {
    expect(mitAufgegeben({ werte: { a: "4" } })).toEqual({ werte: { a: "4" }, aufgegeben: true });
    expect(mitAufgegeben(undefined)).toEqual({ aufgegeben: true });
  });
  it("⛔ eine Karte aus dem Verlauf liest sie wieder – eine frische Karte nie", () => {
    expect(kartenStart(true, mitAufgegeben({ werte: {} })).aufgegeben).toBe(true);
    expect(kartenStart(true, { werte: {} }).aufgegeben).toBe(false);
    expect(kartenStart(false, mitAufgegeben({ werte: {} })).aufgegeben).toBe(false);
  });
  it("die Marke stoert das Urteil nicht", () => {
    expect(neuesUrteil(NUR_SICHER, mitAufgegeben({ werte: { a: "4", b: "1", c: 0 } }))).toEqual({ anteil: 1, offen: false });
  });
});

describe("neuesUrteil", () => {
  it("leer und kaputt: Anteil 0, nichts offen; die Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(MIT_TEXT);
    for (const a of [undefined, null, 7, "x", { werte: null }, { werte: { t: 5 } }]) {
      expect(neuesUrteil(MIT_TEXT, a)).toEqual({ anteil: 0, offen: false });
    }
    expect(JSON.stringify(MIT_TEXT)).toBe(vorher);
  });
  it("offen nur mit nicht leerem Text und ohne `fertig`", () => {
    expect(neuesUrteil(MIT_TEXT, { werte: { t: "Papier" } }).offen).toBe(true);
    expect(neuesUrteil(MIT_TEXT, { werte: { t: "Papier" }, fertig: true }).offen).toBe(false);
  });
});

it("Typpunkte der neuen Typen kommen aus `typdaten` (3), nicht aus der Vorgabe (1)", () => {
  expect(typpunkte("felder")).toBe(3);
  expect(typpunkte("mc")).toBe(1);
  expect(typpunkte("gibtsnicht")).toBe(1);
});
