/* GW1: Themenanteile der Pruefungssimulation messen. Aufruf: node docs/befunde/pruefung_2026-12/mess_ziehung.mjs [laeufe]
   Sollanteil je Thema = 25 % je Aufgabe (20–30 Punkte, Mittel 25), darin nach THEMA_RELEVANZ (3/2/1).
   Zweiter Massstab, unabhaengig davon: Zahl der Katalogzeilen je Modul in docs/befunde/COVERAGE.md. */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url), W = new URL("../../../", import.meta.url).pathname;
const { laden } = require(W + "tools/pool_laden.js");
const P = await import(W + "neu/src/kern/pruefung.ts");
const { THEMA_RELEVANZ } = await import(W + "neu/src/kern/tabellen/gebiete.ts");
const { imTeil } = await import(W + "neu/src/kern/wichtigkeit.ts");
const N = Number(process.argv[2] || 1000);
const rngVon = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const fragen = laden().fragen.filter((f) => !String(f.id).startsWith("FALL"));
const faelle = JSON.parse(readFileSync(W + "pool/pool_faelle.json", "utf8"));
const FAELLE = Array.isArray(faelle) ? faelle : faelle.faelle;
const basis = fragen.filter((f) => !["M08", "M09"].includes(f.modul) && P.simBewertbar(f) && imTeil(f, "ap1"));
const key = (f) => f.modul + "|" + f.thema;
const topf = {}; basis.forEach((f) => { (topf[key(f)] ??= []).push(f); });
const soll = {}, sb = [0, 0, 0, 0], rel = (k) => THEMA_RELEVANZ[k.split("|")[1]] || 2;
for (const k in topf) sb[P.aufgabeVon(topf[k][0])] += rel(k);
for (const k in topf) soll[k] = 25 * rel(k) / sb[P.aufgabeVon(topf[k][0])];
/* Katalogzeilen je FK */
const kat = {}; let fk = null;
for (const z of readFileSync(W + "docs/befunde/COVERAGE.md", "utf8").split("\n")) {
  const m = /^### FK0(\d)/.exec(z); if (m) { fk = "M0" + m[1]; kat[fk] = 0; } else if (/^#+ /.test(z)) fk = null;
  else if (fk && /^\| (?!Katalogpunkt|-)/.test(z) && !/^\|-/.test(z)) kat[fk]++;
}
function lauf(kette) {
  const zahl = {}, mod = {}, bl = [0, 0, 0, 0], typ = {}, stufe = {}; let n = 0, themen = 0, mehr = 0, wdh = 0, max = 0, ganz = 0;
  let benutzt = [];
  for (let i = 0; i < N; i++) {
    const rng = rngVon(1000 + i);
    if (!kette || i % 10 === 0) benutzt = [];
    const alt = new Set(benutzt);
    const punkte = P.wuerfelPunkte(4, 20, 30, 100, rng);
    const p = P.baueAP1Pruefung({ pool: fragen, faelle: FAELLE, benutzt, anzahl: 40, punkte, rng });
    benutzt = p.benutzt; ganz += p.fragen.length;
    const je = {};
    for (const f of p.fragen) {
      if (P.istFallTeil(f)) continue;
      n++; const k = key(f); zahl[k] = (zahl[k] || 0) + 1; je[k] = (je[k] || 0) + 1; mod[f.modul] = (mod[f.modul] || 0) + 1;
      bl[P.aufgabeVon(f)]++; typ[f.typ] = (typ[f.typ] || 0) + 1; stufe[f.schwierigkeit] = (stufe[f.schwierigkeit] || 0) + 1; if (alt.has(f.id)) wdh++;
    }
    themen += Object.keys(je).length; const m = Math.max(...Object.values(je)); max += m; if (m >= 4) mehr++;
  }
  /* Anteile innerhalb der Aufgabe, dann mit 25 % je Aufgabe: der Fall-Block verzerrt sonst */
  const ist = {}; for (const k in topf) ist[k] = 25 * (zahl[k] || 0) / bl[P.aufgabeVon(topf[k][0])];
  const abw = Object.keys(soll).reduce((s, k) => s + Math.abs(ist[k] - soll[k]), 0) / 2;
  const mi = {}; for (const k in ist) mi[k.slice(0, 3)] = (mi[k.slice(0, 3)] || 0) + ist[k];
  const ks = Object.values(kat).reduce((a, b) => a + b, 0);
  return { ist, abw, mi, abwKat: Object.keys(kat).reduce((s, m) => s + Math.abs((mi[m] || 0) - 100 * kat[m] / ks), 0) / 2, themen: themen / N, max: max / N, mehr: 100 * mehr / N, nie: Object.keys(soll).filter((k) => !zahl[k]), wdh: wdh / N, ganz: ganz / N, typ, stufe, n };
}
const r = lauf(false), q = lauf(true), z = (x) => x.toFixed(1).replace(".", ",");
console.log(`${N} Pruefungen, ${basis.length} geeignete Fragen, ${Object.keys(topf).length} Themen, je Pruefung ${z(r.ganz)} Fragen`);
console.log(`Abweichung vom Themen-Soll ${z(r.abw)} Punkte | je Modul gegen Katalogzeilen ${z(r.abwKat)} Punkte | Themen je Pruefung ${z(r.themen)} | groesstes Thema ${z(r.max)} Fragen | Pruefungen mit 4+ aus einem Thema ${z(r.mehr)} % | nie gezogen: ${r.nie.join(", ") || "keins"}`);
console.log(`Ketten von 10 Pruefungen: Wiederholungen je Pruefung ${z(q.wdh)}, Abweichung ${z(q.abw)}`);
console.log("Katalogzeilen", JSON.stringify(kat), "Modulanteile", JSON.stringify(Object.fromEntries(Object.entries(r.mi).sort().map(([k, v]) => [k, +v.toFixed(1)]))));
console.log("Stufen %", JSON.stringify(Object.fromEntries(Object.entries(r.stufe).map(([k, v]) => [k, +(100 * v / r.n).toFixed(1)]))), "Typen %", JSON.stringify(Object.fromEntries(Object.entries(r.typ).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, +(100 * v / r.n).toFixed(1)]))));
Object.keys(soll).sort((a, b) => Math.abs(r.ist[b] - soll[b]) - Math.abs(r.ist[a] - soll[a])).slice(0, 14).forEach((k) => console.log(`  ${k} (${topf[k].length} Fragen): Soll ${z(soll[k])} Ist ${z(r.ist[k])}`));
