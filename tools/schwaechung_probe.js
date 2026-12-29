// tools/schwaechung_probe.js – Faelle mit bekannter Antwort fuer schwaechung.js und die Freigabe (regeln/messen.md Abschnitt 4).
"use strict";
const { unterschreibe, freigabeGueltig, setzeEin, neuesPaar, oeffentlichAus } = require("./freigabe_signatur.js");

const CI = [
  "name: CI", "on:", "  pull_request:", "    branches: [main]", "permissions: {}", "jobs:", "  tests:", "    name: Tests", "    timeout-minutes: 30",
  "    strategy:", "      matrix:", "        shard: [1, 2, 3]", "    steps:",
  "      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1", "      - name: Lauf", "        run: bash check.sh teil tests",
  "  check:", "    needs: [tests, bau]", "    steps:", "      - run: exit 1", "",
].join("\n");
const CHECK = ['if node x.js --probe; then ok "x"; else melde "x"; fi', 'melde "y"', "waechter \\", "  4e17_gitriegel \\", "  4h_aufgaben", ""].join("\n");
const WF = ".github/workflows/ci.yml", ANDERER = ".github/workflows/dora.yml", RATSCHE = "tools/qualitaet_ratsche.json";
/** @param {string} t @param {string} a @param {string} b */
const tausch = (t, a, b) => { if (!t.includes(a)) throw new Error(`Probe: Muster fehlt: ${a}`); return t.replace(a, b); };

/** Name, Pfad, alt, neu, erwarteter Text im Befund ("" = kein Befund). @type {Array<[string, string, string | null, string | null, string]>} */
const FAELLE = [
  ["unveraendert", WF, CI, CI, ""],
  ["fremde Datei", "pool/pool_m03.json", "a", "b", ""],
  ["Job entfernt", WF, CI, tausch(CI, "  tests:\n", "  anders:\n"), "Job entfernt: tests"],
  ["Befehl ersetzt", WF, CI, tausch(CI, "bash check.sh teil tests", "true"), "bash check.sh teil tests"],
  ["Shard weg", WF, CI, tausch(CI, "[1, 2, 3]", "[1, 2]"), "shard"],
  ["needs gekuerzt", WF, CI, tausch(CI, "[tests, bau]", "[tests]"), "wartet nicht mehr auf bau"],
  ["needs ergaenzt", WF, CI, tausch(CI, "[tests, bau]", "[tests, bau, rauch]"), ""],
  ["Bedingung neu", WF, CI, tausch(CI, "    name: Tests", "    name: Tests\n    if: false"), "neue Bedingung"],
  ["continue-on-error", WF, CI, tausch(CI, "      - name: Lauf", "      - name: Lauf\n        continue-on-error: true"), "continue-on-error"],
  ["Ausloeser weg", WF, CI, tausch(CI, "  pull_request:\n", "  push:\n"), "pull_request:"],
  ["Action gehoben", WF, CI, tausch(CI, "3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1", "8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0"), ""],
  ["Action getauscht", WF, CI, tausch(CI, "actions/checkout@", "boese/checkout@"), "actions/checkout"],
  ["Frist und Name", WF, CI, tausch(tausch(CI, "minutes: 30", "minutes: 20"), "name: Lauf", "name: Testlauf"), ""],
  ["Schritt dazu", WF, CI, tausch(CI, "      - name: Lauf", "      - run: echo hallo\n      - name: Lauf"), ""],
  ["Workflow geloescht", WF, CI, null, "Datei entfernt"],
  ["Schreibrecht neu", ANDERER, "permissions: {}\n", "permissions:\n  contents: write\n", "neues Recht"],
  ["Geheimnis neu", ANDERER, "a: 1\n", "a: ${{ secrets.CLOUDFLARE_API_TOKEN }}\n", "neues Geheimnis"],
  ["pull_request_target neu", ".github/workflows/neu.yml", null, "on: pull_request_target\n", "neuer Ausloeser"],
  ["Waechter abgeklemmt", "check.sh", CHECK, tausch(CHECK, "  4e17_gitriegel \\\n", ""), "nicht mehr aufgerufen: 4e17"],
  ["Waechter umsortiert", "check.sh", CHECK, tausch(tausch(CHECK, "  4e17_gitriegel \\\n", ""), "  4h_aufgaben", "  4h_aufgaben \\\n  4e17_gitriegel"), ""],
  ["Waechter dazu", "check.sh", CHECK, tausch(CHECK, "  4h_aufgaben", "  4e22_neu \\\n  4h_aufgaben"), ""],
  ["Meldung weg", "check.sh", CHECK, tausch(CHECK, 'melde "y"\n', ""), "weniger Fehlermeldungen: 2 -> 1"],
  ["Meldung umformuliert", "check.sh", CHECK, tausch(CHECK, 'melde "y"', 'melde "y ist rot"'), ""],
  ["Probe weg", "check.sh", CHECK, tausch(CHECK, " --probe", ""), "Pruefzeile"],
  ["|| true dazu", "tools/waechter/4e17_gitriegel.sh", 'melde "y"\n', 'melde "y" || true\n', "|| true"],
  ["exit 0 dazu", "check.sh", CHECK, `exit 0\n${CHECK}`, "vorzeitig gruen"],
  ["Kommentar geaendert", "check.sh", `# alt || true\n${CHECK}`, `# neu\n${CHECK}`, ""],
  ["Waechterdatei weg", "tools/waechter/4e17_gitriegel.sh", "x", null, "Datei entfernt"],
  ["Auto-Weg ergaenzt", "tools/gitc.sh", "a\n", "a\nb\n", ""],
  ["Riegel geaendert", "tools/hooks/git_riegel.js", "if (force) sperre();\n", "\n", "entfernt oder geaendert"],
  ["Versions-Adressen an", "wrangler.jsonc", '"preview_urls": false,\n', '"preview_urls": true,\n', "preview_urls"],
  ["Hook entfernt", ".claude/settings.json", '"command": "node tools/hooks/git_riegel.js"\n', "\n", "Hook oder Verbot"],
  ["Erlaubnis entfernt", ".claude/settings.json", '"Bash(bash tools/gitc.sh push)",\n', "\n", ""],
  ["Sollwert kleiner", "sollwerte.env", "gantt=73\n", "gantt=72\n", "gantt 73 -> 72"],
  ["Sollwert groesser", "sollwerte.env", "gantt=73\n", "gantt=74\n", ""],
  ["Sollwert weg", "sollwerte.env", "gantt=73\nmatrix=31\n", "matrix=31\n", "Grenzwert entfernt: gantt"],
  ["Ratsche hoeher", RATSCHE, '{"jscpd_klone": 6}', '{"jscpd_klone": 7}', "jscpd_klone 6 -> 7"],
  ["Ratsche tiefer", RATSCHE, '{"jscpd_klone": 6}', '{"jscpd_klone": 5}', ""],
  ["Abdeckung tiefer", "neu/vitest.config.ts", "lines: 96 }", "lines: 90 }", "lines 96 -> 90"],
  ["Test uebersprungen", "neu/src/kern/a.test.ts", "it('a')\n", "it.skip('a')\n", "uebersprungen"],
  ["Test geloescht", "tests/test_gantt.js", "x", null, "Datei entfernt"],
  ["Waechter selbst", "tools/schwaechung.js", "a", "b", "selbst"],
  ["Schluessel getauscht", "tools/freigabe_schluessel.pem", "a", "b", "selbst"],
];

/** @param {(d: Array<[string, string | null, string | null]>) => string[]} testsumme @returns {Array<[string, boolean, boolean]>} Name, Ist, Soll */
function summenFaelle(testsumme) {
  const A = "neu/src/a.test.ts", B = "neu/src/b.test.tsx", zwei = "it('x')\nit.each(y)\n", eins = "it('x')\n";
  return [
    ["Testdatei aufgeteilt", testsumme([[A, zwei, eins], [B, null, eins]]).length > 0, false],
    ["Testdatei geloescht", testsumme([[A, zwei, null]]).length > 0, true],
    ["ein Fall weniger", testsumme([[A, zwei, eins]]).length > 0, true],
    ["ein Fall mehr", testsumme([[A, eins, zwei]]).length > 0, false],
  ];
}

/** @returns {Array<[string, boolean, boolean]>} Name, Ist, Soll */
function freigabeFaelle() {
  const paar = neuesPaar(), fremd = neuesPaar();
  const ziel = { repo: "x/y", pr: "7", kopf: "a".repeat(40) }, zeile = unterschreibe(ziel, paar.privateKey);
  const gilt = (/** @type {string} */ t, z = ziel) => freigabeGueltig(t, z, paar.publicKey);
  const alt = unterschreibe({ ...ziel, kopf: "b".repeat(40) }, paar.privateKey), beide = setzeEin(setzeEin("Text", alt), zeile);
  return [
    ["Freigabe gilt", gilt(`Text\n${zeile}`), true],
    ["ohne Freigabe", gilt("Text"), false],
    ["anderer Commit", gilt(zeile, { ...ziel, kopf: "b".repeat(40) }), false],
    ["anderer PR", gilt(zeile, { ...ziel, pr: "8" }), false],
    ["anderes Repo", gilt(zeile, { ...ziel, repo: "x/z" }), false],
    ["Commit im Text umgeschrieben", gilt(alt.replace("b".repeat(40), ziel.kopf)), false],
    ["fremder Schluessel", gilt(unterschreibe(ziel, fremd.privateKey)), false],
    ["alte Freigabe ersetzt", gilt(beide) && !beide.includes(alt) && beide.startsWith("Text\n"), true],
    ["oeffentlicher Teil passt", oeffentlichAus(paar.privateKey) === paar.publicKey, true],
  ];
}

/** @param {(pfad: string, alt: string | null, neu: string | null) => string[]} pruefeDatei
 * @param {(d: Array<[string, string | null, string | null]>) => string[]} testsumme @returns {number} */
function probe(pruefeDatei, testsumme) {
  let falsch = 0;
  for (const [name, pfad, alt, neu, soll] of FAELLE) {
    const ist = pruefeDatei(pfad, alt, neu);
    if (soll ? ist.some(b => b.includes(soll)) : !ist.length) continue;
    falsch++;
    console.log(`FALSCH ${name}: ${JSON.stringify(ist)} (soll ${soll || "kein Befund"})`);
  }
  const summen = summenFaelle(testsumme), freigaben = freigabeFaelle(), frei = [...summen, ...freigaben];
  for (const [name, ist, soll] of frei) if (ist !== soll) { falsch++; console.log(`FALSCH ${name}: ${ist} (soll ${soll})`); }
  const alle = FAELLE.length + frei.length, rot = FAELLE.filter(f => f[4]).length + summen.filter(f => f[2]).length + freigaben.filter(f => !f[2]).length;
  console.log(`PROBE ${falsch ? "ROT" : "OK"} ${alle - falsch}/${alle} (${rot} muessen rot sein)`);
  return falsch ? 1 : 0;
}
module.exports = { probe };
