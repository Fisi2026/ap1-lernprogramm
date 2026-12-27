import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"

/* W5 (26.12.2026, Nutzer-Entscheid Nr. 15): welche Testdateien sich einen Speicher teilen duerfen.
   Vorher baute vitest fuer JEDE Datei alles neu auf (Pool laden, Module auswerten). Dateien ohne Browser-Umgebung
   brauchen das nicht (TA1: zehn gemischte Reihenfolgen gruen); getrennt bleiben muessen Dateien, die
     * ein DOM brauchen (`@vitest-environment`) oder
     * Module ersetzen oder neu laden (`vi.mock`, `vi.doMock`, `vi.resetModules`) - das saehen sonst auch die anderen.
   ►► Die Gruppe wird aus dem Quelltext gelesen, nicht gepflegt: eine neue Datei landet von selbst richtig.
   ⚠️ Eine Datei der geteilten Gruppe raeumt auf, was sie an Schaltern, Uhr oder globalen Namen aendert. */
const GETRENNT = /@vitest-environment|\bvi\s*\.\s*(?:mock|doMock|resetModules)\s*\(/

/** Alle Testdateien der geteilten Gruppe, Pfade ab `neu/`. */
export function geteilteTests(neu: string): string[] {
  return readdirSync(path.join(neu, "src"), { recursive: true, encoding: "utf8" })
    .filter((d) => /\.test\.tsx?$/.test(d))
    .map((d) => `src/${d.replaceAll("\\", "/")}`)
    .filter((d) => !GETRENNT.test(readFileSync(path.join(neu, d), "utf8")))
    .sort()
}
