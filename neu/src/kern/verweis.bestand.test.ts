/* Bestand: der App-Parser über ALLE Pool-Verweise (Fragen + Teilaufgaben der Fälle, A67 T2).
   Geprüft werden die Paare (Modul, Abschnitt): jedes muss als „## X.Y“ in der Kursdatei `../0X_*.md` stehen. */
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { zerlegeVerweis } from "./verweis";

const WURZEL = join(__dirname, "..", "..", "..");
const POOL = join(WURZEL, "pool");

function verweise(): string[] {
  const aus: string[] = [];
  for (const d of readdirSync(POOL).filter((n) => /^pool_m.*\.json$/.test(n))) {
    const j = JSON.parse(readFileSync(join(POOL, d), "utf8"));
    for (const f of Array.isArray(j) ? j : j.fragen ?? []) if (typeof f.verweis === "string") aus.push(f.verweis);
  }
  const fj = JSON.parse(readFileSync(join(POOL, "pool_faelle.json"), "utf8"));
  for (const fall of Array.isArray(fj) ? fj : fj.faelle ?? [])
    for (const t of fall.teilaufgaben ?? []) if (typeof t.verweis === "string") aus.push(t.verweis);
  return aus;
}

function abschnitteDerKurse(): Set<string> {
  const s = new Set<string>();
  for (const n of readdirSync(WURZEL).filter((x) => /^0[1-8]_.*\.md$/.test(x))) {
    for (const z of readFileSync(join(WURZEL, n), "utf8").split(/\r?\n/)) {
      const m = /^## (\d)\.(\d+)\b/.exec(z);
      if (m) s.add(`0${m[1]}/${m[1]}.${m[2]}`);
    }
  }
  return s;
}

describe("Verweise im Pool gegen die Kursdateien", () => {
  const alle = verweise();
  const kurs = abschnitteDerKurse();

  it("Pool und Kurs gelesen (Sollwerte gemessen 09.12.2026)", () => {
    expect(alle.length).toBe(1558);
    expect(kurs.size).toBe(42);
  });
  it("jeder Verweis beginnt mit einem verstandenen Ziel", () => {
    const ohne = alle.filter((v) => !zerlegeVerweis(v).some((t) => t.art === "ziel"));
    expect(ohne).toEqual([]);
  });
  it("Texte bleiben zeichengleich", () => {
    for (const v of alle) expect(zerlegeVerweis(v).map((t) => t.text).join("")).toBe(v);
  });
  it("alle Ziele (Paare Modul/Abschnitt) existieren – 0 tot", () => {
    let anzahl = 0;
    const tot: string[] = [];
    for (const v of alle)
      for (const t of zerlegeVerweis(v))
        if (t.art === "ziel") {
          anzahl++;
          if (!kurs.has(`${t.modul}/${t.abschnitt}`)) tot.push(`${v} → ${t.modul}/${t.abschnitt}`);
        }
    expect(tot).toEqual([]);
    expect(anzahl).toBe(1611);
  });
});
