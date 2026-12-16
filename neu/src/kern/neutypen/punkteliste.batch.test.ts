/* T1: die Beispielfragen in `tools/batches/neu_punkteliste.json` – Musterantwort erreicht das Maximum, und die
   Musterloesung der Frage trifft als freier Text mindestens so viele Kernpunkte, wie genannt werden sollen. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { istObjekt } from "../pruefe.ts";
import { PUNKTELISTE } from "./punkteliste.ts";
import { anteil } from "./vorschlag.ts";

const roh: unknown = JSON.parse(readFileSync(new URL("../../../../tools/batches/neu_punkteliste.json", import.meta.url), "utf8"));
const BATCH = Array.isArray(roh) ? roh.filter((f) => istObjekt(f)) : [];
const voll = (f: Record<string, unknown>, e: unknown): number => {
  const u = PUNKTELISTE.bewerte(f.punkteliste, e, f.musterloesung);
  return anteil(u, Object.fromEntries(u.map((x) => [x.id, x.vorschlag])), PUNKTELISTE.maximum(f.punkteliste));
};

describe("neu_punkteliste.json", () => {
  it("drei Fragen", () => expect(BATCH).toHaveLength(3));
  for (const f of BATCH) {
    it(String(f.id), () => {
      expect(voll(f, PUNKTELISTE.loesung(f.punkteliste))).toBe(1);
      const liste = istObjekt(f.punkteliste) ? f.punkteliste : {};
      const frei = PUNKTELISTE.bewerte({ punkte: liste.punkte }, f.musterloesung, f.musterloesung).filter((u) => u.vorschlag);
      expect(frei.length).toBeGreaterThanOrEqual(PUNKTELISTE.loesung(liste).length);
    });
  }
});
