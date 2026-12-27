/* Mutationstest (N43 M3): dieselbe Konfiguration wie `vitest.config.ts`, aber ohne die Pruefungen, die unter
   Strykers Instrumentierung nicht laufen:
   * Zusage „keine dynamische Codeauswertung“ liest den QUELLTEXT – Stryker baut seinen Mutantenschalter in genau
     diese Dateien ein, die Zusage schlaegt im Probelauf darum immer an.
   * `validierung.gleichheit.test.ts` laeuft seit N43 M3 Runde 2 (16.10.2026) mit: V8 baut den Text nativer TypeErrors
     aus dem instrumentierten Ausdruck; der Test kuerzt ihn nur unter Stryker (`meldung()`). Gemessen an validierung.ts:
     mit der Datei 96,04 % in 17:20, mit Ausschluss 76,22 % in 32:51 (BUILD_LOG 211).
   * `huelle/faulschirme.laden.jsdom.test.tsx` NICHT (Nutzer-Entscheid 18.10.2026, BUILD_LOG 220): der Test laedt mit
     `vi.resetModules` alle Schirme neu und fuehrt damit Modul-Code IN einem Test aus – Stryker wertet statische Mutanten
     dann als „ueberlebt“ statt „ignoriert“. Gemessen an freitext-synonyme.ts: mit dem Test 604 ueberlebt, ohne ihn
     604 ignoriert; kern+server 84,26 % (196 ignoriert) gegen 92,62 % (1021 ignoriert). faulschirme.ts selbst sinkt dadurch.
   * A166 (21.12.2026): dasselbe durch `vi.resetModules` + `import()` in `gantt.mutanten` und `netzplan_rechnen.mutanten`
     (Lauf 50872619112: 1050 statt 1812 ignoriert, 88,64 %). Regel: ein Modul, das viel nachzieht, auf Dateiebene laden,
     nie im Test. ⚠️ Danach den Cache-Schluessel in `mutation.yml` erhoehen: Stryker uebernimmt „ueberlebt“ aus dem
     Zwischenstand, solange kein NEUER Test den Mutanten deckt (incremental-differ.js, mutantCanBeReused).
   * W5 (26.12.2026): ohne die zwei Gruppen aus `testgruppen.config.ts`. Hier behaelt jede Datei ihren eigenen Speicher,
     sonst zaehlte Modul-Code nur bei der Datei, die ihn zuerst laedt.
   * 26.12.2026 (Lauf 52017321822, drei Teile im Probelauf abgebrochen): ohne `regeln.test.ts` (liest wie oben den QUELLTEXT)
     und ohne die 6.000 gedachten Lerner in `lernplan.test.ts` (instrumentiert ueber 40 s; die Tests mit 1.500 bleiben).
     Mehr Zeit je Test fuer „Gleis 9“ in `freitext.gleichheit.test.ts`. Weniger Tests koennen den Wert nur senken. */
import { defineConfig, mergeConfig, configDefaults } from "vitest/config"
import basis from "./vitest.config.ts"

const { projects: _gruppen, ...test } = basis.test ?? {}

export default mergeConfig({ ...basis, test }, defineConfig({
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    testNamePattern: "^(?!.*(keine dynamische Codeauswertung|hoechstens 1 % der gedachten Lerner bekommen keine Zahl)).*$",
    exclude: [...configDefaults.exclude, "src/huelle/faulschirme.laden.jsdom.test.tsx", "src/regeln.test.ts"],
    testTimeout: 180000,
  },
}))
