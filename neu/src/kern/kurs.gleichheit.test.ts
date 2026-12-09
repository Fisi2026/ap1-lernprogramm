/* A67 T1 (E094): KURS in kern/tabellen/kurs.ts ist zeichengleich mit den Kursdateien 0[1-8]_*.md
   der Wurzel (erzeugt von tools/build_kurs.py). Exportmenge fest; LF; nicht leer. */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KURS } from "./tabellen/kurs.ts";

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const NUMMERN = ["01", "02", "03", "04", "05", "06", "07", "08"] as const;

describe("KURS gegen die Markdown-Quellen", () => {
  it("genau die Module 01..08", () => {
    expect(Object.keys(KURS)).toEqual([...NUMMERN]);
  });
  for (const k of NUMMERN) {
    it(`Modul ${k} ist zeichengleich mit ${k}_*.md`, () => {
      const dateien = fs.readdirSync(WURZEL).filter((n) => n.startsWith(k + "_") && n.endsWith(".md"));
      expect(dateien.length, "genau eine Datei").toBe(1);
      const md = fs.readFileSync(path.join(WURZEL, dateien[0]!), "utf8").split("\r\n").join("\n");
      expect(md.length).toBeGreaterThan(2000);
      expect(KURS[k]).toBe(md);
      expect(KURS[k]).not.toContain("\r");
    });
  }
});
