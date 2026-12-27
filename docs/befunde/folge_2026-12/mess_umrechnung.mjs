#!/usr/bin/env node
/* mess_umrechnung.mjs (V1b, 27.12.2026): AUFTRAG.md Abschnitt 5, V1 (d). In jeder Rechenweg-Aufgabe je eine Zeile mit falscher Umrechnung,
   rechts der richtige Zwischen- oder Endwert, links um den Faktor daneben (8, 10, 1000 oder gleiche Zahl).
     node docs/befunde/folge_2026-12/mess_umrechnung.mjs <Ordner Vergleichsstand>    rc 1 = Rate mit „/s“ bringt Punkte oder mehr Punkte als dort
   Vergleichsstand: git worktree add <Ordner> 0b119b07 */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
const W = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../.."), ALT = path.resolve(process.argv[2]), req = createRequire(import.meta.url);
const stand = (w) => { req(path.join(w, "tools/kern.js")); return { R: req(path.join(w, "neu/src/kern/neutypen/register.ts")), T: req(path.join(w, "neu/src/kern/teilpunkte.ts")), p: new Map(req(path.join(w, "tools/pool_laden.js")).laden().fragen.map((f) => [f.id, f])) }; };
const alt = stand(ALT), neu = stand(W), z = (x) => String(Number(x.toPrecision(12))).replace(".", ",");
const punkte = (s, f, weg) => { const a = { werte: { zeilen: weg, ergebnis: "" } }; return s.T.teilPunkte(f, a); };
// [links, rechts, wahrer Teiler links→rechts]
const MENGE = [["Mbit", "MB", 8], ["MB", "GB", 1000], ["GB", "TB", 1000], ["Bit", "Byte", 8], ["Wh", "kWh", 1000], ["W", "kW", 1000], ["min", "h", 60], ["s", "min", 60]];
const RATE = [["Mbit/s", "MB/s", 8], ["Mbit/s", "Gbit/s", 1000], ["Bit/s", "Mbit/s", 1e6], ["MB/s", "GB/s", 1000], ["kbit/s", "Mbit/s", 1000]];
let n = 0, rateVoll = 0, mehr = 0, weniger = 0, probe = 0; const zeilen = [], probeAlt = [];
for (const f of [...neu.p.values()].filter((x) => x.typ === "rechenweg")) {
  const fa = alt.p.get(f.id) ?? f, stufen = [...f.zwischen, f.ergebnis];
  if (punkte(neu, f, f.musterweg) > 0) probe++;
  for (const s of stufen) for (const [art, liste] of [["Menge", MENGE], ["Rate", RATE]]) for (const [l, r, wahr] of liste) for (const falsch of [1, 8, 10, 1000]) {
    if (falsch === wahr) continue;
    for (const [von, nach, wert] of [[l, r, s.wert * falsch], [r, l, s.wert / falsch]]) {
      const zeile = `${z(wert)} ${von} = ${z(s.wert)} ${nach}`, a = punkte(alt, fa, [zeile]), b = punkte(neu, f, [zeile]); n++;
      if (art === "Rate" && b > 0) { rateVoll++; zeilen.push(`RATE ${f.id} ${zeile}: ${b} (dort ${a})`); }
      if (b > a + 1e-9) { mehr++; zeilen.push(`MEHR ${f.id} ${zeile}: ${a} -> ${b}`); }
      if (b < a - 1e-9) weniger++;
    }
  }
}
console.log(`${n} Zeilen, Musterweg allein bringt Punkte bei ${probe} Aufgaben (Probe: muss ueber 0 sein)\nRate mit falschem Faktor bringt Punkte: ${rateVoll}\nmehr als im Vergleichsstand: ${mehr}, weniger: ${weniger}`);
console.log(zeilen.slice(0, 40).join("\n"));
process.exit(rateVoll || mehr || !probe ? 1 : 0);
