/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `pruefung.ts`
   Jeder Fall haelt eine Regel der Pruefungssimulation fest: Punkte/Zeit je Frage, welche Fragen in die
   AP1 duerfen, das Wiederholungs-Gedaechtnis (70 %), Aufgabenpunkte und die Zaehlung je Modul.
   Bewusst nicht abgedeckt (aequivalent): `aufgabeVon` Zeile „M05/M06/M07 → 3“ (der Rueckfall ist ebenfalls 3),
   `alsSimFrage` (`simBewertbar` wirft jeden Nicht-Text-`typ` ohnehin heraus), die vier leeren Bloecke in
   `baueAP1Pruefung` (jeder wird ueberschrieben) und die Mindestzahl je Block (`soll` ist schon >= 3).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import {
  aufgabenPunkte, baueAP1Pruefung, fallFuerSim, metaFuer, simBewertbar, simErgebnis, type SimFrage,
} from "./pruefung.ts";

const mc = (id: string, modul = "M01"): SimFrage => ({ id, modul, typ: "mc" });
const rng = (): number => 0;

describe("metaFuer – nur Zahlen ueberschreiben die Typ-Vorgabe", () => {
  it("Text in sek/punkte (kaputte Daten) wird nicht uebernommen", () => {
    expect(metaFuer({ id: "a", typ: "mc", sek: "90", punkte: "5" })).toEqual({ sek: 60, punkte: 1 });
  });
});

describe("simBewertbar – bei `bild` entscheidet der unterTyp", () => {
  it.each([
    ["bild ohne unterTyp zaehlt als mc", undefined, true],
    ["bild mit Mehrfachauswahl darf in die Simulation", "mehrfach", true],
    ["bild mit Hotspot darf nicht in die Simulation", "hotspot", false],
  ])("%s", (_name, unterTyp, soll) => {
    expect(simBewertbar({ id: "b", typ: "bild", unterTyp })).toBe(soll);
  });
});

describe("fallFuerSim", () => {
  it("eine Teilaufgabe mit kaputtem Typ faellt heraus, die uebrigen bleiben", () => {
    const fall = fallFuerSim([{ id: "F1", modul: "M01", teilaufgaben: [{ typ: 5 }, { typ: "mc" }] }], {}, rng);
    expect(fall?.teile.map((t) => t.id)).toEqual(["F1-t1"]);
  });
});

describe("baueAP1Pruefung – Auswahl", () => {
  it.each(["M08", "M09"])("Fragen aus %s kommen nie in die AP1-Pruefung", (modul) => {
    const erg = baueAP1Pruefung({ pool: [mc("gut"), mc("fremd", modul)], rng });
    expect(erg.fragen.map((f) => f.id)).toEqual(["gut"]);
  });
});

describe("baueAP1Pruefung – Wiederholungs-Gedaechtnis", () => {
  const pool = Array.from({ length: 10 }, (_v, i) => mc("q" + i));
  /* anzahl 16 → Aufgabe 1 bekommt 4 Fragen, die anderen Aufgaben haben keinen Bestand. */
  it.each([
    ["genau 70 % verbraucht: das Gedaechtnis bleibt", ["alt1", "alt2", "alt3"], 7],
    ["mehr als 70 % verbraucht: es faengt mit diesem Lauf neu an", ["alt1", "alt2", "alt3", "alt4"], 4],
  ])("%s", (_name, benutzt, laenge) => {
    const erg = baueAP1Pruefung({ pool, benutzt, anzahl: 16, rng });
    expect(erg.fragen).toHaveLength(4);
    expect(erg.benutzt).toHaveLength(laenge);
  });
});

describe("aufgabenPunkte – Teilpunkte nur als Zahl zwischen 0 und 1", () => {
  it("Text, Unendlich und fehlender Wert zaehlen als 0", () => {
    const fragen = [mc("a"), mc("b"), mc("c"), mc("d")];
    const je = aufgabenPunkte(fragen, ["1", Infinity, undefined, 1]);
    expect(je).toEqual([{ aufgabe: 0, richtig: 1, gesamt: 4, maxPunkte: 25, punkte: 6.3, quote: 25 }]);
  });
});

describe("aufgabenPunkte – Punkte je Aufgabe", () => {
  const fragen = [mc("a", "M01"), { id: "b", modul: "M04", thema: "UML" }, mc("c", "M03"), mc("d", "M05")];
  const teil = [1, 1, 1, 1];
  it.each([
    ["ohne Vorgabe gelten 25/25/26/24", undefined, [25, 25, 26, 24]],
    ["eine Vorgabe mit falscher Laenge wird verworfen", [10, 20], [25, 25, 26, 24]],
    ["eine vollstaendige Vorgabe gilt", [30, 20, 30, 20], [30, 20, 30, 20]],
  ])("%s", (_name, punkte, soll) => {
    expect(aufgabenPunkte(fragen, teil, punkte).map((a) => a.maxPunkte)).toEqual(soll);
  });
});

describe("simErgebnis – Fragen je Modul", () => {
  it("`richtig` zaehlt nur volle Anteile, `gesamt` jede Frage", () => {
    const erg = simErgebnis([mc("a"), mc("b"), mc("c", "M03")], [1, 0.5, 0]);
    expect(erg.proModul).toEqual({ M01: { richtig: 1, gesamt: 2 }, M03: { richtig: 0, gesamt: 1 } });
  });
});
