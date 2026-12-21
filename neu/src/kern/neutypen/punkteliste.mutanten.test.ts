import { describe, expect, it } from "vitest";
import { istHalbePunkte, pruefePunkteliste, PUNKTELISTE } from "./punkteliste.ts";

const kern = (id: string, punkte: unknown, ...begriffe: string[]) => ({ id, punkte, text: begriffe.join(" "), begriffe });
const befunde = (liste: unknown): string[] => {
  const aus: string[] = [];
  pruefePunkteliste(liste, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const vorschlaege = (liste: unknown, eingabe: unknown, muster: unknown = "") =>
  PUNKTELISTE.bewerte(liste, eingabe, muster).map((u) => u.vorschlag);

describe("punkteliste: Grenzen", () => {
  it("auch eine winzige Zahl ist kein halber Punkt", () => expect(istHalbePunkte(5e-10)).toBe(false));
  it("Kernpunkte mit 0 Punkten fallen weg", () => {
    expect(PUNKTELISTE.punkte({ punkte: [kern("a", 0, "Katze")] })).toEqual([]);
  });
  it("nennungen gilt nur als ganze Zahl ab 1", () => {
    const punkte = [kern("a", 1, "Katze"), kern("b", 1, "Hund")];
    expect(PUNKTELISTE.hoechstens({ punkte, nennungen: 1 }, ["x", "y"])).toBe(1);
    expect(PUNKTELISTE.hoechstens({ punkte, nennungen: 1.5 }, ["x"])).toBe(2);
    expect(PUNKTELISTE.maximum({ punkte, nennungen: 1.5 })).toBe(2);
  });
  it("mit nennungen zaehlen die punktstaerksten", () => {
    const liste = { punkte: [kern("a", 1, "Katze"), kern("b", 3, "Hund")], nennungen: 1 };
    expect(PUNKTELISTE.maximum(liste)).toBe(3);
    expect(PUNKTELISTE.loesung(liste)).toEqual(["Hund"]);
  });
});

describe("punkteliste: bewerte", () => {
  it("eine belegte Nennung wird nicht an einen zweiten Kernpunkt vergeben", () => {
    const liste = { punkte: [kern("a", 1, "Backup"), kern("b", 2, "Backup")], nennungen: 2 };
    expect(vorschlaege(liste, ["Backup", ""])).toEqual([false, true]);
  });
  it("ohne nennungen bleiben die Felder einer Liste getrennte Woerter", () => {
    const liste = { punkte: [kern("a", 1, "Spiegelung"), kern("b", 1, "Backup")] };
    expect(vorschlaege(liste, ["Spiegelung", "Backup"])).toEqual([true, true]);
  });
  it("Musterloesung und Kernpunkt-Texte bleiben fuer die Verneinung getrennt", () => {
    const liste = { punkte: [{ id: "a", punkte: 1, text: "kein Datenverlust", begriffe: ["Datenverlust"] }] };
    expect(vorschlaege(liste, "kein Datenverlust", "Es gibt")).toEqual([true]);
  });
});

describe("punkteliste: pruefe", () => {
  it("meldet leere und falsche ids", () => {
    const meldung = ["punkteliste.id (Text, eindeutig)"];
    expect(befunde({ punkte: [kern("", 1, "Katze")] })).toEqual(meldung);
    expect(befunde({ punkte: [{ ...kern("a", 1, "Katze"), id: 5 }] })).toEqual(meldung);
  });
  it("meldet gebrochene nennungen", () => {
    const meldung = ["punkteliste.nennungen (ganze Zahl ab 1, hoechstens die Zahl der Kernpunkte)"];
    expect(befunde({ punkte: [kern("a", 1, "Katze"), kern("b", 1, "Hund")], nennungen: 1.5 })).toEqual(meldung);
  });
});
