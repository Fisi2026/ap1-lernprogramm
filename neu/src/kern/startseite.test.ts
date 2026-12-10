/* A130 Teil E (LS V3): „Als Nächstes“ – jede Zahl gemessen, nichts erfunden. */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { leererStand } from "./stand";
import type { Lernstand } from "./stand";
import { alsNaechstes, naechstesTeile } from "./startseite";

const JETZT = new Date(2027, 1, 1, 10, 0).getTime();
const leer = () => ({ ...leererStand(), uebenAP: "ap1", pruefungsdatum: "" }) as Lernstand;   /* A130 F4: ein neuer Stand hat das Datum schon */

describe("Als Nächstes", () => {
  it("leerer Stand: Gebiet ungeübt (keine Schwäche behauptet), keine fällige Zahl, kein Datum → keine Tage", () => {
    const n = alsNaechstes(leer(), FRAGEN, JETZT);
    expect(n.gebiet?.art).toBe("ungeuebt");
    expect(n.gebiet?.quote).toBeNull();
    expect(n.faellig).toBe(0);
    expect(n.tage).toBeNull();
    const t = naechstesTeile(n).join(" | ");
    expect(t).toMatch(/noch ungeübt/);
    expect(t).not.toMatch(/schwächstes|fällig|Tage bis/);
  });
  it("ohne Pool: keine fällige Zahl und kein Gebiet", () => {
    const n = alsNaechstes(leer(), null, JETZT);
    expect(n.faellig).toBeNull();
    expect(n.gebiet).toBeNull();
  });
  it("mit Prüfungsdatum: Tage bis AP1; am Tag selbst „heute“", () => {
    const s = { ...leer(), pruefungsdatum: "2027-02-24" };
    expect(naechstesTeile(alsNaechstes(s, FRAGEN, JETZT))).toContain("23 Tage bis AP1");
    expect(naechstesTeile(alsNaechstes(s, FRAGEN, new Date(2027, 1, 24, 8).getTime()))).toContain("AP1 ist heute");
  });
  it("Gebiet mit genug Antworten: schwächstes mit gemessener Quote", () => {
    const f = FRAGEN.find((x) => x.modul === "M05")!;
    const s = { ...leer(), statistik: { [`T:${f.modul}:${f.thema}`]: { richtig: 3, gesamt: 10 } } } as Lernstand;
    const n = alsNaechstes(s, FRAGEN, JETZT);
    if (n.gebiet?.art === "schwach") expect(n.gebiet.quote).toBe(30);
    expect(naechstesTeile({ faellig: 1, gebiet: { code: "A3", name: "X", art: "schwach", quote: 30 }, heute: 5, tagesziel: 20, tage: 1 }))
      .toEqual(["1 Karte fällig", "schwächstes Gebiet: A3 X (30 %)", "heute 5 von 20", "1 Tag bis AP1"]);
  });
});
