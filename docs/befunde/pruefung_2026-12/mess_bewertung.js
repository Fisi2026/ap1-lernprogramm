/* mess_bewertung.js – misst die automatische Bewertung offener Antworten am festen Testsatz (Pakete B2/B3).
     node docs/befunde/pruefung_2026-12/mess_bewertung.js [--einzeln]    Messwerte (mit --einzeln: jeder Irrtum, nur ID und Schluessel)
     node docs/befunde/pruefung_2026-12/mess_bewertung.js --probe        bekannte Faelle
     node docs/befunde/pruefung_2026-12/mess_bewertung.js --satz2        zweiter Testsatz (BW1)
   Gerechnet wird mit den Bewertern der App (PUNKTELISTE, gradeTeilpunkte), nicht mit einem Nachbau.
   Anteil der App: Punkteliste = vorgeschlagene Punkte / Maximum; sonst Stufe richtig 1, teilweise 0,5, alles andere 0.
   zu streng  = Pruefer „voll“, App unter 0,5   ·   nicht voll = Pruefer „voll“, App unter 1
   zu milde   = Pruefer „keine“, App ab 0,5     ·   Kernpunkt: Urteil je Kernpunkt gegen den Vorschlag der App */
"use strict";
const fs = require("fs");
const path = require("path");
const WURZEL = path.join(__dirname, "..", "..", "..");
const L = require(path.join(WURZEL, "tools/kern.js"));
const { PUNKTELISTE } = require(path.join(WURZEL, "neu/src/kern/neutypen/punkteliste.ts"));

/** @returns {{ anteil: number, kp: Record<string, boolean> | null }} */
function app(/** @type {any} */ f, /** @type {any} */ antwort) {
  if (!f.punkteliste) {
    const s = L.einschaetzen(antwort, f).stufe;
    return { anteil: s === "richtig" ? 1 : s === "teilweise" ? 0.5 : 0, kp: null };
  }
  const u = PUNKTELISTE.bewerte(f.punkteliste, antwort, f.musterloesung);
  const summe = u.reduce((n, e) => n + (e.vorschlag ? e.punkte : 0), 0);
  return { anteil: Math.min(1, summe / PUNKTELISTE.maximum(f.punkteliste)), kp: Object.fromEntries(u.map((e) => [e.id, e.vorschlag])) };
}

function messe(/** @type {Record<string, any>} */ pool, /** @type {any} */ fragen) {
  const z = { voll: 0, streng: 0, nichtVoll: 0, keine: 0, milde: 0, salat: 0, salatMilde: 0, kpJa: 0, kpVerpasst: 0, kpNein: 0, kpFalsch: 0 };
  /** @type {string[]} */ const einzeln = [];
  for (const id of Object.keys(fragen)) {
    const f = pool[id];
    if (!f) { einzeln.push(id + " NICHT IM POOL"); continue; }
    for (const [k, a] of Object.entries(fragen[id])) {
      const e = app(f, a.text);
      if (a.gesamt === "voll") {
        z.voll++;
        if (e.anteil < 1) z.nichtVoll++;
        if (e.anteil < 0.5) { z.streng++; einzeln.push(`${id} ${k} zu streng (${e.anteil.toFixed(2)})`); }
      }
      if (a.gesamt === "keine") {
        if (k === "w1") z.salat++; else z.keine++;
        if (e.anteil >= 0.5) { if (k === "w1") z.salatMilde++; else z.milde++; einzeln.push(`${id} ${k} zu milde (${e.anteil.toFixed(2)})`); }
      }
      if (e.kp && a.kp && k !== "w1") for (const p of Object.keys(e.kp)) {
        if (a.kp[p]) { z.kpJa++; if (!e.kp[p]) z.kpVerpasst++; } else { z.kpNein++; if (e.kp[p]) z.kpFalsch++; }
      }
    }
  }
  return { z, einzeln };
}

function probe() {
  const f = { typ: "freitext", musterloesung: "Rot und Blau", punkteliste: { punkte: [{ id: "p1", text: "Farbe rot", punkte: 1, begriffe: ["purpur"] }, { id: "p2", text: "Farbe blau", punkte: 1, begriffe: ["azurblau"] }] } };
  const pool = { X: f };
  const m = (/** @type {any} */ a) => messe(pool, { X: a }).z;
  const kp = (/** @type {boolean} */ a, /** @type {boolean} */ b) => ({ p1: a, p2: b });
  const faelle = [
    ["beide Woerter, voll", m({ r1: { text: "Purpur und Azurblau zusammen", gesamt: "voll", kp: kp(true, true) } }), { nichtVoll: 0, streng: 0, kpVerpasst: 0, kpJa: 2 }],
    ["Umschreibung verpasst", m({ r1: { text: "Tomatenfarbe und Himmelsfarbe", gesamt: "voll", kp: kp(true, true) } }), { nichtVoll: 1, streng: 1, kpVerpasst: 2 }],
    ["genau die Haelfte ist nicht zu streng", m({ r1: { text: "Purpur und Himmelsfarbe", gesamt: "voll", kp: kp(true, true) } }), { nichtVoll: 1, streng: 0 }],
    ["falsche Aussage mit Wort", m({ f1: { text: "Purpur ist eine Zahl", gesamt: "keine", kp: kp(false, false) } }), { milde: 1, kpFalsch: 1, kpNein: 2 }],
    ["Wortsalat zaehlt getrennt", m({ w1: { text: "Purpur Azurblau", gesamt: "keine", kp: kp(false, false) } }), { salat: 1, salatMilde: 1, milde: 0, kpNein: 0 }],
    ["leere Antwort", m({ f1: { text: "", gesamt: "keine", kp: kp(false, false) } }), { milde: 0, kpFalsch: 0 }],
  ];
  const falsch = faelle.filter(([, ist, soll]) => Object.entries(soll).some(([k, w]) => /** @type {any} */ (ist)[k] !== w));
  console.log(`PROBE ${falsch.length ? "ROT" : "OK"} ${faelle.length - falsch.length}/${faelle.length}`, falsch.map((x) => x[0]).join("; "));
  process.exit(falsch.length ? 1 : 0);
}

if (process.argv.includes("--probe")) probe();
const fragen = JSON.parse(fs.readFileSync(path.join(__dirname, process.argv.includes("--satz2") ? "bewertung_testsatz2.json" : "bewertung_testsatz.json"), "utf8")).fragen;
const pool = Object.fromEntries(require(path.join(WURZEL, "tools/pool_laden.js")).laden().fragen.map((/** @type {any} */ f) => [f.id, f]));
const { z, einzeln } = messe(pool, fragen);
const q = (/** @type {number} */ a, /** @type {number} */ b) => `${a} von ${b} (${b ? Math.round((100 * a) / b) : 0} %)`;
console.log("Pruefer voll,  App unter der Haelfte (zu streng):  " + q(z.streng, z.voll));
console.log("Pruefer voll,  App nicht voll:                     " + q(z.nichtVoll, z.voll));
console.log("Pruefer keine, App ab der Haelfte (zu milde):      " + q(z.milde, z.keine));
console.log("Wortsalat,     App ab der Haelfte:                 " + q(z.salatMilde, z.salat));
console.log("Kernpunkt vorhanden, App erkennt ihn nicht:        " + q(z.kpVerpasst, z.kpJa));
console.log("Kernpunkt fehlt,     App schlaegt ihn vor:         " + q(z.kpFalsch, z.kpNein));
if (process.argv.includes("--einzeln")) console.log(einzeln.join("\n"));
