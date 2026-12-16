/* Wann wird gebucht, und als was?

   ⛔ Diese Regel entscheidet, welche Frage wiederkommt und welche nicht. Sie
      falsch zu haben faellt nicht auf — es zeigt sich Wochen spaeter als
      "warum sehe ich das staendig" oder "warum nie wieder".
   ⚠️ Der Massstab ist app_loeser.js:704 —
      `fertig(o[2] === true, { keinFehlerDeck: o[2] === null })` — mit den drei
      Knoepfen true / null / false. */
import { describe, it, expect } from "vitest";
import { urteilAus, EIGENES_URTEIL } from "./verbuchen";

describe("Typen mit Maschinen-Urteil", () => {
  it("bucht ein true als richtig", () => {
    expect(urteilAus("mc", 2, true)).toEqual({ korrekt: true, keinFehlerDeck: false });
  });
  it("bucht ein false als falsch, mit Fehler-Deck", () => {
    expect(urteilAus("mc", 2, false)).toEqual({ korrekt: false, keinFehlerDeck: false });
  });
  it("liest auch das Teilpunkte-Objekt, das manche grade* liefern", () => {
    expect(urteilAus("mtf", [], { korrekt: true, punkte: 3, max: 3 })).toEqual({
      korrekt: true, keinFehlerDeck: false,
    });
    expect(urteilAus("mtf", [], { korrekt: false, punkte: 2, max: 3 })).toEqual({
      korrekt: false, keinFehlerDeck: false,
    });
  });
  it("wertet null und undefined als NICHT richtig — nie als Treffer", () => {
    expect(urteilAus("mc", 2, null)?.korrekt).toBe(false);
    expect(urteilAus("mc", 2, undefined)?.korrekt).toBe(false);
  });
  it("bucht Aufgeben als falsch UND mit Fehler-Deck", () => {
    expect(urteilAus("mc", undefined, null, true)).toEqual({
      korrekt: false, keinFehlerDeck: false,
    });
  });
});

describe("Typen, bei denen der Mensch urteilt", () => {
  it("kennt genau freitext und erklaeren", () => {
    expect([...EIGENES_URTEIL].sort()).toEqual(["erklaeren", "freitext"]);
  });

  it("bucht NICHT, solange keine Selbsteinschaetzung da ist", () => {
    expect(urteilAus("freitext", { text: "irgendwas" }, null)).toBeNull();
    expect(urteilAus("freitext", undefined, null)).toBeNull();
    expect(urteilAus("erklaeren", { text: "" }, null)).toBeNull();
  });

  it('"Wusste ich" ist richtig', () => {
    expect(urteilAus("freitext", { text: "x", selbst: true }, null)).toEqual({
      korrekt: true, keinFehlerDeck: false,
    });
  });

  /* ⛔ DER FALL, UM DEN ES GEHT. */
  it('"Teilweise" zaehlt als NICHT richtig, kommt aber NICHT ins Fehler-Deck', () => {
    expect(urteilAus("freitext", { text: "x", selbst: null }, null)).toEqual({
      korrekt: false, keinFehlerDeck: true,
    });
  });

  it('"Wusste ich nicht" ist falsch UND kommt ins Fehler-Deck', () => {
    expect(urteilAus("erklaeren", { text: "x", selbst: false }, null)).toEqual({
      korrekt: false, keinFehlerDeck: false,
    });
  });

  it("Aufgeben nimmt dem Menschen das Urteil NICHT ab", () => {
    /* Sonst stuende bei freitext ein Urteil im Stand, das niemand gefaellt hat. */
    expect(urteilAus("freitext", { text: "x" }, null, true)).toBeNull();
  });
});

/* G1 (16.12.2026, PLAN_IHK_TYPEN 2.7): die neuen Typen (`BESTAETIGUNG`) – Maschinen-Urteil = `{ anteil, offen }`. */
describe("neue Typen: Buchungsregel 2.7", () => {
  it("ohne offene Bestaetigung wird sofort gebucht: richtig nur bei vollem Anteil", () => {
    expect(urteilAus("felder", {}, { anteil: 1, offen: false })).toEqual({ korrekt: true, keinFehlerDeck: false });
  });
  it("⛔ ab ½ nicht richtig, aber kein Fehler-Deck (F2); genau ½ zaehlt mit", () => {
    expect(urteilAus("felder", {}, { anteil: 0.5, offen: false })).toEqual({ korrekt: false, keinFehlerDeck: true });
    expect(urteilAus("rechenweg", {}, { anteil: 0.99, offen: false })).toEqual({ korrekt: false, keinFehlerDeck: true });
  });
  it("unter ½ falsch und ins Fehler-Deck; leer (Anteil 0) ebenso", () => {
    expect(urteilAus("felder", {}, { anteil: 0.49, offen: false })).toEqual({ korrekt: false, keinFehlerDeck: false });
    expect(urteilAus("felder", undefined, { anteil: 0, offen: false })).toEqual({ korrekt: false, keinFehlerDeck: false });
  });
  it("⛔ offen (unsichere Elemente, nicht fertig) bucht NICHT – auch nicht bei vollem Vorschlag", () => {
    expect(urteilAus("felder", {}, { anteil: 1, offen: true })).toBeNull();
    expect(urteilAus("felder", {}, { anteil: 0, offen: true })).toBeNull();
  });
  it("⛔ Aufgeben = falsch UND Fehler-Deck (F9), auch wenn noch offen", () => {
    for (const u of [{ anteil: 1, offen: false }, { anteil: 0.6, offen: true }, null]) {
      expect(urteilAus("felder", undefined, u, true)).toEqual({ korrekt: false, keinFehlerDeck: false });
    }
  });
  it("⛔ der Fehler vor G1: `grade() === null` bucht einen neuen Typ NICHT mehr als falsch", () => {
    expect(urteilAus("felder", { werte: { a: 1 } }, null)).toBeNull();
    expect(urteilAus("felder", { werte: { a: 1 } }, true)).toBeNull();
  });
  it("kaputtes Urteil bucht nicht", () => {
    expect(urteilAus("felder", {}, { anteil: Number.NaN, offen: false })).toBeNull();
    expect(urteilAus("felder", {}, { anteil: "1", offen: false })).toBeNull();
    expect(urteilAus("felder", {}, { anteil: 1 })).toBeNull();
  });
  it("⛔ freitext/erklaeren bleiben beim Menschen: Aufgeben bucht dort weiter nichts", () => {
    expect(urteilAus("freitext", { text: "x" }, { anteil: 1, offen: false }, true)).toBeNull();
  });
});
