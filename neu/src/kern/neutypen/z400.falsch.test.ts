/* Z400 (23.12.2026): Nichts sicher Falsches darf voll zaehlen – Rundung und Null im Rechenweg, Verneinung im Textfeld. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { gradeLueckeTolerant, gradeRechenassistent } from "../bewertung.ts";
import { FELDER } from "./felder.ts";
import { neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { zahlText } from "./rechenweg_zeile.ts";

interface Schritt { id: string; wert: number; toleranz?: number; punkte: number }
const WEGE = FRAGEN.filter((f) => f.typ === "rechenweg") as unknown as Array<Record<string, unknown> & { id: string; ergebnis: Schritt }>;
const nach = (id: string) => WEGE.find((f) => f.id === id)!;
const punkte = (f: Record<string, unknown>, ergebnis: string) => {
  const { zeilen } = (neuLoesung(f) as { werte: { zeilen: string[] } }).werte;
  return neuUrteile(f, { werte: { zeilen, ergebnis } }).reduce((n, u) => n + (u.vorschlag ? u.punkte : 0), 0) / neuMaximum(f);
};

describe("Rechenweg: das Ergebnis", () => {
  it.each(["M03-928", "M03-947", "M03-948"])("%s: 0 ist kein Folgefehler", (id) => {
    for (const e of ["0", "0,00", "0,01"]) expect(punkte(nach(id), e), e).toBeLessThan(1);
  });
  it.each([["M03-917", "7,1"], ["M03-917", "7,3"], ["M03-983", "1,1"], ["M07-982", "129,5"], ["M02-984", "58,49"]])("%s: %s ist falsch gerundet", (id, e) => {
    expect(punkte(nach(id), e)).toBeLessThan(1);
  });
  it.each([["M03-983", "1,18"], ["M03-997", "336,384"], ["M01-008", "8,333"], ["M03-948", "5.587,94"], ["M02-986", "24,48"], ["M03-921", "566,36"]])("%s: %s (genauer oder mit gerundetem Zwischenwert) zaehlt weiter", (id, e) => {
    expect(punkte(nach(id), e)).toBe(1);
  });
  /* M02-986: mit dem verlangten gerundeten Zinssatz 2,04 % kommt 24,48 statt 24,49 heraus. M03-921: Kosten je Jahr auf Cent gerundet, mal 4 = 566,36. */
  it("poolweit: eine Einheit der letzten Stelle daneben zaehlt nirgends voll", () => {
    const voll = WEGE.flatMap((f) => {
      const stellen = (String(f.ergebnis.wert).split(".")[1] ?? "").length, s = 10 ** -stellen;
      return [f.ergebnis.wert + s, f.ergebnis.wert - s].filter((x) => punkte(f, zahlText(x)) === 1).map(() => f.id);
    });
    expect([...new Set(voll)]).toEqual(["M02-986", "M03-921"]);
  });
});

describe("Textfeld: Verneinung", () => {
  const feld = (muster: string, begriffe: unknown) => ({ typ: "felder", spalten: ["A"], zeilen: [[{ id: "t", art: "text", punkte: 1, begriffe, muster }]] });
  const v = (f: Record<string, unknown>, t: string) => FELDER.bewerte(f, { t })[0]!.vorschlag;
  const USV = feld("USV einsetzen", [["USV", "Notstrom"]]);
  it.each(["USV einsetzen nicht", "nicht USV einsetzen", "nie USV einsetzen", "USV einsetzen nie.", "keine USV einsetzen", "USV niemals"])("„%s“ bekommt keinen Vorschlag", (t) => {
    expect(v(USV, t)).toBe(false);
  });
  it.each(["USV einsetzen", "USV, damit der Server nicht ausfällt", "nicht nur Backup, sondern auch USV", "Eine USV, dann geht der Server nicht aus", "Kein Stromausfall dank USV", "Keine Ausfälle durch eine USV"])("„%s“ bleibt ein Vorschlag", (t) => {
    expect(v(USV, t)).toBe(true);
  });
  it("Verneinung in der Musterantwort bleibt erlaubt", () => {
    expect(v(feld("nicht änderbar", [["nicht änderbar", "änderbar"]]), "nicht änderbar")).toBe(true);
  });
});

it("Rechenassistent: ein verneinter Wert zaehlt nicht, Worte hinter der Zahl schon", () => {
  const g = (t: string) => gradeRechenassistent({ schritte: [{ wert: 13, einheit: "Tage" }] }, [t]);
  expect(["13 nicht", "13 falsch", "13 Nie."].map(g)).toEqual([false, false, false]);
  expect(["13", "13 Tage", "13 Tage."].map(g)).toEqual([true, true, true]);
});

it("Lücke: „nie Analyse“ ist kein Tippfehler von „die Analyse“", () => {
  const g = (t: string) => gradeLueckeTolerant(["Aufgabenanalyse", "die Aufgabenanalyse"], t);
  expect(["nie Aufgabenanalyse", "die Aufgabenanalyse", "die Aufgabenanalise"].map(g)).toEqual([false, true, true]);
});
