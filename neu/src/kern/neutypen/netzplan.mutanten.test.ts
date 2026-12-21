import { describe, expect, it } from "vitest";
import { NETZPLAN } from "./netzplan.ts";

type F = Record<string, unknown>;
const v = (id: string, dauer: number, ...vorgaenger: string[]) => ({ id, dauer, vorgaenger });
/* A(3) → B(2), C(4) → D(1). Dauer 8, kritisch A, C, D. */
const VORGAENGE = [v("A", 3), v("B", 2, "A"), v("C", 4, "A"), v("D", 1, "B", "C")];
const FRAGE = {
  vorgaenge: VORGAENGE, abfrage: { felder: ["fez", "gp"], kritischerPfad: true, projektdauer: true },
  gewichte: { vorgangSonst: 2, kritischerPfad: 2, projektdauer: 1 },
};
const ZYKLUS = { ...FRAGE, vorgaenge: [v("A", 1, "B"), v("B", 1, "A")] };
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  NETZPLAN.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const urteil = (werte: unknown, id: string, frage: F = FRAGE) => NETZPLAN.bewerte(frage, werte).find((u) => u.id === id);

describe("netzplan – Urteile fuer Pfad und Dauer", () => {
  it("der Pfad wird am Pfad gemessen, nicht an der Dauer", () => {
    expect(urteil({ kritischerPfad: ["A", "C", "D"], projektdauer: "99" }, "kritischerPfad")?.vorschlag).toBe(true);
    expect(urteil({ kritischerPfad: ["A", "B"], projektdauer: "8" }, "kritischerPfad")?.vorschlag).toBe(false);
  });
  it("ohne Pfad nie richtig, auch wenn nach den eigenen Werten nichts kritisch waere", () => {
    const gp = { gp: "1" };
    expect(urteil({ felder: { A: gp, B: gp, C: gp, D: gp } }, "kritischerPfad")?.vorschlag).toBe(false);
  });
  it("ohne Dauer nie richtig, auch wenn die eigenen FEZ alle 0 sind", () => {
    const fez = { fez: "0" };
    expect(urteil({ felder: { A: fez, B: fez, C: fez, D: fez } }, "projektdauer")?.vorschlag).toBe(false);
  });
  it("ohne Soll ist jedes Element sicher falsch", () => {
    expect(urteil({}, "A.fez", ZYKLUS)).toEqual({ id: "A.fez", punkte: 1, sicher: true, vorschlag: false });
  });
});

describe("netzplan – Musterantwort und falsche Antwort", () => {
  it("ein ganz vorgegebener Kasten taucht in der Musterantwort nicht auf", () => {
    const f = { ...FRAGE, abfrage: { felder: ["fez"] }, gegeben: { A: { fez: 3 } } };
    expect((NETZPLAN.loesung(f) as { felder: object }).felder).not.toHaveProperty("A");
  });
  it("falsch: erstes Feld um 1000 daneben, der Rest wie im Muster", () => {
    expect(NETZPLAN.falsch(FRAGE)).toMatchObject({ felder: { A: { fez: "1003", gp: "0" }, B: { fez: "5" } }, projektdauer: "8" });
  });
  it("falsch bei nur Pfad: die unkritischen Vorgaenge", () => {
    const f = { ...FRAGE, abfrage: { felder: [], kritischerPfad: true } };
    expect(NETZPLAN.falsch(f)).toEqual({ felder: {}, kritischerPfad: ["B"] });
  });
  it("falsch bei nur Pfad und alles kritisch: ein Vorgang fehlt", () => {
    const f = { vorgaenge: [v("A", 1), v("B", 1, "A")], abfrage: { felder: [], kritischerPfad: true } };
    expect(NETZPLAN.falsch(f)).toEqual({ felder: {}, kritischerPfad: ["B"] });
  });
  it("falsch bei nur Dauer: um 1000 daneben", () => {
    const f = { ...FRAGE, abfrage: { felder: [], projektdauer: true } };
    expect(NETZPLAN.falsch(f)).toEqual({ felder: {}, projektdauer: "1008" });
  });
  it("falsch ohne Abfrage wirft nicht; ohne Soll gibt es keine", () => {
    expect(() => NETZPLAN.falsch({ vorgaenge: VORGAENGE })).not.toThrow();
    expect(NETZPLAN.falsch(ZYKLUS)).toBeUndefined();
  });
});

describe("netzplan – pruefe meldet genau", () => {
  it("nicht rechenbar", () => {
    expect(befunde(ZYKLUS)).toContain("vorgaenge (nicht rechenbar)");
    expect(befunde(FRAGE)).toEqual([]);
  });
  it("Abfrage fehlt", () => {
    expect(befunde({ ...FRAGE, abfrage: undefined })).toContain("abfrage");
  });
  it.each<[string, unknown]>([["Text statt Liste", "fez"], ["unbekanntes Feld", ["fez", "xx"]], ["Doppel", ["fez", "fez"]]])("felder: %s", (_n, felder) => {
    expect(befunde({ ...FRAGE, abfrage: { felder } })).toContain("abfrage.felder (faz, fez, saz, sez, gp, fp; ohne Doppel)");
  });
  it("Pfad und Dauer sind Wahrheitswerte", () => {
    const b = befunde({ ...FRAGE, abfrage: { felder: ["fez"], kritischerPfad: "ja", projektdauer: 1 } });
    expect(b).toContain("abfrage.kritischerPfad (Wahrheitswert)");
    expect(b).toContain("abfrage.projektdauer (Wahrheitswert)");
  });
  it("gegeben: Objekt, je Vorgang bekannte Felder mit Zahl", () => {
    expect(befunde({ ...FRAGE, gegeben: 5 })).toContain("gegeben (Objekt)");
    for (const A of [{ fez: "3" }, { xx: 3 }, { fez: 3, xx: 1 }, 7]) {
      expect(befunde({ ...FRAGE, gegeben: { A } })).toContain("gegeben.A (Felder faz…fp mit Zahl)");
    }
  });
  it("Gewichte: die Meldungen nennen die Stelle", () => {
    expect(befunde({ ...FRAGE, gewichte: { gesamt: 0.3 } })).toContain("gewichte.gesamt (> 0, Vielfaches von 0,5)");
    expect(befunde({ ...FRAGE, gewichte: { ...FRAGE.gewichte, vorgang: 5 } })).toContain("gewichte.vorgang (Objekt)");
    expect(befunde({ ...FRAGE, gewichte: { ...FRAGE.gewichte, vorgang: { A: 0.3 } } })).toContain("gewichte.vorgang.A (> 0, Vielfaches von 0,5)");
  });
  it("haben alle Kaesten ein Gewicht, darf vorgangSonst fehlen", () => {
    expect(befunde({ ...FRAGE, gewichte: { vorgang: { A: 1, B: 1, C: 1, D: 1 }, kritischerPfad: 1, projektdauer: 1 } })).toEqual([]);
  });
});
