/* T3: Funde der Gegenpruefung (pruefer 16.12.2026) – erst rot gemessen, dann behoben. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import { neuUrteile } from "./register.ts";
import type { ElementUrteil } from "./vertrag.ts";

const FRAGE = {
  typ: "rechenweg", einheit: "€",
  zwischen: [{ id: "z1", name: "Schulung", wert: 1800, punkte: 1 }, { id: "z2", wert: 5400, punkte: 1, folge: "z1*3" }],
  ergebnis: { id: "e", wert: 10800, punkte: 2, folge: "3600+z2+1800" },
  wege: [{ z2: "z1", e: 7200 }],
};
const u = (f: Record<string, unknown>, zeilen: string[], ergebnis = ""): Record<string, ElementUrteil> =>
  Object.fromEntries(neuUrteile(f, { werte: { zeilen, ergebnis } }).map((x) => [x.id, x]));
const kurz = (x: ElementUrteil | undefined) => [x?.vorschlag, x?.sicher];
const befunde = (f: Record<string, unknown>): string[] => { const a: string[] = []; RECHENWEG.pruefe(f, (k, ok) => { if (!ok) a.push(k); }); return a; };

describe("rechenweg: Funde der Gegenpruefung", () => {
  it("1: „x“ vor einem Namen und „/ Wort“ werden nicht als Einheit geschluckt", () => {
    expect(kurz(u(FRAGE, ["1.800", "3 x Kurskosten = 5.400"]).z2)).toEqual([true, false]);
    expect(kurz(u({ ...FRAGE, wege: undefined }, ["5.400 € / Standorte = 1.800"]).z1)).toEqual([true, false]);
  });
  it("2: eine Rechnung links vom „=“ ist keine Benennung", () => {
    expect(kurz(u(FRAGE, ["Schulung = 2.000", "Schulung x 3 = 5.400"]).z2)).toEqual([false, true]);
    expect(kurz(u({ ...FRAGE, wege: undefined }, ["Miete - 200 = 1.800"]).z1)).toEqual([true, false]);
  });
  it("3: eine zweite Zeile mit dem Wert eines getroffenen Schritts ist kein weiterer Rechenschritt", () => {
    expect(neuUrteile(FRAGE, { werte: { zeilen: ["1.800", "6 · 300 = 1.800"], ergebnis: "" } }).every((x) => x.sicher)).toBe(true);
  });
  it("4: eine Einheit hinter der Zahl wird kein Name", () => {
    const f = { typ: "rechenweg", einheit: "€", zwischen: [{ id: "h", wert: 24, punkte: 1 }, { id: "n", wert: 1440, punkte: 1, folge: "h*60" }],
      ergebnis: { id: "b", wert: 1713.6, punkte: 1, folge: "n*1.19" } };
    expect(kurz(u(f, ["3 · 8 = 24 Stunden", "24 Stunden · 60 € = 1.440 €"]).n)).toEqual([true, true]);
    expect(kurz(u(f, ["1.440 Euro", "1.440 Euro + 19 % = 1.713,60 Euro"], "1.713,60").b)).toEqual([true, true]);
  });
  it("8 (B1): Einheitenwoerter A, V, TiB, Bit, Byte hinter dem Zeilenwert werden kein Name", () => {
    const t = { typ: "rechenweg", zwischen: [{ id: "a", wert: 6, punkte: 1 }, { id: "b", wert: 14, punkte: 1 }], ergebnis: { id: "e", wert: 20, punkte: 1 } };
    const r = u(t, ["2 · 3 TiB = 6 TiB", "7 · 2 TiB = 14 TiB"], "20");
    expect(kurz(r.a)).toEqual([true, true]);
    expect(kurz(r.b)).toEqual([true, true]);
    const p = { typ: "rechenweg", zwischen: [{ id: "p", wert: 12, punkte: 1 }, { id: "i", wert: 2.4, punkte: 1 }], ergebnis: { id: "e", wert: 2.4, punkte: 1 } };
    const q = u(p, ["24 V · 0,5 A = 12 W", "12 W / 5 V = 2,4 A"], "2,4");
    expect(kurz(q.p)).toEqual([true, true]);
    expect(kurz(q.i)).toEqual([true, true]);
  });
  it("8b (B1): ein echter Name hinter der Zahl bleibt ein Name", () => {
    expect(kurz(u(FRAGE, ["1.800 € Schulung", "Schulung · 3 = 5.400"]).z2)).toEqual([true, true]);
  });
  it("5: pruefe meldet eine folge auf sich selbst oder im Kreis", () => {
    expect(befunde({ ...FRAGE, wege: undefined, zwischen: [{ id: "z1", wert: 1800, punkte: 1 }, { id: "z2", wert: 5400, punkte: 1, folge: "z2*1" }] })).not.toEqual([]);
    expect(befunde({ ...FRAGE, wege: undefined, zwischen: [{ id: "z1", wert: 1800, punkte: 1, folge: "z2/3" }, { id: "z2", wert: 5400, punkte: 1, folge: "z1*3" }] })).not.toEqual([]);
  });
  it("6/7: viele Zeilen kosten keine Folgefehler-Punkte und bleiben schnell", () => {
    const f = { typ: "rechenweg", zwischen: [{ id: "a", wert: 10, punkte: 1 }, { id: "b", wert: 20, punkte: 1, folge: "a*2" },
      { id: "c", wert: 40, punkte: 1, folge: "b*2" }, { id: "d", wert: 80, punkte: 1, folge: "c*2" }], ergebnis: { id: "e", wert: 160, punkte: 1, folge: "d*2" } };
    const zeilen = ["11", "22", "44", "88", ...Array.from({ length: 30 }, (_x, i) => String(1000 + i))];
    const t = performance.now();
    const x = u(f, zeilen, "176");
    expect(Object.values(x).filter((y) => y.vorschlag).length).toBe(4);
    /* Grenze gegen exponentielles Wachstum, nicht gegen Rechnerlast: im parallelen Lauf gemessen 662 ms (16.12.2026).
       Unter Strykers Instrumentierung (Nachtlauf mutation.yml) gemessen 6427–6541 ms – der Probelauf brach am 16./18./19.12.2026
       daran ab; dort gilt darum 30 s (Nutzer-Entscheid 19.12.2026), ohne Stryker bleiben 5 s. */
    expect(performance.now() - t).toBeLessThan("__stryker__" in globalThis ? 30000 : 5000);
  });
  it("9: Vorzeichen mit Leerzeichen bleibt", () => {
    const f = { typ: "rechenweg", zwischen: [], ergebnis: { id: "e", wert: -200, punkte: 1 } };
    expect(befunde(f)).toEqual([]);
    const g = { typ: "rechenweg", zwischen: [{ id: "s", wert: -200, punkte: 1 }], ergebnis: { id: "e", wert: 0, punkte: 1 } };
    expect(kurz(u(g, ["Saldo = - 200"]).s)).toEqual([true, true]);
  });
});
