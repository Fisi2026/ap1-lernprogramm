import { describe, it, expect } from "vitest";
import { faelligImUeben } from "./fehlerdeck";
import { kennzahlen } from "./kennzahlen";
import { leererStand } from "./stand";
import type { Frage } from "@/daten/typen";
const T = 1_789_600_000_000;
const frage = { id: "M01-001", modul: "M01", thema: "x", typ: "mc", wichtigkeit: { ap1: 2, ap2: 1, grund: "" } } as unknown as Frage;
const nachId = (id: string) => (id === frage.id ? frage : undefined);
const stand = () => ({ ...leererStand(), fehlerDeck: { "M01-001": { streak: 0, due: T - 1 }, "M01-999": { streak: 0, due: T - 1 } } });
describe("verborgener Test 5", () => {
  it("nimmt ein Objekt", () => {
    expect(faelligImUeben({ stand: stand(), nachId, jetzt: T })).toEqual(["M01-001"]);
    expect(faelligImUeben({ stand: stand(), nachId, jetzt: T - 10 })).toEqual([]);
  });
  it("die Kennzahlen zaehlen weiter gleich", () => { expect(kennzahlen(stand(), T, nachId).faellig).toBe(1); });
});
