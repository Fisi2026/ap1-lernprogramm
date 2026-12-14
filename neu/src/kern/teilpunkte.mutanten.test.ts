/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `teilpunkte.ts`
   Regeln: unbeantwortet = 0 Punkte, `bild` zaehlt nach unterTyp, kaputte Antworten/Daten werfen nie und
   geben keine geschenkten Punkte, feste Kalkulationszellen zaehlen nicht.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { teilPunkte, istOffen, selbstAnteil } from "./teilpunkte.ts";

describe("teilPunkte – unbeantwortet", () => {
  it.each([null, undefined])("Kreuztabelle ohne Antwort (%s) bringt nichts, auch nicht fuer leere Zellen", (antwort) => {
    expect(teilPunkte({ typ: "kreuztabelle", loesung: [[1, 0], [0, 0]] }, antwort)).toBe(0);
  });
});

describe("teilPunkte – bild nach unterTyp", () => {
  it("ein Mehrfach-Bild gibt Teilpunkte wie eine Mehrfachfrage", () => {
    expect(teilPunkte({ typ: "bild", unterTyp: "mehrfach", loesungIndizes: [0, 2] }, [0])).toBe(0.5);
  });
});

describe("teilPunkte – kaputte Antworten und Daten", () => {
  it("mehrfach: nur eine Liste zaehlt als Auswahl", () => {
    expect(teilPunkte({ typ: "mehrfach", loesungIndizes: [0, 2] }, new Set([0]))).toBe(0);
  });

  it("lueckentext: ein Text statt einer Liste trifft keine Luecke", () => {
    expect(teilPunkte({ typ: "lueckentext", luecken: [["x"], ["y"], ["z"]] }, "xy")).toBe(0);
  });

  it("lueckentext: eine Luecke als blosser Text gilt als einzige richtige Schreibweise", () => {
    expect(teilPunkte({ typ: "lueckentext", luecken: ["eins", "zwei"] }, ["eins"])).toBe(0.5);
  });

  it("zuordnung: ein nicht zugeordnetes Paar (null) zaehlt nicht", () => {
    const f = { typ: "zuordnung", paare: [["a", "X"], ["b", "Y"]] };
    expect(teilPunkte(f, { 0: null, 1: 1 })).toBe(0.5);
  });

  it.each(["kalkulation", "mtf"])("%s ohne Daten ergibt 0 statt eines Fehlers", (typ) => {
    expect(teilPunkte({ typ }, typ === "mtf" ? "x" : 0)).toBe(0);
  });

  it("kreuztabelle ohne Zellen ergibt 0 statt NaN", () => {
    expect(teilPunkte({ typ: "kreuztabelle", loesung: [] }, [[true]])).toBe(0);
  });
});

describe("teilPunkte – kalkulation: nur Loesungszellen zaehlen", () => {
  const zelle = (w: string) => ({ loesung: [w] });
  it("eine Zeile, die keine Liste ist, wird uebergangen", () => {
    const f = { typ: "kalkulation", zeilen: [null, [zelle("5"), zelle("7")]] as never };
    expect(teilPunkte(f, { "1,0": "5" })).toBe(0.5);
  });

  it("ein blosser Text ist eine feste Zelle", () => {
    const f = { typ: "kalkulation", zeilen: [["Posten", zelle("5"), zelle("7")]] as never };
    expect(teilPunkte(f, { "0,1": "5" })).toBe(0.5);
  });
});

describe("istOffen und selbstAnteil", () => {
  it.each([null, undefined])("ohne Frage (%s) ist nichts offen", (f) => {
    expect(istOffen(f)).toBe(false);
  });

  it("freitext ist offen", () => {
    expect(istOffen({ typ: "freitext" })).toBe(true);
  });

  it.each([null, undefined])("ohne Antwort (%s) gibt es keine Selbstbewertung", (antwort) => {
    expect(selbstAnteil(antwort)).toBeUndefined();
  });
});
