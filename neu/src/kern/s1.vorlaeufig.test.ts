/* S1 (Nutzer-Entscheid 25.12.2026): Ein vorlaeufiges Ergebnis steht im Lernstand, zaehlt aber weder im Verlauf noch in der Schaetzung. */
import { describe, expect, it } from "vitest";
import { simVerlauf } from "./bereitschaft.ts";
import { geschaetztePunkte, type PlanThema } from "./lernplan.ts";
import { ergebnis, verbucheSelbstbewertung, verbucheSimulation } from "./simulation.ts";
import { liesAuswertung, merkeAuswertung, type LetzteAuswertung } from "./simmerker.ts";
import { istBestaetigt, leererStand, pruefe } from "./stand.ts";
import type { SimKarte } from "@/daten/typen";

const HEUTE = new Date(2026, 11, 25, 12).getTime();
const THEMEN: PlanThema[] = ["a", "b"].map((key) => ({ key, modul: "", thema: "", punkte: 50, antworten: 100, quote: 60, ziehbar: true }));
const eintrag = (prozent: number, mehr = {}) => ({ prozent, datum: "2026-12-24", ...mehr });

describe("S1: vorlaeufige Simulationen", () => {
  it("zaehlen weder in der Schaetzung noch im Verlauf; Eintraege ohne das Feld zaehlen weiter", () => {
    const schaetze = (...h: ReturnType<typeof eintrag>[]) => geschaetztePunkte({ ...leererStand(), simHistorie: h }, THEMEN, HEUTE);
    expect(schaetze(eintrag(20, { vorlaeufig: true }))).toEqual(schaetze());
    expect(schaetze(eintrag(20), eintrag(90, { vorlaeufig: true }))).toEqual(schaetze(eintrag(20)));
    expect(schaetze(eintrag(20))).toMatchObject({ simulationen: 1 });
    expect(simVerlauf([eintrag(20, { vorlaeufig: true }), eintrag(70)])).toEqual([{ prozent: 70, note: null }]);
    expect([{}, { vorlaeufig: false }, { vorlaeufig: true }].map(istBestaetigt)).toEqual([true, true, false]);
  });

  it("alter und neuer Stand laden beide unveraendert", () => {
    const h = [eintrag(20, { note: 5 }), eintrag(70, { note: 3, vorlaeufig: true })];
    const p = pruefe(JSON.parse(JSON.stringify({ ...leererStand(), simHistorie: h })));
    expect(p.stand.simHistorie).toEqual(h);
    expect(p.reparaturen).toEqual([]);
  });

  it("eine fertige Auswertung passt nicht zu einem zurueckgeladenen vorlaeufigen Eintrag mit gleicher Prozentzahl", () => {
    const quelle = {};
    merkeAuswertung(quelle, { auswertung: { platz: 0, zeitSek: 60, erg: { prozent: 40 } } } as unknown as LetzteAuswertung);
    const mit = (mehr = {}) => liesAuswertung(quelle, { simHistorie: [eintrag(40, { zeitSek: 60, ...mehr })] });
    expect(mit()).not.toBeNull();
    expect(mit({ vorlaeufig: true })).toBeNull();
  });

  it("die letzte Selbstbewertung nimmt das Zeichen weg, auch wenn der Eintrag nicht der letzte ist", () => {
    const f: SimKarte = JSON.parse(JSON.stringify({ id: "O", typ: "erklaeren", frage: "?", thema: "T", modul: "M01", musterloesung: "…" }));
    const erg = ergebnis([f], [1], [25, 25, 25, 25]);
    const s0 = verbucheSimulation(leererStand(), [f], [0], { ...ergebnis([f], [0], [25, 25, 25, 25]), vorlaeufig: true }, 60, HEUTE);
    s0.simHistorie.push({ prozent: 50, zeitSek: 90 });
    const s1 = verbucheSelbstbewertung(s0, f, undefined, 1, erg, HEUTE, { platz: 0, zeitSek: 60 });
    expect(s0.simHistorie[0]).toHaveProperty("vorlaeufig", true);
    expect(s1.simHistorie[0]).not.toHaveProperty("vorlaeufig");
    expect(s1.simHistorie[0]!.prozent).toBe(erg.prozent);
    expect(s1.simHistorie[1]).toEqual({ prozent: 50, zeitSek: 90 });
  });
});
