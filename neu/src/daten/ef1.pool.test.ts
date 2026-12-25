/* EF1 (24.12.2026): Regeln, die beim Einpflanzen von 30 Fehlern fehlten (docs/befunde/pruefung_2026-12/funde/EF1.md).
   Diese Tests messen am Bestand, unabhaengig von tools/validate_pool.js: Wird die Regel dort aus Versehen gelockert, faellt es hier auf. */
import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const WURZEL = join(__dirname, "..", "..", "..");
const POOL = join(WURZEL, "pool");
interface Hotspot { id: string; typ: string; zonen?: { richtig?: boolean }[]; teilaufgaben?: Hotspot[] }

function hotspots(): Hotspot[] {
  const alle: Hotspot[] = [];
  for (const d of readdirSync(POOL).filter((n) => /^pool_.*\.json$/.test(n))) {
    const j = JSON.parse(readFileSync(join(POOL, d), "utf8")) as Hotspot[] | { fragen?: Hotspot[]; faelle?: Hotspot[] };
    const liste = Array.isArray(j) ? j : j.fragen ?? j.faelle ?? [];
    alle.push(...liste.flatMap((f) => f.teilaufgaben?.map((t) => ({ ...t, id: f.id })) ?? [f]));
  }
  return alle.filter((f) => f.typ === "hotspot");
}

describe("EF1: Regeln am Bestand", () => {
  it("jede Hotspot-Frage hat genau eine richtige Zone", () => {
    const h = hotspots();
    expect(h.length).toBeGreaterThan(30);
    expect(h.filter((f) => f.zonen?.filter((z) => z.richtig === true).length !== 1).map((f) => f.id)).toEqual([]);
  });

  it("frage_loeschen.py: eigene Probe gruen (Trockenlauf erkannt, unbekannter Schalter bricht ab)", () => {
    const r = spawnSync("python3", [join(WURZEL, "tools", "frage_loeschen.py"), "--probe"], { encoding: "utf8" });
    expect(r.stdout).toContain("10/10");
    expect(r.status).toBe(0);
  });
});
