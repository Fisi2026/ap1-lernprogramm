#!/usr/bin/env node
/* falsch_probe.js (Z400) - schickt je Frage viele sicher falsche Eingaben durch die Bewerter der App und meldet, was voll zaehlt.
     node --no-warnings docs/befunde/pruefung_2026-12/falsch_probe.js <Repo> <Ausgabe.json>     rc 1 = etwas Falsches zaehlt voll (ohne AUSNAHMEN)
   Alle Fragetypen und die Teilaufgaben der Faelle, ausser erklaeren/freitext (dafuer mess_d3.js). „Muster voll“ muss gleich der Zahl der Fragen
   sein, sonst misst die Probe dort nichts. Zwei Spalten neben „voll gezaehlt“:
   „Zweifel“: Code, Diagramm und Struktogramm schlagen vor, nennen aber den Zweifel; der Lerner entscheidet je Punkt.
   „1 Cent“: Rechenassistent und Kalkulation nehmen ±0,01 an (Nutzer-Entscheide #35 und N48 P3, stehen in bewertung.ts). */
"use strict";
const fs = require("fs"), path = require("path");
const W = path.resolve(process.argv[2] ?? "."), D = path.join(W, "docs/befunde/pruefung_2026-12");
/* `punkte` und `muster` aus mess_d3.js, damit es keine zweite Fassung gibt. */
const quelle = fs.readFileSync(path.join(D, "mess_d3.js"), "utf8"), M = new module.constructor();
M.paths = module.paths; M.filename = path.join(D, "x.js");
M._compile(quelle.slice(0, quelle.indexOf("/** Fehlende Angaben")).replace(/^#!.*\n/, "").replace(/__dirname/g, JSON.stringify(D)) + "\nmodule.exports={punkte,muster,laden};", M.filename);
const { punkte, muster, laden } = M.exports;
const { neuUrteile } = require(path.join(W, "neu/src/kern/neutypen/register.ts"));
const { instanziiere } = require(path.join(W, "neu/src/kern/instanz.ts"));

/* Bewusst so, je mit Grund: bekannte, geprueft harmlose oder nicht vermeidbare Vollzaehler. */
const AUSNAHMEN = {
  "M02-986": "24,48 und 24,50 %: mit dem verlangten gerundeten Zinssatz kommt 24,48 heraus, die Toleranz gilt nach beiden Seiten",
  "M03-921": "566,36 €: Kosten je Jahr auf Cent gerundet (141,59) mal 4, die Toleranz gilt nach beiden Seiten",
};

const alsZahl = (t) => { const m = String(t).trim().match(/^[^\d,-]*(-?[\d.]*\d(?:,\d+)?)/); return m ? Number(m[1].replace(/\./g, "").replace(",", ".")) : NaN; };
/** Jede Zifferngruppe ±1 und mal 10; blosse andere Schreibweisen derselben Zahl („0,40“) fallen weg. */
const zahl = (t) => [...t.matchAll(/\d+/g)].flatMap((m) => [1, -1, 10].map((d) => t.slice(0, m.index) + (d === 10 ? m[0] + "0" : String(Math.max(0, Number(m[0]) + d)).padStart(m[0].length, "0")) + t.slice(m.index + m[0].length)))
  .filter((x) => x !== t && !(alsZahl(x) === alsZahl(t) && !/\d\D+\d+\D+\d/.test(t.replace(/\.(?=\d{3})/g, ""))) && !gleicheTeile(x, t));
/** „172.16.8.00/22“ ist dieselbe Adresse wie „172.16.8.0/22“. */
const gleicheTeile = (a, b) => { const z = (s) => s.replace(/\d+/g, (n) => String(Number(n))); return /\.\d+\.\d+\./.test(b) && z(a) === z(b); };
const wort = (t) => ["nicht " + t, "kein " + t, "keine " + t, t + " nicht", "falsch", "xyz", "nie " + t, ...zahl(t)];
const kons = (t) => { const w = t.split(/\s+/), o = [...zahl(t)];
  w.forEach((x, i) => { if (w.length > 1) o.push(w.filter((_, j) => j !== i).join(" ")); const n = /^[-/][A-Za-z]/.test(x) ? x[0] + "z" : i ? x + "x" : x.slice(0, -1); o.push(w.map((y, j) => (j === i ? n : y)).join(" ")); });
  return o; };
const obj = (a) => Object.fromEntries(a.map((x, i) => [i, x]));
const mit = (a, i, x) => a.map((y, j) => (j === i ? x : y));
const reihe = (n) => [...Array(n).keys()];

/* Je geschlossenem Typ: [Musterantwort, falsche Antworten]. */
const wahl = (n, r) => [r, reihe(n).filter((i) => i !== r)];
const texte = (liste) => (f) => { const r = f.ziele.map((z) => z.loesung); return [obj(r), r.flatMap((x, i) => [...new Set(f[liste])].filter((y) => y !== x).map((y) => obj(mit(r, i, y))))]; };
const ZU = {
  mc: (f) => wahl(f.optionen.length, f.loesungIndex),
  fehlersuche: (f) => wahl(f.zeilen.length, f.fehlerZeile),
  hotspot: (f) => { const r = reihe(f.zonen.length).filter((i) => f.zonen[i].richtig); return [r[0], reihe(f.zonen.length).filter((i) => !r.includes(i))]; },
  mehrfach: (f) => { const s = new Set(f.loesungIndizes); return [f.loesungIndizes, reihe(2 ** f.optionen.length).map((m) => reihe(f.optionen.length).filter((i) => (m >> i) & 1)).filter((w) => w.length !== s.size || !w.every((i) => s.has(i)))]; },
  mtf: (f) => { const r = f.aussagen.map((a) => !!a.wahr); return [r, reihe(2 ** r.length).slice(1).map((m) => r.map((x, i) => ((m >> i) & 1 ? !x : x))).concat(r.map((_, i) => mit(r, i, undefined)))]; },
  kreuztabelle: (f) => { const l = f.loesung.map((z) => z.map(Boolean)); return [l, l.flatMap((z, i) => z.map((x, j) => mit(l, i, mit(z, j, !x))))]; },
  szenario2: (f) => { const a = f.schritt1, b = f.schritt2; return [{ s1: a.loesungIndex, s2: b.loesungIndex }, a.optionen.flatMap((_, s1) => b.optionen.map((_x, s2) => ({ s1, s2 }))).filter((x) => x.s1 !== a.loesungIndex || x.s2 !== b.loesungIndex)]; },
  reihenfolge: (f) => { const r = reihe(f.schritte.length); return [r, r.flatMap((i) => r.filter((j) => j > i).map((j) => mit(mit(r, i, r[j]), j, r[i]))).concat([[...r.slice(1), 0], r.slice(1), [...r].reverse()])]; },
  zuordnung: (f) => { const p = f.paare, r = reihe(p.length); return [obj(r), r.flatMap((i) => r.filter((j) => p[j][1] !== p[i][1]).map((j) => obj(mit(r, i, j))))]; },
  matrix: (f) => { const r = f.elemente.map((e) => e.quadrant); return [obj(r), r.flatMap((x, i) => reihe(f.quadranten.length).filter((q) => q !== x).map((q) => obj(mit(r, i, q))))]; },
  beschriftung: texte("labels"), baukasten: texte("bausteine"),
  dropdown: (f) => { const r = f.luecken.map((l) => l.loesung); return [r, f.luecken.flatMap((l, i) => reihe(l.optionen.length).filter((j) => j !== l.loesung).map((j) => mit(r, i, j)))]; },
  trace: (f) => { const r = f.zeilen.map((z) => z.map(String)); return [r, r.flatMap((z, i) => z.flatMap((x, j) => [...wort(x), ""].filter((y) => y !== x).map((y) => mit(r, i, mit(z, j, y)))))]; },
  kalkulation: (f) => { const r = {}, falsch = [];
    f.zeilen.forEach((z, i) => z.forEach((c, j) => { if (Array.isArray(c.loesung)) r[i + "," + j] = String(c.loesung[0]); }));
    for (const k in r) { const [i, j] = k.split(",").map(Number); for (const y of [...wort(r[k]), "", "0"]) if (!f.zeilen[i][j].loesung.some((l) => String(l) === y || (alsZahl(l) === alsZahl(y) && !/\p{L}/u.test(y)))) falsch.push({ ...r, [k]: y }); }
    return [r, falsch]; },
  rechenassistent: (f) => { const g = instanziiere(f), r = g.schritte.map((s) => (Array.isArray(s.loesung) ? String(s.loesung[0]) : String(s.wert).replace(".", ",")));
    return [r, r.flatMap((x, i) => [...wort(x), "", "0"].filter((y) => y !== x && (alsZahl(y) !== alsZahl(x) || /\p{L}/u.test(y))).map((y) => mit(r, i, y))), g]; },
};
ZU.lueckentext = (f) => { const r = f.luecken.map((l) => l[0]); return [r, r.flatMap((x, i) => wort(x).filter((y) => !f.luecken[i].includes(y)).map((y) => mit(r, i, y)))]; };

/** Neue Typen: jede Angabe der Musterantwort einzeln verfaelschen oder weglassen. Kennungen, Lage und Punkte sind keine Angaben des Lerners. */
const KEINE_ANGABE = new Set(["id", "x", "y", "punkte"]);
/* Vorgegebene Bausteine (ohne id, F3) und Knoten ohne Namen (Start, Verzweigung) bringen keine Punkte: ein Zusatz dort ist nicht falsch. */
const vorgegeben = (o) => typeof o?.art === "string" && Array.isArray(o.zweige) && o.id === undefined;
function* verfaelscht(w, k = "") {
  if (typeof w === "number") yield w + 1;
  else if (typeof w === "boolean") yield !w;
  else if (typeof w === "string") yield* new Set([...zahl(w), "xyz", ""]);
  else if (Array.isArray(w)) for (let i = 0; i < w.length; i++) { if (vorgegeben(w[i]) || w[i]?.length === 0) continue; yield w.filter((_, j) => j !== i); for (const x of verfaelscht(w[i], k)) yield mit(w, i, x); }
  else if (w && typeof w === "object") for (const n in w) if (!KEINE_ANGABE.has(n) && !(n === "name" && w[n] === "") && !(k === "kante" && n === "text")) for (const x of verfaelscht(w[n], n === "kanten" ? "kante" : k)) yield { ...w, [n]: x };
}
/** Programmzeilen: je Zeile weglassen, eine Zahl oder ein Vergleichszeichen aendern. */
function* codeFalsch(t) {
  const z = t.split("\n");
  for (let i = 0; i < z.length; i++) {
    if (z[i].trim()) yield z.filter((_, j) => j !== i).join("\n");
    for (const y of zahl(z[i])) if (!/\.\d*0\b/.test(y)) yield mit(z, i, y).join("\n");
    /* Absicht: nur das ERSTE Vergleichszeichen der Zeile dreht um (genau ein Fehler je Probe), darum ohne g. */
    if (/[<>]/.test(z[i])) yield mit(z, i, z[i].replace(/[<>]/, (c) => (c === "<" ? ">" : "<"))).join("\n");
  }
}
function neuerTyp(f, mu) {
  const w = mu.werte;
  if (f.typ === "rechenweg") return [...zahl(String(w.ergebnis)), "-" + w.ergebnis, "0", "0,00", "0,01", ""].filter((y) => alsZahl(y) !== alsZahl(w.ergebnis)).map((y) => ({ werte: { ...w, ergebnis: y } }));
  if (f.typ === "felder") return Object.keys(w).flatMap((k) => (typeof w[k] === "string" ? wort(w[k]) : [...verfaelscht(w[k])]).map((y) => ({ werte: { ...w, [k]: y } })));
  return [...(f.typ === "code" ? codeFalsch(w) : verfaelscht(w))].map((y) => ({ werte: y }));
}

const ZWEIFEL = new Set(["code", "diagramm", "struktogramm"]);
const zweifel = (f, x) => ZWEIFEL.has(f.typ) && neuUrteile(f, x).some((u) => u.vorschlag && !u.sicher && u.grund);
/** Die eine geaenderte Zahl weicht hoechstens 0,01 ab. */
const cent = (w, x, mu) => (w === "rechenassistent" || w === "kalkulation") && Object.keys(mu).every((k) => x[k] === mu[k] || (/^[-\d.,]+$/.test(x[k]) && Math.abs(alsZahl(x[k]) - alsZahl(mu[k])) <= 0.01 + 1e-9));

const st = {}, treffer = [], pool = laden();
const fragen = [...pool.fragen, ...(pool.faelle ?? []).flatMap((x) => (x.teilaufgaben ?? []).map((t, i) => ({ ...t, id: x.id + String.fromCharCode(97 + i) })))];
for (const f of fragen) {
  const w = f.typ === "bild" ? f.unterTyp || "mc" : f.typ;
  if (w === "erklaeren" || w === "freitext") continue;
  const a = (st[f.typ === "bild" ? "bild:" + w : w] ??= { fragen: 0, muster: 0, proben: 0, voll: 0, zweifel: 0, cent: 0, in: new Set() });
  a.fragen++;
  let mu, falsch, g = f;
  if (ZU[w] && !(w === "dropdown" && f.freitext)) { const e = ZU[w](f); mu = e[0]; falsch = e[1]; g = e[2] ?? f; }
  else { mu = muster(f);
    if (Array.isArray(mu)) falsch = mu.flatMap((x, i) => (w === "konsole" ? kons : wort)(x).filter((y) => y !== x && !(f.aufgaben?.[i]?.akzeptiert ?? []).includes(y)).map((y) => mit(mu, i, y)));
    else falsch = neuerTyp(f, mu); }
  const p = (x) => { try { return punkte(g, x); } catch { return 0; } };
  a.muster += Number(p(mu) >= 0.999);
  for (const x of falsch) { a.proben++; if (p(x) < 0.999) continue; if (zweifel(f, x)) { a.zweifel++; continue; } if (cent(w, x, mu)) { a.cent++; continue; } a.voll++; a.in.add(f.id); treffer.push([w, f.id, x, mu]); }
}
for (const t in st) { const a = st[t]; console.log(t.padEnd(17), "Fragen", a.fragen, "| Muster voll", a.muster, "| falsche Proben", a.proben, "| voll gezaehlt", a.voll, "in", a.in.size, a.zweifel ? "| Zweifel " + a.zweifel : "", a.cent ? "| 1 Cent " + a.cent : ""); }
fs.writeFileSync(process.argv[3], JSON.stringify(treffer));
const offen = [...new Set(treffer.map((x) => x[1]))].filter((i) => !(i in AUSNAHMEN)), stumm = Object.keys(st).filter((t) => st[t].muster < st[t].fragen);
console.log(offen.length ? "[FEHLER] zaehlt voll: " + offen.join(", ") : `[ok] nichts Falsches zaehlt voll (${Object.keys(AUSNAHMEN).length} Ausnahmen)`);
if (stumm.length) console.log("[FEHLER] Musterantwort nicht voll: " + stumm.join(", "));
process.exit(offen.length || stumm.length ? 1 : 0);
