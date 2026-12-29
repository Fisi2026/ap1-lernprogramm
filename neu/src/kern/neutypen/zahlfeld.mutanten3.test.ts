/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/zahlfeld.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { betragLesbar, einzigeZahl } from "./zahlfeld.ts";

describe("Zahlenfeld: was die App dem Lerner als seine Zahl vorschlägt", () => {
  it.each<[string, string]>([
    ["18 Proznet", "verschriebene Prozent sind im €-Feld keine Euro"],
    ["18 € +", "hinter dem Betrag geht die Rechnung noch weiter"],
    ["18 € *", "ebenso beim Malzeichen"],
  ])("„%s“ im €-Feld: kein Vorschlag, denn %s", (ein) => {
    expect(einzigeZahl(ein, "€")).toBe(ein);
  });
  it("ein Dreher in der eigenen Einheit bleibt erlaubt", () => {
    expect(einzigeZahl("18 Eruo", "€")).toBe("18");
    expect(einzigeZahl("18 Proznet", "%")).toBe("18");
  });
  it("„T€“ heißt tausend Euro, auch ohne Leerzeichen und mit Tausenderpunkt", () => {
    expect(betragLesbar("14T€")).toBe("14000 €");
    expect(betragLesbar("1.200 T€")).toBe("1200000 €");
  });
});
