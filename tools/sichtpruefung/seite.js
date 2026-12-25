/* Gemeinsames der alt/neu-Skripte p4, p5, p6 und rechner: Adressen der zwei Staende, neue Seite, Lernstand laden. */
const { LS_SCHLUESSEL } = require("./schluessel.js");

/** Aus `server.sh start`: alt = ausgelieferter Stand (HEAD), neu = Arbeitsbaum. */
const STAENDE = { alt: "http://127.0.0.1:8766/v2/", neu: "http://127.0.0.1:8765/v2/" };

/** Neue Seite, die Konsolen- und Seitenfehler in `fehler` sammelt.
 * @param {import("playwright-core").Browser} b @param {number} breite */
async function neueSeite(b, breite) {
  const ctx = await b.newContext({ viewport: { width: breite, height: 900 } });
  const p = await ctx.newPage();
  /** @type {string[]} */
  const fehler = [];
  p.on("console", (m) => { if (m.type() === "error") fehler.push(m.text().slice(0, 120)); });
  p.on("pageerror", (e) => fehler.push("PAGEERROR " + String(e).slice(0, 120)));
  return { ctx, p, fehler };
}

/** Oeffnet `adresse` mit diesem Lernstand. @param {import("playwright-core").Page} p @param {string} url @param {string} adresse @param {object} lernstand */
async function oeffneMitStand(p, url, adresse, lernstand) {
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.evaluate(([s, k]) => localStorage.setItem(k, s), [JSON.stringify(lernstand), LS_SCHLUESSEL]);
  await p.goto(url + adresse, { waitUntil: "networkidle" });
  await p.reload({ waitUntil: "networkidle" });   /* Falle 1: Hash-Wechsel laedt nicht neu */
}

module.exports = { STAENDE, neueSeite, oeffneMitStand };
