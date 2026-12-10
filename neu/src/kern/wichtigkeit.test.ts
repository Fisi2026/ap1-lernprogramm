/* A27 (E083, E084, Nutzer-Entscheide 30.11.2026): Wichtigkeit je Frage und Pruefungsteil – Ziehung und Bereitschaft.
   Synthetische Fragen fuer die Regeln, der echte Pool fuer die Verdrahtung (M05 ist bewertet, M01 nicht). */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { leererStand, type Lernstand } from "./stand";
import { THEMA_GEBIET, THEMA_RELEVANZ } from "./tabellen/gebiete.ts";
import {
  bereitschaftsGewicht, imTeil, teilAbgeleitet, teilAus, teilDesGebiets, teilGewicht, themenGewichte, wichtigkeitIn,
} from "./wichtigkeit";
import { kandidaten, uebenPasst } from "./auswahl";
import { gewichteFrage } from "./lernen";
import { bereitschaftJeTeil } from "./kennzahlen";

const q = (x: Partial<Frage> & { id: string }): Frage =>
  ({ pruefungsteil: "AP1", modul: "M05", thema: "PDCA & KVP", gebiet: "A3", typ: "mc", schwierigkeit: 1, frage: "f",
     erklaerungKurz: "e", optionen: ["a", "b", "c", "d"], loesungIndex: 0, distraktorErklaerungen: ["", "", "", ""], ...x }) as Frage;
const W = (ap1: 0 | 1 | 2 | 3, ap2: 0 | 1 | 2 | 3) => ({ ap1, ap2, grund: "ZPA 2024: T1-05.02" });
const stand = (x: Partial<Lernstand> = {}) => ({ ...leererStand(), ...x }) as Lernstand;

describe("Regeln je Frage", () => {
  const kern = q({ id: "M05-901", wichtigkeit: W(3, 1) });
  const nurAp2 = q({ id: "M05-902", pruefungsteil: "AP2", wichtigkeit: W(0, 2) });
  const unbewertetAp1 = q({ id: "M01-901", modul: "M01", thema: "Netzplan & Puffer", gebiet: "A1" });
  const unbewertetAp2 = q({ id: "M08-901", modul: "M08", thema: "x", pruefungsteil: "AP2", gebiet: "B3" });

  it("teilAus: nur ap1/ap2 sind Teile, alles andere ist „beide“", () => {
    expect([teilAus("ap1"), teilAus("ap2"), teilAus("beide"), teilAus(""), teilAus(undefined)]).toEqual(["ap1", "ap2", "beide", "beide", "beide"]);
  });
  it("wichtigkeitIn: Wert des Teils, bei „beide“ der hoehere, unbewertet null", () => {
    expect([wichtigkeitIn(kern, "ap1"), wichtigkeitIn(kern, "ap2"), wichtigkeitIn(kern, "beide")]).toEqual([3, 1, 3]);
    expect(wichtigkeitIn(nurAp2, "beide")).toBe(2);
    expect(wichtigkeitIn(unbewertetAp1, "ap1")).toBeNull();
  });
  it("imTeil: Wert 0 im Teil heisst nie; unbewertet die alte Regel ueber pruefungsteil", () => {
    expect([imTeil(kern, "ap1"), imTeil(kern, "ap2"), imTeil(kern, "beide")]).toEqual([true, true, true]);
    expect([imTeil(nurAp2, "ap1"), imTeil(nurAp2, "ap2"), imTeil(nurAp2, "beide")]).toEqual([false, true, true]);
    expect([imTeil(unbewertetAp1, "ap1"), imTeil(unbewertetAp1, "ap2"), imTeil(unbewertetAp1, "beide")]).toEqual([true, false, true]);
    expect([imTeil(unbewertetAp2, "ap1"), imTeil(unbewertetAp2, "ap2")]).toEqual([false, true]);
  });
  it("teilGewicht: Ebel-Wert, sonst THEMA_RELEVANZ (Vorgabe 2), ausserhalb des Teils 0", () => {
    expect([teilGewicht(kern, "ap1"), teilGewicht(kern, "ap2"), teilGewicht(nurAp2, "ap1")]).toEqual([3, 1, 0]);
    expect(teilGewicht(unbewertetAp1, "ap1")).toBe(THEMA_RELEVANZ["Netzplan & Puffer"]);
    expect(teilGewicht(unbewertetAp2, "ap1")).toBe(0);
    expect(teilGewicht(unbewertetAp2, "ap2")).toBe(2);   // Thema „x“ unbekannt -> Vorgabe 2
  });
  it("teilAbgeleitet: ap1 > 0 -> AP1, sonst AP2; unbewertet und 0/0 -> null", () => {
    expect([teilAbgeleitet(kern), teilAbgeleitet(nurAp2), teilAbgeleitet(unbewertetAp1)]).toEqual(["AP1", "AP2", null]);
    expect(teilAbgeleitet(q({ id: "M05-903", wichtigkeit: W(0, 0) }))).toBeNull();
  });
  it("gewichteFrage: mit Relevanz der Ebel-Wert im eingestellten Teil, ohne Relevanz wie vorher 2", () => {
    expect(gewichteFrage(kern, { relevanzAn: true, teil: "ap1" })).toBe(3);
    expect(gewichteFrage(kern, { relevanzAn: true, teil: "ap2" })).toBe(1);
    expect(gewichteFrage(kern, { relevanzAn: true })).toBe(3);         // ohne Teil: „beide“ = max
    expect(gewichteFrage(kern, { relevanzAn: false, teil: "ap1" })).toBe(2);
    expect(gewichteFrage(unbewertetAp1, { relevanzAn: true, teil: "ap2" })).toBe(THEMA_RELEVANZ["Netzplan & Puffer"]);
  });
  it("Ziehung: eine Frage mit Wert 0 im Teil kommt dort nie in die Kandidaten", () => {
    const pool = [kern, nurAp2, unbewertetAp1, unbewertetAp2];
    expect(kandidaten(stand({ uebenAP: "ap1" }), pool).sort()).toEqual(["M01-901", "M05-901"]);
    expect(kandidaten(stand({ uebenAP: "ap2" }), pool).sort()).toEqual(["M05-901", "M05-902", "M08-901"]);
    expect(kandidaten(stand({ uebenAP: "beide" }), pool)).toHaveLength(4);
  });
});

describe("Bereitschaft je Teil", () => {
  it("themenGewichte: Mittel der Fragengewichte eines Themas, M09 nie", () => {
    const g = themenGewichte([q({ id: "M05-1", wichtigkeit: W(3, 1) }), q({ id: "M05-2", wichtigkeit: W(2, 0), pruefungsteil: "AP1" }),
      q({ id: "M09-1", modul: "M09", thema: "Klausur" })], "ap2");
    expect(g).toEqual({ "M05|PDCA & KVP": 0.5 });
  });
  it("bereitschaftsGewicht: Thema nicht im Pool -> alte Relevanz nur im Teil seines Gebiets", () => {
    const f = bereitschaftsGewicht([], "ap1");
    expect(f("M01", "Netzplan & Puffer")).toBe(THEMA_RELEVANZ["Netzplan & Puffer"]);
    expect(bereitschaftsGewicht([], "ap2")("M01", "Netzplan & Puffer")).toBe(0);
    expect(f("MXX", "unbekannt")).toBe(0);
    expect([teilDesGebiets("A3"), teilDesGebiets("B3"), teilDesGebiets("M9")]).toEqual(["ap1", "ap2", null]);
  });
  it("echter Pool: M05 (bewertet, ap2 >= 1) zaehlt in AP1 UND AP2, M01 Machbarkeit (bewertet, ap2 = 0) nur in AP1", () => {
    const m05 = FRAGEN.filter((f) => f.modul === "M05" && f.thema === "PDCA & KVP");
    expect(m05.length).toBeGreaterThan(5);
    expect(m05.every((f) => f.wichtigkeit)).toBe(true);
    const s = stand({ statistik: { "T:M05:PDCA & KVP": { richtig: 8, gesamt: 10 }, "T:M01:Machbarkeit & Kalkulation": { richtig: 2, gesamt: 10 } } });
    const m01 = FRAGEN.filter((f) => f.modul === "M01" && f.thema === "Machbarkeit & Kalkulation");
    expect(m01.every((f) => f.wichtigkeit && f.wichtigkeit.ap1 === 3 && f.wichtigkeit.ap2 === 0)).toBe(true);
    const b = bereitschaftJeTeil(s, FRAGEN);
    expect(b.ap1.gesamt.themen).toBe(2);
    expect(b.ap2.gesamt.themen).toBe(1);
    /* A130 Teil G (LS V1): jedes Thema des Teils zaehlt mit seinem Gewicht, ungeuebt = 0 – der Score ist der Anteil
       des geuebten Gewichts (10 Antworten >= MIN_ANTWORTEN, also voller Beitrag) an der Summe aller Gewichte des Teils. */
    const summe = (teil: "ap1" | "ap2") => { const g = bereitschaftsGewicht(FRAGEN, teil); return Object.keys(THEMA_GEBIET).filter((k) => !k.startsWith("M09|")).reduce((a, k) => { const i = k.indexOf("|"); const x = g(k.slice(0, i), k.slice(i + 1)); return a + (x > 0 ? x : 0); }, 0); };
    const g2 = bereitschaftsGewicht(FRAGEN, "ap2")("M05", "PDCA & KVP");
    expect(b.ap2.gesamt.score).toBe(Math.round((g2 * 80) / summe("ap2")));
    /* AP1: gewichteter Mittelwert – Gewicht M05 = Mittel der ap1-Werte, M01 = Mittel der ap1-Werte (alle 3, QUALITAET_M01.md). */
    const w = m05.reduce((a, f) => a + f.wichtigkeit!.ap1, 0) / m05.length;
    const g1 = bereitschaftsGewicht(FRAGEN, "ap1");
    expect(g1("M05", "PDCA & KVP")).toBeCloseTo(w);
    expect(b.ap1.gesamt.score).toBe(Math.round((w * 80 + g1("M01", "Machbarkeit & Kalkulation") * 20) / summe("ap1")));
    expect(b.ap1.gebiete.map((g) => g.code).sort()).toEqual(["A3", THEMA_GEBIET["M01|Machbarkeit & Kalkulation"]].sort());
  });
  it("echter Pool: „Nur AP2“ zieht jetzt die bewerteten M05-Fragen (ap2 >= 1), keine unbewertete AP1-Frage", () => {
    const s = stand({ uebenAP: "ap2" });
    expect(uebenPasst(s, FRAGEN.find((f) => f.id === "M05-001")!)).toBe(true);
    expect(FRAGEN.filter((f) => !f.wichtigkeit && f.pruefungsteil === "AP1" && f.modul !== "M09").some((f) => uebenPasst(s, f))).toBe(false);
  });
});
