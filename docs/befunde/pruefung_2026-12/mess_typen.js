#!/usr/bin/env node
/* mess_typen.js (BR3, 22.12.2026) - Teilpunkte der geschlossenen Fragetypen am ganzen Pool messen.
   Je Typ der mittlere Anteil 0..1 fuer: richtig, ein Fehler, nichts angekreuzt/leer, alles angekreuzt, blind geraten.
   Aufruf: node docs/befunde/pruefung_2026-12/mess_typen.js [--probe] */
"use strict";
const path = require("path");
const R = path.join(__dirname, "..", "..", "..");
const L = require(path.join(R, "tools", "kern.js"));
const { teilPunkte } = require(path.join(R, "neu", "src", "kern", "teilpunkte.ts"));
const { laden } = require(path.join(R, "tools", "pool_laden.js"));

let s = 2026;
const zufall = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
const w = (n) => Math.floor(zufall() * n);
const misch = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = w(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const obj = (a) => Object.fromEntries(a.map((x, i) => [i, x]));
const anders = (n, i) => (i + 1 + w(n - 1)) % n;
const mal = (f, n, g) => { let x = 0; for (let i = 0; i < n; i++) x += teilPunkte(f, g()); return x / n; };

/* Je Typ: [richtig, ein Fehler, leer, alles, geraten]; undefined = gibt es bei diesem Typ nicht. */
const REGEL = {
  mc: (f) => [f.loesungIndex, anders(f.optionen.length, f.loesungIndex), null, undefined, () => w(f.optionen.length)],
  hotspot: (f) => { const r = f.zonen.findIndex((z) => z.richtig); return [r, f.zonen.findIndex((z) => !z.richtig), null, undefined, () => w(f.zonen.length)]; },
  fehlersuche: (f) => [f.fehlerZeile, anders(f.zeilen.length, f.fehlerZeile), null, undefined, () => w(f.zeilen.length)],
  mehrfach: (f) => { const n = f.optionen.length; return [f.loesungIndizes, f.loesungIndizes.slice(1), [], [...Array(n).keys()], () => [...Array(n).keys()].filter(() => w(2))]; },
  mtf: (f) => { const r = f.aussagen.map((a) => !!a.wahr); return [r, r.map((x, i) => (i ? x : !x)), [], r.map(() => true), () => r.map(() => !w(2))]; },
  kreuztabelle: (f) => { const l = f.loesung, m = (g) => l.map((z, i) => z.map((x, j) => g(!!x, i, j)));
    return [m((x) => x), m((x, i, j) => (i || j ? x : !x)), m(() => false), m(() => true), () => l.map((z) => { const k = w(z.length); return z.map((_, j) => j === k); })]; },
  szenario2: (f) => { const a = f.schritt1, b = f.schritt2; return [{ s1: a.loesungIndex, s2: b.loesungIndex }, { s1: anders(a.optionen.length, a.loesungIndex), s2: b.loesungIndex }, {}, undefined,
    () => ({ s1: w(a.optionen.length), s2: w(b.optionen.length) })]; },
  reihenfolge: (f) => { const r = [...f.schritte.keys()]; return [r, [...r.slice(1), 0], [], undefined, () => misch(r.length)]; },
  dropdown: (f) => { const r = f.luecken.map((l) => l.loesung); return [r, r.map((x, i) => (i ? x : anders(f.luecken[0].optionen.length, x))), [], undefined, () => f.luecken.map((l) => w(l.optionen.length))]; },
  zuordnung: (f) => { const n = f.paare.length, r = [...Array(n).keys()], falsch = r.find((j) => f.paare[j][1] !== f.paare[0][1]); return [obj(r), obj(r.map((i) => (i ? i : falsch))), {}, undefined, () => obj(r.map(() => w(n)))]; },
  matrix: (f) => { const r = f.elemente.map((e) => e.quadrant), q = f.quadranten.length; return [obj(r), obj(r.map((x, i) => (i ? x : anders(q, x)))), {}, undefined, () => obj(r.map(() => w(q)))]; },
};
const text = (liste) => (f) => { const r = f.ziele.map((z) => z.loesung), l = f[liste]; return [obj(r), obj(r.map((x, i) => (i ? x : l.find((y) => y !== x)))), {}, undefined, () => obj(r.map(() => l[w(l.length)]))]; };
REGEL.beschriftung = text("labels"); REGEL.baukasten = text("bausteine");

function messe(fragen) {
  const sum = {};
  for (const f of fragen) {
    const t = f.typ === "bild" ? f.unterTyp || "mc" : f.typ;
    if (!REGEL[t]) continue;
    const [richtig, einer, leer, alles, geraten] = REGEL[t](f);
    const z = (sum[t] ??= { n: 0, richtig: 0, einer: 0, leer: 0, alles: 0, geraten: 0, leerMax: 0, allesMax: 0, ab: 0 });
    z.n++; z.richtig += teilPunkte(f, richtig); z.einer += teilPunkte(f, einer);
    const l = teilPunkte(f, leer); z.leer += l; z.leerMax = Math.max(z.leerMax, l);
    if (alles !== undefined) { const a = teilPunkte(f, alles); z.alles += a; z.allesMax = Math.max(z.allesMax, a); if (a >= 0.5) z.ab++; }
    z.geraten += mal(f, 200, geraten);
  }
  return sum;
}
function alleFragen() {
  const p = laden();
  const faelle = (p.faelle ?? []).flatMap((x) => x.teilaufgaben ?? x.aufgaben ?? x.fragen ?? []);
  return [...p.fragen, ...faelle];
}
if (process.argv.includes("--probe")) {
  const f = { typ: "mc", optionen: ["a", "b"], loesungIndex: 1 }, m = messe([f]).mc;
  const ok = m.richtig === 1 && m.einer === 0 && m.geraten > 0.3 && m.geraten < 0.7;
  console.log(ok ? "PROBE OK" : "PROBE ROT"); process.exit(ok ? 0 : 1);
}
const p = (x, n) => (100 * x / n).toFixed(0).padStart(4);
console.log("Typ            n  richtig  1Fehler  leer(max)  alles(max, ab ½)  geraten   in %");
for (const [t, z] of Object.entries(messe(alleFragen()))) console.log(t.padEnd(13), String(z.n).padStart(3), p(z.richtig, z.n), "   ", p(z.einer, z.n), "   ",
  p(z.leer, z.n), "(" + p(z.leerMax, 1).trim() + ")", "   ", p(z.alles, z.n), "(" + p(z.allesMax, 1).trim() + ", " + z.ab + ")", "   ", p(z.geraten, z.n));
