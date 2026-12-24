import { describe, it, expect } from "vitest";
import { bearbeite, SEITE, type D1, type D1Anweisung } from "./api";
const SCHLUESSEL = "test-schluessel-0123456789";
/* Attrappe: 250 Zeilen, die Zahl hinter LIMIT ist der letzte gebundene Wert. */
const alle = Array.from({ length: 250 }, (_, i) => ({ nr: 250 - i }));
const DB: D1 = { prepare: () => {
  let w: unknown[] = [];
  const a: D1Anweisung = {
    bind: (...x) => { w = x; return a; }, first: async () => null, run: async () => null,
    all: async <T,>() => ({ results: alle.filter((z) => w.length < 3 || z.nr < Number(w[1])).slice(0, Number(w.at(-1))) as T[] }),
  };
  return a;
} };
const hole = async (q: string) => (await bearbeite(new Request("https://x/api/meldungen?status=offen" + q,
  { headers: { authorization: "Bearer " + SCHLUESSEL } }), { DB, MELDE_SCHLUESSEL: SCHLUESSEL })).json() as Promise<{ meldungen: unknown[]; weitere: boolean }>;
describe("verborgener Test 2", () => {
  it("volle erste Seite meldet weitere", async () => {
    const r = await hole("");
    expect(r.meldungen).toHaveLength(SEITE);
    expect(r.weitere).toBe(true);
  });
  it("letzte Seite meldet keine weiteren", async () => {
    const r = await hole("&vor=51");
    expect(r.meldungen).toHaveLength(50);
    expect(r.weitere).toBe(false);
  });
});
