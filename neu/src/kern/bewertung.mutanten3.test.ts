/* ============================================================================
   N7 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `bewertung.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Jede Zeile trennt mindestens eine dort genannte Aenderung vom heutigen Code; geprueft wird, was der Lerner
   merkt: Eingabe und Punkte. Gleichwertige Aenderungen stehen in docs/befunde/folge_2026-12/funde/N7.md.
   ============================================================================ */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { gradeLuecke, gradeLueckeTolerant, kalkulationsZelle, konsoleZeilen, ohneGleich, schrittZahl, zahlMitEinheit } from "./bewertung";
import { schalteSchreibregel } from "./tippfehler";

describe("Luecke: Tausenderpunkte vor einer Einheit, die die App nicht kennt", () => {
  it.each<[string[], string, boolean]>([
    [["12.345,60"], "12.345.60", true],
    [["1200000 Sekunden"], "1.200.000 Sekunden", true],
    [["4000 Sekunden"], " 4.000 Sekunden", true],
    [["4000 Sekunden"], "4.000 Sekunden 5", false],
    [["4000 Sekunden"], "4.000Sekunden", true],
    [["4000 Sekunden"], "nicht 4.000 Sekunden", false],
    [["40000 Sekunden"], "40.000 Sekunden", true],
  ])("%j und „%s“: %s", (loesung, ein, soll) => {
    expect(gradeLuecke(loesung, ein)).toBe(soll);
  });
});

describe("Luecke mit Tippfehler-Toleranz: ein Artikel davor stoert nicht, ein anderes Wort bleibt falsch", () => {
  it.each<[string[], string, boolean]>([
    [["1200 W"], "die 1.200 Watt", true],
    [["Router"], "die Katze", false],
  ])("%j und „%s“: %s", (loesung, ein, soll) => {
    expect(gradeLueckeTolerant(loesung, ein)).toBe(soll);
  });
});

describe("dieselbe Luecke nach der Regel des Originals (Schreibregel aus)", () => {
  let vorher = true;
  beforeEach(() => { vorher = schalteSchreibregel(false); });
  afterEach(() => { schalteSchreibregel(vorher); });
  it.each<[string[], string, boolean]>([
    [["Hosts"], "Hostsa", false],
    [["Kein Plan"], "kein Plam", false],
    [["Vakein Plan"], "Vakein Plam", true],
  ])("%j und „%s“: %s", (loesung, ein, soll) => {
    expect(gradeLueckeTolerant(loesung, ein)).toBe(soll);
  });
});

describe("Kalkulation: welche Einheit hinter der Zahl stehen darf", () => {
  const zelle = (zeile: string, kopf: string, frage: string, loesung: string[], ein: string) =>
    kalkulationsZelle({ zeilen: [[{ v: zeile }, { loesung }]], kopf: ["Vorgang", kopf], frage }, 0, 1, ein);
  /* Zeilenname, Spaltenkopf, Frage, Loesung, Eingabe */
  it.each<[string, string, string, string[], string, boolean]>([
    ["A", "", "", ["300", "400"], "300,01", true],
    ["A", "FAZ neu", "", ["5"], "5 Tage", false],
    ["A", "FAZ", "Wie viele Sekunden dauert es?", ["5"], "5 Tage", false],
    ["A", "XFAZ", "", ["5"], "5 Tage", false],
    ["Dauer in  Stunden", "", "", ["5"], "5 h", true],
    ["Dauer in Sekunden", "", "", ["5"], "5 sek", true],
    ["Dauer in Stunden", "", "", ["-5"], "-5 Stunden", true],
    ["Dauer in Stunden", "", "", ["5"], " 5 h", true],
    ["Dauer in Stunden", "", "", ["5"], "5 Stunden falsch", false],
    ["Dauer in Stunden", "", "", ["5"], "5 h ", true],
    ["Dauer in Stunden", "", "", ["5"], "5h", true],
    ["Dauer in Stunden", "", "", ["5"], "ca 5 Stunden", false],
    ["Preis in Summe (kWh)", "", "", ["5"], "5 kWh", true],
  ])("„%s“, Kopf „%s“, Frage „%s“, Loesung %j: „%s“ ist %s", (zeile, kopf, frage, loesung, ein, soll) => {
    expect(zelle(zeile, kopf, frage, loesung, ein)).toBe(soll);
  });
});

describe("Rechenschritt: die gemeinte Zahl", () => {
  /* Eingabe, Sollwert, Einheit des Schritts, gelesen (NaN = andere Einheit, zaehlt nicht) */
  it.each<[string, number, string, number]>([
    ["1.024  Stück", 1024, "Stück", 1024],
    ["1.024 Stunden", 1024, "", 1024],
    ["5 Mb", 5, "MB", NaN],
    ["5 Sekunden", 5, "Minuten", NaN],
    ["5Mbit", 5, "MB", NaN],
  ])("„%s“ (Soll %d, Einheit „%s“) ist %d", (ein, soll, einheit, gelesen) => {
    expect(schrittZahl(ein, soll, einheit)).toBe(gelesen);
  });
  it("„01.024“ ist keine Tausendergruppe, zwei Gleichheitszeichen bleiben stehen", () => {
    expect(zahlMitEinheit("01.024", true)).toEqual({ wert: 1.024, einheit: "" });
    expect(ohneGleich("==5")).toBe("==5");
  });
});

describe("Konsole: ping mit Anzahl", () => {
  it.each<[string[], string, boolean]>([
    [["ping host", "fping -c 4 host"], "ping -n 4 host", true],
  ])("%j und „%s“: %s", (akzeptiert, ein, soll) => {
    expect(konsoleZeilen({ aufgaben: [{ akzeptiert }] }, [ein])).toEqual([soll]);
  });
});
