/* ============================================================================
   P8 (28.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `neutypen/punkteliste.ts`
   Grundlage: Mutationslauf 52020908800 (93,50 %), Liste der Ueberlebenden aus Paket P7 (nicht im Repo).
   Geprueft wird nur, was der Lerner merkt; jeder Test war gegen die von Hand geaenderte Programmzeile rot.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { PUNKTELISTE } from "./punkteliste.ts";

const punkt = (id: string, text: string, punkte: number, begriff: string, paar?: string) =>
  ({ id, text, punkte, begriffe: [begriff], ...(paar === undefined ? {} : { paar }) });
const vorschlaege = (liste: unknown, eingabe: unknown) => PUNKTELISTE.bewerte(liste, eingabe, "").map((u) => u.vorschlag);

describe("Punkteliste: eine Nennung zaehlt nur einmal, egal in welchem Feld sie steht", () => {
  it("zwei Kernpunkte in Feld 2, Feld 1 daneben: nur der staerkere bekommt Punkte", () => {
    const liste = { nennungen: 2, punkte: [punkt("p1", "Schutz vor Ausfall", 2, "Ausfall"), punkt("p2", "Lesen geht schneller", 1, "schneller")] };
    expect(vorschlaege(liste, ["Das Gehäuse ist bunt", "schützt bei Ausfall und liest schneller"])).toEqual([true, false]);
  });
  it("zwei Paare aus Ursache und Maßnahme in Feld 2: nur ein Paar bekommt Punkte", () => {
    const liste = { nennungen: 2, punkte: [
      punkt("u1", "Hitze", 1, "Hitze", "a"), punkt("m1", "Lüfter reinigen", 1, "Lüfter", "a"),
      punkt("u2", "Staub", 1, "Staub", "b"), punkt("m2", "Filter einbauen", 1, "Filter", "b"),
    ] };
    const [u1, m1, u2, m2] = vorschlaege(liste, ["Das Gehäuse ist bunt", "Hitze: den Lüfter reinigen; Staub: einen Filter einbauen"]);
    expect([u1 === m1, u2 === m2, u1 !== u2]).toEqual([true, true, true]);   // welches der gleich starken Paare, ist gleich
  });
});

describe("Punkteliste: was der Lerner liest", () => {
  it("die Musterantwort eines Paars nennt Ursache und Maßnahme mit Abstand", () => {
    const liste = { nennungen: 1, punkte: [punkt("u", "Hitze:", 1, "Hitze", "a"), punkt("m", "Lüfter reinigen", 1, "Lüfter", "a")] };
    expect(PUNKTELISTE.loesung(liste)).toEqual(["Hitze: Lüfter reinigen"]);
  });
  it("die Fundstelle wird auch gezeigt, wenn der Text auf „usw.“ endet", () => {
    const liste = { punkte: [punkt("p", "Schutz vor Ausfall", 1, "Ausfall")] };
    const [u] = PUNKTELISTE.bewerte(liste, "Das Gehäuse ist bunt. Die Daten überstehen den Ausfall einer Platte usw.", "");
    expect(u?.grund).toBe("gefunden in: „Die Daten überstehen den Ausfall einer Platte usw.“");
  });
});
