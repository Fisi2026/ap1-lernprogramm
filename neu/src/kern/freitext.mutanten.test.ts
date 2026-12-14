/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `freitext.ts`
   Regeln: Verneinung („kein …“) hebt einen Treffer auf, auch bei Tippfehlern – ausser die Musterloesung
   nennt den Pflichtbegriff selbst NUR verneint (Zugprobe P3-Rest, M08-325-Klasse).
   Bewusst nicht abgedeckt (aequivalent): die doppelten Leer-Waechter, die Stem-/Wortlaengen-Grenzen
   (ab TIPP_MINLAENGE immer erfuellt) und die Schwellen 0.65/0.35 (mit hoechstens 14 Kernbegriffen nie genau).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { gradeTeilpunkte } from "./freitext.ts";

const pflicht = (antwort: string, begriff: string, musterloesung?: string): number =>
  gradeTeilpunkte(antwort, { schluesselbegriffe: { pflicht: [begriff] }, musterloesung }).pflichtTreffer;

describe("gradeTeilpunkte – Tippfehler und Verneinung", () => {
  it.each([
    ["ohne Verneinung zaehlt der Tippfehler", "das ist die ufgabenanalyse", 1],
    ["verneint zaehlt auch der Tippfehler nicht", "das ist keine ufgabenanalyse", 0],
  ])("%s", (_name, antwort, soll) => {
    expect(pflicht(antwort, "Aufgabenanalyse")).toBe(soll);
  });
});

describe("gradeTeilpunkte – Verneinung aus der Musterloesung", () => {
  it.each([
    ["Muster verneint den Begriff: die verneinte Antwort ist richtig",
      "Hoffmann ist kein Istkaufmann", "Istkaufmann", "Hoffmann ist kein Istkaufmann.", 1],
    ["Muster verneint ein kurzes letztes Wort: ebenso",
      "Er nutzt keinen Hub", "Hub", "Er nutzt keinen Hub.", 1],
    ["Muster bejaht den Begriff: die verneinte Antwort zaehlt nicht",
      "Hoffmann ist kein Istkaufmann", "Istkaufmann", "Hoffmann ist Istkaufmann.", 0],
    ["Muster nennt den Begriff bejaht UND verneint: die verneinte Antwort zaehlt nicht",
      "ich nehme keinen Hub", "Hub", "Hub: teilt die Bandbreite. Ein Switch ist kein Hub.", 0],
  ])("%s", (_name, antwort, begriff, muster, soll) => {
    expect(pflicht(antwort, begriff, muster)).toBe(soll);
  });
});
