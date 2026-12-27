#!/usr/bin/env node
/* mess_d3.js - Messung und Riegel der dritten Pruefung (Pakete Z2.. und Z3.., AUFTRAG.md Abschnitt 13).
     node docs/befunde/pruefung_2026-12/mess_d3.js <paket>             rechnet d3/<paket>.json aus, traegt die Punkte ein, zeigt Auffaelliges
     node docs/befunde/pruefung_2026-12/mess_d3.js <paket> --pruefe    dasselbe ohne Schreiben; rc 1 = noch nicht vollstaendig (ruft lauf.py fertig)
     node docs/befunde/pruefung_2026-12/mess_d3.js --eichung <1|2>     Aufloesung des Eichsatzes, erst NACH dem Urteil des Subagenten ansehen
     node docs/befunde/pruefung_2026-12/mess_d3.js --muster <ID>       Antwortform dieser Frage (Musterantwort der App)
     node docs/befunde/pruefung_2026-12/mess_d3.js --probe             bekannte Faelle
   d3/<paket>.json: { "<ID>": { "blind": "eigene Loesung", "stimmt": true, "antworten": [ { "art": "richtig|halb|falsch", "a": <Antwort> } ], "grund": "" } }
   Antwort: offene Frage = Text; hat die Punkteliste `nennungen`, eine Liste mit einem Text je Feld. Andere Typen wie --muster.
   Eichpakete: dieselbe Form mit Nummern E01 ... aus d3/eichung_<n>.json, Paketdatei d3/eich_<paket>.json.
   Gerechnet wird mit den Bewertern der App, nie mit einem Nachbau. */
"use strict";
const fs = require("fs");
const path = require("path");
const W = path.join(__dirname, "..", "..", "..");
const L = require(path.join(W, "tools/kern.js"));
const { PUNKTELISTE } = require(path.join(W, "neu/src/kern/neutypen/punkteliste.ts"));
const { neuTypFuer, neuUrteile, neuMaximum, neuLoesung } = require(path.join(W, "neu/src/kern/neutypen/register.ts"));
const { anteil } = require(path.join(W, "neu/src/kern/neutypen/vorschlag.ts"));
const { teilPunkte } = require(path.join(W, "neu/src/kern/teilpunkte.ts"));
const { laden } = require(path.join(W, "tools/pool_laden.js"));
const D3 = path.join(__dirname, "d3");
const ID = /M\d\d-\d+/g;
/** Pakete des Folgeplans (I16, I17; mit s = Antworten der Prueflinge): Regeln der vierten Runde ohne zweitpruefung.txt. */
const FOLGE = /^(I1[67]|V1)b*s?$/;

const offen = (/** @type {any} */ f) => ["erklaeren", "freitext"].includes(f.typ);
const getippt = (/** @type {any} */ f) => ["konsole", "lueckentext", "felder", "rechenweg"].includes(f.typ) || (f.typ === "dropdown" && f.freitext === true);

/** Punkte 0..1, die die App fuer diese Antwort VORSCHLAEGT. */
function punkte(/** @type {any} */ f, /** @type {any} */ a) {
  if (offen(f)) {
    if (!f.punkteliste) { const s = L.einschaetzen(String(a), f).stufe; return s === "richtig" ? 1 : s === "teilweise" ? 0.5 : 0; }
    const u = PUNKTELISTE.bewerte(f.punkteliste, a, f.musterloesung);
    return Math.min(1, u.reduce((/** @type {number} */ n, /** @type {any} */ e) => n + (e.vorschlag ? e.punkte : 0), 0) / PUNKTELISTE.maximum(f.punkteliste));
  }
  if (neuTypFuer(f.typ)) {
    const u = neuUrteile(f, a && a.werte !== undefined ? a : { werte: a });
    return anteil(u, Object.fromEntries(u.map((/** @type {any} */ e) => [e.id, e.vorschlag])), neuMaximum(f));
  }
  if (f.typ === "dropdown" && f.freitext && Array.isArray(a) && a.every((x) => typeof x === "string"))
    return f.luecken.filter((/** @type {any} */ l, /** @type {number} */ i) => L.gradeDropdownText({ ...f, luecken: [l] }, [a[i]])).length / f.luecken.length;
  return teilPunkte(f, a);
}

/** Musterantwort in der Form, die der Bewerter erwartet. */
function muster(/** @type {any} */ f) {
  if (offen(f)) return f.punkteliste?.nennungen ? ["Nennung 1", "Nennung 2"] : "Text";
  if (neuTypFuer(f.typ)) return neuLoesung(f);
  if (f.typ === "konsole") return f.aufgaben.map((/** @type {any} */ x) => x.akzeptiert[0]);
  if (f.typ === "lueckentext") return f.luecken.map((/** @type {any} */ x) => x[0]);
  if (f.typ === "dropdown") return f.luecken.map((/** @type {any} */ x) => (f.freitext ? x.optionen[x.loesung] : x.loesung));
  return null;
}

/** Fehlende Angaben und Auffaelliges einer Frage; schreibt `punkte` in die Antworten. */
function pruefe(/** @type {string} */ id, /** @type {any} */ f, /** @type {any} */ e, /** @type {Set<string> | undefined} */ frueher = undefined) {
  /** @type {string[]} */ const fehlt = [], auffaellig = [];
  if (!e) return { fehlt: [id + ": kein Eintrag"], auffaellig };
  if (!String(e.blind ?? "").trim()) fehlt.push(id + ": eigene Loesung (blind) fehlt");
  if (typeof e.stimmt !== "boolean") fehlt.push(id + ": stimmt (true/false) fehlt");
  if (e.stimmt === false && !e.grund) fehlt.push(id + ": Loesung weicht ab, grund fehlt");
  if (frueher && Array.isArray(f.optionen) && ["mc", "bild", "mehrfach"].includes(f.typ)) {   // vierte Runde, Abschnitt 14
    const o = (Array.isArray(e.optionen) ? e.optionen : []).map((/** @type {any} */ x) => String(x).trim()).filter((/** @type {string} */ x) => x.length >= 15);
    if (o.length !== f.optionen.length || new Set(o).size !== o.length) fehlt.push(`${id}: optionen: je Antwortmoeglichkeit ein eigener Satz (${o.length} von ${f.optionen.length})`);
  }
  const zahl = { richtig: 0, halb: 0, falsch: 0 };
  const soll = offen(f) ? { richtig: 3, halb: 1, falsch: 3 } : getippt(f) ? { richtig: 3, halb: 0, falsch: 2 } : { richtig: 0, halb: 0, falsch: 0 };
  const gesehen = new Set();
  for (const x of e.antworten ?? []) {
    if (!(x.art in zahl)) { fehlt.push(`${id}: art '${x.art}' unbekannt`); continue; }
    const k = JSON.stringify(x.a);
    if (gesehen.has(k)) { fehlt.push(id + ": dieselbe Antwort doppelt"); continue; }
    gesehen.add(k);
    if (frueher?.has(id + k)) { fehlt.push(id + ": Antwort steht schon in einem aelteren Paket"); continue; }
    if (offen(f) && f.punkteliste?.nennungen && !Array.isArray(x.a)) { fehlt.push(id + ": Frage hat Felder, Antwort als Liste angeben"); continue; }
    zahl[/** @type {"richtig"} */ (x.art)]++;
    x.punkte = Math.round(punkte(f, x.a) * 100) / 100;
    if (x.art === "richtig" && x.punkte < 0.75) auffaellig.push(`${id}: richtige Antwort bekommt ${x.punkte}`);
    if (frueher && x.art === "falsch" && x.punkte > 0.995 && !/^Grenze:/.test(e.grund ?? "")) fehlt.push(id + ": falsche Antwort bekommt volle Punkte, beheben oder grund mit 'Grenze:' beginnen");
    if (x.art === "falsch" && x.punkte >= 0.5) auffaellig.push(`${id}: falsche Antwort bekommt ${x.punkte}`);
  }
  for (const [k, n] of Object.entries(soll)) if (zahl[/** @type {"richtig"} */ (k)] < n) fehlt.push(`${id}: ${zahl[/** @type {"richtig"} */ (k)]} von ${n} Antworten '${k}'`);
  if (offen(f)) { e.fragetext = Math.round(punkte(f, f.punkteliste?.nennungen ? String(f.frage).split(/(?<=[.!?])\s+/) : f.frage) * 100) / 100; if (e.fragetext >= 0.5) auffaellig.push(`${id}: abgeschriebener Fragetext bekommt ${e.fragetext}`); }
  if (auffaellig.length && !e.grund) fehlt.push(id + ": auffaellig, beheben oder grund angeben (" + auffaellig.length + ")");
  return { fehlt, auffaellig };
}

/** Vierte Runde: alle Antworten aus aelteren Paketen, damit niemand sie noch einmal abgibt. */
function fruehere(/** @type {string} */ paket) {
  const s = new Set();
  for (const n of fs.readdirSync(D3).filter((x) => /^Z[23]\d\d\w*\.json$/.test(x) || (/^(Z4\d\d|I1[67]|V1)\w*\.json$/.test(x) && x !== paket + ".json")))
    for (const [id, e] of Object.entries(lies(n))) for (const x of e?.antworten ?? []) s.add(id + JSON.stringify(x.a));
  return s;
}

/** Vierte Runde: je Frage eine eigene Zeile mit eigenem Grund in zweitpruefung.txt. */
function gruende(/** @type {string} */ paket, /** @type {string[]} */ ids) {
  const z = fs.readFileSync(path.join(__dirname, "zweitpruefung.txt"), "utf8").split("\n").map((x) => x.split("\t")).filter((x) => String(x[2]).startsWith(paket + ":"));
  const da = new Map(z.map((x) => [x[0], String(x[2]).toLowerCase().replace(/m\d\d-\d+/g, "").replace(/\s+/g, " ")]));
  const ohne = ids.filter((i) => !da.has(i)), eigene = new Set(ids.map((i) => da.get(i)));
  return ohne.map((i) => i + ": Zeile in zweitpruefung.txt fehlt").concat(!ohne.length && eigene.size < ids.length * 0.95 ? [`nur ${eigene.size} verschiedene Gruende fuer ${ids.length} Fragen`] : []);
}

/** Z481 ff.: Fehler in den Antworten der Prueflinge. */
function schreibfehler(/** @type {string} */ id, /** @type {any} */ f, /** @type {any} */ e) {
  /** @type {string[]} */ const fehlt = [], auffaellig = [];
  const zahl = { tippfehler: 0, holprig: 0, aehnlich: 0 }, soll = { tippfehler: 2, holprig: 1, aehnlich: 2 };
  for (const x of e?.antworten ?? []) {
    if (!(x.art in zahl) || (x.art === "tippfehler" && (x.sauber === undefined || JSON.stringify(x.sauber) === JSON.stringify(x.a)))) { fehlt.push(`${id}: Antwort unvollstaendig (${x.art})`); continue; }
    zahl[/** @type {"holprig"} */ (x.art)]++;
    x.punkte = Math.round(punkte(f, x.a) * 100) / 100;
    if (x.art === "tippfehler" && x.punkte < (x.punkteSauber = Math.round(punkte(f, x.sauber) * 100) / 100)) auffaellig.push(`${id}: Tippfehler kostet Punkte (${x.punkteSauber} auf ${x.punkte})`);
    if (x.art === "holprig" && x.punkte < 0.75) auffaellig.push(`${id}: holprige richtige Antwort bekommt ${x.punkte}`);
    if (x.art === "aehnlich" && x.punkte > 0.995) auffaellig.push(`${id}: aehnlich klingende falsche Antwort bekommt volle Punkte`);
  }
  for (const k of /** @type {("holprig")[]} */ (Object.keys(soll))) if (zahl[k] < soll[k]) fehlt.push(`${id}: ${zahl[k]} von ${soll[k]} Antworten '${k}'`);
  if (auffaellig.length && !e.grund) fehlt.push(id + ": auffaellig, beheben oder grund angeben");
  return { fehlt, auffaellig };
}

const lies = (/** @type {string} */ n) => JSON.parse(fs.readFileSync(path.join(D3, n), "utf8"));
/** Fragen und Fall-Teile (FALL-03a = erster Teil von FALL-03). */
const pool = () => { const { fragen, faelle } = laden(); return Object.fromEntries([...fragen.map((/** @type {any} */ f) => [f.id, f]), ...faelle.flatMap((/** @type {any} */ x) => x.teilaufgaben.map((/** @type {any} */ t, /** @type {number} */ i) => [x.id + "abcdefghij"[i], { ...t, id: x.id + "abcdefghij"[i] }]))]); };

/** IDs des Pakets ohne die, die `lauf.py teile` in ein Folgepaket gegeben hat. */
function idsVon(/** @type {string} */ paket) {
  if (FOLGE.test(paket)) {   // Folgeplan: IDs stehen in der Datei; zuerst fragen, ein altes V1 gibt es auch in der grossen Pruefung
    if (!fs.existsSync(path.join(D3, paket + ".json"))) throw new Error("Datei fehlt: d3/" + paket + ".json");
    return Object.keys(lies(paket + ".json"));
  }
  const z = ["stand.txt", "stand_b.txt", "stand_c.txt"].flatMap((n) => fs.readFileSync(path.join(__dirname, n), "utf8").split("\n").map((x) => x.split("\t")));
  const s = z.find((x) => x[0] === paket);
  if (!s) throw new Error("Paket unbekannt: " + paket);
  const weg = new Set(z.filter((x) => x[0].length > paket.length && x[0].replace(/b+$/, "") === paket.replace(/b+$/, "")).flatMap((x) => x[4].match(ID) ?? []));
  return (s[4].match(ID) ?? []).filter((i) => !weg.has(i));
}

function lauf(/** @type {string} */ paket, /** @type {boolean} */ nurPruefen) {
  const eich = /^Z3(00|20)/.test(paket);
  const datei = eich ? `eich_${paket}.json` : `${paket}.json`;
  const ids = eich ? [] : idsVon(paket);
  if (!eich && !ids.length) { console.log("[ok] keine Fragen in diesem Paket"); return 0; }
  if (!fs.existsSync(path.join(D3, datei))) { console.log(`[FEHLER] d3/${datei} fehlt (AUFTRAG.md Abschnitt 13)`); return 1; }
  const d = lies(datei);
  if (eich) {
    const { satz, treffer } = d.ergebnis ?? {};
    const n = satz === 2 ? 11 : 16;   // 80 % von 20 bzw. 14
    const gut = (satz === 1 || satz === 2) && Number.isInteger(treffer) && treffer >= n;
    console.log(gut ? `[ok] Eichung Satz ${satz}: ${treffer} von ${satz === 2 ? 14 : 20} Fehlern gefunden` : `[FEHLER] ergebnis {satz, treffer}: noetig ${n} Treffer in Satz ${satz === 2 ? 2 : 1}`);
    return gut ? 0 : 1;
  }
  const p = pool();
  /** @type {string[]} */ const fehlt = [], auf = [];
  const folge = FOLGE.test(paket), sprache = /^Z4[89]/.test(paket) || (folge && paket.endsWith("s")), vier = /^Z4/.test(paket) && !sprache, alt = vier || (folge && !sprache) ? fruehere(paket) : undefined;
  for (const i of ids) {
    if (!p[i]) { if (folge) fehlt.push(i + ": steht nicht im Pool"); continue; }
    if (sprache) { const r = schreibfehler(i, p[i], d[i]); fehlt.push(...r.fehlt); auf.push(...r.auffaellig); continue; }
    const r = pruefe(i, p[i], d[i], alt); fehlt.push(...r.fehlt); auf.push(...r.auffaellig);
  }
  if (vier) fehlt.push(...gruende(paket, ids.filter((i) => p[i])));
  if (!nurPruefen) fs.writeFileSync(path.join(D3, datei), JSON.stringify(d, null, 1) + "\n");
  auf.forEach((x) => console.log("  auffaellig", x));
  fehlt.forEach((x) => console.log("[FEHLER]", x));
  console.log(`${ids.length} Fragen, ${auf.length} auffaellig, ${fehlt.length} fehlende Angaben`);
  return fehlt.length ? 1 : 0;
}

function probe() {
  const p = pool(), s = (/** @type {string} */ t) => Object.values(p).filter((/** @type {any} */ f) => f.typ === t);
  /** @type {any[]} */ const rot = [];
  for (const t of ["konsole", "lueckentext", "felder", "rechenweg", "dropdown"]) for (const f of s(t)) if (punkte(f, muster(f)) !== 1) rot.push(f.id);
  const f = p["M04-309"], a = (/** @type {string} */ art, /** @type {string} */ x) => ({ art, a: x });
  const voll = { blind: "n:m", stimmt: true, grund: "", antworten: ["1", "2", "3"].map((x) => a("falsch", "Falsch " + x)).concat(["r1", "r2", "r3"].map((x) => a("richtig", x)), a("halb", "h")) };
  if (pruefe(f.id, f, undefined).fehlt.length !== 1) rot.push("leer");
  if (!pruefe(f.id, f, { ...voll, antworten: [] }).fehlt.length) rot.push("ohne Antworten");
  if (!pruefe(f.id, f, voll).fehlt.some((x) => x.includes("auffaellig"))) rot.push("auffaellig ohne Grund");
  if (pruefe(f.id, f, { ...voll, grund: "Probe" }).fehlt.length) rot.push("vollstaendig");
  const felder = Object.values(p).find((/** @type {any} */ x) => offen(x) && x.punkteliste?.nennungen);
  if (!pruefe("x", felder, { ...voll, grund: "g" }).fehlt.some((x) => x.includes("Liste"))) rot.push("Felder als Text");
  const m = Object.values(p).find((/** @type {any} */ x) => x.typ === "mc"), eo = { blind: "x", stimmt: true, optionen: m.optionen.map((/** @type {any} */ _, /** @type {number} */ i) => "eigener Grund zur Option " + i) };
  if (pruefe(m.id, m, eo, new Set()).fehlt.length || !pruefe(m.id, m, { ...eo, optionen: ["kurz"] }, new Set()).fehlt.length || pruefe(m.id, m, { ...eo, optionen: undefined }).fehlt.length) rot.push("optionen");
  if (!pruefe(f.id, f, { ...voll, grund: "g" }, new Set([f.id + JSON.stringify("r1")])).fehlt.some((x) => x.includes("aelteren"))) rot.push("alte Antwort");
  const st = { grund: "g", antworten: [{ art: "tippfehler", sauber: "a", a: "b" }, { art: "tippfehler", sauber: "c", a: "d" }, { art: "holprig", a: "e" }, { art: "aehnlich", a: "f" }, { art: "aehnlich", a: "g" }] };
  if (schreibfehler(f.id, f, st).fehlt.length || !schreibfehler(f.id, f, { ...st, grund: "" }).fehlt.length || !schreibfehler(f.id, f, undefined).fehlt.length) rot.push("schreibfehler");
  console.log(rot.length ? "PROBE ROT " + rot.slice(0, 20).join(" ") : "PROBE OK"); return rot.length ? 1 : 0;
}

const a = process.argv.slice(2);
if (a[0] === "--probe") process.exit(probe());
if (a[0] === "--muster") { console.log(JSON.stringify(muster(pool()[a[1]]))); process.exit(0); }
if (a[0] === "--eichung") { console.log(Buffer.from(lies(`eichung_${a[1] === "2" ? 2 : 1}.json`).aufloesung, "base64").toString("utf8")); process.exit(0); }
if (a[0]) process.exit(lauf(a[0], a.includes("--pruefe")));
console.log("Aufruf siehe Dateikopf"); process.exit(2);
