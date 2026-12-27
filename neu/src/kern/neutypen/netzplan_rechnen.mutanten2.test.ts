/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `netzplan_rechnen.ts`
   Geprueft wird, was der Lerner merkt: ob aus seinen Vorwerten noch Folgefehler zaehlen (`ueberallGleich`),
   und welche Einheit die Aufgabe nennt.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { dauerEinheit, folgeDauer, lerner, soll, ueberallGleich } from "./netzplan_rechnen.ts";

const v = (id: string, dauer: number, ...vorgaenger: string[]) => ({ id, dauer, vorgaenger });
/* A(3) → B(2), C(4) → D(1). A 0/3/0/3 0/0, B 3/5/5/7 2/2, C 3/7/3/7 0/0, D 7/8/7/8 0/0. */
const VORGAENGE = [v("A", 3), v("B", 2, "A"), v("C", 4, "A"), v("D", 1, "B", "C")];
const frage = (...felder: string[]) => ({ vorgaenge: VORGAENGE, abfrage: { felder } });

type Eingabe = Record<string, Record<string, number>>;
const LEER = Number.NaN;
/** Verteilt die Werte der Reihe nach auf A.f1, A.f2, B.f1, …; `LEER` = nicht ausgefuellt. */
function ausfuellen(felder: string[], werte: ReadonlyArray<number>): Eingabe {
  const aus: Eingabe = {};
  werte.forEach((w, i) => {
    const id = VORGAENGE[Math.floor(i / felder.length)]!.id;
    (aus[id] ??= {})[felder[i % felder.length]!] = w;
  });
  return aus;
}

describe("Ueberall dieselbe Zahl eingetragen: dann gibt es keine Folgefehler-Punkte", () => {
  it.each<[string, string[], number[], boolean]>([
    ["genau drei Felder, alle 0", ["faz", "fez"], [0, 0, 0], true],
    ["vier Felder, alle 5", ["faz", "fez"], [5, 5, 5, 5], true],
    ["fuenf Felder, vier davon 9: noch zu wenige Felder fuer „fast ueberall“", ["faz", "fez"], [9, 9, 9, 9, 3], false],
    ["sechs Felder, fuenf davon 9", ["faz", "fez"], [9, 9, 9, 9, 9, 3], true],
    ["acht Felder, genau drei Viertel sind 9: noch gerechnet", ["faz", "fez"], [9, 9, 9, 9, 9, 9, 1, 2], false],
    ["acht Pufferfelder, sieben 0 – die Loesung hat selbst sechs Nullen", ["gp", "fp"], [0, 0, 0, 0, 0, 0, 0, 1], false],
    ["sieben Felder FAZ/GP, sechs 0 bei vier Nullen in der Loesung: genau das Anderthalbfache", ["faz", "gp"], [0, 0, LEER, 0, 0, 0, 0, 1], false],
  ])("%s", (_n, felder, werte, erwartet) => {
    const f = frage(...felder);
    expect(ueberallGleich(f, soll(f)!, lerner({ felder: ausfuellen(felder, werte) }))).toBe(erwartet);
  });
});

describe("Fehlt zu einem Vorgang die Musterloesung, stuerzt nichts ab", () => {
  const leer = { knoten: new Map(), projektdauer: 0, kritisch: [] };
  it("die Dauer nach den eigenen Werten ist dann keine Zahl", () => {
    expect(folgeDauer(frage("fez"), leer, lerner({}))).toBeNaN();
  });
  it("drei gleiche Eingaben gelten auch dann als „ueberall gleich“", () => {
    expect(ueberallGleich(frage("faz"), leer, lerner({ felder: ausfuellen(["faz"], [0, 0, 0]) }))).toBe(true);
  });
});

describe("Eingabe lesen", () => {
  it.each<[string, string]>([
    ["Netzplan erstellen (Dauer in Tagen).", "Tagen"],
    ["Netzplan erstellen (Dauer in Stunden).", "Stunden"],
    ["Netzplan erstellen.", ""],
    ["", ""],
  ])("Einheit aus „%s“", (text, einheit) => {
    expect(dauerEinheit({ frage: text })).toBe(einheit);
  });
  it("Aufgabe ohne Fragetext: keine Einheit", () => {
    expect(dauerEinheit({})).toBe("");
  });
});
