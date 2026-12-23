/* PA1: die drei Uebungspruefungen aus `pool/sets/` am echten Pool, dazu kaputte Saetze. */
import { describe, it, expect, vi } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { aufgabeVon, ergebnis, jeAufgabe, simBewertbar } from "./simulation";
import { imTeil } from "./wichtigkeit.ts";
import { baueSatz, leseSaetze, satzLauf, startbareSaetze, UEBUNGSSAETZE, type Uebungssatz } from "./uebungssatz";

const gebaut = startbareSaetze(FRAGEN, FAELLE);
const kopie = (): Uebungssatz => structuredClone(UEBUNGSSAETZE[0]!);

describe("Die Übungsprüfungen", () => {
  it("es gibt drei, alle vollständig startbar, in fester Folge", () => {
    expect(UEBUNGSSAETZE.map((s) => s.name)).toEqual(["Übungsprüfung 1", "Übungsprüfung 2", "Übungsprüfung 3"]);
    expect(gebaut.map((s) => s.name)).toEqual(UEBUNGSSAETZE.map((s) => s.name));
  });

  for (const [n, satz] of UEBUNGSSAETZE.entries()) {
    describe(satz.name, () => {
      const fragen = gebaut[n]!.fragen;
      it("stellt jede Frage des Satzes in seiner Reihenfolge, Fallteile unter der Kennung der Simulation", () => {
        const soll = satz.aufgaben.flatMap((a) => a.ids)
          .map((id) => id.replace(/^(FALL-\d+)([a-e])$/, (_m, f: string, b: string) => `${f}-t${"abcde".indexOf(b)}`));
        expect(fragen.map((f) => f.id)).toEqual(soll);
        expect(new Set(soll).size).toBe(soll.length);
        expect(fragen.length).toBeGreaterThanOrEqual(36);
      });
      it("jede Frage gehört zur AP1, steht in ihrer Aufgabe und hat einen Typ der Simulation", () => {
        const soll = satz.aufgaben.flatMap((a, i) => a.ids.map(() => i));
        fragen.forEach((f, i) => {
          expect(aufgabeVon(f), f.id).toBe(soll[i]);
          expect(simBewertbar(f), f.id).toBe(true);
          expect(imTeil(f, "ap1"), f.id).toBe(true);
          expect(["M08", "M09"], f.id).not.toContain(f.modul);
        });
      });
      it("je Aufgabe 20 bis 30 Punkte, zusammen 100; alles richtig ergibt 100 und die Note 1", () => {
        const punkte = gebaut[n]!.punkte;
        expect(punkte).toEqual(satz.aufgaben.map((a) => a.punkte));
        for (const p of punkte) { expect(p).toBeGreaterThanOrEqual(20); expect(p).toBeLessThanOrEqual(30); }
        const voll = fragen.map(() => 1);
        expect(ergebnis(fragen, voll, punkte)).toMatchObject({ punkte: 100, gesamt: 100, prozent: 100, note: { note: 1 } });
        expect(jeAufgabe(fragen, voll, punkte).map((a) => a.maxPunkte)).toEqual(punkte);
      });
      it("zählt die Teilaufgaben jedes Falls lückenlos ab a)", () => {
        const je = new Map<unknown, string>();
        for (const f of fragen) if (f.fallTitel !== undefined) je.set(f.fallTitel, (je.get(f.fallTitel) ?? "") + f.frage.slice(0, 2));
        expect(je.size).toBe(4);
        for (const [titel, reihe] of je) expect("a)b)c)d)e)", String(titel)).toContain(reihe);
        for (const reihe of je.values()) expect(reihe.startsWith("a)")).toBe(true);
      });
    });
  }

  it("läuft immer 90 Minuten, unbeantwortet und von vorn", () => {
    const lauf = satzLauf(gebaut[1]!, 5000);
    expect(lauf).toMatchObject({ dauerMin: 90, startTs: 5000, idx: 0, antworten: {}, markiert: {}, punkte: gebaut[1]!.punkte });
    expect(lauf.fragen.map((f) => f.id)).toEqual(gebaut[1]!.fragen.map((f) => f.id));
  });
});

describe("Kaputte Sätze", () => {
  it("fehlt eine Frage, ein Fall oder eine Teilaufgabe, gibt es den Satz nicht", () => {
    expect(baueSatz(kopie(), FRAGEN, FAELLE)).not.toBeNull();
    for (const weg of ["M01-999999", "FALL-99a", "FALL-11z", "FALL-11"]) {
      const s = kopie(); s.aufgaben[0]!.ids[0] = weg;
      expect(baueSatz(s, FRAGEN, FAELLE), weg).toBeNull();
    }
    expect(startbareSaetze([], FAELLE)).toEqual([]);
  });

  it("eine falsche Form fällt laut heraus, die übrigen bleiben", () => {
    const laut = vi.spyOn(console, "error").mockImplementation(() => {});
    const dreiAufgaben = kopie(); dreiAufgaben.aufgaben.pop();
    const ohnePunkte = { ...kopie(), aufgaben: kopie().aufgaben.map(({ nr, ids }) => ({ nr, ids })) };
    const zweiter = { ...kopie(), name: "A" };
    expect(leseSaetze([null, { name: 1 }, dreiAufgaben, ohnePunkte, kopie(), zweiter]).map((s) => s.name)).toEqual(["A", "Übungsprüfung 1"]);
    expect(laut).toHaveBeenCalledTimes(4);
    laut.mockRestore();
  });
});
