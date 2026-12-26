/* ============================================================================
   A130 Teil C (FT V3): Teilpunkte je Frage – `kern/teilpunkte.ts`
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { teilPunkte, istOffen, selbstAnteil, selbstFuerEingabe } from "./teilpunkte.ts";

describe("teilPunkte", () => {
  /* S2 (Nutzer-Entscheid 25.12.2026): falsch angekreuzt = ein Minuspunkt in der Aufgabe, nie unter 0. Vorher: nur die richtigen zaehlen. */
  it("mtf: richtige minus falsche Aussagen, nie unter 0; offen gelassen zaehlt 0", () => {
    const f = { typ: "mtf", aussagen: [{ wahr: true }, { wahr: false }, { wahr: true }, { wahr: false }] };
    expect(teilPunkte(f, [true, false, true, false])).toBe(1);
    expect(teilPunkte(f, [true, false, true, true])).toBe(0.5);           // 3 richtig, 1 falsch
    expect(teilPunkte(f, [true, false, true, null])).toBe(0.75);          // 3 richtig, 1 offen
    expect(teilPunkte(f, [true, false, false, true])).toBe(0);            // geraten: 2 zu 2
    expect(teilPunkte(f, [false, true, false, false])).toBe(0);           // 1 zu 3, nicht negativ
    expect(teilPunkte(f, [null, null, null, null])).toBe(0);
    expect(teilPunkte(f, [true, false])).toBe(0.5);                       // kurze Liste: der Rest gilt als offen
    expect(teilPunkte(f, undefined)).toBe(0);
  });

  it("szenario2: ein Schritt richtig = ½", () => {
    const f = { typ: "szenario2", schritt1: { loesungIndex: 1 }, schritt2: { loesungIndex: 2 } };
    expect(teilPunkte(f, { s1: 1, s2: 0 })).toBe(0.5);
    expect(teilPunkte(f, { s1: 1, s2: 2 })).toBe(1);
  });

  /* BR3 (22.12.2026): vorher zaehlte jede richtig leere Zelle – 0,75 fuer ein Kreuz von zweien. */
  it("kreuztabelle: Treffer minus Fehlkreuze je Zeile, keine Zeile unter 0 (N1, Nutzer-Entscheid 26.12.2026; S2 zog ueber die ganze Aufgabe ab), leere Felder bringen nichts", () => {
    const f = { typ: "kreuztabelle", loesung: [[1, 0], [0, 1]] };
    expect(teilPunkte(f, [[true, false], [false, false]])).toBe(0.5);
    expect(teilPunkte(f, [[true, false], [false, true]])).toBe(1);
    expect(teilPunkte(f, [[false, false], [false, false]])).toBe(0);
    expect(teilPunkte(f, [[true, true], [true, true]])).toBe(0);
    expect(teilPunkte(f, [[true, false], [true, false]])).toBe(0.5);      // Fehlkreuz in der anderen Zeile
    expect(teilPunkte(f, [[true, true], [false, true]])).toBe(0.5);       // zwei Treffer, ein Fehlkreuz
    expect(teilPunkte(f, [[true, false]])).toBe(0.5);                     // fehlende Zeile
  });
  it("kreuztabelle: Zeile ohne verlangtes Kreuz – ein gesetztes kostet nur die volle Punktzahl, keine andere Zeile", () => {
    const f = { typ: "kreuztabelle", loesung: [[1, 1], [1, 0], [0, 0]] };
    expect(teilPunkte(f, [[true, true], [false, false], [false, false]])).toBeCloseTo(2 / 3, 9);
    expect(teilPunkte(f, [[true, true], [true, false], [true, false]])).toBe(0.99);
    expect(teilPunkte(f, [[false, false], [false, false], [true, true]])).toBe(0);
  });

  it("mehrfach: Treffer minus Fehlgriffe, nie unter 0; alles gewaehlt ist kein voller Wert", () => {
    const f = { typ: "mehrfach", loesungIndizes: [0, 2] };
    expect(teilPunkte(f, [0, 2])).toBe(1);
    expect(teilPunkte(f, [0])).toBe(0.5);
    expect(teilPunkte(f, [0, 1])).toBe(0);          // ein Treffer, ein Fehlgriff
    expect(teilPunkte(f, [1, 3])).toBe(0);
    expect(teilPunkte(f, [0, 1, 2, 3])).toBe(0);    // Raten ohne Wirkung
  });

  it("zuordnung: Anteil richtig zugeordneter Paare", () => {
    const f = { typ: "zuordnung", paare: [["a", "X"], ["b", "Y"], ["c", "X"], ["d", "Y"]] };
    expect(teilPunkte(f, { 0: 0, 1: 1, 2: 2, 3: 3 })).toBe(1);
    expect(teilPunkte(f, { 0: 0, 1: 0, 2: 0, 3: 3 })).toBe(0.75);
  });

  it("lueckentext und dropdown: Anteil richtiger Luecken", () => {
    const lt = { typ: "lueckentext", luecken: [["eins"], ["zwei"], ["drei"], ["vier"]] };
    expect(teilPunkte(lt, ["eins", "zwei", "x", "y"])).toBe(0.5);
    const dd = { typ: "dropdown", luecken: [{ optionen: ["a", "b"], loesung: 0 }, { optionen: ["c", "d"], loesung: 1 }] };
    expect(teilPunkte(dd, [0, 0])).toBe(0.5);
  });

  it("rechenassistent und konsole: Anteil richtiger Schritte bzw. Befehle", () => {
    const ra = { typ: "rechenassistent", schritte: [{ wert: 10, dezimalen: 0 }, { wert: 20, dezimalen: 0 }] };
    expect(teilPunkte(ra, ["10", "5"])).toBe(0.5);
    expect(teilPunkte(ra, ["10", "20"])).toBe(1);
    const ko = { typ: "konsole", aufgaben: [{ akzeptiert: ["ping 1.1.1.1"] }, { akzeptiert: ["ipconfig"] }] };
    expect(teilPunkte(ko, ["ping 1.1.1.1", "dir"])).toBe(0.5);
  });

  it("kalkulation: Anteil richtiger Loesungszellen, feste Zellen zaehlen nicht", () => {
    const f = { typ: "kalkulation", zeilen: [[{ text: "x" }, { loesung: ["5"] }], [{ text: "y" }, { loesung: ["7"] }]] };
    expect(teilPunkte(f, { "0,1": "5", "1,1": "8" })).toBe(0.5);
    expect(teilPunkte(f, { "0,1": "5", "1,1": "7" })).toBe(1);
  });

  it("mc und andere unteilbare Typen: ganz oder gar nicht", () => {
    expect(teilPunkte({ typ: "mc", loesungIndex: 2 }, 2)).toBe(1);
    expect(teilPunkte({ typ: "mc", loesungIndex: 2 }, 1)).toBe(0);
  });

  it("kaputte Antworten werfen nie", () => {
    expect(teilPunkte({ typ: "mtf", aussagen: [{ wahr: true }] }, "quatsch")).toBe(0);
    expect(teilPunkte({ typ: "kreuztabelle", loesung: [[1]] }, 5)).toBe(0);
    expect(teilPunkte({ typ: "konsole", aufgaben: [{ akzeptiert: ["a"] }] }, { x: 1 })).toBe(0);
  });

  it("offene Aufgaben haben keine Maschinen-Wertung", () => {
    expect(teilPunkte({ typ: "freitext" }, { text: "Alles richtig" })).toBe(0);
    expect(istOffen({ typ: "erklaeren" })).toBe(true);
    expect(istOffen({ typ: "mc" })).toBe(false);
  });

  it("Selbstbewertung: Wusste ich = 1, Teilweise = ½, Wusste ich nicht = 0 – und zurueck", () => {
    expect(selbstAnteil({ text: "x", selbst: true })).toBe(1);
    expect(selbstAnteil({ text: "x", selbst: null })).toBe(0.5);
    expect(selbstAnteil({ text: "x", selbst: false })).toBe(0);
    expect(selbstAnteil({ text: "x" })).toBeUndefined();
    expect([1, 0.5, 0, undefined].map((w) => selbstFuerEingabe(w as never))).toEqual([true, null, false, undefined]);
  });
});
