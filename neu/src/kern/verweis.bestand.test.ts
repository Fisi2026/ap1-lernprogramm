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

  it("Pool und Kurs gelesen (Sollwerte gemessen 17.12.2026, R426 +80 Fragen; 22.12.2026 vier doppelte gelöscht, 53 neue Fragen und 30 Teilaufgaben; 26.12.2026 zwei, dann 16 neue Fragen)", () => {
    expect(alle.length).toBe(1765);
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
    expect(anzahl).toBe(1826);
  });
});

/* Zugprobe Paket 3 (Nutzer-Entscheid 10.12.2026): der UNTERABSCHNITTSNAME in „Modul 0X, Abschnitt X.Y – Name“.
   Gemessen 11.12.2026: weder tools/validate_pool.js noch e3_gegenprobe.py prüfen ihn (nur die Nummer bzw. Stichwörter).
   Gefunden heißt: der Name steht (ganz) in der Abschnittsüberschrift, einer Unterüberschrift oder einer Fettzeile
   desselben Abschnitts. Die meisten Namen sind heute freie Umschreibungen, daher eine RATSCHE: nur senken. */
const NAME_FEHLT_MAX = 787;   // KX1 22.12.2026: vorher 793
const glatt = (s: string) => s.toLowerCase().replace(/[*_`„“”"'()]/g, "").replace(/[–—-]/g, " ").replace(/\s+/g, " ").trim();

function ueberschriften(): Map<string, string[]> {
  const aus = new Map<string, string[]>();
  for (const n of readdirSync(WURZEL).filter((x) => /^0[1-8]_.*\.md$/.test(x))) {
    let liste: string[] | undefined;
    for (const z of readFileSync(join(WURZEL, n), "utf8").split(/\r?\n/)) {
      const a = /^## (\d\.\d+)\b(.*)/.exec(z);
      if (a) { liste = [glatt(a[2]!)]; aus.set(a[1]!, liste); continue; }
      if (/^##? /.test(z)) liste = undefined;
      if (!liste) continue;
      const h = /^#{3,6}\s+(.*)/.exec(z);
      if (h) liste.push(glatt(h[1]!));
      for (const fett of z.matchAll(/\*\*(.+?)\*\*/g)) liste.push(glatt(fett[1]!));
    }
  }
  return aus;
}
function nameFehlt(verweis: string, kopf: Map<string, string[]>): boolean {
  const m = /^Modul \d+, Abschnitt (\d\.\d+)\s*[–—:-]\s*(.+)$/.exec(verweis);
  return !!m && !(kopf.get(m[1]!) ?? []).some((h) => h.includes(glatt(m[2]!)));
}

describe("Verweise: der Unterabschnittsname steht im Kurs (Ratsche)", () => {
  const kopf = ueberschriften();
  it("Verweise ohne passende Überschrift/Fettzeile: höchstens der Stand vom 22.12.2026", () => {
    const fehlt = verweise().filter((v) => nameFehlt(v, kopf));
    expect(fehlt.length).toBeLessThanOrEqual(NAME_FEHLT_MAX);
  });
  it("GEGENPROBE: erfundener Name fällt auf, echte Überschrift nicht", () => {
    expect(kopf.size).toBe(42);
    expect(nameFehlt("Modul 03, Abschnitt 3.1 – Gibt es sicher nicht", kopf)).toBe(true);
    const echt = kopf.get("3.1")!.find((h) => h.length > 5)!;
    expect(nameFehlt("Modul 03, Abschnitt 3.1 – " + echt, kopf)).toBe(false);
  });
});
