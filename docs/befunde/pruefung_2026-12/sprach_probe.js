#!/usr/bin/env node
/* sprach_probe.js (Z480) - kostet ein Schreibfehler des Prueflings Punkte, und bringt er einer falschen Antwort welche?
     node --no-warnings docs/befunde/pruefung_2026-12/sprach_probe.js [--einzeln] [--jede <n>]   je Fehlerart: Antworten mit Verlust, einzelne Proben mit Verlust
   Offene Fragen: alle Antworten „richtig“ (ab 0,75) und „falsch“ aus d3/, dazu die Musterantwort. Getippte Fragen: jede akzeptierte Fassung.
   Je Probe genau EIN Schreibfehler an EINEM Wort (ab 5 Buchstaben, ohne Ziffer); ue/ss, Gross/Klein, Satzzeichen auf die ganze Antwort.
   Konsole: nur Gross/Klein, Leerzeichen. Gerechnet mit `punkte` aus mess_d3.js, nie mit einem Nachbau. */
"use strict";
const fs = require("fs"), path = require("path");
const W = path.resolve(__dirname, "../../.."), M = new module.constructor();
const quelle = fs.readFileSync(path.join(__dirname, "mess_d3.js"), "utf8");
M.paths = module.paths; M.filename = path.join(__dirname, "x.js");
M._compile(quelle.slice(0, quelle.indexOf("/** Fehlende Angaben")).replace(/^#!.*\n/, "").replace(/__dirname/g, JSON.stringify(__dirname)) + "\nmodule.exports={punkte,muster,laden,offen,getippt};", M.filename);
const { punkte, laden, offen } = M.exports;
const EINZELN = process.argv.includes("--einzeln"), JEDE = Number(process.argv[process.argv.indexOf("--jede") + 1]) || 1;   // --jede 4: nur jede vierte offene Antwort
const NACHBAR = { a: "s", b: "v", c: "x", d: "f", e: "r", f: "g", g: "h", h: "j", i: "o", j: "k", k: "l", l: "k", m: "n", n: "m", o: "p", p: "o", q: "w", r: "t", s: "d", t: "z", u: "i", v: "b", w: "e", x: "c", y: "x", z: "u" };
const mitte = (w) => { for (let i = Math.floor(w.length / 2); i > 0; i--) if (w[i] !== w[i - 1] && /^\p{L}{2}$/u.test(w.slice(i - 1, i + 1))) return i; return -1; };
const JE_WORT = {
  dreher: (w) => { const i = mitte(w); return i < 1 ? w : w.slice(0, i - 1) + w[i] + w[i - 1] + w.slice(i + 1); },
  "dreher am Ende": (w) => (w.at(-1) === w.at(-2) ? w : w.slice(0, -2) + w.at(-1) + w.at(-2)),
  fehlt: (w) => { const i = mitte(w); return i < 1 ? w : w.slice(0, i) + w.slice(i + 1); },
  doppelt: (w) => { const i = mitte(w); return i < 1 ? w : w.slice(0, i) + w[i] + w.slice(i); },
  "falscher Buchstabe": (w) => { const i = mitte(w), n = NACHBAR[w[i]?.toLowerCase()]; return i < 1 || !n ? w : w.slice(0, i) + n + w.slice(i + 1); },
};
const GANZ = {
  "ae, oe, ue": (t) => t.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue"),
  "ss statt ß": (t) => t.replace(/ß/g, "ss"),
  klein: (t) => t.toLowerCase(), GROSS: (t) => t.replace(/ß/g, "ss").toUpperCase(),
  "ohne Satzzeichen": (t) => t.replace(/[.,;:!?](?=\s|$)/g, ""),
  "ohne Bindestrich": (t) => t.replace(/(\p{L})-(?=\p{L})/gu, "$1 "), "Bindestrich weg, zusammen": (t) => t.replace(/(\p{L}{2,})-(\p{Lu})(?=\p{Ll})/gu, (_, a, b) => a + b.toLowerCase()),
};
/** Alle Fassungen von `t` mit einem Fehler der Art `art`. */
function fassungen(t, art) {
  if (GANZ[art]) { const x = GANZ[art](t); return x === t ? [] : [x]; }
  return [...t.matchAll(/[\p{L}\d]+/gu)].filter((m) => m[0].length >= 5 && !/\d/.test(m[0]) && !/^\p{Lu}+$/u.test(m[0])).map((m) => { const n = JE_WORT[art](m[0]); return n === m[0] ? "" : t.slice(0, m.index) + n + t.slice(m.index + m[0].length); }).filter(Boolean);
}
const pool = Object.fromEntries(laden().fragen.map((f) => [f.id, f])), ARTEN = [...Object.keys(JE_WORT), ...Object.keys(GANZ)];
const proben = [];   // { id, f, art: richtig|falsch|getippt, texte: [Text je Feld], bau }
for (const n of fs.readdirSync(path.join(__dirname, "d3")).filter((x) => /^Z\d+\w*\.json$/.test(x)))
  for (const [id, e] of Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname, "d3", n), "utf8")))) {
    const f = pool[id]; if (!f || !offen(f)) continue;
    for (const x of e?.antworten ?? []) if (["richtig", "falsch"].includes(x.art)) { const l = Array.isArray(x.a); proben.push({ id, f, art: x.art, texte: l ? x.a.map(String) : [String(x.a)], bau: (t) => (l ? t : t[0]) }); }
  }
for (const f of Object.values(pool)) {
  if (f.typ === "lueckentext" || (f.typ === "dropdown" && f.freitext)) {
    const L = f.luecken.map((l) => (Array.isArray(l) ? l : [l.optionen[l.loesung], ...(l.akzeptiert ?? [])]).map(String));
    L.forEach((l, i) => l.forEach((a) => proben.push({ id: f.id, f, art: "getippt", texte: [a], bau: (t) => L.map((x, j) => (i === j ? t[0] : x[0])) })));
  }
}
const z = Object.fromEntries(["richtig", "getippt", "falsch"].map((a) => [a, Object.fromEntries(ARTEN.map((k) => [k, { n: 0, mit: 0, p: 0, v: 0 }]))]));
let lfd = 0;
for (const p of proben) {
  if (p.art !== "getippt" && lfd++ % JEDE) continue;
  const vor = punkte(p.f, p.bau(p.texte)); if (p.art === "richtig" && vor < 0.75) continue;
  for (const k of ARTEN) {
    const s = z[p.art][k]; let hit = false, da = false;
    p.texte.forEach((t, i) => fassungen(t, k).forEach((x) => {
      const nach = punkte(p.f, p.bau(p.texte.map((y, j) => (i === j ? x : y)))), schlecht = p.art === "falsch" ? nach > vor + 1e-9 : nach < vor - 1e-9;
      da = true; s.p++; if (schlecht) { s.v++; hit = true; if (EINZELN) console.log([p.art, k, p.id, vor.toFixed(2), nach.toFixed(2), x].join("\t")); }
    }));
    if (da) s.n++; if (hit) s.mit++;
  }
}
for (const a of Object.keys(z)) {
  console.error(`\n${a === "falsch" ? "falsche Antworten, denen der Fehler Punkte BRINGT" : a === "richtig" ? "richtige offene Antworten, die Punkte VERLIEREN" : "getippte Luecken, die Punkte VERLIEREN"}`);
  for (const [k, s] of Object.entries(z[a])) console.error(`  ${k.padEnd(28)} Antworten ${String(s.mit).padStart(4)} von ${String(s.n).padStart(4)}   Proben ${String(s.v).padStart(5)} von ${s.p}`);
}
