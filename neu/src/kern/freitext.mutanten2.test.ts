/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `freitext.ts`
   Grundlage: docs/befunde/folge_2026-12/ueberlebende.txt. Geprueft wird, was der Lerner merkt:
   zaehlt der Pflichtbegriff in seiner Antwort?
   ============================================================================ */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { gradeTeilpunkte } from "./freitext";
import { schalteSchreibregel } from "./tippfehler";

const treffer = (begriff: string, antwort: unknown, musterloesung?: string): number =>
  gradeTeilpunkte(antwort, { schluesselbegriffe: { pflicht: [begriff] }, musterloesung }).pflichtTreffer;

describe("„nicht“ am Satzende verneint nicht den naechsten Satz", () => {
  it.each<[string, string]>([
    ["Werkzeug", "Sonst klappt es nicht!! Werkzeug zahlt der Betrieb"],
    ["klappt nicht", "Es klappt nicht. Der Rechner steht"],
  ])("%s in „%s“", (begriff, antwort) => {
    expect(treffer(begriff, antwort)).toBe(1);
  });
});

describe("Tippfehler in Wortgruppe und Zusammensetzung kostet nichts", () => {
  it.each<[string, string]>([
    ["auf Dauer", "auf Duaer"],
    ["bei Sturm", "bei Strum"],
    ["ohne Kabel", "ohne Kabl"],
    ["ROI", "return on investmnet"],
    ["LAN", "local area netwrok"],
    ["privater Schlüssel", "ein privater Schlüsel"],
    ["Datensicherung", "Der Datensichrungsplan"],
  ])("%s in „%s“", (begriff, antwort) => {
    expect(treffer(begriff, antwort)).toBe(1);
  });
});

describe("kein Treffer trotz Tippfehler-Toleranz", () => {
  it.each<[string, string]>([
    ["ip an", "alles egal hier"],
    ["privater Schlüssel", "kein privater Schlüsel"],
    ["ROI", "kein retrun on investment"],
  ])("%s in „%s“", (begriff, antwort) => {
    expect(treffer(begriff, antwort)).toBe(0);
  });
});

describe("Musterloesung und Verneinung", () => {
  it("bejaht die Musterloesung den Begriff, zaehlt „Keine Verschlüsselung“ nicht", () => {
    expect(treffer("Verschlüsselung", "Keine Verschlüsselung", "Verschlüsselung schützt die Daten")).toBe(0);
  });
  it("ohne Musterloesung wird trotzdem bewertet", () => {
    expect(treffer("Router", "der Router")).toBe(1);
  });
});

describe("Schreibregel aus (Regel des Originals): Verneinung auch beim Tippfehler am Wortanfang", () => {
  let vorher = true;
  beforeEach(() => { vorher = schalteSchreibregel(false); });
  afterEach(() => { schalteSchreibregel(vorher); });
  it.each<[string, number]>([
    ["die ufgabenanalyse", 1],
    ["kein ufgabenanalyse", 0],
    ["sehr lange Wortfolge, kein ufgabenanalyse", 0],
  ])("„%s“: %d", (antwort, soll) => {
    expect(treffer("Aufgabenanalyse", antwort)).toBe(soll);
  });
});
