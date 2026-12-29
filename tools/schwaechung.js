#!/usr/bin/env node
// tools/schwaechung.js – WAECHTER GEGEN GESCHWAECHTE PRUEFUNGEN (T1b, 29.12.2026, Nutzer-Entscheid „Ja, mit Proton-PIN“).
//   node tools/schwaechung.js --basis <rev> --kopf <rev>   vergleicht zwei Staende; rc 0 nichts geschwaecht · 1 Befunde · 2 Fehler
//   node tools/schwaechung.js --ci                         wie oben, dazu die Freigabe aus dem PR-Text (Umgebung: BASIS, KOPF, PR, REPO, PR_TEXT_DATEI)
//   node tools/schwaechung.js --probe                      Faelle mit bekannter Antwort
// Laeuft in .github/workflows/waechter.yml aus dem Stand von MAIN (pull_request_target) – ein PR kann ihn fuer sich nicht aendern.
// ⛔ Der Code des PR wird nur GELESEN (git show), nie ausgefuehrt.
// Was er vergleicht, steht unten in REGELN; eine neue Pruefdatei gehoert dort dazu. Er ersetzt nicht das Lesen des Diffs.
"use strict";
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const { freigabeGueltig } = require("./freigabe_signatur.js");

/** @typedef {(alt: string, neu: string) => string[]} Regel */

/** Code-Zeilen ohne Kommentar, Leerraum vereinheitlicht. @param {string} text */
function zeilen(text) {
  return text.split("\n").map(z => z.trim().replace(/\s+/g, " ")).filter(z => z && !/^(#|\/\/|\*|\/\*)/.test(z));
}

/** Zeilen aus `alt`, die in `neu` (mit ihrer Anzahl) nicht mehr stehen. @param {string[]} alt @param {string[]} neu */
function fehlend(alt, neu) {
  /** @type {Map<string, number>} */
  const da = new Map();
  for (const z of neu) da.set(z, (da.get(z) || 0) + 1);
  return alt.filter(z => {
    const n = da.get(z) || 0;
    if (n) da.set(z, n - 1);
    return !n;
  });
}

/** Neue Zeilen, die eine Pruefung aushebeln koennen. @type {Array<[RegExp, string]>} */
const AUSHEBELN = [
  [/\|\| *(true|:)(\s|;|\)|"|$)/, "Fehler wird verschluckt (|| true)"],
  [/\bset \+e\b/, "Fehler wird verschluckt (set +e)"],
  [/(^|[;&{] *|then )exit 0\b/, "vorzeitig gruen (exit 0)"],
  [/\bif (false|\[ 0 ?-eq 1 ?\])/, "abgeschaltet (if false)"],
  [/continue-on-error: *(?!false)/, "Fehler zaehlt nicht (continue-on-error)"],
];
/** @param {string[]} alt @param {string[]} neu */
function aushebeln(alt, neu) {
  const dazu = fehlend(neu, alt);
  return AUSHEBELN.flatMap(([muster, was]) => {
    const vorher = alt.filter(z => muster.test(z)).length, nachher = neu.filter(z => muster.test(z)).length;
    return nachher > vorher ? dazu.filter(z => muster.test(z)).map(z => `${was}: ${z}`) : [];
  });
}

/** Kleine Dateien, in denen jede entfernte oder geaenderte Zeile zaehlt. @type {Regel} */
const jedeZeile = (alt, neu) => {
  const a = zeilen(alt), n = zeilen(neu);
  return [...fehlend(a, n).map(z => `Zeile entfernt oder geaendert: ${z}`), ...aushebeln(a, n)];
};

/** Einstellungen: nur Hooks und Verbote zaehlen – eine Erlaubnis weniger ist strenger. @type {Regel} */
const hooks = (alt, neu) => fehlend(zeilen(alt), zeilen(neu)).filter(z => /tools\/|"matcher"|"deny"/.test(z) && !/^"[A-Z]\w+\(/.test(z))
  .map(z => `Hook oder Verbot entfernt oder geaendert: ${z}`);

const PRUEFZEILE = /--probe|--pruefe|\bnpx (vitest|tsc|oxlint)|grep -v|exit [12]\b|FEHLER|\bif\b/;
/** check.sh und die Waechter: Meldungen zaehlen, Pruefzeilen vergleichen. @type {Regel} */
const pruefskript = (alt, neu) => {
  const a = zeilen(alt).map(z => z.replace(/ ?\\$/, "")), n = zeilen(neu).map(z => z.replace(/ ?\\$/, ""));
  const zahl = (/** @type {string[]} */ l) => l.join("\n").split(/\bmelde "/).length - 1;
  const weg = fehlend(a, n);
  const aus = weg.filter(z => /^4[a-z0-9_]+$|^(offline|utf8|antimuster|rhaus)$/.test(z)).map(z => `Waechter nicht mehr aufgerufen: ${z}`);
  if (zahl(n) < zahl(a)) aus.push(`weniger Fehlermeldungen: ${zahl(a)} -> ${zahl(n)}`);
  return [...aus, ...weg.filter(z => PRUEFZEILE.test(z)).map(z => `Pruefzeile entfernt oder geaendert: ${z}`), ...aushebeln(a, n)];
};

/** Workflow in Abschnitte je Job zerlegen; alles vor `jobs:` heisst „(Kopf)“. @param {string} text */
function jobs(text) {
  /** @type {Map<string, string[]>} */
  const aus = new Map([["(Kopf)", []]]);
  let job = "(Kopf)", inJobs = false;
  for (const roh of text.split("\n")) {
    if (/^jobs:/.test(roh)) { inJobs = true; continue; }
    const m = inJobs && /^ {2}([\w-]+): *(#.*)?$/.exec(roh);
    if (m) { job = m[1]; aus.set(job, []); continue; }
    aus.get(job)?.push(roh);
  }
  return aus;
}
/** Kommentar hinter dem Wert und der Commit einer Action zaehlen nicht (Dependabot hebt beide). @param {string} z */
const glatt = z => z.replace(/^- /, "").replace(/(uses: [^@ ]+)@[0-9a-f]{40}.*$/, "$1").replace(/ #.*$/, "");
const UNWICHTIG = /^(name|timeout-minutes|retention-days|key|restore-keys|cache|node-version|cron):|^needs:/;
/** @param {string[]} l */
const braucht = l => l.flatMap(z => /^ *needs: *\[?([^\]#]*)/.exec(z)?.[1].split(",") ?? []).map(s => s.trim()).filter(Boolean);

/** @param {string} name @param {string[]} alt @param {string[]} neu */
function jobVergleich(name, alt, neu) {
  const a = zeilen(alt.join("\n")).map(glatt), n = zeilen(neu.join("\n")).map(glatt);
  const weg = fehlend(a, n).filter(z => !UNWICHTIG.test(z));
  const bed = fehlend(n, a).filter(z => /^(if|paths|paths-ignore|branches-ignore):/.test(z));
  return [
    ...weg.map(z => `Job ${name}: entfernt oder geaendert: ${z}`),
    ...fehlend(braucht(alt), braucht(neu)).map(z => `Job ${name}: wartet nicht mehr auf ${z}`),
    ...bed.map(z => `Job ${name}: neue Bedingung: ${z}`),
  ];
}
/** Pflicht-Workflows: Jobs, Schritte, Bedingungen. @type {Regel} */
const pflichtWorkflow = (alt, neu) => {
  const a = jobs(alt), n = jobs(neu);
  return [...[...a].flatMap(([name, z]) => {
    const jetzt = n.get(name);
    return jetzt ? jobVergleich(name, z, jetzt) : [`Job entfernt: ${name}`];
  }), ...aushebeln(zeilen(alt).map(glatt), zeilen(neu).map(glatt))];
};
/** Jeder Workflow: neue Rechte, neue gefaehrliche Ausloeser, neue Geheimnisse. @type {Regel} */
const workflow = (alt, neu) => {
  const a = zeilen(alt).map(glatt), n = zeilen(neu).map(glatt), dazu = fehlend(n, a);
  const heikel = /(contents|actions|id-token|packages|pull-requests|deployments|statuses|checks): write\b|write-all|\bpull_request_target\b|\bworkflow_run\b|^environment:/;
  const geheim = (/** @type {string} */ t) => new Set([...t.matchAll(/secrets(?:\.|\[')(\w+)/g)].map(m => m[1]));
  const vorher = geheim(alt);
  return [
    ...dazu.filter(z => heikel.test(z)).map(z => `neues Recht oder neuer Ausloeser: ${z}`),
    ...[...geheim(neu)].filter(s => !vorher.has(s)).map(s => `neues Geheimnis benutzt: ${s}`),
  ];
};

/** Grenzwerte als Zahlen; `richtung` 1 = darf nicht sinken, -1 = darf nicht steigen.
 * @param {RegExp} muster @param {1|-1} richtung @returns {Regel} */
const grenzen = (muster, richtung) => (alt, neu) => {
  const lies = (/** @type {string} */ t) => new Map([...t.matchAll(muster)].map(m => [m[1], Number(m[2])]));
  const n = lies(neu), a = lies(alt);
  const aus = [...a].flatMap(([k, v]) => {
    const w = n.get(k);
    if (w === undefined) return richtung === 1 || v === 0 ? [`Grenzwert entfernt: ${k} (war ${v})`] : [];
    return (w - v) * richtung < 0 ? [`Grenzwert gelockert: ${k} ${v} -> ${w}`] : [];
  });
  return aus;
};
const JSON_ZAHL = /"(\w[\w-]*)": *(\d+(?:\.\d+)?)/g;

/** @type {Regel} */
const testdatei = (alt, neu) => {
  const aus = /\b(?:it|test|describe)\.(?:skip|only|todo|skipIf|runIf)\b|\bx(?:it|describe)\(/;
  const zahl = (/** @type {string} */ t) => zeilen(t).filter(z => aus.test(z)).length;
  return zahl(neu) > zahl(alt) ? [`Test uebersprungen: ${zahl(alt)} -> ${zahl(neu)} Stellen (skip/only/todo)`] : [];
};
const VITEST = /^neu\/src\/.+\.test\.tsx?$/;
/** Testfaelle ueber alle geaenderten vitest-Dateien: aufteilen und umbenennen ist frei, weniger werden nicht.
 * @param {Array<[string, string | null, string | null]>} dateien Pfad, alt, neu */
function testsumme(dateien) {
  const zahl = (/** @type {string | null} */ t) => zeilen(t ?? "").filter(z => /^(it|test)(\.each)?\b/.test(z)).length;
  const nur = dateien.filter(([p]) => VITEST.test(p));
  const vorher = nur.reduce((s, [, a]) => s + zahl(a), 0), nachher = nur.reduce((s, [, , n]) => s + zahl(n), 0);
  return nachher < vorher ? [`neu/src: weniger Testfaelle in den geaenderten Dateien: ${vorher} -> ${nachher}`] : [];
}
/** @type {Regel} */
const selbst = () => ["der Waechter oder die Freigabe selbst ist geaendert"];

/** Pfad -> Regeln. Mehrere Treffer gelten zusammen. @type {Array<[RegExp, Regel]>} */
const REGELN = [
  [/^(tools\/(schwaechung|freigabe|freigabe_signatur)\.js|tools\/freigabe_schluessel\.pem|\.github\/workflows\/waechter\.yml)$/, selbst],
  [/^(tools\/(gitc|check_stempel)\.sh|tools\/hooks\/git_riegel\.js|wrangler\.jsonc)$/, jedeZeile],
  [/^\.claude\/settings\.json$/, hooks],
  [/^(check\.sh|tools\/umbau_laeufe\.sh|tools\/waechter\/[^/]+\.sh|tools\/semgrep\/scan\.sh)$/, pruefskript],
  [/^tools\/semgrep\/regeln\.txt$/, jedeZeile],
  [/^\.github\/workflows\/(ci|codeql|live)\.yml$/, pflichtWorkflow],
  [/^\.github\/workflows\/[^/]+$/, workflow],
  [/^sollwerte\.env$/, grenzen(/^([a-z]\w*)=(\d+)/gm, 1)],
  [/^neu\/vitest\.config\.ts$/, grenzen(/\b(statements|branches|functions|lines): *(\d+(?:\.\d+)?)/g, 1)],
  [/^(tools\/qualitaet_ratsche|neu\/as_ratsche)\.json$/, grenzen(JSON_ZAHL, -1)],
  [/^tools\/sichtpruefung\/axe_grenzen\.json$/, grenzen(/"(ansichten)": *(\d+)/g, 1)],
  [/^(tests\/test_[^/]+\.js|neu\/src\/.+\.test\.tsx?)$/, testdatei],
];

/** @param {string} pfad @param {string | null} alt @param {string | null} neu @returns {string[]} */
function pruefeDatei(pfad, alt, neu) {
  const regeln = REGELN.filter(([muster]) => muster.test(pfad)).map(([, r]) => r);
  if (!regeln.length) return [];
  if (neu === null) return VITEST.test(pfad) ? [] : [`${pfad}: Datei entfernt`];   // vitest: die Summe zaehlt (testsumme)
  return regeln.flatMap(r => r(alt ?? "", neu)).map(b => `${pfad}: ${b}`);
}

/** @param {string[]} args */
const git = args => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
/** @param {string} rev @returns {Map<string, string>} Pfad -> Blob */
const baum = rev => new Map(git(["ls-tree", "-r", "-z", "--full-tree", rev]).split("\0").filter(Boolean)
  .map(z => /** @type {[string, string]} */ ([z.slice(z.indexOf("\t") + 1), z.split(/[ \t]/)[2]])));

/** @param {string} basis @param {string} kopf */
function vergleiche(basis, kopf) {
  const a = baum(basis), n = baum(kopf);
  const lies = (/** @type {string | undefined} */ blob) => blob ? git(["cat-file", "blob", blob]) : null;
  /** @type {Array<[string, string | null, string | null]>} */
  const dateien = [...new Set([...a.keys(), ...n.keys()])].filter(p => a.get(p) !== n.get(p) && REGELN.some(([m]) => m.test(p)))
    .map(p => [p, lies(a.get(p)), lies(n.get(p))]);
  return [...dateien.flatMap(d => pruefeDatei(...d)), ...testsumme(dateien)];
}

/** Text aus einem PR: keine Steuerzeichen, keine Workflow-Befehle (`::error::`), gekuerzt. @param {string} s */
// eslint-disable-next-line no-control-regex
const sauber = s => s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/::/g, ": :").slice(0, 220);

/** @param {string[]} befunde @param {number} [hoechstens] */
function zeige(befunde, hoechstens = 60) {
  for (const b of befunde.slice(0, hoechstens)) console.log(`  - ${sauber(b)}`);
  if (befunde.length > hoechstens) console.log(`  … und ${befunde.length - hoechstens} weitere`);
}

function ci() {
  const { BASIS = "", KOPF = "", PR = "", REPO = "", PR_TEXT_DATEI = "" } = process.env;
  if (!/^[0-9a-f]{40}$/.test(BASIS) || !/^[0-9a-f]{40}$/.test(KOPF) || !/^\d+$/.test(PR) || !REPO) throw new Error("Umgebung unvollstaendig (BASIS, KOPF, PR, REPO)");
  const befunde = vergleiche(BASIS, KOPF);
  if (!befunde.length) { console.log("OK keine Pruefung geschwaecht"); return 0; }
  console.log(`${befunde.length} Stelle(n), die eine Pruefung schwaecher machen koennen:`);
  zeige(befunde);
  const schluessel = fs.readFileSync(`${__dirname}/freigabe_schluessel.pem`, "utf8");
  if (freigabeGueltig(fs.readFileSync(PR_TEXT_DATEI, "utf8"), { repo: REPO, pr: PR, kopf: KOPF }, schluessel)) {
    console.log("OK vom Nutzer mit PIN freigegeben (gilt nur fuer genau diesen Commit)");
    return 0;
  }
  console.log(`::error::Freigabe fehlt. Der Nutzer entscheidet: node tools/freigabe.js ${PR}   (eigenes Terminal, Proton-PIN)`);
  return 1;
}

function hauptlauf() {
  const arg = process.argv.slice(2), wert = (/** @type {string} */ n) => arg[arg.indexOf(n) + 1];
  if (arg.includes("--probe")) return require("./schwaechung_probe.js").probe(pruefeDatei, testsumme);
  if (arg.includes("--ci")) return ci();
  if (!arg.includes("--basis") || !arg.includes("--kopf")) { console.log("Aufruf: --basis <rev> --kopf <rev> | --ci | --probe"); return 2; }
  const befunde = vergleiche(wert("--basis"), wert("--kopf"));
  console.log(befunde.length ? `BEFUND ${befunde.length}` : "OK keine Pruefung geschwaecht");
  zeige(befunde);
  return befunde.length ? 1 : 0;
}

module.exports = { vergleiche, zeige };
if (require.main === module) {
  try { process.exitCode = hauptlauf(); }
  catch (e) { console.log(`FEHLER ${sauber(e instanceof Error ? e.message : String(e))}`); process.exitCode = 2; }
}
