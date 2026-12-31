#!/usr/bin/env node
// tools/luecken.js [--probe] - WAS HAT GERADE EINE BEKANNTE LUECKE ODER WARTET AUF EIN UPDATE? (30.12.2026, BUILD_LOG 458)
//   node tools/luecken.js           fragt GitHub (Dependabot-Alarme samt PR), nodejs.org, python.org und winget; aendert nichts
//   node tools/luecken.js --probe   Faelle mit bekannter Antwort, ohne Netz; dazu die echte .github/dependabot.yml (doppelt erfasste pip-Ordner)
//   rc 0 nichts offen · 1 offen · 2 eine Quelle war nicht lesbar (steht in der Ausgabe, zaehlt nie als „nichts offen")
// ANLASS: Ein Sicherheits-PR lag gruen da und wartete, und fuer die Programme auf dem PC warnte gar nichts.
// WO ES NICHTS MISST: Programme, die winget nicht kennt, und Luecken, die noch niemand gemeldet hat. winget nennt neuere
//   Fassungen, nicht ob sie eine Luecke schliessen; das weiss es nur bei Node (Kennzeichen „security" von nodejs.org).
"use strict";
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

/** Programme, die das Projekt oder der Zugang dazu braucht; Spiele und Bueroprogramme gehoeren nicht hierher. */
const WICHTIG = /\b(Git\.Git|GitHub\.cli|OpenJS\.NodeJS\.[\w.]+|Python\.Python\.[\w.]+|jqlang\.jq|Proton\.ProtonPass|Proton\.ProtonMailBridge|Anthropic\.Claude)\s+(\S+)\s+(\S+)/;

/** @typedef {{number: number, dependency: {package: {name: string}, manifest_path: string}, security_advisory: {severity: string}}} Alarm */
/** @typedef {{number: number, title: string}} Pr */

/** @param {Alarm[]} liste @param {Pr[]} prs @returns {string[]} */
function alarme(liste, prs) {
  return liste.map(a => {
    const paket = a.dependency.package.name;
    const pr = prs.find(p => p.title.split(/[\s,]+/).includes(paket));
    return `Luecke (${a.security_advisory.severity}): ${paket} in ${a.dependency.manifest_path} - ` +
      (pr ? `PR ${pr.number}, bei Gruen sofort mergen (regeln/git.md)` : "kein PR, von Hand heben");
  });
}

/** @param {string} v */
const teile = v => v.replace(/^v/, "").split(".").map(Number);
/** @param {string} a @param {string} b */
const neuer = (a, b) => { const x = teile(a), y = teile(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };

/** @param {Array<{version: string, security: boolean}>} index @param {string} ist @returns {string[]} */
function node(index, ist) {
  if (!index.some(r => r.version === ist)) throw new Error(`Fassung ${ist} steht nicht in der Liste`);
  const fehlt = index.filter(r => r.security && teile(r.version)[0] === teile(ist)[0] && neuer(r.version, ist)).map(r => r.version);
  return fehlt.length ? [`PC: Node ${ist} fehlen ${fehlt.length} Sicherheitsfassung(en), neueste ${fehlt.reduce((a, b) => neuer(a, b) ? a : b)}`] : [];
}

/** @param {string} verzeichnis @param {string} ist @returns {string[]} */
function python(verzeichnis, ist) {
  const zweig = ist.split(".").slice(0, 2).join(".");
  const alle = [...verzeichnis.matchAll(/href="(\d+\.\d+\.\d+)\/"/g)].map(m => m[1]).filter(v => v.startsWith(zweig + "."));
  if (!alle.includes(ist)) throw new Error(`Fassung ${ist} steht nicht in der Liste`);
  const hoechste = alle.reduce((a, b) => neuer(a, b) ? a : b);
  return hoechste === ist ? [] : [`PC: Python ${ist}, im Zweig ${zweig} gibt es ${hoechste}`];
}

/** Den Node-Zweig gibt die CI vor (ci.yml, node-version): OpenJS.NodeJS.LTS bietet seit 31.12.2026 Node 26 an, das ist kein Update fuer Node 24.
 *  Sicherheitsfassungen im eigenen Zweig meldet node() aus der Liste von nodejs.org. @param {RegExpExecArray} m */
const andererNodeZweig = m => m[1].startsWith("OpenJS.NodeJS") && teile(m[2])[0] !== teile(m[3])[0];

/** @param {string} text Ausgabe von `winget upgrade` @returns {string[]} */
function programme(text) {
  if (!/^-{20,}/m.test(text) && !/(keine|no) .*(upgrade|aktualisierung|update)/i.test(text)) throw new Error("Ausgabe von winget nicht erkannt");
  return text.split(/\r?\n/).flatMap(z => { const m = WICHTIG.exec(z); return m && !andererNodeZweig(m) ? [`PC: ${m[1]} ${m[2]} -> ${m[3]}`] : []; });
}

/** Dependabot durchsucht bei pip auch die Unterordner (PR 177, BUILD_LOG 459): Hat ein Unterordner einen eigenen Eintrag, muss der obere ihn ausnehmen.
 * @param {string} yml Inhalt von .github/dependabot.yml @returns {string[]} */
function doppelt(yml) {
  const pip = yml.replace(/^\s*#.*$/gm, "").split(/^ {2}- (?=package-ecosystem:)/m).filter(e => /^package-ecosystem: *"?pip\b/.test(e))
    .map(e => ({ ordner: (/^ +directory: *"?([^"\s]+)/m.exec(e)?.[1] ?? "?").replace(/\/$/, ""), aus: /^ +exclude-paths: *\[(.*)\]/m.exec(e)?.[1] ?? "" }));
  if (!pip.length || pip.some(e => e.ordner === "?")) throw new Error("dependabot.yml nicht erkannt");
  return pip.flatMap(oben => pip.filter(u => u.ordner.startsWith(oben.ordner + "/") && !oben.aus.includes(`"${u.ordner.slice(oben.ordner.length + 1)}/**"`))
    .map(u => `dependabot.yml: ${oben.ordner || "/"} greift in ${u.ordner} ein, exclude-paths fehlt`));
}

/** @param {string} befehl @param {string[]} args @returns {Promise<string>} */
const lauf = (befehl, args) => new Promise((ja, nein) => {
  const p = spawn(befehl, args, { stdio: ["ignore", "pipe", "ignore"], timeout: 25000, windowsHide: true });
  let aus = "";
  p.stdout.setEncoding("utf8").on("data", d => { aus += d; });
  p.on("error", nein).on("close", rc => rc === 0 ? ja(aus) : nein(new Error(`${befehl} rc ${rc}`)));
});
/** @param {string} url */
const hole = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
};

async function haupt() {
  const REPO = "repos/{owner}/{repo}";
  /** @type {Array<[string, () => Promise<string[]>]>} */
  const quellen = [
    ["GitHub-Alarme", async () => {
      const [a, p] = await Promise.all([lauf("gh", ["api", `${REPO}/dependabot/alerts?state=open&per_page=100`]),
        lauf("gh", ["pr", "list", "--author", "app/dependabot", "--json", "number,title"])]);
      return alarme(JSON.parse(a), JSON.parse(p));
    }],
    ["Node", async () => node(JSON.parse(await hole("https://nodejs.org/dist/index.json")), process.version)],
    ["Python", async () => python(await hole("https://www.python.org/ftp/python/"), (await lauf("python3", ["--version"])).trim().split(" ")[1])],
  ];
  if (process.platform === "win32") quellen.push(["winget", async () => programme(await lauf("winget", ["upgrade", "--source", "winget", "--disable-interactivity"]))]);
  const erg = await Promise.allSettled(quellen.map(([, f]) => f()));
  const offen = erg.flatMap(e => e.status === "fulfilled" ? e.value : []);
  const blind = erg.flatMap((e, i) => e.status === "rejected" ? [`${quellen[i][0]} (${String(e.reason?.message ?? e.reason).slice(0, 80)})`] : []);
  offen.forEach(z => console.log(`⚠️ ${z}`));
  if (blind.length) console.log(`⚠️ NICHT geprueft: ${blind.join(" · ")}`);
  if (!offen.length && !blind.length) console.log("keine offene Luecke, PC-Programme aktuell");
  return blind.length ? 2 : offen.length ? 1 : 0;
}

function probe() {
  const alarm = (/** @type {string} */ name) => ({ number: 8, dependency: { package: { name }, manifest_path: "neu/package-lock.json" }, security_advisory: { severity: "medium" } });
  const idx = [["v26.1.0", true], ["v24.24.0", true], ["v24.23.0", false], ["v24.22.3", true], ["v24.9.0", true], ["v24.19.0", false]]
    .map(([version, security]) => ({ version: String(version), security: Boolean(security) }));
  const verz = '<a href="3.12.9/">x</a><a href="3.12.10/">x</a><a href="3.12.16/">x</a><a href="3.13.2/">x</a>';
  const kopf = "Name  ID  Version  Verfügbar\n" + "-".repeat(40) + "\n";
  const pip = (/** @type {string} */ ordner, zusatz = "") => `  - package-ecosystem: pip\n    directory: ${ordner}\n${zusatz}`;
  /** @type {Array<[string, () => string[], RegExp | null | "wirft"]>} null = keine Meldung */
  const faelle = [
    ["Alarm mit PR", () => alarme([alarm("minimatch")], [{ number: 170, title: "Bump minimatch from 1 to 2 in /neu" }]), /minimatch .*PR 170/],
    ["Alarm ohne PR", () => alarme([alarm("vite")], [{ number: 1, title: "Bump vitest from 1 to 2" }]), /vite .*kein PR/],
    ["kein Alarm", () => alarme([], [{ number: 1, title: "Bump x from 1 to 2" }]), null],
    ["Node zurueck", () => node(idx, "v24.19.0"), /fehlen 2 .*v24\.24\.0/],
    ["Node ohne Sicherheitsfassung danach", () => node(idx, "v24.24.0"), null],
    ["Node unbekannt", () => node(idx, "v24.99.0"), "wirft"],
    ["Python zurueck", () => python(verz, "3.12.10"), /3\.12\.16/],
    ["Python aktuell", () => python(verz, "3.12.16"), null],
    ["Python-Liste leer", () => python("", "3.12.16"), "wirft"],
    ["winget nennt Git", () => programme(kopf + "Git   Git.Git   2.56.1   2.56.1.2\r\n"), /Git\.Git 2\.56\.1 -> 2\.56\.1\.2/],
    ["winget nennt Node im selben Zweig", () => programme(kopf + "Node.js (LTS)  OpenJS.NodeJS.24  24.22.3  24.24.0\n"), /NodeJS\.24 24\.22\.3 -> 24\.24\.0/],
    ["winget nennt Node im naechsten Zweig", () => programme(kopf + "Node.js (LTS)  OpenJS.NodeJS.LTS  24.24.0  26.15.1\n"), null],
    ["winget nennt Git mit neuer Hauptfassung", () => programme(kopf + "Git  Git.Git  2.56.1  3.0.0\n"), /Git\.Git 2\.56\.1 -> 3\.0\.0/],
    ["winget nennt nur Fremdes", () => programme(kopf + "Vortex  NexusMods.Vortex  1.12.6  2.12.0\n"), null],
    ["winget ohne Updates", () => programme("Es wurden keine anwendbaren Aktualisierungen gefunden.\n"), null],
    ["winget kaputt", () => programme("Fehler 0x8a15000f\n"), "wirft"],
    ["pip-Ordner doppelt erfasst", () => doppelt(pip("/tools/semgrep") + pip("/tools")), /\/tools greift in \/tools\/semgrep ein/],
    ["pip-Ausnahme nur im Kommentar", () => doppelt(pip("/tools/semgrep") + pip("/tools", '    # exclude-paths: ["semgrep/**"]\n')), /exclude-paths fehlt/],
    ["pip-Ordner ausgenommen", () => doppelt(pip("/tools/semgrep") + pip("/tools", '    exclude-paths: ["semgrep/**"]\n')), null],
    ["pip-Ordner nebeneinander", () => doppelt(pip("/tools") + pip("/toolsneu")), null],
    ["dependabot.yml ohne pip", () => doppelt("version: 2\n"), "wirft"],
    ["echte dependabot.yml", () => doppelt(fs.readFileSync(path.join(__dirname, "../.github/dependabot.yml"), "utf8")), null],
  ];
  let falsch = 0;
  for (const [name, f, soll] of faelle) {
    /** @type {string[] | "wirft"} */
    let ist;
    try { ist = f(); } catch { ist = "wirft"; }
    const gut = soll === "wirft" || ist === "wirft" ? ist === soll : soll === null ? ist.length === 0 : ist.length === 1 && soll.test(ist[0]);
    if (!gut) { falsch++; console.log(`FALSCH ${name}: ${JSON.stringify(ist)}`); }
  }
  console.log(`[luecken] ${faelle.length - falsch} von ${faelle.length} Faellen, ${faelle.filter(f => f[2] !== null).length} muessen anschlagen`);
  return falsch ? 1 : 0;
}

if (process.argv[2] === "--probe") process.exitCode = probe();
else haupt().then(rc => { process.exitCode = rc; });
