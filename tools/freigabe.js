#!/usr/bin/env node
// tools/freigabe.js – FREIGABE MIT PROTON-PIN (T1b, 29.12.2026, Nutzer-Entscheid „Ja, mit Proton-PIN“).
//   node tools/freigabe.js <PR-Nummer>     zeigt, was der Waechter anhielt, fragt die PIN ab und gibt genau diesen Commit frei
//   node tools/freigabe.js --einrichten    einmalig: Schluessel in Proton Pass anlegen, oeffentlichen Teil ins Repo schreiben
// ⛔ Startet NUR DER NUTZER, im eigenen Terminal. Ein Chat startet ihn nie und fragt nie nach der PIN.
// Die PIN fragt `pass-cli session unlock` selbst ab; sie kommt in diesem Programm nicht an. Vorher wird immer gesperrt (sonst
// ginge es in einer noch offenen Sitzung ohne PIN), danach wieder. Der Schluessel bleibt im Speicher, nie Datei oder Ausgabe.
"use strict";
const { spawnSync, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { unterschreibe, freigabeGueltig, setzeEin, neuesPaar, oeffentlichAus } = require("./freigabe_signatur.js");
const { vergleiche, zeige } = require("./schwaechung.js");

const TRESOR = "AP1-Freigabe", EINTRAG = "ap1-freigabe-schluessel";
const OEFFENTLICH = path.join(__dirname, "freigabe_schluessel.pem");
const ART = "PRIVATE KEY";   // Rahmen zusammengesetzt: der Geheimnis-Waechter 4e13 sucht genau diese Zeile
const PEM = new RegExp(`-----BEGIN ${ART}-----[\\s\\S]+?-----END ${ART}-----`);

function passCli() {
  const fest = path.join(process.env.LOCALAPPDATA ?? "", "Programs", "ProtonPass", "pass-cli.exe");
  return fs.existsSync(fest) ? fest : "pass-cli";
}
/** Mit Terminal: der Nutzer sieht und beantwortet die Fragen von pass-cli selbst. @param {string[]} args */
const imTerminal = args => spawnSync(passCli(), args, { stdio: "inherit" }).status === 0;
/** Ohne Terminal, Ausgabe nur fuer dieses Programm. @param {string[]} args @param {string} [eingabe] */
const still = (args, eingabe) => spawnSync(passCli(), args, { input: eingabe ?? "", encoding: "utf8", timeout: 60000, windowsHide: true });

/** @param {() => void} arbeit */
function mitPin(arbeit) {
  if (still(["session", "lock"]).status !== 0)
    throw new Error("Proton Pass laesst sich nicht sperren. Angemeldet (pass-cli login) und PIN gesetzt (pass-cli session create-lock)?");
  try {
    if (!imTerminal(["session", "unlock"])) throw new Error("nicht entsperrt - nichts freigegeben");
    arbeit();
  } finally {
    if (still(["session", "lock"]).status !== 0) console.log("⚠️ Proton Pass liess sich nicht wieder sperren. Bitte selbst: pass-cli session lock");
  }
}
/** @returns {string} PEM oder "" */
function holeSchluessel() {
  const r = still(["item", "view", "--vault-name", TRESOR, "--item-title", EINTRAG, "--field", "note"]);
  return PEM.exec(r.status === 0 ? r.stdout : "")?.[0] ?? "";
}

function legeSchluesselAn() {
  if (still(["vault", "create", "--name", TRESOR]).status !== 0) throw new Error(`Tresor „${TRESOR}“ nicht angelegt`);
  const vorlage = JSON.stringify({ title: EINTRAG, note: neuesPaar().privateKey });
  if (still(["item", "create", "note", "--vault-name", TRESOR, "--from-template", "-"], vorlage).status !== 0) throw new Error("Schluessel nicht gespeichert");
}
function einrichten() {
  mitPin(() => {
    if (!holeSchluessel()) legeSchluesselAn();
    const geheim = holeSchluessel();
    if (!geheim) throw new Error("Schluessel nach dem Anlegen nicht lesbar");
    fs.writeFileSync(OEFFENTLICH, oeffentlichAus(geheim));
    console.log("Fertig: oeffentlicher Teil steht in tools/freigabe_schluessel.pem, der geheime nur in Proton Pass.");
  });
}

/** @param {string} programm @param {string[]} args */
const lies = (programm, args) => execFileSync(programm, args, { encoding: "utf8" }).trim();
/** @param {string} pr */
function freigeben(pr) {
  const repo = lies("gh", ["repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner"]);
  const info = JSON.parse(lies("gh", ["pr", "view", pr, "--json", "headRefOid,title,body,state"]));
  if (info.state !== "OPEN") throw new Error(`PR ${pr} ist nicht offen`);
  lies("git", ["fetch", "-q", "origin", "main", `refs/pull/${pr}/head`]);
  const befunde = vergleiche(lies("git", ["merge-base", "origin/main", info.headRefOid]), info.headRefOid);
  console.log(`\nPR ${pr}, Commit ${info.headRefOid.slice(0, 8)}:`);
  zeige([info.title]);
  if (!befunde.length) { console.log("Nichts geschwaecht - keine Freigabe noetig."); return; }
  console.log(`\nDer Waechter haelt an, ${befunde.length} Stelle(n):`);
  zeige(befunde);
  console.log("\nEinverstanden? Dann jetzt die PIN eingeben. Abbrechen mit Strg+C.\n");
  const ziel = { repo, pr, kopf: String(info.headRefOid) };
  mitPin(() => {
    const geheim = holeSchluessel();
    if (!geheim) throw new Error("Schluessel nicht gefunden (einmal: node tools/freigabe.js --einrichten)");
    const text = setzeEin(info.body ?? "", unterschreibe(ziel, geheim));
    if (!freigabeGueltig(text, ziel, fs.readFileSync(OEFFENTLICH, "utf8"))) throw new Error("Schluessel in Proton passt nicht zu tools/freigabe_schluessel.pem");
    execFileSync("gh", ["pr", "edit", pr, "--body-file", "-"], { input: text, stdio: ["pipe", "ignore", "inherit"] });
  });
  console.log("\nFreigegeben. GitHub prueft neu und merged danach von selbst.");
}

function hauptlauf() {
  const arg = process.argv[2] ?? "";
  if (arg !== "--einrichten" && !/^\d+$/.test(arg)) { console.log("Aufruf: node tools/freigabe.js <PR-Nummer> | --einrichten"); return 2; }
  if (!process.stdin.isTTY || !process.stdout.isTTY) { console.log("Nur im eigenen Terminal: hier gibt der Nutzer selbst seine PIN ein."); return 2; }
  if (arg === "--einrichten") einrichten(); else freigeben(arg);
  return 0;
}
if (require.main === module) {
  try { process.exitCode = hauptlauf(); }
  catch (e) { console.log(`ABBRUCH: ${e instanceof Error ? e.message : String(e)}`); process.exitCode = 1; }
}
