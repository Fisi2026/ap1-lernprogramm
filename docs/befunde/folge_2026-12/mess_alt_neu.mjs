#!/usr/bin/env node
/* mess_alt_neu.mjs (Z7, 27.12.2026): Bewertung jeder Frage und jedes Fall-Teils, v2.15.0 gegen den Arbeitsbaum, mit den Bewertern der App.
     node docs/befunde/folge_2026-12/mess_alt_neu.mjs            misst, rc 1 = Regel verletzt oder Abweichung ohne Entscheid
     node docs/befunde/folge_2026-12/mess_alt_neu.mjs --alles    dazu jede Abweichung einzeln
     node docs/befunde/folge_2026-12/mess_alt_neu.mjs --probe    eingebaute Fehler muessen auffallen
   Regeln: Musterloesung = 1, leer = 0, ein Fehler < 1, nie unter 0.
   Abweichung: je Antwort alt (alter Code, alte Frage), Mitte (neuer Code, alte Frage), neu. alt≠Mitte kommt vom Code, Mitte≠neu von der Frage. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HIER = path.dirname(fileURLToPath(import.meta.url)), W = path.resolve(HIER, "../../.."), D3 = path.join(HIER, "../pruefung_2026-12/d3"), ALT = "v2.15.0";
const PROBE = process.argv.includes("--probe"), ALLES = process.argv.includes("--alles");
const ablage = mkdtempSync(path.join(tmpdir(), "z7-"));
process.on("exit", () => rmSync(ablage, { recursive: true, force: true }));
execFileSync("tar", ["-xf", "-", "-C", ablage], { input: execFileSync("git", ["-C", W, "archive", ALT, "neu/src", "neu/package.json", "tools", "pool", "kurz", "package.json"], { maxBuffer: 1 << 29 }) });

const req = createRequire(import.meta.url), k = (w, n) => req(path.join(w, "neu/src/kern", n));
/** Alles, was ein Stand zum Bewerten braucht. */
function stand(w) {
  const L = req(path.join(w, "tools/kern.js")), R = k(w, "neutypen/register.ts"), T = k(w, "teilpunkte.ts"), PL = k(w, "neutypen/punkteliste.ts").PUNKTELISTE;
  const j = JSON.parse(readFileSync(path.join(w, "pool/pool_faelle.json"), "utf8")), faelle = Array.isArray(j) ? j : j.faelle;
  const teile = faelle.flatMap((f) => k(w, "pruefung.ts").fallFuerSim([f], {})?.teile ?? []);
  const fragen = [...req(path.join(w, "tools/pool_laden.js")).laden().fragen.filter((f) => !String(f.id).startsWith("FALL")), ...teile].map((f) => k(w, "instanz.ts").instanziiere(f, 0));
  return { L, R, T, PL, AF: k(w, "antwortform.ts"), fragen: new Map(fragen.map((f) => [f.id, f])) };
}
const alt = stand(ablage), neu = stand(W);
if (PROBE) {   // je Regel und je Art der Abweichung ein eingebauter Fehler
  const echt = neu.T.teilPunkte, erste = (t) => [...neu.fragen.values()].find((f) => f.typ === t).id;
  const falsch = { [erste("mc")]: () => 1, [erste("mehrfach")]: (x) => x - 0.01, [erste("dropdown")]: (x) => Math.max(x, 0.1), [erste("konsole")]: (x) => (x < 1 ? -0.2 : x) };
  neu.T = { ...neu.T, teilPunkte: (f, a) => (falsch[f.id] ?? ((x) => x))(echt(f, a)) };
  neu.eingebaut = Object.keys(falsch);
}

const wirk = (f) => (f.typ === "bild" ? f.unterTyp || "mc" : f.typ), offen = (f) => f.typ === "freitext" || f.typ === "erklaeren";
/** Punkte in der Simulation: sofort nach der Abgabe und nachdem der Lerner alle Vorschlaege uebernimmt; dazu „richtig“ beim Ueben. */
function werte(s, f, a) {
  const { T, R, PL, L } = s, sofort = T.teilPunkte(f, a);
  let danach = sofort, ueben = null;
  if (T.bestaetigbar(f) && a && typeof a === "object") {
    const u = offen(f) ? PL.bewerte(f.punkteliste, a.nennungen ?? a.text, f.musterloesung) : R.neuUrteile(f, a);
    danach = T.teilPunkte(f, { ...a, fertig: true, bestaetigt: Object.fromEntries(u.map((x) => [x.id, x.vorschlag])) });
  }
  if (R.neuTypFuer(f.typ)) ueben = danach === 1;   // die Karte wertet neue Typen ueber dieselben Element-Urteile
  else if (!offen(f)) try { ueben = !!L.grade(f, a); } catch { ueben = "Wurf"; }
  else if (!f.punkteliste) ueben = L.einschaetzen(String(a?.text ?? ""), f).stufe;
  return { sofort, danach, ueben };
}

/* ---------------------------------------------------------------- Antworten */
const verbiege = (t) => { const z = Number(String(t).trim().replace(/\./g, "").replace(",", ".")); return String(t).trim() !== "" && Number.isFinite(z) ? [String(z + 7.77).replace(".", ","), String(z * 10 + 10), ""] : [`${t}###falsch`, "qqq", ""]; };
const reihe = (n) => [...Array(n).keys()];
/** Genau ein Fehler, an jeder Stelle der Musterantwort: [Kennung, Antwort]. */
function einFehler(f, m) {
  const aus = [], jeZiel = (ziele, liste) => ziele.forEach((z, i) => [...new Set(liste)].filter((x) => x !== z.loesung).forEach((x) => aus.push([`${i}:${x}`, { ...m, [i]: x }])));
  switch (wirk(f)) {
    case "mc": reihe(f.optionen.length).filter((i) => i !== m).forEach((i) => aus.push([i, i])); break;
    case "hotspot": reihe(f.zonen.length).filter((i) => !f.zonen[i].richtig).forEach((i) => aus.push([i, i])); break;
    case "fehlersuche": reihe(f.zeilen.length).filter((i) => i !== m).forEach((i) => aus.push([i, i])); break;
    case "mehrfach": reihe(f.optionen.length).forEach((i) => aus.push([i, m.includes(i) ? m.filter((x) => x !== i) : [...m, i]])); break;
    case "mtf": m.forEach((x, i) => aus.push([`${i} falsch`, m.with(i, !x)], [`${i} leer`, m.with(i, null)])); break;
    case "kreuztabelle": m.forEach((z, r) => z.forEach((x, c) => aus.push([`${r},${c}`, m.with(r, z.with(c, !x))]))); break;
    case "szenario2": reihe(f.schritt1.optionen.length).filter((i) => i !== m.s1).forEach((i) => aus.push([`s1 ${i}`, { ...m, s1: i }])); reihe(f.schritt2.optionen.length).filter((i) => i !== m.s2).forEach((i) => aus.push([`s2 ${i}`, { ...m, s2: i }])); break;
    case "reihenfolge": reihe(m.length).forEach((i) => reihe(m.length).filter((j) => j !== i).forEach((j) => { const l = m.toSpliced(i, 1); l.splice(j, 0, m[i]); aus.push([`${i}->${j}`, l]); })); break;
    case "dropdown": f.luecken.forEach((l, i) => reihe(l.optionen.length).filter((x) => x !== l.loesung).forEach((x) => aus.push([`${i}:${x}`, m.with(i, x)]))); break;
    case "zuordnung": f.paare.forEach((p, i) => reihe(f.paare.length).filter((j) => f.paare[j][1] !== p[1]).forEach((j) => aus.push([`${i}:${j}`, { ...m, [i]: j }]))); break;
    case "matrix": f.elemente.forEach((e, i) => reihe(f.quadranten.length).filter((q) => q !== e.quadrant).forEach((q) => aus.push([`${i}:${q}`, { ...m, [i]: q }]))); break;
    case "beschriftung": jeZiel(f.ziele, f.labels); break;
    case "baukasten": jeZiel(f.ziele, f.bausteine); break;
    case "rechenweg": blatt(m.werte.ergebnis, ["werte", "ergebnis"], (pfad, v) => aus.push([pfad, { werte: { ...m.werte, ergebnis: v } }])); break;   // richtiges Ergebnis ohne Weg gibt mit Absicht alles
    case "struktogramm": blatt(m, [], (pfad, v) => { const i = /^werte\.baum(?: ohne |\.)(\d+)/.exec(pfad)?.[1], fest = f.vorgabe?.kinder?.[i]?.text; if ((fest === undefined || fest !== m.werte.baum[i].text) && !/zweige ohne/.test(pfad)) aus.push([pfad, v]); }); break;   // Vorgegebenes laesst sich nicht aendern
    default: blatt(m, [], (pfad, v) => aus.push([pfad, v]));
  }
  return aus;
}
/** Texte und Zahlen irgendwo in der Antwort: jede einmal verbogen, jede Listenstelle einmal weg. Kennungen (id, von, nach) bleiben. */
function blatt(x, pfad, gib) {
  if (["id", "von", "nach", "art", "punkte"].includes(pfad.at(-1)) || (pfad.at(-1) === "name" && pfad.includes("kanten"))) return;   // Kantenname: nur Rueckfrage an den Lerner
  if (typeof x === "string") { if (x.trim()) verbiege(x).filter((v) => !(pfad[0] === "werte" && v.endsWith("###falsch"))).forEach((v) => gib(`${pfad.join(".")}=${v}`, v)); return; }
  if (typeof x === "number") { gib(`${pfad.join(".")}=${x + 7}`, x + 7); return; }
  if (Array.isArray(x)) { x.forEach((y, i) => { if (pfad[0] === "werte") gib(`${pfad.join(".")} ohne ${i}`, x.toSpliced(i, 1)); blatt(y, [...pfad, i], (p, v) => gib(p, x.with(i, v))); }); return; }
  if (x && typeof x === "object") for (const s of Object.keys(x)) blatt(x[s], [...pfad, s], (p, v) => gib(p, { ...x, [s]: v }));
}
/** Folgefehler: eine Zelle um 1 daneben, alles davon Abhaengige richtig weitergerechnet. Kostet genau diese eine Zelle. */
function folge(f, m) {
  if (!f.folgeformeln) return [];
  const { folgeformelWert, zellenZahl } = k(W, "folgewerte.ts"), tab = f.typ === "trace", F = f.folgeformeln, name = (r, c) => `z${r + 1}s${c + 1}`;
  const lies = (a, r, c) => (tab ? a[r][c] : (a[`${r},${c}`] ?? f.zeilen[r][c]?.v ?? f.zeilen[r][c])), setze = (a, r, c, v) => { if (tab) a[r][c] = v; else a[`${r},${c}`] = v; };
  const stellen = f.zeilen.flatMap((z, r) => z.map((x, c) => [r, c]).filter(([, c]) => tab || Array.isArray(z[c]?.loesung)));
  const aus = [];
  for (const [r0, c0] of stellen) {
    const n0 = name(r0, c0), z0 = zellenZahl(lies(m, r0, c0)); if (!Number.isFinite(z0)) continue;
    const a = structuredClone(m), anders = new Set([n0]); setze(a, r0, c0, String(z0 + 1).replace(".", ",")); let ok = true;
    for (let runde = 0, neuDazu = true; neuDazu && runde < 99; runde++) { neuDazu = false;
      for (const [r, c] of stellen) { const n = name(r, c), formel = F[n]; if (!formel || anders.has(n) || !(formel.match(/z\d+s\d+/g) ?? []).some((x) => anders.has(x))) continue;
        if ((formel.match(/z\d+s\d+/g) ?? []).some((x) => F[x] && !anders.has(x) && haengt(F, x, anders))) continue;   // Vorgaenger zuerst
        const w = Object.fromEntries(f.zeilen.flatMap((z, i) => z.map((_, j) => [name(i, j), zellenZahl(lies(a, i, j))])));
        try { setze(a, r, c, String(Math.round(folgeformelWert(formel, w) * 100) / 100).replace(".", ",")); } catch { ok = false; }
        anders.add(n); neuDazu = true; } }
    if (ok && anders.size > 1) aus.push([`Folge ${n0} (${anders.size - 1})`, a]);
  }
  return aus;
}
const haengt = (F, n, anders, tiefe = 0) => tiefe < 50 && (String(F[n] ?? "").match(/z\d+s\d+/g) ?? []).some((x) => anders.has(x) || haengt(F, x, anders, tiefe + 1));
/** Musterloesung einer offenen Frage: als ein Text und in Nennungen zerlegt; die beste Form zaehlt. */
function musterOffen(f) {
  const t = String(f.musterloesung ?? "");
  if (!f.punkteliste) return { text: t };
  return [{ text: t }, ...[/\n+/, /\n\n+/, /\n(?=[•\-\d(])/, /\s(?=\(?\d[.)]\s)/, /(?<=[.;])\s+/].map((re) => t.split(re).map((x) => x.trim()).filter(Boolean)).flatMap((l) => [l, l.filter((x) => /^\(?\d/.test(x))]).filter((l) => l.length).map((l) => ({ text: l.join("\n"), nennungen: l }))]
    .map((a) => [werte(neu, f, a).danach, a]).reduce((x, y) => (y[0] > x[0] ? y : x))[1];
}
const LEER = [undefined, null, "", [], {}, { werte: {} }, { text: "" }, { text: "  ", nennungen: ["", ""] }];
/** Weitere Antworten nur fuer den Vergleich: alles falsch, zwei Fehler, geraten. */
let same = 1; const zufall = () => { same = (same * 1103515245 + 12345) % 2147483648; return same / 2147483648; };
function mehrFehler(f, m, einer) {
  if (typeof m !== "object" || m === null || !einer.length) return [];
  const mische = (a, b) => {   // uebernimmt aus b, was dort anders ist als im Muster
    if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((x, i) => (JSON.stringify(b[i]) === JSON.stringify(m?.[i]) ? x : b[i]));
    if (!Array.isArray(a) && typeof a === "object" && !Array.isArray(b)) return Object.fromEntries(Object.keys(a).map((s) => [s, JSON.stringify(b[s]) === JSON.stringify(m[s]) ? a[s] : b[s]]));
    return b;
  };
  return reihe(30).map((n) => { let a = m; for (let i = 0; i < 2 + (n % 5) * 2; i++) a = mische(a, einer[Math.floor(zufall() * einer.length)][1]); return [`mehrere ${n}`, a]; });
}
/** Echte Antworten aus der grossen Pruefung und dem Folgeplan. */
const echte = new Map();
for (const d of readdirSync(D3).filter((x) => x.endsWith(".json"))) for (const [id, e] of Object.entries(JSON.parse(readFileSync(path.join(D3, d), "utf8")))) for (const x of Array.isArray(e?.antworten) ? e.antworten : []) { if (!echte.has(id)) echte.set(id, []); echte.get(id).push([`${d} ${x.art}`, x.a]); }
const fallId = (id) => { const m = /^(FALL-\d+)-t(\d+)$/.exec(id); return m ? m[1] + "abcdefgh"[Number(m[2])] : id; };
const form = (f, a) => (offen(f) ? (Array.isArray(a) ? { text: a.join("\n"), nennungen: a } : typeof a === "string" ? { text: a } : a) : neu.R.neuTypFuer(f.typ) && a?.werte === undefined ? { werte: a } : a);

/* ---------------------------------------------------------------- Messen */
const OHNE = new Set(["erklaerung", "erklaerungFalsch", "warumFalsch", "tipp", "hinweis", "verweis", "wichtigkeit", "stufe", "level", "pruefungsteil", "thema", "gebiet", "modul", "id", "quelle", "wissenspunkt", "frage", "svg", "svgAlt", "fallSzenario"]);
const aendZeilen = readFileSync(path.join(HIER, "aenderungen.txt"), "utf8").split("\n").map((z) => z.split("\t"));
const pakete = (id) => [...new Set(aendZeilen.filter((z) => (z[2] ?? "").includes(fallId(id))).map((z) => z[1]))];
const felder = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((s) => JSON.stringify(a[s]) !== JSON.stringify(b[s]));
const gleich = (x, y) => (typeof x === "number" && typeof y === "number" ? Math.abs(x - y) < 1e-9 : x === y);

/** Woher kommt der Unterschied? "" = kein Entscheid gefunden. */
function grundCode(f, a, x, y) {
  const t = wirk(f);
  if (["weiß ich nicht", "keine Ahnung"].includes(a?.text) && y.sofort === 0 && y.danach === 0 && gleich(x.ueben, y.ueben)) return "Z7 Nr. 2: ganze Antwort sagt nur „weiß ich nicht“";
  if (!gleich(x.danach, y.danach)) return t === "mtf" ? "S2 Wahr/Falsch: Minuspunkt" : t === "kreuztabelle" ? "N1 Kreuztabelle je Zeile" : t === "rechenweg" ? "I16 Datenrate im Rechenweg" : "";
  if (!gleich(x.ueben, y.ueben)) return "";
  return neu.T.offenNeu(f, a) && y.sofort >= x.sofort && gleich(y.sofort, y.danach) ? "S1 Vorschlaege zaehlen vorlaeufig" : "";
}
function grundFrage(f, g, y, z) {
  const d = felder(f, g).filter((s) => !OHNE.has(s) && !s.startsWith("_"));
  if (d.length === 1 && d[0] === "folgeformeln" && z.danach >= y.danach && gleich(y.ueben, z.ueben)) return "S3, I9, I10 Folgefehler nur einmal";
  const p = pakete(g.id);
  return p.length ? `Frage geaendert (${p.join(", ")}): ${d.join(", ") || felder(f, g).join(", ")}` : "";
}

const verletzt = [], abw = new Map(), je = {}; let zahl = 0, fund = 0;
const merke = (grund, id, zeile) => { if (!grund) fund++; const s = grund || "OHNE ENTSCHEID"; if (!abw.has(s)) abw.set(s, new Map()); const m = abw.get(s); if (!m.has(id)) m.set(id, []); m.get(id).push(zeile); };
for (const g of neu.fragen.values()) {
  const f = alt.fragen.get(g.id), z = (je[wirk(g)] ??= { fragen: 0, antworten: 0, neu: 0, muster: 0, einer: 0, einerMin: 1, einerMax: 0 });
  z.fragen++; if (!f) z.neu++;
  const m = offen(g) ? musterOffen(g) : neu.AF.richtigeAntwort(g)?.wert;
  const einer = offen(g) ? [] : einFehler(g, m);
  const antworten = [["Muster", m], ...LEER.map((x, i) => [`leer ${i}`, x]), ...einer.map(([n, x]) => [`1 Fehler ${n}`, x]), ...folge(g, m), ...(offen(g) ? [["nichtssagend", { text: "weiß ich nicht" }], ["nichtssagend 2", { text: "keine Ahnung" }]] : mehrFehler(g, m, einer)), ...(echte.get(fallId(g.id)) ?? []).map(([n, x]) => [n, form(g, x)])];
  let belegt = false; const felderGleich = f && JSON.stringify(f) === JSON.stringify(g), stellen = g.typ === "trace" ? g.zeilen.flat().length : g.typ === "kalkulation" ? g.zeilen.flat().filter((x) => x?.loesung).length : 0;
  for (const [n, a] of antworten) {
    const w = werte(neu, g, a), v = (r) => verletzt.push([r, g.id, wirk(g), n, w.sofort, w.danach, f && wirk(f) === wirk(g) ? werte(alt, f, a).danach : "neu"]);
    zahl++; z.antworten++;
    if (![w.sofort, w.danach].every((x) => x >= 0 && x <= 1)) v("ausserhalb 0 bis 1");
    if (n === "Muster" && (!offen(g) || g.punkteliste)) { if (w.danach === 1) z.muster++; else v(offen(g) ? "Muster offen nicht voll" : "Muster nicht voll"); if (!offen(g) && w.ueben !== true) v("Muster beim Ueben falsch"); }
    if (n.startsWith("leer") && (w.sofort !== 0 || w.danach !== 0)) v("leer gibt Punkte");
    if (/\.json richtig/.test(n) && w.danach === 1) belegt = true;
    if (n.startsWith("Folge")) { z.folge = (z.folge ?? 0) + 1; if (Math.abs(w.danach - (stellen - 1) / stellen) > 1e-9) v("Folgefehler kostet mehr oder weniger als eine Zelle"); }
    if (n.startsWith("nichtssagend") && w.sofort !== 0) v("nichtssagend gibt Punkte");
    if (n.startsWith("1 Fehler")) { z.einer++; z.einerMin = Math.min(z.einerMin, w.danach); z.einerMax = Math.max(z.einerMax, w.danach); if (w.danach >= 1) v("ein Fehler gibt voll"); }
    if (!f) continue;
    const x = werte(alt, f, a), y = felderGleich ? w : werte(neu, f, a), zeig = (p, q) => `${n}: sofort ${p.sofort.toFixed(2)}→${q.sofort.toFixed(2)}, bestaetigt ${p.danach.toFixed(2)}→${q.danach.toFixed(2)}, Ueben ${p.ueben}→${q.ueben}`;
    const anders = (p, q) => !gleich(p.sofort, q.sofort) || !gleich(p.danach, q.danach) || !gleich(p.ueben, q.ueben);
    if (anders(x, y)) merke(grundCode(f, a, x, y), g.id, "Code, " + zeig(x, y));
    if (anders(y, w)) merke(grundFrage(f, g, y, w), g.id, "Frage, " + zeig(y, w));
  }
  if (belegt) for (let i = verletzt.length - 1; i >= 0 && verletzt[i][1] === g.id; i--) if (verletzt[i][0] === "Muster offen nicht voll") { verletzt.splice(i, 1); z.echt = (z.echt ?? 0) + 1; }   // echte richtige Antworten kommen auf die volle Zahl
}
for (const id of alt.fragen.keys()) if (!neu.fragen.has(id)) merke("", id, "Frage fehlt im neuen Stand");

if (PROBE) {
  const ids = new Set([...verletzt.map((x) => x[1]), ...(abw.get("OHNE ENTSCHEID")?.keys() ?? [])]), fehlt = neu.eingebaut.filter((i) => !ids.has(i) || !abw.get("OHNE ENTSCHEID")?.has(i));
  console.log(fehlt.length ? `PROBE ROT: nicht gefunden ${fehlt}` : `PROBE OK: ${neu.eingebaut.length} eingebaute Fehler gefunden`); process.exit(fehlt.length ? 1 : 0);
}
console.log(`${neu.fragen.size} Fragen und Fall-Teile (${[...neu.fragen.keys()].filter((i) => !alt.fragen.has(i)).length} neu), ${zahl} Antworten`);
console.table(Object.fromEntries(Object.entries(je).sort().map(([t, z]) => [t, { ...z, einerMin: +z.einerMin.toFixed(2), einerMax: +z.einerMax.toFixed(2) }])));
console.log(`Regel verletzt: ${verletzt.length}`); verletzt.slice(0, ALLES ? 1e9 : 60).forEach((v) => console.log("  ROT", ...v));
for (const [s, m] of [...abw].sort()) { console.log(`${s}: ${m.size} Fragen, ${[...m.values()].flat().length} Antworten`); if (ALLES || s === "OHNE ENTSCHEID" || s.startsWith("Frage")) for (const [id, l] of m) console.log(`   ${id} (${l.length}) z. B. ${l.slice(0, ALLES ? 1e9 : 2).join(" | ")}`); }
if (process.env.AUS) writeFileSync(process.env.AUS, JSON.stringify({ verletzt, abw: [...abw].map(([s, m]) => [s, [...m]]) }));
process.exit(verletzt.length || fund ? 1 : 0);
