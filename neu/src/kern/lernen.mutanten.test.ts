/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `lernen.ts`
   Grundlage: Mutationslauf 13.12.2026 (184e9c1), 44 offene Mutanten. Luecken: der Umlauf (R5, `wiederkehr`),
   der Schwaechen-Faktor in `gewichteFrage` und die Filter in `statProGebiet`/`bereitschaft`.
   Alle Erwartungen sind aus den Regeln gerechnet; die Rechnung steht am Test.
   Aequivalent (nicht abgedeckt, Begruendung): `!(mittel > 0)` (bei mittel 0 ist r = NaN und nichts wird
   zugefuegt), `ohneDirekt`-Waechter `letzte === undefined` (Filtern auf undefined aendert nichts), `slice()`
   am Aufruf (nur gelesen), `gewichtFn && !deckReset` (bei Neumischen ist `gesehen` leer, ohne Gewicht r = 1),
   `wieder.length === 0` (gleiche Ziehung ueber beide Zweige), `teil ?? ""` (wie "beide"),
   `t.modul === "M09"` (kein M09-Thema steht in THEMA_GEBIET).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { bereitschaft, deckPick, gewichteFrage, statProGebiet } from "./lernen.ts";

/** Fester Zufall: liefert immer `x`. `pickGewichtet` nimmt den ersten, bei dem die Teilsumme x*Summe uebersteigt. */
const fest = (x: number) => () => x;
const gewichte = (g: Record<string, number>) => (id: string) => g[id];

describe("deckPick – Umlauf, Gewicht in der Runde", () => {
  it("eine ungesehene Frage steht EINMAL im Topf, mit vollem Gewicht", () => {
    /* a 4, b 1, c 1: Summe 6, x = 0,75 -> 4,5 liegt hinter a (4), also b. Stuende a zusaetzlich als Wiederkehr
       im Topf, kaeme bei x = 0,75 wieder a. */
    const z = deckPick(["a", "b", "c"], {}, ["x", "y"], null, fest(0.75), gewichte({ a: 4, b: 1, c: 1 }));
    expect(z.id).toBe("b");
  });

  it("eine gesehene Frage auf dem Mittelgewicht kommt erst in der naechsten Runde", () => {
    /* a 0 (ungesehen), b 2, c 1: Mittel 1, c hat genau r = 1 -> kein Ueberschuss. b ist noch gesperrt. */
    const z = deckPick(["a", "b", "c"], { b: true, c: true }, ["x", "b"], null, fest(0.9), gewichte({ a: 0, b: 2, c: 1 }));
    expect(z.id).toBe("a");
  });

  it("kleiner Pool: die Sperre ist hoechstens Kandidaten − 1", () => {
    /* n = 3, a: r = 2, round(49 / 2) = 25 -> gekappt auf 2. a liegt 3 Zuege zurueck -> wieder dabei.
       Topf b 1, c 1, a 4 (Ueberschuss 4 * (2 − 1)): x = 0,9 -> a. */
    const z = deckPick(["a", "b", "c"], { a: true }, ["a", "x", "y"], null, fest(0.9), gewichte({ a: 4, b: 1, c: 1 }));
    expect(z.id).toBe("a");
    expect(z.deckReset).toBe(false);
  });

  it.each<[string, string[], string]>([
    ["so lang wie die Sperre: die Frage war sicher lange genug weg", ["x", "y"], "a"],
    ["kuerzer als die Sperre: Abstand nicht messbar, gesperrt", ["y"], "c"],
  ])("Verlauf %s", (_name, verlauf, soll) => {
    const z = deckPick(["a", "b", "c"], { a: true }, verlauf, null, fest(0.9), gewichte({ a: 4, b: 1, c: 1 }));
    expect(z.id).toBe(soll);
  });

  /* a 9, b/c/d 1: Mittel 3, a: r = 3 -> Zusatzgewicht 9 * (3 − 1) = 18, Sperre min(3, 16) = 3.
     Topf b 1, c 1, d 1, a 18 (Summe 21). */
  it.each<[number, string]>([
    [0.1, "d"],   // 2,1 -> dritte Frage
    [0.3, "a"],   // 6,3 -> Wiederkehr
  ])("die Wiederkehr wiegt genau ihren Ueberschuss w·(r − 1), die Ungesehenen ihr Gewicht (x = %f)", (x, soll) => {
    const z = deckPick(["a", "b", "c", "d"], { a: true }, ["x", "y", "z"], null, fest(x), gewichte({ a: 9, b: 1, c: 1, d: 1 }));
    expect(z.id).toBe(soll);
  });

  it("ohne Verlauf ist kein Abstand messbar: die schwere gesehene Frage bleibt draussen", () => {
    const z = deckPick(["a", "b"], { a: true }, null, null, fest(0.9), gewichte({ a: 3, b: 1 }));
    expect(z.id).toBe("b");
  });

  it("zwei Kandidaten, Sperrfrist 0: trotzdem nie zweimal hintereinander", () => {
    expect(deckPick(["a", "b"], {}, ["a", "b"], 0, fest(0.9)).id).toBe("a");
  });
});

describe("gewichteFrage – Schwaeche je Thema", () => {
  const frage = { modul: "M01", thema: "Netzplan & Puffer" };
  const gewicht = (richtig: number, gesamt: number, an: boolean = true) =>
    gewichteFrage(frage, { adaptivAktiv: an, themaStat: () => ({ richtig, gesamt }) });

  /* Grundgewicht 2 (Relevanz aus). q = (richtig + 1) / (gesamt + 2), Faktor 1,5 − q. */
  it.each<[number, number, number]>([
    [0, 3, 2 * (1.5 - 1 / 5)],    // ab genau 3 Antworten, schwach -> schwerer
    [1, 3, 2 * (1.5 - 2 / 5)],
    [8, 8, 2 * (1.5 - 9 / 10)],   // stark -> leichter
    [0, 2, 2],                    // unter 3 Antworten noch kein Urteil
  ])("%i von %i richtig -> Gewicht %f", (richtig, gesamt, soll) => {
    expect(gewicht(richtig, gesamt)).toBeCloseTo(soll, 10);
  });

  it("vor dem Gate (adaptiv aus) zaehlt die Statistik nicht", () => {
    expect(gewicht(0, 3, false)).toBe(2);
  });

  it("adaptiv an, aber keine Statistik-Funktion: Grundgewicht", () => {
    expect(gewichteFrage(frage, { adaptivAktiv: true })).toBe(2);
  });
});

describe("Statistik je Gebiet und Bereitschaft – was zaehlt", () => {
  const eintrag = { richtig: 3, gesamt: 4 };

  it("statProGebiet: nur Schluessel „T:…“ zaehlen", () => {
    const g = statProGebiet({ "T:M01:Netzplan & Puffer": eintrag, "U:M01:Netzplan & Puffer": eintrag });
    expect(g).toEqual({ A5: { richtig: 3, gesamt: 4, themen: 1 } });
  });

  it("bereitschaft: nur Schluessel „T:…“ zaehlen", () => {
    const b = bereitschaft({ "T:M01:Netzplan & Puffer": eintrag, "U:M01:Netzplan & Puffer": eintrag });
    expect(b.gesamt).toMatchObject({ score: 75, themen: 1, antworten: 4 });
  });

  it("bereitschaft: ein Thema mit Gewicht 0 zaehlt im Teil nicht, auch nicht bei Themen und Antworten", () => {
    const s = { "T:M01:Netzplan & Puffer": eintrag, "T:M01:SMART-Ziele": { richtig: 0, gesamt: 10 } };
    const b = bereitschaft(s, (_m, thema) => (thema === "SMART-Ziele" ? 0 : 3));
    expect(b.gesamt).toMatchObject({ score: 75, themen: 1, antworten: 4 });
    expect(Object.keys(b.gebiete)).toEqual(["A5"]);
  });
});
