/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/felder.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Gleichwertige und nicht erreichbare Aenderungen stehen in docs/befunde/folge_2026-12/funde/N8.md.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { FELDER } from "./felder";

type F = Record<string, unknown>;
const tabelle = (...zeilen: F[][]): F => ({ typ: "felder", spalten: zeilen[0]!.map((_, i) => "S" + i), zeilen });
const frei = (nennungen: number, ...zeilen: F[][]): F => ({ ...tabelle(...zeilen), zeilenFrei: true, nennungen });
const text = (id: string, begriffe: string[], muster: string): F => ({ id, art: "text", begriffe, muster, punkte: 1 });
const wahl = (id: string, loesungIndex: number): F => ({ id, art: "auswahl", optionen: ["Voll", "Inkrementell", "Differenziell"], loesungIndex, punkte: 1 });
const adresse = (o: F): F => tabelle([{ id: "a", art: "adresse", punkte: 1, ...o }]);
const befunde = (f: F): string[] => { const aus: string[] = []; FELDER.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); }); return aus; };
/** „ja“ = zaehlt, „?“ = der Lerner entscheidet, „nein“ = sicher falsch. */
const urteile = (f: F, werte: F): Record<string, string> =>
  Object.fromEntries(FELDER.bewerte(f, werte).map((u) => [u.id, u.vorschlag ? "ja" : u.sicher ? "nein" : "?"]));

describe("Adresse mit verlangter Schreibweise (genau)", () => {
  it("Gross und klein und Leerzeichen sind frei, andere Trennzeichen nicht", () => {
    const f = adresse({ format: "mac", genau: true, loesung: ["00:1A:2B:3C:4D:5E"] });
    expect(urteile(f, { a: "00:1a:2b:3c:4d:5e " })).toEqual({ a: "ja" });
    expect(urteile(f, { a: "00-1A-2B-3C-4D-5E" })).toEqual({ a: "nein" });
  });
  it("von mehreren Loesungen genuegt eine", () => {
    expect(urteile(adresse({ format: "ipv6", genau: true, loesung: ["fe80::1", "2001:db8::1"] }), { a: "fe80::1" })).toEqual({ a: "ja" });
  });
  it("die Pool-Pruefung meldet fehlende Loesungen und ein falsches „genau“", () => {
    expect(befunde(adresse({ format: "ipv6", loesung: ["fe80::1"] }))).toEqual([]);
    expect(befunde(adresse({ format: "ipv6", loesung: [] }))).toEqual(["a (adresse)"]);
    expect(befunde(adresse({ format: "ipv6", loesung: ["fe80::1"], genau: "ja" }))).toEqual(["a (adresse)"]);
  });
});

describe("freie Zeilen: die uebrigen Spalten beschreiben den Namen in der Textspalte", () => {
  const f = frei(2, [text("a1", ["Vollsicherung"], "Vollsicherung"), wahl("a2", 0)], [text("b1", ["inkrementell"], "inkrementell"), wahl("b2", 1)]);
  it("Name erkannt: beide Spalten zaehlen", () => {
    expect(urteile(f, { zeilen: [{ 0: "Vollsicherung", 1: 0 }] })).toEqual({ a1: "ja", a2: "ja", b1: "nein", b2: "nein" });
  });
  it("ohne Namen zaehlt die Auswahl nicht, und zu entscheiden gibt es auch nichts", () => {
    expect(urteile(f, { zeilen: [{ 1: 0 }] })).toEqual({ a1: "nein", a2: "nein", b1: "nein", b2: "nein" });
  });
  it("unbekannter Name: der Lerner entscheidet", () => {
    expect(urteile(f, { zeilen: [{ 0: "Magie", 1: 0 }] })).toEqual({ a1: "?", a2: "?", b1: "nein", b2: "nein" });
  });
  it("eine Tabelle ohne Textspalte hat keinen Namen: jede Spalte zaehlt fuer sich", () => {
    const zahl = (id: string, n: number): F => ({ id, art: "zahl", loesung: [n], punkte: 1 });
    const g = frei(2, [wahl("a", 0), zahl("a5", 5)], [wahl("b", 1), zahl("b6", 6)]);
    expect(urteile(g, { zeilen: [{ 1: "5" }] })).toEqual({ a: "nein", a5: "ja", b: "nein", b6: "nein" });
  });
});

it("die Pool-Pruefung nennt „nennungen“, wo es keine freien Zeilen gibt", () => {
  expect(befunde({ ...tabelle([wahl("a", 0)]), nennungen: 1 })).toEqual(["nennungen (nur bei zeilenFrei)"]);
});
