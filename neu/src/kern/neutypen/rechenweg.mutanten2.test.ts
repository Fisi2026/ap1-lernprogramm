/* ============================================================================
   N7 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/rechenweg.ts`
   Grundlage: Mutationslauf auf v2.15.0 (90,09 %, Schwelle 91), Liste docs/befunde/folge_2026-12/ueberlebende.txt.
   Jede Zeile trennt mindestens eine dort genannte Aenderung vom heutigen Code; geprueft wird, was der Lerner
   merkt: Eingabe und Punkte.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";

/** je Schritt: Kennung, zaehlt, sicher, Grund */
type Befund = [string, boolean, boolean, string?];
const bewertet = (frage: Record<string, unknown>, werte: unknown): Befund[] =>
  RECHENWEG.bewerte({ typ: "rechenweg", ...frage }, werte).map((u) => (u.grund === undefined ? [u.id, u.vorschlag, u.sicher] : [u.id, u.vorschlag, u.sicher, u.grund]));

describe("Rechenweg: was zaehlt, was der Lerner bestaetigt", () => {
  it("Weg „0“, Ergebnis „55“, Soll 0", () => {
    expect(bewertet({
      zwischen: [],
      ergebnis: { id: "e", wert: 0, punkte: 1 },
    }, { zeilen: ["0"], ergebnis: "55" })).toEqual([
      ["e", false, true],
    ]);
  });
  it("Weg leer, Ergebnis „0 (gut) “, Soll 0", () => {
    expect(bewertet({
      zwischen: [],
      ergebnis: { id: "e", wert: 0, punkte: 1 },
    }, { zeilen: [], ergebnis: "0 (gut) " })).toEqual([
      ["e", true, false, "Die Erläuterung in Klammern kann die App nicht lesen – prüfe sie selbst."],
    ]);
  });
  it("Weg leer, Ergebnis „100 (netto) Tage“, Soll 100", () => {
    expect(bewertet({
      zwischen: [],
      ergebnis: { id: "e", wert: 100, punkte: 1 }, einheit: "Tage",
    }, { zeilen: [], ergebnis: "100 (netto) Tage" })).toEqual([
      ["e", false, true],
    ]);
  });
  it("Weg leer, Ergebnis „100(gut)“, Soll 100", () => {
    expect(bewertet({
      zwischen: [],
      ergebnis: { id: "e", wert: 100, punkte: 1 }, einheit: "€",
    }, { zeilen: [], ergebnis: "100(gut)" })).toEqual([
      ["e", true, false, "Die Erläuterung in Klammern kann die App nicht lesen – prüfe sie selbst."],
    ]);
  });
  it("ohne Antwort", () => {
    expect(bewertet({
      zwischen: [],
      ergebnis: { id: "e", wert: 18, punkte: 1 },
    }, {  })).toEqual([
      ["e", false, true],
    ]);
  });
  it("Weg „0“, „55“, „1 + 1 = 109“, „Miete + 3 = 99“, Ergebnis „1530“, Soll 1530", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 0, punkte: 1 },
        { id: "z2", wert: 0, punkte: 1 },
      ],
      ergebnis: { id: "e", wert: 1530, punkte: 1 }, einheit: "W", frage: "Aufgabe  270 €",
    }, { zeilen: ["0", "55", "1 + 1 = 109", "Miete + 3 = 99"], ergebnis: "1530" })).toEqual([
      ["z1", false, true],
      ["z2", true, true],
      ["e", true, true],
    ]);
  });
  it("Weg „Rabatt: 200,6 €, neu 41 €“, „Miete + 3 = 100“, „50 + 150 = 200“, Ergebnis „0,1 €“, Soll 0.1003", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 0.3, punkte: 1 },
        { id: "z2", wert: 100, punkte: 1 },
        { id: "z3", wert: 100.3, punkte: 2, folge: "z1+z2", toleranz: 0.5 },
      ],
      ergebnis: { id: "e", wert: 0.1003, punkte: 2, folge: "z3/1000" },
    }, { zeilen: ["Rabatt: 200,6 €, neu 41 €", "Miete + 3 = 100", "50 + 150 = 200"], ergebnis: "0,1 €" })).toEqual([
      ["z1", false, true],
      ["z2", false, true],
      ["z3", true, true, "Folgefehler aus Zeile 3."],
      ["e", true, true],
    ]);
  });
  it("Weg „2 * 100 = 200“, „Miete + 3 = 200“, „17 + 5 = 22“, Ergebnis „100 €“, Soll 18", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 100, punkte: 1 },
        { id: "z2", wert: 200, punkte: 0.5, folge: "z1 * (1+1)" },
      ],
      ergebnis: { id: "e", wert: 18, punkte: 1 }, musterweg: ["a", ""],
    }, { zeilen: ["2 * 100 = 200", "Miete + 3 = 200", "17 + 5 = 22"], ergebnis: "100 €" })).toEqual([
      ["z1", true, false, "100 steht in Zeile 1, aber nicht als Ergebnis – prüfe, ob es dieser Schritt ist."],
      ["z2", true, true],
      ["e", false, true],
    ]);
  });
  it("Weg „“, „Miete + 3 = 120“, Ergebnis „36“, Soll 18", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 3360, punkte: 1 },
      ],
      ergebnis: { id: "e", wert: 18, punkte: 1 },
    }, { zeilen: ["", "Miete + 3 = 120"], ergebnis: "36" })).toEqual([
      ["z1", false, true],
      ["e", false, true],
    ]);
  });
  it("Weg „1 + 1 = 77“, „1 + 1 = 5“, „17 + 5 = 22“, Ergebnis „macht 4“, Soll 4", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 5, punkte: 1 },
      ],
      ergebnis: { id: "e", wert: 4, punkte: 1, folge: "z1 - 1" }, einheit: "Tage",
    }, { zeilen: ["1 + 1 = 77", "1 + 1 = 5", "17 + 5 = 22"], ergebnis: "macht 4" })).toEqual([
      ["z1", false, true, "Zeile 1: 1 + 1 ergibt 2, nicht 77."],
      ["e", true, false, "Die Worte neben der Zahl kann die App nicht lesen – prüfe sie selbst."],
    ]);
  });
  it("Weg „1 + 1 = 0“, Ergebnis „ “, Soll 0", () => {
    expect(bewertet({
      zwischen: [
        { id: "z1", wert: 7.45, punkte: 1 },
      ],
      ergebnis: { id: "e", wert: 0, punkte: 1 },
    }, { zeilen: ["1 + 1 = 0"], ergebnis: " " })).toEqual([
      ["z1", false, true],
      ["e", false, true, "Das Ergebnisfeld ist leer. Trage dein Ergebnis dort ein."],
    ]);
  });
});

describe("Rechenweg: Pruefung der Frage", () => {
  it("fehlende Liste und Formel ohne ihren Schritt werden gemeldet, nichts wirft", () => {
    const aus: string[] = [];
    RECHENWEG.pruefe({ typ: "rechenweg", zwischen: 5, ergebnis: { id: "e", wert: 0, punkte: 1, folge: "z1*3" } }, (feld, ok) => { if (!ok) aus.push(feld); });
    expect(aus).toEqual(["zwischen (Liste)", "e.folge (nur fruehere Schritte)", "e.folge (z1*3 ergibt mit den Soll-Werten nichts, nicht 0)"]);
  });
});
