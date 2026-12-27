/* N6: Wirkung der vier geaenderten Werte in THEMA_RELEVANZ, alt gegen neu im selben Lauf.
   Aufruf: node docs/befunde/folge_2026-12/mess_gewichtung.mjs [pruefungen] */
import { createRequire, registerHooks } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url), W = new URL("../../../", import.meta.url).pathname;
const fragen = require(W + "tools/pool_laden.js").laden().fragen.filter((f) => !String(f.id).startsWith("FALL"));
const roh = JSON.parse(readFileSync(W + "pool/pool_faelle.json", "utf8")), faelle = Array.isArray(roh) ? roh : roh.faelle;
/* Einige Dateien importieren ohne Endung oder ueber `@/` (macht sonst vite). */
registerHooks({ resolve: (n, c, weiter) => weiter(/^(\.|@\/)/.test(n) && !/\.(ts|js|mjs|json)$/.test(n) ? n.replace(/^@\//, new URL("../../../neu/src/", import.meta.url).href) + ".ts" : n, c) });
const lade = (n) => import(W + "neu/src/kern/" + n);
const P = await lade("pruefung.ts"), { THEMA_RELEVANZ } = await lade("tabellen/gebiete.ts");
const G = await lade("wichtigkeit.ts"), LP = await lade("lernplan.ts"), { leererStand } = await lade("stand.ts");
const N = Number(process.argv[2] || 1000);
const ALT = { "UML & Schreibtischtest": 2, "ER-Modell & Datenbanken": 1, "Subnetting": 1, "KI im Störungsmanagement": 1 };
const NEU = { "UML & Schreibtischtest": 3, "ER-Modell & Datenbanken": 3, "Subnetting": 2, "KI im Störungsmanagement": 2 };
const VIER = Object.keys(NEU);
const rngVon = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const setze = (w) => Object.assign(THEMA_RELEVANZ, w);
const themen = [...new Set(fragen.filter((f) => !["M08", "M09"].includes(f.modul) && P.simBewertbar(f) && G.imTeil(f, "ap1")).map((f) => f.modul + "|" + f.thema))];
function pruefungen(anzahl) {
  const mit = {}, je = {}, tests = {}, gesehen = new Set(), punkteFalsch = []; let benutzt = [];
  for (let i = 0; i < N; i++) {
    const rng = rngVon(5000 + i), punkte = P.wuerfelPunkte(4, 20, 30, 100, rng);
    if (punkte.some((p) => p < 20 || p > 30) || punkte.reduce((a, b) => a + b) !== 100) punkteFalsch.push(i);
    const p = P.baueAP1Pruefung({ pool: fragen, faelle, benutzt, anzahl, punkte, rng });
    benutzt = p.benutzt;
    p.fragen.forEach((f) => { je[f.thema] = (je[f.thema] || 0) + 1; if (!P.istFallTeil(f)) gesehen.add(f.modul + "|" + f.thema); });
    VIER.forEach((t) => { if (p.fragen.some((f) => f.thema === t)) mit[t] = (mit[t] || 0) + 1; });
    const z = p.fragen.filter((f) => f.typ === "trace" && f.modul === "M04" && !P.istFallTeil(f)).length;
    tests[z] = (tests[z] || 0) + 1;
  }
  return { mit, je, tests, nie: themen.filter((t) => !gesehen.has(t)), punkteFalsch: punkteFalsch.length };
}
const z = (x, n = 1) => x.toFixed(n).replace(".", ",");
const erg = {};
for (const [name, w] of [["alt", ALT], ["neu", NEU]]) {
  setze(w);
  for (const anzahl of [40, 20]) {
    const r = pruefungen(anzahl);
    console.log(`\n${name}, ${N} Pruefungen zu ${anzahl} Fragen, mit Fallaufgabe und Gedaechtnis`);
    VIER.forEach((t) => console.log(`  ${t}: in ${z(100 * (r.mit[t] || 0) / N)} % der Pruefungen, ${z((r.je[t] || 0) / N, 2)} Fragen je Pruefung`));
    console.log(`  Schreibtischtests je Pruefung: ${JSON.stringify(r.tests)} | Themen nie gezogen: ${r.nie.join(", ") || "keins"} | Punkte ausserhalb 20-30: ${r.punkteFalsch}`);
  }
  erg[name] = P.themenPunkte(fragen);
}
console.log("\nThemenpunkte (Lernplan, Schaetzung), groesste Verschiebungen:");
[...erg.neu].map(([k, v]) => [k, erg.alt.get(k), v]).sort((a, b) => Math.abs(b[2] - b[1]) - Math.abs(a[2] - a[1])).slice(0, 14).forEach(([k, a, b]) => console.log(`  ${k}: ${z(a, 2)} -> ${z(b, 2)}`));
/* Alte Lernstaende: je Thema eine zufaellige Staerke, zehn Antworten; Schaetzung, Tagesplan-Reihenfolge und Bereitschaft alt gegen neu */
const jetzt = new Date(2026, 11, 26, 12).getTime();
function staende(rng, ausser) {
  const s = leererStand(), kern = 0.4 + 0.4 * rng();
  themen.forEach((k) => {
    if (ausser?.includes(k.split("|")[1])) return;
    const q = Math.min(1, Math.max(0, kern + 0.5 * (rng() - 0.5)));
    s.themaVerlauf[k] = Array.from({ length: 10 }, () => (rng() < q ? 1 : 0));
  });
  return s;
}
const schaetze = (s) => LP.geschaetztePunkte(s, LP.planThemen(s, fragen), jetzt);
for (const [titel, ausser] of [["alle Themen geuebt", null], ["ohne die vier Themen", VIER]]) {
  const d = [], ab = []; let art = 0;
  for (let i = 0; i < 300; i++) {
    const s = staende(rngVon(900 + i), ausser);
    setze(ALT); const a = schaetze(s); setze(NEU); const b = schaetze(s);
    if (a.art !== b.art) art++;
    if (a.art === "punkte" && b.art === "punkte") { d.push(b.mitte - a.mitte); ab.push(b.abdeckung - a.abdeckung); }
  }
  const m = d.reduce((x, y) => x + y, 0) / d.length;
  console.log(`Schaetzung, 300 Lernstaende, ${titel}: im Mittel ${z(m, 2)}, von ${Math.min(...d)} bis ${Math.max(...d)} Punkte; Abdeckung ${z(100 * ab.reduce((x, y) => x + y, 0) / ab.length)} Prozentpunkte; Art gewechselt ${art}`);
}
/* Ueben und Bereitschaft: Gewicht je Frage aus `wichtigkeit`, THEMA_RELEVANZ nur als Ersatz */
const pool = fragen.filter((f) => f.modul !== "M09" && G.imTeil(f, "ap1"));
setze(ALT); const ga = G.themenGewichte(fragen, "ap1"); setze(NEU); const gn = G.themenGewichte(fragen, "ap1");
console.log(`\nUeben: AP1-Fragen ohne eigenen Wert ${pool.filter((f) => G.wichtigkeitIn(f, "ap1") === null).length} von ${pool.length}; Themen mit anderem Bereitschafts-Gewicht: ${Object.keys(gn).filter((k) => ga[k] !== gn[k]).length}`);
VIER.forEach((t) => { const k = Object.keys(gn).find((x) => x.endsWith("|" + t)); console.log(`  ${k}: mittleres Gewicht beim Ueben ${z(gn[k], 2)}, Ersatzwert (Pool noch nicht geladen) ${ALT[t]} -> ${NEU[t]}`); });
