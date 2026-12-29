/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/rechenweg.ts` UND `neutypen/rechenweg_zeile.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { lage, liesZeilen } from "./rechenweg_zeile.ts";

const urteile = (frage: Record<string, unknown>, zeilen: string[], ergebnis: string) =>
  Object.fromEntries(RECHENWEG.bewerte({ typ: "rechenweg", ...frage }, { zeilen, ergebnis }).map((u) => [u.id, u.vorschlag]));

describe("Rechenweg: Folgefehler mit Ergebnis 0", () => {
  const puffer = { zwischen: [{ id: "saz", wert: 8, punkte: 1 }], ergebnis: { id: "e", wert: 3, punkte: 1, folge: "saz - 5" } };
  it("wer mit dem falschen SAZ 5 weiterrechnet, bekommt den Punkt für den Puffer 0", () => {
    expect(urteile(puffer, ["2 + 3 = 5"], "0")).toEqual({ saz: false, e: true });
  });
  it("eine 0 ohne passende Rechnung bekommt keinen", () => {
    expect(urteile(puffer, ["2 + 4 = 6"], "0")).toEqual({ saz: false, e: false });
  });
  it("eine 0 statt eines winzigen Folgewerts auch nicht: 2 / 3.600 ist nicht 0", () => {
    const f = { zwischen: [{ id: "s", wert: 7200, punkte: 1 }], ergebnis: { id: "e", wert: 2, punkte: 1, folge: "s / 3600" } };
    expect(urteile(f, ["1 + 1 = 2"], "0")).toEqual({ s: false, e: false });
  });
});

describe("Rechenweg: eine Zeile lesen", () => {
  it("ein Strichpunkt am Ende stört nicht", () => {
    const [z] = liesZeilen(["3 · 4 = 12; 12 · 2 = 24;"]);
    expect([lage(z!, 0.01).art, z!.wert]).toEqual(["ok", 24]);
  });
  it("„20 = (20 · 3) = 60“ ist ein Rechenfehler, keine Kette", () => {
    expect(lage(liesZeilen(["20 = (20 · 3) = 60"])[0]!, 0.01).art).toBe("abweichend");
  });
});
