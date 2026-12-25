#!/usr/bin/env node
/* stichprobe.js - Stichprobe ST1 bis ST4 (AUFTRAG.md Abschnitt 8): 200 Fragen ohne Eintrag in aenderungen.txt blind loesen.
 *   node stichprobe.js ziehen          schreibt stichprobe.txt (Startwert 2026), nur wenn sie fehlt
 *   node stichprobe.js blind <1-4>     50 Fragen ohne Loesung, Erklaerung und Verweis, Antworten gemischt (JSON, stdout)
 *   node stichprobe.js loesung <1-4>   dieselben 50 mit allen Feldern (JSON, stdout)
 *   node stichprobe.js --probe         Blindfassung verraet nichts, Ziehung ist wiederholbar
 */
const fs = require("fs"), path = require("path");
const LISTE = path.join(__dirname, "stichprobe.txt");
const pool = require(path.join(__dirname, "../../../tools/pool_laden.js")).laden().fragen;
function zufall(s) { // mulberry32: gleicher Startwert, gleiche Folge
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function mische(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
function ziehe() {
  const weg = new Set(fs.readFileSync(path.join(__dirname, "aenderungen.txt"), "utf8").match(/M\d\d-\d+/g) || []);
  return mische(pool.map(f => f.id).filter(i => !weg.has(i)).sort(), zufall(2026)).slice(0, 200);
}
function blind(f) {
  const r = zufall([...f.id].reduce((s, c) => s * 31 + c.charCodeAt(0) | 0, 7)), m = a => mische(a, r);
  const o = { id: f.id, typ: f.typ, frage: f.frage };
  if (f.svg) o.svg = f.svg;
  switch (f.typ) {
    case "mc": case "mehrfach": o.optionen = m(f.optionen); break;
    case "bild": if (f.optionen) o.optionen = m(f.optionen); if (f.luecken) o.luecken = f.luecken.map(l => (l.optionen ? m(l.optionen) : "freie Eingabe")); break;
    case "dropdown": o.luecken = f.luecken.map(l => m(l.optionen)); if (f.freitext) o.hinweis = "zusaetzlich Freitextteil"; break;
    case "zuordnung": o.links = m(f.paare.map(p => p[0])); o.rechts = m([...new Set(f.paare.map(p => p[1]).concat(f.extra || []))]); break;
    case "freitext": case "erklaeren": break;
    case "rechenweg": o.einheit = f.einheit; o.gesucht = f.zwischen.map(z => z.name).concat(f.ergebnis.name); break;
    case "trace": o.code = f.code; o.spalten = f.spalten; o.zeilenzahl = f.zeilen.length; break;
    case "matrix": o.xAchse = f.xAchse; o.yAchse = f.yAchse; o.quadranten_obenlinks_obenrechts_untenlinks_untenrechts = f.quadranten; o.elemente = m(f.elemente.map(e => e.text)); break;
    case "reihenfolge": o.schritte = m(f.schritte); break;
    case "hotspot": o.zonen = f.zonen.map(({ x, y, w, h, label }) => ({ x, y, w, h, label })); break;
    case "rechenassistent": o.schritte = f.schritte.map(s => ({ text: s.text, einheit: s.einheit })); o.variablen = f.variablen; if (f.varianten) o.hinweis = "Zahlen aus Varianten"; break;
    case "kalkulation": o.kopf = f.kopf; o.zeilen = f.zeilen.map(z => z.map(c => (c.v !== undefined ? c.v : "?"))); break;
    case "fehlersuche": o.zeilen = f.zeilen; break;
    case "baukasten": o.geruest = f.geruest; o.bausteine = m(f.bausteine); break;
    case "szenario2": for (const k of ["schritt1", "schritt2"]) o[k] = { frage: f[k].frage, optionen: m(f[k].optionen) }; break;
    case "beschriftung": o.nummern = f.ziele.map(z => z.nr); o.labels = m(f.labels); break;
    case "gantt": case "netzplan": o.vorgaenge = f.vorgaenge; o.zeitachse = f.zeitachse; o.abfrage = f.abfrage; break;
    case "lueckentext": o.luecken = f.luecken.length + " freie Eingaben"; break;
    case "felder": o.spalten = f.spalten; o.zeilen = f.zeilen.map(z => z.map(c => c.fest !== undefined ? c.fest : c.optionen ? { auswahl: m(c.optionen) } : "? (" + c.art + ")")); break;
    case "konsole": o.aufgaben = f.aufgaben.map(a => a.prompt); break;
    case "diagramm": o.palette = f.palette; o.vorgabe = f.vorgabe; break;
    case "struktogramm": o.bausteine = m(f.bausteine); o.vorgabe = f.vorgabe; break;
    case "code": o.sprache = f.sprache; o.vorgabe = f.vorgabe; break;
    case "kreuztabelle": o.zeilen = f.zeilen; o.spalten = f.spalten; break;
    case "mtf": o.aussagen = m(f.aussagen.map(a => a.text)); break;
    default: throw new Error("Typ unbekannt: " + f.typ);
  }
  return o;
}
const [bef, nr] = process.argv.slice(2);
if (bef === "--probe") {
  const falsch = [];
  if (ziehe().join() !== ziehe().join() || new Set(ziehe()).size !== 200) falsch.push("Ziehung");
  for (const f of pool) {
    const t = JSON.stringify({ ...blind(f), variablen: undefined }); // Variablen duerfen "soll" heissen (M07-537)
    if (/"(loesung\w*|musterloesung|musterweg|erklaerung\w*|distraktorErklaerungen|verweis|formel|richtig|wahr|soll|akzeptiert|fehlerZeile|quadrant|feedback1|punkteliste|schluesselbegriffe|wert|folge)":/.test(t)) falsch.push(f.id);
  }
  console.log("PROBE", falsch.length ? "ROT " + falsch.slice(0, 20) : "OK, " + pool.length + " Fragen"); process.exit(falsch.length ? 1 : 0);
} else if (bef === "ziehen") {
  if (fs.existsSync(LISTE)) { console.log("stichprobe.txt steht schon"); process.exit(1); }
  fs.writeFileSync(LISTE, ziehe().join("\n") + "\n");
} else if ((bef === "blind" || bef === "loesung") && /^[1-4]$/.test(nr)) {
  const ids = fs.readFileSync(LISTE, "utf8").trim().split("\n").slice((nr - 1) * 50, nr * 50);
  const da = ids.map(i => pool.find(f => f.id === i)).filter(Boolean);
  if (da.length !== 50) console.error("Hinweis: nur " + da.length + " von 50 noch im Pool");
  console.log(JSON.stringify(da.map(f => (bef === "blind" ? blind(f) : f)), null, 1));
} else { console.log("Aufruf: ziehen | blind <1-4> | loesung <1-4> | --probe"); process.exit(2); }
