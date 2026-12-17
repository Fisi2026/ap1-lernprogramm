/* 17.12.2026 (BUILD_LOG 426, offen): `folge` mit `min(…)`/`max(…)` – Deckelung wie bei der Konventionalstrafe
   (M07-104/987/988). Vorher rot gemessen: `min` war eine unbekannte Variable, `folge` ergab nichts. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { neuUrteile } from "./register.ts";
import type { ElementUrteil } from "./vertrag.ts";

/* Wie M07-104: Strafe 480, Deckel 1000, faellig der kleinere Betrag. */
const STRAFE = {
  typ: "rechenweg", einheit: "€",
  zwischen: [{ id: "strafe", wert: 480, punkte: 1 }, { id: "deckel", wert: 1000, punkte: 1 }],
  ergebnis: { id: "e", wert: 480, punkte: 1, folge: "min(strafe, deckel)" },
};
const u = (f: Record<string, unknown>, zeilen: string[], ergebnis: string): Record<string, ElementUrteil> =>
  Object.fromEntries(neuUrteile(f, { werte: { zeilen, ergebnis } }).map((x) => [x.id, x]));
const befunde = (f: Record<string, unknown>): string[] => { const a: string[] = []; RECHENWEG.pruefe(f, (k, ok) => { if (!ok) a.push(k); }); return a; };

describe("rechenweg: folge mit min/max", () => {
  it("pruefe nimmt min(strafe, deckel) an: Funktionsname ist kein Schritt, Soll-Wert stimmt", () => {
    expect(befunde(STRAFE)).toEqual([]);
    expect(befunde({ ...STRAFE, ergebnis: { id: "e", wert: 1000, punkte: 1, folge: "max(strafe, deckel)" } })).toEqual([]);
  });
  it("Folgefehler: falsche Strafe unter dem Deckel, richtig weitergerechnet, gibt den Ergebnispunkt", () => {
    const r = u(STRAFE, ["20.000 · 0,3 % · 7 = 420", "20.000 · 5 % = 1.000"], "420");
    expect(r.strafe?.vorschlag).toBe(false);
    expect(r.e?.vorschlag).toBe(true);
    expect(r.e?.grund).toMatch(/Folgefehler/);
  });
  it("Folgefehler: falsche Strafe UEBER dem Deckel – nur der Deckel zaehlt, nicht die falsche Strafe", () => {
    const zeilen = ["20.000 · 3 % · 8 = 4.800", "20.000 · 5 % = 1.000"];
    expect(u(STRAFE, zeilen, "1.000").e?.vorschlag).toBe(true);
    expect(u(STRAFE, zeilen, "4.800").e?.vorschlag).toBe(false);
  });
  it("Folgefehler aus dem falschen Deckel (wie M07-988)", () => {
    const f = { ...STRAFE, zwischen: [{ id: "strafe", wert: 3360, punkte: 1 }, { id: "deckel", wert: 3000, punkte: 1 }],
      ergebnis: { id: "e", wert: 3000, punkte: 1, folge: "min(strafe, deckel)" } };
    const r = u(f, ["60.000 · 0,4 % · 14 = 3.360", "60.000 · 4 % = 2.400"], "2.400");
    expect(r.deckel?.vorschlag).toBe(false);
    expect(r.e?.vorschlag).toBe(true);
  });
  it("verschachtelt und mit Rechnung in den Argumenten", () => {
    const f = { ...STRAFE, ergebnis: { id: "e", wert: 480, punkte: 1, folge: "min(max(strafe, 0), deckel * (1 + 0))" } };
    expect(befunde(f)).toEqual([]);
  });
  it("Fehlerfaelle: leeres min, unbekannte Funktion, unbekannter Name, Schritt ohne Vorgaenger – pruefe meldet", () => {
    for (const folge of ["min()", "abs(strafe)", "min(strafe, x)", "min(strafe, deckel", "(strafe, deckel)", "min(strafe deckel)"]) {
      expect(befunde({ ...STRAFE, ergebnis: { id: "e", wert: 480, punkte: 1, folge } }), folge).not.toEqual([]);
    }
    /* `deckel` steht NACH `strafe`: eine folge am ersten Schritt darf nicht darauf rechnen. */
    expect(befunde({ ...STRAFE, zwischen: [{ id: "strafe", wert: 480, punkte: 1, folge: "min(deckel, 480)" }, { id: "deckel", wert: 1000, punkte: 1 }] }))
      .not.toEqual([]);
  });
  it("kaputte folge gibt keinen Punkt fuer einen falschen Wert", () => {
    const f = { ...STRAFE, ergebnis: { id: "e", wert: 480, punkte: 1, folge: "min()" } };
    expect(u(f, ["20.000 · 0,3 % · 7 = 420", "1.000"], "420").e?.vorschlag).toBe(false);
  });
});
