/* U1 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): Fortschritt und Buchung beim einzelnen Üben einer Fallaufgabe. */
import { describe, expect, it } from "vitest";
import { FAELLE } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { bucheFallTeil, fallFortschritt, fallKarten, fortschrittText, offeneTeile } from "./fallueben";
import { bauePruefung, faelleFuerSim, istFallTeil } from "./simulation";
import { lade, leererStand, LS_SCHLUESSEL, MIGRATIONEN, type Lernstand } from "./stand";

const JETZT = new Date(2026, 11, 25, 12).getTime();
const F = FAELLE[0]!;
const mit = (fallTeile: Record<string, 0 | 1>, rest: Partial<Lernstand> = {}): Lernstand => ({ ...leererStand(), fallTeile, ...rest });
const alleRichtig = Object.fromEntries(fallKarten(F).map((k) => [k.id, 1 as const]));

describe("U1: Fallaufgaben einzeln üben", () => {
  it("jeder Fall im Bestand liefert alle seine Teile als Karten", () => {
    expect(FAELLE.length).toBeGreaterThan(10);
    for (const f of FAELLE) expect(fallKarten(f).map((k) => k.id), f.id).toEqual(f.teilaufgaben.map((_t, i) => `${f.id}-t${i}`));
  });
  it("Fortschritt: noch nicht, teilweise, alle richtig", () => {
    const text = (t: Record<string, 0 | 1>) => fortschrittText(fallFortschritt(mit(t), F));
    expect(text({})).toBe("noch nicht geübt");
    expect(text({ [`${F.id}-t0`]: 0 })).toBe("0 von 5 richtig");
    expect(text({ [`${F.id}-t0`]: 1, [`${F.id}-t1`]: 0 })).toBe("1 von 5 richtig");
    expect(text(alleRichtig)).toBe("alle richtig");
  });
  it("offene Teile: falsche und unbeantwortete; ist alles richtig, der ganze Fall", () => {
    expect(offeneTeile(mit({ [`${F.id}-t0`]: 1, [`${F.id}-t1`]: 0 }), F).map((k) => k.id)).toEqual([1, 2, 3, 4].map((i) => `${F.id}-t${i}`));
    expect(offeneTeile(mit(alleRichtig), F)).toHaveLength(5);
  });
  it("bucht das letzte Ergebnis und den Tag, sonst nichts", () => {
    const alt = leererStand();
    const neu = bucheFallTeil(bucheFallTeil(alt, "FALL-01-t0", true, JETZT), "FALL-01-t0", false, JETZT);
    expect(neu).toEqual({ ...leererStand(), fallTeile: { "FALL-01-t0": 0 }, dailyCounts: { "2026-12-25": 2 } });
    expect(alt.fallTeile).toEqual({});
  });
  it("ein Stand der Fassung 5 laedt ohne Reparatur und behaelt alles", () => {
    const { fallTeile: _f, ...alt } = { ...leererStand(), version: 5, level: 3, seen: { "M01-001": true } };
    const sp = { getItem: (k: string) => (k === LS_SCHLUESSEL ? JSON.stringify(alt) : null), setItem: () => { throw new Error("schreibt"); } } as unknown as Storage;
    const r = lade(sp, JETZT);
    expect(r.reparaturen).toEqual([]);
    expect(r.stand).toMatchObject({ level: 3, seen: { "M01-001": true }, fallTeile: {}, version: 6 });
    expect(MIGRATIONEN[5]!({ version: 5, fallTeile: { a: 1 } }).fallTeile).toEqual({ a: 1 });
  });
});

describe("U1: die Simulation bevorzugt ungeübte Fälle", () => {
  const ids = (s: Lernstand) => faelleFuerSim(s, FAELLE).map((f) => f.id);
  const geuebt = (faelle: typeof FAELLE) => Object.fromEntries(faelle.map((f) => [`${f.id}-t0`, 0 as const]));
  it("weder geübt noch zuletzt gezogen, dann nicht gezogen, dann nicht geübt, sonst alle", () => {
    const alle = FAELLE.map((f) => f.id), ohneErsten = alle.slice(1), gezogen = (l: string[]) => l.map((i) => "FALL:" + i);
    expect(ids(leererStand())).toEqual(alle);
    expect(ids(mit(geuebt([F])))).toEqual(ohneErsten);
    expect(ids(mit(geuebt(FAELLE), { simUsedIds: gezogen([F.id]) }))).toEqual(ohneErsten);
    expect(ids(mit(geuebt([F]), { simUsedIds: gezogen(alle) }))).toEqual(ohneErsten);
    expect(ids(mit(geuebt(FAELLE), { simUsedIds: gezogen(alle) }))).toEqual(alle);
  });
  it("gezogen: ist nur ein Fall ungeübt, kommt genau er", () => {
    const ziel = FAELLE.at(-1)!;
    const s = mit(geuebt(FAELLE.slice(0, -1)));
    for (let i = 0; i < 20; i++) {
      const teile = bauePruefung(s, 40, [25, 25, 25, 25], FRAGEN, FAELLE).fragen.filter(istFallTeil);
      expect(new Set(teile.map((t) => t.id.replace(/-t\d+$/, "")))).toEqual(new Set([ziel.id]));
    }
  });
});
