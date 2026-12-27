/* Zieht die 300 Fragen fuer Z8 bis Z10 (AUFTRAG.md Abschnitt 5): Startwert 2027, alle Fragen und Fall-Teile nach ID sortiert,
   nach Typ geschichtet (Anteil wie im Bestand, groesste Reste), ohne Doppelte, drei feste Teile zu 100.
   node restfehler_ziehen.mjs [--schreib]   ohne --schreib: vergleicht mit restfehler.json (rc 1 bei Abweichung) */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
const HIER = import.meta.dirname, POOL = path.resolve(HIER, "../../../pool"), ZIEL = path.join(HIER, "restfehler.json"), N = 300, TEILE = 3;
const lies = (n) => JSON.parse(readFileSync(path.join(POOL, n), "utf8"));
const alle = readdirSync(POOL).filter((n) => /^pool_m\d+\.json$/.test(n)).flatMap(lies).map((f) => ({ id: f.id, typ: f.typ }));
for (const fall of lies("pool_faelle.json")) fall.teilaufgaben.forEach((t, i) => alle.push({ id: `${fall.id}${"abcdefghij"[i]}`, typ: t.typ }));
alle.sort((a, b) => (a.id < b.id ? -1 : 1));
if (new Set(alle.map((x) => x.id)).size !== alle.length) throw new Error("IDs doppelt");

let s = 2027;   // mulberry32
const zufall = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const typen = [...new Set(alle.map((x) => x.typ))].sort();
const plan = typen.map((typ) => { const l = alle.filter((x) => x.typ === typ), soll = (l.length * N) / alle.length; return { typ, l, n: Math.floor(soll), rest: soll % 1 }; });
let fehlt = N - plan.reduce((a, p) => a + p.n, 0);
for (const p of [...plan].sort((a, b) => b.rest - a.rest || (a.typ < b.typ ? -1 : 1))) if (fehlt > 0) { p.n++; fehlt--; }
const teile = Array.from({ length: TEILE }, () => []);
let k = 0;   // reihum verteilen: jeder Typ landet gleichmaessig in allen drei Teilen
for (const p of plan) for (const x of mische(p.l).slice(0, p.n)) teile[k++ % TEILE].push(x.id);
const aus = {
  startwert: 2027, bestand: alle.length, je_typ: Object.fromEntries(plan.map((p) => [p.typ, `${p.n} von ${p.l.length}`])),
  Z8: teile[0].sort(), Z9: teile[1].sort(), Z10: teile[2].sort(),
};
const text = JSON.stringify(aus, null, 1) + "\n";
if (process.argv.includes("--schreib")) writeFileSync(ZIEL, text);
const gleich = readFileSync(ZIEL, "utf8") === text;
console.log(gleich ? "OK" : "ABWEICHUNG", alle.length, teile.map((t) => t.length), new Set(teile.flat()).size, Object.keys(aus.je_typ).length + " Typen");
process.exit(gleich ? 0 : 1);
