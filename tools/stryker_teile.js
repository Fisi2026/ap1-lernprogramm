#!/usr/bin/env node
/* tools/stryker_teile.js - Mutationstest in Teile zerlegen und wieder zusammenfuehren (BUILD_LOG 430).
 *
 * WARUM: Ein GitHub-Job darf hoechstens 360 Min. laufen. Am 17.12.2026 brauchte der volle Lauf 336 Min.
 * (10.509 neue Mutanten in 331 Min. = 31,7 je Min. auf ubuntu-latest), am 20.12. waeren es fuer 13.016
 * Mutanten ~411 Min. gewesen - Abbruch am Limit. Und weil actions/cache nur nach gruenem Job sichert, fing
 * jede Nacht mit demselben Rueckstand an (BUILD_LOG 429). Darum (Nutzer-Entscheid 21.12.2026):
 *   * die Zahl der Teile rechnet sich JEDES MAL neu aus der Mutantenzahl - mindestens MIN_TEILE, mehr,
 *     sobald ein Teil selbst ohne Zwischenstand (kalt) das Zeitbudget sprengen wuerde;
 *   * alle Teile lesen denselben gemeinsamen Zwischenstand (incremental.json) und ihre Ausgaben werden
 *     wieder zu einem zusammengefuehrt - aendert sich die Teilezahl, geht kein Ergebnis verloren
 *     (Stryker ordnet Ergebnisse je Datei und Stelle zu, Dateien ausserhalb von --mutate stoeren nicht:
 *     core/dist/src/mutants/incremental-differ.js, collectReusableMutantsByKey).
 *
 * Aufruf (aus dem Repo-Wurzelordner):
 *   node tools/stryker_teile.js plan [--basis <incremental.json>] [--meta <meta.json>] [--aus <plan.json>]
 *        -> Plan: Teile mit Dateiliste; Gewicht je Datei = Mutanten im Zwischenstand, sonst Bytes * Faktor
 *   node tools/stryker_teile.js mutate <plan.json> <teil>      -> Dateiliste fuer `stryker run --mutate`
 *   node tools/stryker_teile.js teile <plan.json>              -> JSON-Liste der Teilnummern (Matrix)
 *   node tools/stryker_teile.js filtern <plan.json> <teil> <ein.json> <aus.json>
 *        -> nur die Dateien dieses Teils behalten (Teil ohne neuen Zwischenstand: der alte gilt fuer seine Dateien)
 *   node tools/stryker_teile.js zusammen <aus.json> <ein.json> ...  -> Berichte vereinen (files, testFiles)
 *   node tools/stryker_teile.js messen <stryker.log> [--aus <messung.json>]
 *        -> getestete Mutanten und Minuten eines Teils aus Strykers Ausgabe
 *   node tools/stryker_teile.js rate <aus-meta.json> <messung.json> ...  -> Rate (Median) fuer den naechsten Plan
 *   node tools/stryker_teile.js --probe                        -> Selbsttest an bekannten Faellen
 * rc: 0 ok · 1 Probe falsch oder Bericht doppelt/kaputt · 2 Aufruf- oder Lesefehler
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");

/* Gemessen 21.12.2026 (BUILD_LOG 429/430), nur Rueckfall, wenn meta.json fehlt: */
const RATE_STANDARD = 31.7;        // Mutanten je Minute auf einem ubuntu-latest-Runner (17.12.: 10509 / 331,4 Min.)
const BUDGET_MIN = 200;            // Ziel je Teil, kalt; Rest bis timeout-minutes 340: Probelauf ~5 Min., Neustarts, Streuung
const MIN_TEILE = 4;               // Nutzer 21.12.: „direkt 4 Teile oder eine automatische Anpassung“ - beides
const MAX_TEILE = 16;              // weit unter GitHubs 256 Matrix-Jobs; mehr Teile = mehr Probelaeufe (je ~5 Min.)
const RATE_GRENZEN = [10, 100];    // Messwerte ausserhalb gelten als Fehlmessung -> RATE_STANDARD
const MIN_GETESTET = 300;          // ein Teil mit weniger neuen Mutanten taugt nicht als Ratenmessung

/** @typedef {{ mutants?: Array<Record<string, unknown>>, source?: string, language?: string }} BerichtDatei */
/** @typedef {{ files?: Record<string, BerichtDatei>, testFiles?: Record<string, unknown>, [k: string]: unknown }} Bericht */
/** @typedef {{ datei: string, gewicht: number, bekannt: boolean }} Gewicht */
/** @typedef {{ teil: number, dateien: string[], mutanten: number }} Teil */
/** @typedef {{ anzahl: number, rate: number, budget: number, summe: number, kalt_min_je_teil: number, teile: Teil[] }} Plan */

/** Glob -> RegExp (nur was stryker.config.json nutzt: `**`, `*`, `?`). @param {string} g */
function globRegex(g) {
  let r = "";
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === "*" && g[i + 1] === "*") { r += g[i + 2] === "/" ? "(?:.*/)?" : ".*"; i += g[i + 2] === "/" ? 2 : 1; }
    else if (c === "*") r += "[^/]*";
    else if (c === "?") r += "[^/]";
    else r += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${r}$`);
}

/** Welche Pfade (relativ, mit /) waehlen die mutate-Muster? @param {string[]} pfade @param {string[]} muster */
function auswahl(pfade, muster) {
  const ja = muster.filter((m) => !m.startsWith("!")).map(globRegex);
  const nein = muster.filter((m) => m.startsWith("!")).map((m) => globRegex(m.slice(1)));
  return pfade.filter((p) => ja.some((r) => r.test(p)) && !nein.some((r) => r.test(p))).sort();
}

/** Alle Dateien unter `wurzel/start`, relativ zu `wurzel`. @param {string} wurzel @param {string} start @returns {string[]} */
function dateienUnter(wurzel, start) {
  /** @type {string[]} */
  const aus = [];
  const gehe = (/** @type {string} */ rel) => {
    for (const e of fs.readdirSync(path.join(wurzel, rel), { withFileTypes: true })) {
      if (e.name === "node_modules" || e.name.startsWith(".")) continue;
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) gehe(r); else aus.push(r);
    }
  };
  if (fs.existsSync(path.join(wurzel, start))) gehe(start);
  return aus;
}

/** Berichtsschluessel auf den Pfad relativ zu neu/ bringen (Stryker schreibt relativ oder absolut).
 * @param {string} k */
function normPfad(k) {
  const s = k.replace(/\\/g, "/");
  const i = s.lastIndexOf("/neu/");
  return i >= 0 ? s.slice(i + 5) : s.replace(/^\.\//, "");
}

/** Gewichte: Mutanten aus dem Zwischenstand, sonst Bytes * (Mutanten je Byte der bekannten Dateien).
 * @param {Array<{ datei: string, bytes: number }>} dateien @param {Bericht | null} basis @param {number} faktorStandard
 * @returns {Gewicht[]} */
function gewichte(dateien, basis, faktorStandard) {
  /** @type {Map<string, number>} */
  const bekannt = new Map();
  for (const [k, d] of Object.entries(basis?.files || {})) bekannt.set(normPfad(k), (d.mutants || []).length);
  let mb = 0, bb = 0;
  for (const d of dateien) if (bekannt.has(d.datei)) { mb += bekannt.get(d.datei) || 0; bb += d.bytes; }
  const faktor = bb > 0 && mb > 0 ? mb / bb : faktorStandard;
  return dateien.map((d) => bekannt.has(d.datei)
    ? { datei: d.datei, gewicht: bekannt.get(d.datei) || 0, bekannt: true }
    : { datei: d.datei, gewicht: Math.max(1, Math.round(d.bytes * faktor)), bekannt: false });
}

/** Teilezahl und Verteilung (groesste Datei zuerst in den leichtesten Teil).
 * @param {Gewicht[]} g @param {number} rate @param {number} budget @returns {Plan} */
function planen(g, rate, budget) {
  const summe = g.reduce((s, x) => s + x.gewicht, 0);
  const anzahl = Math.min(MAX_TEILE, Math.max(MIN_TEILE, Math.ceil(summe / (rate * budget))));
  /** @type {Teil[]} */
  const teile = Array.from({ length: anzahl }, (_x, i) => ({ teil: i + 1, dateien: [], mutanten: 0 }));
  for (const x of [...g].sort((a, b) => b.gewicht - a.gewicht || a.datei.localeCompare(b.datei))) {
    const t = teile.reduce((a, b) => (b.mutanten < a.mutanten ? b : a));
    t.dateien.push(x.datei); t.mutanten += x.gewicht;
  }
  for (const t of teile) t.dateien.sort();
  const groesstes = Math.max(...teile.map((t) => t.mutanten));
  return { anzahl, rate, budget, summe, kalt_min_je_teil: Math.round(groesstes / rate), teile };
}

/** Rate aus meta.json, sonst Standard. @param {unknown} meta @returns {number} */
function rateAus(meta) {
  const r = meta && typeof meta === "object" ? Number(/** @type {Record<string, unknown>} */ (meta).rate) : NaN;
  return Number.isFinite(r) && r >= RATE_GRENZEN[0] && r <= RATE_GRENZEN[1] ? r : RATE_STANDARD;
}

/** Testnummern vereinheitlichen: Stryker zaehlt die Tests je Lauf neu durch - dieselbe Nummer meint in zwei Teilen
 * verschiedene Tests (A166, Lauf 50872619112: 3421 von 3639). Ein Test ist Datei + Name + Stelle (+ wievielter gleicher).
 * @param {Bericht} b @param {Record<string, unknown>} tests  Ziel (waechst) @param {Map<string, string>} nummern  Schluessel -> neue Nummer
 * @returns {Map<string, string>} alte -> neue Nummer */
function vereineTests(b, tests, nummern) {
  /** @type {Map<string, string>} */
  const neu = new Map();
  for (const [datei, roh] of Object.entries(b.testFiles || {})) {
    const t = /** @type {{ tests?: Array<{ id: string, name: string, location?: { start?: unknown } }> }} */ (roh);
    if (!Array.isArray(t?.tests)) { if (!(datei in tests)) tests[datei] = roh; continue; }
    if (!(datei in tests)) tests[datei] = { ...t, tests: [] };
    const ziel = /** @type {{ tests: unknown[] }} */ (tests[datei]).tests;
    /** @type {Map<string, number>} */
    const wievielter = new Map();
    for (const x of t.tests) {
      const k = JSON.stringify([datei, x.name, x.location?.start ?? null]);
      const n = wievielter.get(k) || 0;
      wievielter.set(k, n + 1);
      let id = nummern.get(`${k}#${n}`);
      if (id === undefined) { id = String(nummern.size); nummern.set(`${k}#${n}`, id); ziel.push({ ...x, id }); }
      neu.set(x.id, id);
    }
  }
  return neu;
}

/** Berichte vereinen; eine Datei in zwei Berichten ist ein Fehler (Teile sind disjunkt).
 * @param {Bericht[]} berichte @returns {{ bericht: Bericht | null, fehler: string | null }} */
function zusammen(berichte) {
  if (!berichte.length) return { bericht: null, fehler: "kein Bericht" };
  /** @type {Bericht} */
  const aus = { ...berichte[0], files: {}, testFiles: {} };
  const files = /** @type {Record<string, BerichtDatei>} */ (aus.files);
  const tests = /** @type {Record<string, unknown>} */ (aus.testFiles);
  /** @type {Map<string, string>} */
  const nummern = new Map();
  for (const b of berichte) {
    if (!b || typeof b.files !== "object" || b.files === null) return { bericht: null, fehler: "Bericht ohne files" };
    const neu = vereineTests(b, tests, nummern);
    const um = (/** @type {unknown} */ ids) => /** @type {string[]} */ (ids).map((i) => neu.get(i) ?? i);
    for (const [k, d] of Object.entries(b.files)) {
      if (k in files) return { bericht: null, fehler: `Datei doppelt: ${k}` };
      files[k] = !d.mutants ? d : { ...d, mutants: d.mutants.map((m) => ({
        ...m, ...(m.coveredBy ? { coveredBy: um(m.coveredBy) } : {}), ...(m.killedBy ? { killedBy: um(m.killedBy) } : {}) })) };
    }
  }
  return { bericht: aus, fehler: null };
}

/** Nur die Dateien eines Teils. @param {Bericht} b @param {string[]} dateien @returns {Bericht} */
function filtern(b, dateien) {
  const soll = new Set(dateien);
  /** @type {Record<string, BerichtDatei>} */
  const files = {};
  for (const [k, d] of Object.entries(b.files || {})) if (soll.has(normPfad(k))) files[k] = d;
  return { ...b, files };
}

/** Getestete Mutanten und Minuten aus Strykers Textausgabe. @param {string} log
 * @returns {{ getestet: number, minuten: number } | null} */
function messen(log) {
  const t = log.replace(/\x1b\[[0-9;]*m/g, "");
  const wieder = t.match(/(\d+) of (\d+) mutant result\(s\) are reused/);
  const instr = t.match(/Instrumented \d+ source file\(s\) with (\d+) mutant\(s\)/);
  const fertig = t.match(/Done in (?:(\d+) minutes? and )?(\d+) seconds?/);
  if (!fertig || (!wieder && !instr)) return null;
  const getestet = wieder ? Number(wieder[2]) - Number(wieder[1]) : Number(instr?.[1]);
  return { getestet, minuten: Number(fertig[1] || 0) + Number(fertig[2]) / 60 };
}

/** Median der tauglichen Messungen, sonst null. @param {Array<{ getestet: number, minuten: number } | null>} m */
function rateMedian(m) {
  const r = m.filter((x) => x && x.getestet >= MIN_GETESTET && x.minuten > 0)
    .map((x) => /** @type {{ getestet: number, minuten: number }} */ (x).getestet / /** @type {{ getestet: number, minuten: number }} */ (x).minuten)
    .filter((x) => x >= RATE_GRENZEN[0] && x <= RATE_GRENZEN[1]).sort((a, b) => a - b);
  if (!r.length) return null;
  const h = Math.floor(r.length / 2);
  return r.length % 2 ? r[h] : (r[h - 1] + r[h]) / 2;
}

function probe() {
  /** @type {Array<[string, () => boolean]>} */
  const faelle = [];
  const fall = (/** @type {string} */ n, /** @type {() => boolean} */ f) => faelle.push([n, f]);
  const muster = ["src/kern/**/*.ts", "src/server/**/*.ts", "!src/**/*.test.ts", "!src/server/fragen-ids.ts", "!src/kern/tabellen/**"];
  const pfade = ["src/kern/a.ts", "src/kern/neutypen/b.ts", "src/kern/a.test.ts", "src/kern/tabellen/t.ts", "src/server/fragen-ids.ts",
    "src/server/api.ts", "src/huelle/x.ts", "src/kern/c.tsx"];
  fall("Glob: Unterordner ja, Tests/tabellen/fragen-ids/andere Ordner/.tsx nein",
    () => JSON.stringify(auswahl(pfade, muster)) === JSON.stringify(["src/kern/a.ts", "src/kern/neutypen/b.ts", "src/server/api.ts"]));
  const klein = gewichte([{ datei: "a", bytes: 100 }, { datei: "b", bytes: 100 }], { files: { a: { mutants: Array(50).fill({}) } } }, 1);
  fall("Gewicht: unbekannte Datei ueber den gemessenen Faktor (50 Mutanten / 100 Byte -> b = 50)",
    () => klein[0].gewicht === 50 && klein[0].bekannt && klein[1].gewicht === 50 && !klein[1].bekannt);
  fall("Gewicht: absoluter Berichtspfad zaehlt wie relativer",
    () => gewichte([{ datei: "src/kern/a.ts", bytes: 1 }], { files: { "/home/r/x/neu/src/kern/a.ts": { mutants: [{}, {}] } } }, 9)[0].gewicht === 2);
  fall("Plan: wenig Mutanten -> genau MIN_TEILE", () => planen(klein, 31.7, 200).anzahl === MIN_TEILE);
  /** @type {Gewicht[]} */
  const viel = Array.from({ length: 200 }, (_x, i) => ({ datei: `f${String(i).padStart(3, "0")}`, gewicht: 150 + (i % 7) * 20, bekannt: true }));
  const pv = planen(viel, 31.7, 200);
  const summe = viel.reduce((s, x) => s + x.gewicht, 0);
  fall(`Plan: ${summe} Mutanten -> ${Math.ceil(summe / (31.7 * 200))} Teile (mehr als MIN, aus Rate*Budget)`,
    () => pv.anzahl === Math.max(MIN_TEILE, Math.ceil(summe / (31.7 * 200))) && pv.anzahl > MIN_TEILE);
  const alle = pv.teile.flatMap((t) => t.dateien);
  fall("Plan: jede Datei genau einmal", () => alle.length === viel.length && new Set(alle).size === viel.length);
  fall("Plan: jeder Teil unter dem Budget",
    () => pv.teile.every((t) => t.mutanten / 31.7 <= 200) && pv.teile.every((t) => t.dateien.length > 0));
  fall("Plan: Obergrenze MAX_TEILE haelt", () => planen([{ datei: "x", gewicht: 10_000_000, bekannt: true }], 31.7, 200).anzahl === MAX_TEILE);
  fall("Rate: meta fehlt/unsinnig -> Standard, gueltig -> uebernommen",
    () => rateAus(null) === RATE_STANDARD && rateAus({ rate: 5 }) === RATE_STANDARD && rateAus({ rate: 40 }) === 40);
  const z = zusammen([{ files: { a: { mutants: [] } }, testFiles: { t: 1 }, schemaVersion: "2" }, { files: { b: { mutants: [] } }, testFiles: { t: 2, u: 3 } }]);
  fall("Zusammen: Dateien vereint, testFiles ohne Doppel, Kopf vom ersten",
    () => !z.fehler && Object.keys(z.bericht?.files || {}).join() === "a,b" && Object.keys(z.bericht?.testFiles || {}).join() === "t,u" && z.bericht?.schemaVersion === "2");
  const ta = { id: "0", name: "A" }, tb = { id: "1", name: "B" };
  const zn = zusammen([
    { files: { a: { mutants: [{ coveredBy: ["1"] }] } }, testFiles: { t: { tests: [ta, tb] } } },
    { files: { b: { mutants: [{ coveredBy: ["0", "2"], killedBy: ["0"] }] } }, testFiles: { t: { tests: [{ id: "0", name: "B" }, { id: "1", name: "A" }, { id: "2", name: "C" }] } } },
  ]).bericht;
  fall("Zusammen: gleiche Nummer, anderer Test -> coveredBy/killedBy zeigen weiter auf den eigenen Test (A166)",
    () => JSON.stringify(zn?.testFiles?.t) === JSON.stringify({ tests: [ta, tb, { id: "2", name: "C" }] })
      && JSON.stringify([zn?.files?.a.mutants, zn?.files?.b.mutants]) === JSON.stringify([[{ coveredBy: ["1"] }], [{ coveredBy: ["1", "2"], killedBy: ["1"] }]]));
  const voll = { files: { "/r/neu/src/kern/a.ts": { mutants: [{}] }, "src/kern/b.ts": {}, "src/server/c.ts": {} }, testFiles: { t: 1 } };
  const f1 = filtern(voll, ["src/kern/a.ts", "src/server/c.ts"]);
  fall("Filtern: nur Dateien des Teils (absolut wie relativ), testFiles bleiben",
    () => Object.keys(f1.files || {}).join() === "/r/neu/src/kern/a.ts,src/server/c.ts" && f1.testFiles?.t === 1);
  fall("Filtern + Zusammen: alter Stand fuer Teil A, neuer fuer Teil B -> keine Doppel",
    () => zusammen([filtern(voll, ["src/kern/a.ts"]), filtern(voll, ["src/kern/b.ts", "src/server/c.ts"])]).fehler === null);
  fall("Zusammen: dieselbe Datei in zwei Teilen ist ROT",
    () => zusammen([{ files: { a: {} } }, { files: { a: {} } }]).fehler === "Datei doppelt: a");
  const log = "\x1b[32mINFO\x1b[39m Instrumented 20 source file(s) with 5000 mutant(s)\n\tResult:\t\t\x1b[93m1200\x1b[39m of 5000 mutant result(s) are reused.\nINFO MutationTestExecutor Done in 120 minutes and 30 seconds.";
  const m = messen(log);
  fall("Messen: 3800 getestet in 120,5 Min. (Farbcodes entfernt)", () => m !== null && m.getestet === 3800 && Math.abs(m.minuten - 120.5) < 1e-9);
  fall("Messen: ohne Wiederverwendungszeile zaehlt Instrumented; abgebrochener Lauf -> null",
    () => messen("Instrumented 3 source file(s) with 400 mutant(s)\nDone in 7 seconds")?.getestet === 400 && messen("Instrumented 3 source file(s) with 400 mutant(s)") === null);
  fall("Rate: Median nur aus tauglichen Messungen (zu klein und unsinnig fallen weg)",
    () => rateMedian([{ getestet: 3000, minuten: 100 }, { getestet: 4000, minuten: 100 }, { getestet: 100, minuten: 1 }, { getestet: 9000, minuten: 10 }]) === 35
      && rateMedian([null]) === null);
  let ok = 0;
  for (const [n, f] of faelle) {
    let r = false;
    try { r = f(); } catch (e) { console.log(`  Ausnahme: ${e instanceof Error ? e.message : String(e)}`); }
    console.log(`${r ? "ok  " : "FALSCH"} ${n}`);
    if (r) ok++;
  }
  console.log(`[stryker_teile] Probe ${ok}/${faelle.length}`);
  return ok === faelle.length ? 0 : 1;
}

/** @param {string} datei @returns {unknown} */
function lies(datei) { return JSON.parse(fs.readFileSync(datei, "utf8")); }

/** @param {string[]} args @param {string} name @returns {string | null} */
function opt(args, name) { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : null; }

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  const wurzel = process.cwd();
  try {
    if (cmd === "--probe") return probe();
    if (cmd === "plan") {
      const cfg = /** @type {{ mutate: string[] }} */ (lies(path.join(wurzel, "neu/stryker.config.json")));
      const neu = path.join(wurzel, "neu");
      const pfade = auswahl(dateienUnter(neu, "src"), cfg.mutate);
      const basisPfad = opt(args, "--basis");
      const basis = basisPfad && fs.existsSync(basisPfad) ? /** @type {Bericht} */ (lies(basisPfad)) : null;
      const metaPfad = opt(args, "--meta");
      const rate = rateAus(metaPfad && fs.existsSync(metaPfad) ? lies(metaPfad) : null);
      /* Rueckfall-Faktor gemessen 21.12.2026: 19390 instrumentierte Mutanten (Lauf 20.12.) / 703954 Byte der 91 Dateien */
      const g = gewichte(pfade.map((p) => ({ datei: p, bytes: fs.statSync(path.join(neu, p)).size })), basis, 0.02754);
      const plan = planen(g, rate, BUDGET_MIN);
      const aus = opt(args, "--aus");
      if (aus) fs.writeFileSync(aus, JSON.stringify(plan, null, 1) + "\n");
      const bek = g.filter((x) => x.bekannt).length;
      console.log(`[stryker_teile] ${pfade.length} Dateien (${bek} mit Mutantenzahl aus dem Zwischenstand) · ${plan.summe} Mutanten · `
        + `Rate ${rate.toFixed(1)}/Min. · ${plan.anzahl} Teile · groesster Teil kalt ~${plan.kalt_min_je_teil} Min. (Budget ${BUDGET_MIN})`);
      for (const t of plan.teile) console.log(`  Teil ${t.teil}: ${t.dateien.length} Dateien, ${t.mutanten} Mutanten`);
      return 0;
    }
    if (cmd === "mutate" || cmd === "teile") {
      const plan = /** @type {Plan} */ (lies(args[0]));
      if (cmd === "teile") { console.log(JSON.stringify(plan.teile.map((t) => t.teil))); return 0; }
      const t = plan.teile.find((x) => x.teil === Number(args[1]));
      if (!t || !t.dateien.length) { console.error(`[stryker_teile] Teil ${args[1]} fehlt im Plan`); return 2; }
      console.log(t.dateien.join(","));
      return 0;
    }
    if (cmd === "filtern") {
      const [planDatei, teil, ein, aus] = args;
      const t = /** @type {Plan} */ (lies(planDatei)).teile.find((x) => x.teil === Number(teil));
      if (!t || !ein || !aus) { console.error("Aufruf: filtern <plan.json> <teil> <ein.json> <aus.json>"); return 2; }
      const f = filtern(/** @type {Bericht} */ (lies(ein)), t.dateien);
      fs.writeFileSync(aus, JSON.stringify(f));
      console.log(`[stryker_teile] Teil ${teil}: ${Object.keys(f.files || {}).length} von ${t.dateien.length} Dateien aus ${ein}`);
      return 0;
    }
    if (cmd === "zusammen") {
      const [aus, ...ein] = args;
      if (!aus || !ein.length) { console.error("Aufruf: zusammen <aus.json> <ein.json> ..."); return 2; }
      const z = zusammen(ein.map((d) => /** @type {Bericht} */ (lies(d))));
      if (!z.bericht) { console.error(`[stryker_teile] ${z.fehler}`); return 1; }
      fs.writeFileSync(aus, JSON.stringify(z.bericht));
      console.log(`[stryker_teile] ${ein.length} Bericht(e) -> ${aus}: ${Object.keys(z.bericht.files || {}).length} Dateien`);
      return 0;
    }
    if (cmd === "messen") {
      const m = messen(fs.readFileSync(args[0], "utf8"));
      const aus = opt(args, "--aus");
      if (aus) fs.writeFileSync(aus, JSON.stringify(m) + "\n");
      console.log(`[stryker_teile] Messung: ${m ? `${m.getestet} Mutanten in ${m.minuten.toFixed(1)} Min.` : "keine (Lauf nicht fertig)"}`);
      return 0;
    }
    if (cmd === "rate") {
      const [aus, ...ein] = args;
      if (!aus) { console.error("Aufruf: rate <aus-meta.json> <messung.json> ..."); return 2; }
      const r = rateMedian(ein.map((d) => /** @type {{ getestet: number, minuten: number } | null} */ (lies(d))));
      const alt = fs.existsSync(aus) ? rateAus(lies(aus)) : RATE_STANDARD;
      fs.writeFileSync(aus, JSON.stringify({ rate: r ?? alt, gemessen: r !== null }) + "\n");
      console.log(`[stryker_teile] Rate fuer den naechsten Plan: ${(r ?? alt).toFixed(1)}/Min. (${r !== null ? "gemessen" : "beibehalten"})`);
      return 0;
    }
  } catch (e) {
    console.error(`[stryker_teile] ${e instanceof Error ? e.message : String(e)}`);
    return 2;
  }
  console.error("Aufruf: node tools/stryker_teile.js plan|mutate|teile|filtern|zusammen|messen|rate|--probe (Kopf der Datei)");
  return 2;
}

process.exitCode = main();
