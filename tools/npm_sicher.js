#!/usr/bin/env node
// tools/npm_sicher.js – npm NUR OHNE INSTALLATIONSSKRIPTE UND MIT FESTER VERSION (T3, 30.12.2026, BUILD_LOG 453).
//   node tools/npm_sicher.js           prueft *.yml, *.yaml, *.sh, *.ps1, *.bat im Repo und die .npmrc je Paketordner
//   node tools/npm_sicher.js --probe   Faelle mit bekannter Antwort
//   rc 0 sauber · 1 Befunde · 2 Fehler (nichts geprueft)
// ANLASS: Ein uebernommenes npm-Paket fuehrt Schadcode meist ueber ein Installationsskript aus, und zwar in den ersten Tagen
//   nach der Veroeffentlichung. Darum --ignore-scripts, das Lockfile (npm ci) und min-release-age.
// Auch Texte in Anfuehrungszeichen zaehlen: `bash -c "npm ci"` ist ein Befehl. In Meldungen darum einrichten.sh nennen.
// WO ER NICHTS MISST: Kommentare, Doku (*.md), Befehle aus Variablen, npm-Aufrufe in *.js und *.py. Und `npm ci` nimmt
//   eine junge Version, die schon im Lockfile steht (gemessen 30.12.2026, npm 11 und 12): die Grenze greift beim Eintragen.
"use strict";
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const TAGE = 7;
const LOCK = new Set(["ci", "clean-install", "ic", "install-clean", "cit", "install-ci-test"]);
const FREI = new Set(["install", "i", "in", "ins", "add", "it", "install-test"]);
const HEBT = new Set(["update", "up", "upgrade", "udpate"]);
/** Schalter, deren Wert als eigenes Wort folgt. */
const MIT_WERT = new Set(["--prefix", "-C", "--loglevel", "--registry", "--cache", "--userconfig", "--omit", "--include", "-w", "--workspace", "--tag"]);
const GENAU = /^(?:@[\w.-]+\/)?[\w.-]+@\d+\.\d+\.\d+(?:-[\w.-]+)?$/;

/** Zeilen mit Nummer, ohne Kommentar, Fortsetzungen (\ am Ende) zusammengezogen. @param {string} text @returns {Array<[number, string]>} */
function zeilen(text) {
  /** @type {Array<[number, string]>} */
  const aus = [];
  let offen = false;
  text.split(/\r?\n/).forEach((roh, i) => {
    const z = /^\s*(#|::|rem\b)/i.test(roh) ? "" : roh.replace(/\s#\s.*$/, "");
    const weiter = /\\$/.test(z), rein = z.replace(/\\$/, " ");
    if (offen && aus.length) aus[aus.length - 1][1] += ` ${rein}`;
    else aus.push([i + 1, rein]);
    offen = weiter;
  });
  return aus;
}

/** Schalter und uebrige Woerter eines Aufrufs. @param {string} rest */
function zerlege(rest) {
  const woerter = rest.replace(/["'`]/g, " ").trim().split(/\s+/).filter(Boolean);
  /** @type {string[]} */ const schalter = [];
  /** @type {string[]} */ const namen = [];
  for (let i = 0; i < woerter.length; i++) {
    const w = woerter[i];
    if (/^\d?>/.test(w)) { if (/^\d?>>?$/.test(w)) i++; continue; }   // Umleitung samt Ziel
    if (!w.startsWith("-")) { namen.push(w); continue; }
    schalter.push(w);
    if (MIT_WERT.has(w)) i++;
  }
  return { schalter, namen };
}

/** @param {string} rest alles hinter `npm` bis zum Befehlsende @returns {string[]} */
function pruefeNpm(rest) {
  const { schalter, namen } = zerlege(rest), befehl = namen[0] ?? "";
  if (HEBT.has(befehl)) return [`npm ${befehl} hebt Versionen`];
  if (!LOCK.has(befehl) && !FREI.has(befehl)) return [];
  const aus = [], skripte = schalter.filter(s => /^--(no-)?ignore-scripts\b/.test(s));
  if (!skripte.length || skripte.some(s => !/^--ignore-scripts(=true)?$/.test(s))) aus.push(`npm ${befehl} ohne --ignore-scripts`);
  if (FREI.has(befehl)) {
    const pakete = namen.slice(1);
    if (!pakete.length) aus.push(`npm ${befehl} ohne Paket kann das Lockfile aendern, statt dessen npm ci`);
    aus.push(...pakete.filter(p => !GENAU.test(p)).map(p => `npm ${befehl} ohne feste Version: ${p}`));
  }
  return aus;
}

/** `npx -y paket` laedt aus dem Netz; ohne -y nimmt npx das installierte. @param {string} rest @returns {string[]} */
function pruefeNpx(rest) {
  const { schalter, namen } = zerlege(rest);
  return schalter.some(s => s === "-y" || s === "--yes") && !GENAU.test(namen[0] ?? "") && /^\s*(-y|--yes)\b/.test(rest)
    ? [`npx -y ohne feste Version: ${namen[0] ?? "?"}`] : [];
}

/** @param {string} text @returns {string[]} „Zeile: Befund“ */
function pruefeText(text) {
  return zeilen(text).flatMap(([nr, z]) => [...z.matchAll(/(?<![\w./@-])(npm|npx)(?:\.cmd)?(?=\s)([^;&|()]*(?:>&\d?[^;&|()]*)*)/g)]
    .flatMap(m => (m[1] === "npm" ? pruefeNpm : pruefeNpx)(m[2])).map(b => `${nr}: ${b}`));
}

/** @param {string | null} text Inhalt der .npmrc @returns {string[]} */
function pruefeNpmrc(text) {
  if (text === null) return ["fehlt"];
  const werte = [...text.matchAll(/^\s*min-release-age\s*=\s*(\S+)/gm)].map(m => Number(m[1]));
  const aus = werte.length && werte.every(w => w >= TAGE) ? [] : [`min-release-age muss mindestens ${TAGE} sein`];
  for (const m of text.matchAll(/^\s*(before|min-release-age-exclude(?:\[\])?|ignore-scripts\s*=\s*false)\b/gm)) aus.push(`${m[1]} hebelt die Grenze aus`);
  return aus;
}

function hauptlauf() {
  const wurzel = path.join(__dirname, "..");
  const alle = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: wurzel, encoding: "utf8", maxBuffer: 1 << 26 })
    .split("\0").filter(Boolean);
  const lies = (/** @type {string} */ p) => fs.existsSync(path.join(wurzel, p)) ? fs.readFileSync(path.join(wurzel, p), "utf8") : null;
  const skripte = alle.filter(p => /\.(ya?ml|sh|ps1|bat)$/.test(p)), locks = alle.filter(p => /(^|\/)package-lock\.json$/.test(p));
  if (skripte.length < 20 || locks.length < 3) throw new Error(`nur ${skripte.length} Skripte und ${locks.length} Lockfiles gefunden - nichts geprueft`);
  // Nur was git kennt, zaehlt: eine ignorierte .npmrc kaeme nie in die CI.
  const npmrc = locks.map(p => p.replace(/package-lock\.json$/, ".npmrc"));
  const befunde = [
    ...skripte.flatMap(p => pruefeText(lies(p) ?? "").map(b => `${p}:${b}`)),
    ...npmrc.flatMap(p => pruefeNpmrc(alle.includes(p) ? lies(p) : null).map(b => `${p}: ${b}`)),
  ];
  console.log(befunde.length ? `BEFUND ${befunde.length}` : `OK ${skripte.length} Skripte, ${npmrc.length} .npmrc: npm nur ohne Installationsskripte, mit fester Version, ab ${TAGE} Tagen`);
  for (const b of befunde) console.log(`  - ${b}`);
  return befunde.length ? 1 : 0;
}

/** Text, erwarteter Teil des Befunds ("" = keiner). @type {Array<[string, string]>} */
const FAELLE = [
  ["run: npm ci --ignore-scripts --no-fund", ""],
  ["run: npm ci --no-fund --loglevel=error", "ohne --ignore-scripts"],
  ["( cd x && timeout 90 npm ci ) 2>/dev/null", "ohne --ignore-scripts"],
  ["if (cd x && npm ci --ignore-scripts >/dev/null 2>&1); then", ""],
  ["npm ci --ignore-scripts=false", "ohne --ignore-scripts"],
  ["npm ci --no-ignore-scripts --ignore-scripts", "ohne --ignore-scripts"],
  ["npm ci \\\n  --ignore-scripts", ""],
  ["npm ci \\\n  --no-fund", "ohne --ignore-scripts"],
  ["npm ci && x --ignore-scripts", "ohne --ignore-scripts"],
  ["bash -c \"npm ci\"", "ohne --ignore-scripts"],
  ["npm --prefix neu ci", "ohne --ignore-scripts"],
  ["npm --prefix neu ci --ignore-scripts", ""],
  ["npm.cmd ci", "ohne --ignore-scripts"],
  ["npm install ajv --prefix /tmp --ignore-scripts", "ohne feste Version: ajv"],
  ["npm install ajv@8.20.0 --prefix /tmp --ignore-scripts", ""],
  ["npm install ajv@8.20.0", "ohne --ignore-scripts"],
  ["npm i @types/node@24.1.0 --ignore-scripts 2>/dev/null", ""],
  ["npm i @types/node@^24 --ignore-scripts", "ohne feste Version: @types/node@^24"],
  ["npm install -g wrangler@latest --ignore-scripts", "ohne feste Version: wrangler@latest"],
  ["npm install a@1.0.0 b --ignore-scripts", "ohne feste Version: b"],
  ["npm install --ignore-scripts", "statt dessen npm ci"],
  ["npm update --ignore-scripts", "hebt Versionen"],
  ["npx -y wrangler deploy", "npx -y ohne feste Version: wrangler"],
  ["npx --yes wrangler@4.177.0 deploy", ""],
  ["npx wrangler versions deploy \"$V@100%\" -y", ""],
  ["# npm ci", ""],
  ["echo x # npm install ajv", ""],
  ["npm view ajv version; npm run bau; node npm_sicher.js", ""],
];
/** @type {Array<[string | null, string]>} */
const NPMRC = [
  ["min-release-age=7\n", ""], ["# Grund\nmin-release-age = 14\n", ""], [null, "fehlt"], ["", "mindestens 7"], ["min-release-age=3\n", "mindestens 7"],
  ["# min-release-age=7\n", "mindestens 7"], ["min-release-age=7\nmin-release-age=0\n", "mindestens 7"], ["min-release-age=7\nbefore=2030-01-01\n", "hebelt"],
  ["min-release-age=7\nignore-scripts=false\n", "hebelt"],
];
function probe() {
  const passt = (/** @type {string[]} */ b, /** @type {string} */ soll) => soll ? b.some(x => x.includes(soll)) : !b.length;
  const falsch = [
    ...FAELLE.map(([t, soll]) => ({ t, soll, ist: pruefeText(t) })),
    ...NPMRC.map(([t, soll]) => ({ t: `.npmrc ${JSON.stringify(t)}`, soll, ist: pruefeNpmrc(t) })),
  ].filter(f => !passt(f.ist, f.soll));
  for (const f of falsch) console.log(`FALSCH ${f.t}: erwartet „${f.soll || "nichts"}“, gemeldet „${f.ist.join(" · ") || "nichts"}“`);
  const alle = [...FAELLE, ...NPMRC], rot = alle.filter(([, s]) => s).length;
  console.log(`[npm_sicher] ${alle.length - falsch.length} von ${alle.length} Faellen, ${rot} muessen rot sein`);
  return falsch.length ? 1 : 0;
}

try { process.exitCode = process.argv.includes("--probe") ? probe() : hauptlauf(); }
catch (e) { console.log(`FEHLER ${e instanceof Error ? e.message : String(e)}`); process.exitCode = 2; }
