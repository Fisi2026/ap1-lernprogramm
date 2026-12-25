#!/usr/bin/env node
/* mess_zahlen.js (BR4, 22.12.2026) - Zahleneingaben am ganzen Pool: Welche ueblichen Schreibweisen des RICHTIGEN Werts lehnt die App ab,
   welche falschen Werte nimmt sie an? Typen: rechenassistent, kalkulation. Generierte Aufgaben mit festem Startwert.
   Aufruf: node docs/befunde/pruefung_2026-12/mess_zahlen.js [--probe] [--liste] */
"use strict";
const path = require("path");
const R = path.join(__dirname, "..", "..", "..");
const L = require(path.join(R, "tools", "kern.js"));
const { laden } = require(path.join(R, "tools", "pool_laden.js"));
const { instanziiere } = require(path.join(R, "neu", "src", "kern", "instanz.ts"));

const de = (x, d, tausend) => x.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: tausend });
/** Uebliche richtige Schreibweisen von `x` bei `d` Nachkommastellen und Einheit `e`. */
function formen(x, d, e) {
  const nk = Number.isInteger(x) ? 0 : d, a = { glatt: de(x, nk, false), tausender: de(x, nk, true), stellen: de(x, Math.max(nk, 2), true), gleich: "= " + de(x, nk, true), leer: de(x, nk, true).replace(/\./g, " ") };
  if (e) Object.assign(a, { einheit: de(x, nk, true) + " " + e, einheitGlatt: de(x, nk, false) + " " + e, einheitEng: de(x, nk, true) + e });
  return a;
}
const falsche = (x, d) => { const nk = Number.isInteger(x) ? 0 : d; return { zehnfach: de(x * 10, nk, true), tausendstel: de(x / 1000, 3, false), daneben: de(x * 1.03 + (nk ? 0.1 : 1), nk, true), minus: "-" + de(Math.abs(x) + 1, nk, false) }; };
module.exports = { formen, falsche };
if (require.main !== module) return;
const zahl = (s) => (/^-?[0-9][0-9.]*(,[0-9]+)?$/.test(s.trim()) ? L.zahlAusText(s) : NaN);
const sum = {}, liste = [];
function probe(typ, id, x, d, e, pruefe) {
  const z = (sum[typ] ??= { n: 0, ab: {}, an: {} }); z.n++;
  for (const [k, t] of Object.entries(formen(x, d, e))) if (!pruefe(t)) { z.ab[k] = (z.ab[k] ?? 0) + 1; liste.push([typ, id, "abgelehnt", k, t]); }
  for (const [k, t] of Object.entries(falsche(x, d))) if (pruefe(t)) { z.an[k] = (z.an[k] ?? 0) + 1; liste.push([typ, id, "angenommen", k, t]); }
}
if (process.argv.includes("--probe")) {
  const f = formen(1234.5, 2, "€"), ok = f.tausender === "1.234,50" && f.einheit === "1.234,50 €" && falsche(10, 0).zehnfach === "100";
  console.log(ok ? "PROBE OK" : "PROBE ROT " + JSON.stringify(f)); process.exit(ok ? 0 : 1);
}
for (const f0 of laden().fragen) {
  if (f0.typ === "rechenassistent") {
    const f = instanziiere(f0);
    f.schritte.forEach((s, i) => {
      const x = typeof s.wert === "number" ? s.wert : zahl(String((s.loesung ?? [])[0] ?? ""));
      if (Number.isFinite(x)) probe("rechenassistent", f.id + "#s" + i, x, s.dezimalen ?? 2, s.einheit, (t) => L.gradeRechenassistent({ schritte: [s] }, [t]));
    });
  } else if (f0.typ === "kalkulation") f0.zeilen.forEach((z, r) => z.forEach((c, k) => {
    const l = Array.isArray(c?.loesung) ? String(c.loesung[0]) : "", x = zahl(l);
    if (Number.isFinite(x)) probe("kalkulation", `${f0.id}#${r},${k}`, x, (l.split(",")[1] ?? "").length, "€", (t) => L.gradeKalkulation({ zeilen: [[c]] }, { "0,0": t }));
  }));
}
for (const [t, z] of Object.entries(sum)) console.log(t, z.n, "Felder | richtig, aber abgelehnt:", JSON.stringify(z.ab), "| falsch, aber angenommen:", JSON.stringify(z.an));
if (process.argv.includes("--liste")) for (const x of liste) console.log(x.join("\t"));
