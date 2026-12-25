/* U2: jedes AP1-Thema fuehrt zu einem Abschnitt der Kurzseiten, den es gibt. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { KURZSEITEN } from "@/schirme/kurzmodul";
import { findeZiel } from "./kurzseiten";
import { KURZ_ZU_THEMA, kurzZiel, NUR_SEITE } from "./kurzziel";

const THEMEN = [...new Set(FRAGEN.filter((f) => f.pruefungsteil !== "AP2" && f.modul !== "M09").map((f) => `${f.modul}|${f.thema}`))];
const ziel = (key: string) => { const i = key.indexOf("|"); return kurzZiel(key.slice(0, i), key.slice(i + 1)); };

describe("U2: vom Thema zur Kurzseite", () => {
  it("jedes Thema der Simulation hat einen Abschnitt oder steht in NUR_SEITE", () => {
    expect(THEMEN.length).toBeGreaterThan(50);
    expect(THEMEN.filter((k) => !KURZ_ZU_THEMA[k] && !NUR_SEITE.has(k))).toEqual([]);
  });
  it("jedes Ziel gibt es, und kein Eintrag nennt ein verschwundenes Thema", () => {
    expect(Object.keys(KURZ_ZU_THEMA).filter((k) => !findeZiel(KURZSEITEN, ziel(k) ?? "").da)).toEqual([]);
    expect([...Object.keys(KURZ_ZU_THEMA), ...NUR_SEITE].filter((k) => !THEMEN.includes(k))).toEqual([]);
  });
  it("jede Fallaufgabe fuehrt mindestens zur Seite ihres Moduls; ein fremdes Modul nirgendwohin", () => {
    expect(FAELLE.filter((f) => !findeZiel(KURZSEITEN, kurzZiel(f.modul, f.thema) ?? "").da)).toEqual([]);
    expect(kurzZiel("M09", "x")).toBeNull();
  });
});
