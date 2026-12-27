/* N9 (26.12.2026): Tests gegen ueberlebende Stryker-Mutanten in `abktraining.ts` – Auswahlgrenze, Gewicht,
   Tippfehler-Toleranz. Mit eigenen kleinen Eintraegen, damit die Grenzen genau getroffen werden. */
import { describe, expect, it } from "vitest";
import { abkGewicht, abkRunde, auswahlZu, bucheAbk, pruefeLangform } from "./abktraining";
import { leererStand } from "./stand";

const e = (kurz: string) => ({ kurz, lang: "Langform", def: "Erklärung ohne Nennung.", kat: "K" });
const urteil = (lang: string, eingabe: string) => pruefeLangform({ lang }, eingabe);

describe("Auswahl braucht drei falsche Antworten", () => {
  it("nur zwei falsche: keine Auswahl", () => {
    const liste = [e("QQA"), e("QQB"), e("QQC")];
    expect(auswahlZu(liste, liste[0]!)).toBeNull();
  });
  it("genau drei falsche: vier Antworten", () => {
    const liste = [e("QQA"), e("QQB"), e("QQC"), e("QQD")];
    expect(auswahlZu(liste, liste[0]!)?.sort()).toEqual(["QQA", "QQB", "QQC", "QQD"]);
  });
});

describe("Gewicht und Buchung", () => {
  it("die Buchung liegt in der Zeile ABK:<Kürzel>", () => {
    expect(Object.keys(bucheAbk(leererStand(), "QQA", true, 1_800_000_000_000).statistik)).toEqual(["ABK:QQA"]);
  });
  it("geglättete Trefferquote: 1 + 3 * Fehleranteil", () => {
    const st = { statistik: { "ABK:A": { richtig: 0, gesamt: 8 }, "ABK:B": { richtig: 8, gesamt: 8 } } };
    expect(abkGewicht(st, "A")).toBeCloseTo(3.7);
    expect(abkGewicht(st, "B")).toBeCloseTo(1.3);
  });
  it("die Runde zieht nach Gewicht: oft Falsches zuerst", () => {
    const st = { statistik: { "ABK:QQA": { richtig: 1000, gesamt: 1000 }, "ABK:QQB": { richtig: 0, gesamt: 1000 } } };
    const runde = abkRunde(st, [e("QQA"), e("QQB")], () => 0.4, 1);
    expect(runde.map((x) => x.eintrag.kurz)).toEqual(["QQB"]);
  });
});

describe("Tippfehler in der Langform", () => {
  it("Überzählige Zeichen am Ende zählen alle mit", () => {
    expect(urteil("Netzwerk", "Netzwerkx")).toBe("richtig");
    expect(urteil("Netzwerk", "Netzwerkxy")).toBe("unklar");
  });
  it("unter fünf Zeichen kein Fehler erlaubt, ab fünf einer", () => {
    expect(urteil("Netz", "Nets")).toBe("unklar");
    expect(urteil("Daten", "Datem")).toBe("richtig");
  });
  it("unter zehn Zeichen nur ein Fehler, ab zehn zwei", () => {
    expect(urteil("Netzwerk", "Netzwarg")).toBe("unklar");
    expect(urteil("Verwaltung", "Verwaldunk")).toBe("richtig");
  });
  it("ein zusammengesetztes Wort darf getrennt geschrieben werden", () => {
    expect(urteil("Datenbankmanagementsystem", "Datenbank Management System")).toBe("richtig");
  });
});
