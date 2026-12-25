/* BR7: die Kopie der angefangenen Pruefung – kaputte, abgelaufene und gesperrte Ablagen duerfen nie werfen. */
import { describe, expect, it } from "vitest";
import { beantwortet, liesLauf, merkeLauf, SIM_LAUF_SCHLUESSEL, vergissLauf } from "./simmerker";
import type { Lauf } from "./simablauf";
import { FRAGEN } from "@/daten/laden";

function ablage(): Pick<Storage, "getItem" | "setItem" | "removeItem"> {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, v); }, removeItem: (k) => { m.delete(k); } };
}
const LAUF: Lauf = { fragen: FRAGEN.slice(0, 3), antworten: { 0: 2, 2: { text: "ja" } }, markiert: { 1: true }, idx: 1, dauerMin: 90, startTs: 1_000_000, punkte: [25, 25, 25, 25] };
const MINUTE = 60_000;

describe("Die angefangene Prüfung", () => {
  it("kommt unverändert zurück, die Uhr läuft weiter", () => {
    const sp = ablage();
    merkeLauf(LAUF, sp);
    expect(liesLauf(LAUF.startTs + 89 * MINUTE, sp)).toEqual(LAUF);
    expect(beantwortet(LAUF)).toBe(2);
  });
  it("ist weg, sobald die Zeit um ist oder sie verworfen wurde", () => {
    const sp = ablage();
    merkeLauf(LAUF, sp);
    expect(liesLauf(LAUF.startTs + 90 * MINUTE, sp)).toBeNull();
    vergissLauf(sp);
    expect(liesLauf(LAUF.startTs, sp)).toBeNull();
  });
  it.each([
    ["kein JSON", "{"], ["Zahl", "5"], ["leer", "{}"], ["ohne Fragen", JSON.stringify({ ...LAUF, fragen: [] })],
    ["kaputte Frage", JSON.stringify({ ...LAUF, fragen: [...LAUF.fragen, { id: "x" }] })],
    ["Stelle außerhalb", JSON.stringify({ ...LAUF, idx: 3 })], ["ohne Punkte", JSON.stringify({ ...LAUF, punkte: "25" })],
  ])("unbrauchbare Kopie (%s) → keine Prüfung", (_n, roh) => {
    const sp = ablage();
    sp.setItem(SIM_LAUF_SCHLUESSEL, roh);
    expect(liesLauf(LAUF.startTs, sp)).toBeNull();
  });
  it("gesperrter oder voller Speicher wirft nicht", () => {
    const wirft = (): never => { throw new Error("voll"); };
    const sp = { getItem: wirft, setItem: wirft, removeItem: wirft };
    expect(() => { merkeLauf(LAUF, sp); vergissLauf(sp); }).not.toThrow();
    expect(liesLauf(LAUF.startTs, sp)).toBeNull();
    expect(liesLauf(LAUF.startTs, null)).toBeNull();
  });
});
