/* mess_verfahren.js – Verfahren zur Bewertung offener Antworten im Vergleich, gleiche Antworten, gleiche Masszahlen (Paket BR5).
     node docs/befunde/pruefung_2026-12/mess_verfahren.js            Tabelle je Testsatz und zusammen
     node docs/befunde/pruefung_2026-12/mess_verfahren.js --probe    bekannte Faelle
     … --modell <datei>   dazu Aehnlichkeitswerte eines Satzmodells, ausserhalb des Repos gerechnet
   Nur Messung ausserhalb der App. KI-Urteile stehen fest in bewertung_ki_urteile.json (Subagenten, blind gegen das Prueferurteil).
   Schwellen (Wortdeckung, Buchstabengruppen) werden auf dem ANDEREN Testsatz gewaehlt, nie auf dem gemessenen.
   Anteil des Pruefers: voll 1, keine 0, teilweise = Punkte der erkannten Kernpunkte / Maximum (zwischen 0,1 und 0,9), ohne Kernpunkte 0,5. */
"use strict";
const fs = require("fs");
const path = require("path");
const W = path.join(__dirname, "..", "..", "..");
const L = require(path.join(W, "tools/kern.js"));
const { PUNKTELISTE } = require(path.join(W, "neu/src/kern/neutypen/punkteliste.ts"));
const { trifftBegriffe } = require(path.join(W, "neu/src/kern/neutypen/begriffe.ts"));
const { istWortsalat } = require(path.join(W, "neu/src/kern/wortsalat.ts"));

/** Merkt sich Ergebnisse: Die Schwellensuche fragt dasselbe vielfach. @template T @param {(...a: any[]) => T} fn @returns {(...a: any[]) => T} */
function gemerkt(fn) {
  /** @type {Map<string, T>} */ const m = new Map();
  return (...a) => { const k = JSON.stringify(a); let w = m.get(k); if (w === undefined) { w = fn(...a); m.set(k, w); } return w; };
}

/** Teilsaetze einer Antwort. „z. B.“ und „1.000“ trennen nicht. */
const saetze = (/** @type {string} */ t) => t.replace(/z\. ?B\./g, "zB").split(/(?<=[.!?])\s+|[;\n]/).filter((s) => s.trim());
const VERNEINT = /\b(kein|keine|keinen|keinem|keiner|keines|nicht|nie|niemals|ohne)\b(?! nur| mehr als)/i;
/** Text ohne die Teilsaetze, in denen etwas verneint wird. */
const ohneVerneintes = (/** @type {string} */ t) =>
  t.split(/(?<=[.!?,;\n])\s*|\s+(?=(?:und|aber|sondern|oder)\s)/).filter((s) => !VERNEINT.test(s)).join(" ");

/** Wortstamm nach CISTEM (Weissweiler, Fraser 2017). */
function cistem(/** @type {string} */ wort) {
  let w = wort.toLowerCase().replace(/ü/g, "u").replace(/ö/g, "o").replace(/ä/g, "a").replace(/ß/g, "ss");
  w = w.replace(/^ge(.{4,})/, "$1").replace(/sch/g, "$").replace(/ei/g, "%").replace(/ie/g, "&").replace(/(.)\1/g, "$1*");
  while (w.length > 3) {
    const n = w.length > 5 ? w.replace(/(em|er|nd)$/, "") : w;
    const m = n !== w ? n : w.replace(/t$/, "") !== w ? w.replace(/t$/, "") : w.replace(/[esn]$/, "");
    if (m === w) break;
    w = m;
  }
  return w.replace(/(.)\*/g, "$1$1").replace(/&/g, "ie").replace(/%/g, "ei").replace(/\$/g, "sch");
}
const FUELL = new Set(("der die das und oder ein eine einen einer eines einem ist sind war wird werden kann muss soll auch nicht bei mit für von vom zum zur den dem des auf aus als dass sich " +
  "man sie ihr wenn über unter durch diese dieser dieses wie was aber nur noch vor nach sowie bzw etc mehr sehr haben hat damit ohne gegen zwischen es er im in am an zu so je pro kein keine").split(" "));
const staemme = gemerkt((/** @type {string} */ t) => new Set((t.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !FUELL.has(w)).map(cistem)));
/** Anteil der Inhaltswoerter des Kernpunkts, die in der Antwort stehen (Wortstamm). */
const deckung = gemerkt((/** @type {string} */ soll, /** @type {string} */ ist) => {
  const s = [...staemme(soll)], i = staemme(ist);
  return s.length ? s.filter((x) => i.has(x)).length / s.length : 0;
});
const gruppen = gemerkt((/** @type {string} */ t) => {
  const n = " " + L.normFreitext(t) + " ", m = new Map();
  for (let i = 0; i + 3 <= n.length; i++) m.set(n.slice(i, i + 3), (m.get(n.slice(i, i + 3)) || 0) + 1);
  return m;
});
/** Kosinus der Dreiergruppen von Buchstaben, je Satz der beste Wert. */
const aehnlich = gemerkt((/** @type {string} */ soll, /** @type {string} */ ist) => {
  const a = gruppen(soll), na = Math.hypot(...a.values());
  return Math.max(0, ...saetze(ist).map((s) => {
    const b = gruppen(s); let p = 0;
    for (const [k, v] of a) p += v * (b.get(k) || 0);
    return p / (na * Math.hypot(...b.values()) || 1);
  }));
});

const begriffe = gemerkt(trifftBegriffe);
const wortzahl = gemerkt((/** @type {any} */ text, /** @type {any} */ sb, /** @type {string} */ muster) => L.gradeTeilpunkte(text, { schluesselbegriffe: sb, musterloesung: muster }));
/** Trifft der Text alle Eintraege? `m` wie im Bewerter: Musterloesung und Kernpunkt-Texte.
 * @typedef {(text: string, begriffe: any[], soll: string, m: string) => boolean} Treffer */
/** @type {Treffer} */ const heute = (t, b, _s, m) => begriffe(t, b, m);
/** @type {Treffer} */ const satz = (t, b, _s, m) => saetze(t).some((s) => begriffe(s, b, m));
/** @type {Treffer} */ const verneint = (t, b, soll, m) => heute(t, b, soll, m) && (VERNEINT.test(soll) || [b].flat(2).some((x) => VERNEINT.test(x)) || heute(ohneVerneintes(t), b, soll, m));
/** @type {Treffer} */ const stamm = (t, b, s, m) => heute(t, b, s, m) || b.every((e) => [e].flat().some((x) => { const w = [...staemme(x)], i = staemme(t); return w.length > 0 && w.every((y) => i.has(y)); }));
/** @type {Treffer} */ const beides = (t, b, soll, m) => satz(t, b, soll, m) && verneint(t, b, soll, m);

const RICHTIG = 0.65, TEILWEISE = 0.35; /* wie freitext.ts */
/** Anteil und Kernpunkte einer Antwort nach einem Treffer-Verfahren. */
function rechne(/** @type {any} */ f, /** @type {string | string[]} */ antwort, /** @type {Treffer} */ trifft) {
  const text = [antwort].flat().join("\n"); /* Nennungen stehen im Testsatz als Liste */
  if (f.punkteliste) {
    const kp = f.punkteliste.punkte, m = [f.musterloesung, ...kp.map((/** @type {any} */ p) => p.text)].join("\n");
    const n = f.punkteliste.nennungen;
    const teile = n ? text.split("\n").slice(0, n) : [text];
    const ja = /** @type {Record<string, boolean>} */ ({});
    const frei = teile.map(() => (n ? 1 : Infinity));
    for (const p of [...kp].sort((a, b) => b.punkte - a.punkte)) {
      const i = teile.findIndex((t, j) => (frei[j] ?? 0) > 0 && t.trim() !== "" && !istWortsalat(t) && trifft(t, p.begriffe, p.text, m));
      ja[p.id] = i >= 0;
      if (i >= 0) frei[i] = (frei[i] ?? 0) - 1;
    }
    return { anteil: anteilKp(f, ja), kp: ja };
  }
  if (istWortsalat(text)) return { anteil: 0, kp: null };
  const pf = f.schluesselbegriffe?.pflicht;
  if (!pf) { const s = L.einschaetzen(text, f).stufe; return { anteil: s === "richtig" ? 1 : s === "teilweise" ? 0.5 : 0, kp: null }; }
  const treffer = pf.filter((/** @type {any} */ b) => trifft(text, [b], [b].flat().join(" "), f.musterloesung)).length;
  const kuer = wortzahl(text, f.schluesselbegriffe, f.musterloesung);
  const s = (2 * treffer + kuer.kuerTreffer) / (2 * pf.length + kuer.kuerGesamt);
  return { anteil: treffer === pf.length || s >= RICHTIG ? 1 : s >= TEILWEISE ? 0.5 : 0, kp: null };
}
const anteilKp = (/** @type {any} */ f, /** @type {Record<string, boolean>} */ ja) => {
  const sum = f.punkteliste.punkte.reduce((/** @type {number} */ n, /** @type {any} */ p) => n + (ja[p.id] ? p.punkte : 0), 0);
  return Math.min(1, sum / PUNKTELISTE.maximum(f.punkteliste));
};
function anteilUrteil(/** @type {any} */ f, /** @type {string} */ g, /** @type {Record<string, boolean> | null | undefined} */ kp) {
  if (g === "voll") return 1;
  if (g === "keine") return 0;
  return kp && f.punkteliste ? Math.min(0.9, Math.max(0.1, anteilKp(f, kp))) : 0.5;
}

/** @typedef {{ f: any, schluessel: string, satz: number, k: string, a: any }} Fall */
/** Masszahlen eines Verfahrens (`urteil` liefert Anteil und Kernpunkte). */
function messe(/** @type {Fall[]} */ faelle, /** @type {(x: Fall) => { anteil: number, kp: Record<string, boolean> | null }} */ urteil) {
  const z = { voll: 0, streng: 0, nichtVoll: 0, keine: 0, milde: 0, salat: 0, salatMilde: 0, abw: 0, n: 0, kpJa: 0, kpWeg: 0, kpNein: 0, kpFalsch: 0 };
  for (const x of faelle) {
    const e = urteil(x), g = x.a.gesamt;
    if (g === "voll") { z.voll++; if (e.anteil < 1) z.nichtVoll++; if (e.anteil < 0.5) z.streng++; }
    if (g === "keine") { if (x.k === "w1") { z.salat++; if (e.anteil >= 0.5) z.salatMilde++; } else { z.keine++; if (e.anteil >= 0.5) z.milde++; } }
    if (x.k !== "w1") {
      z.n++; z.abw += Math.abs(e.anteil - anteilUrteil(x.f, g, x.a.kp));
      if (e.kp && x.a.kp) for (const p of Object.keys(x.a.kp)) if (x.a.kp[p]) { z.kpJa++; if (!e.kp[p]) z.kpWeg++; } else { z.kpNein++; if (e.kp[p]) z.kpFalsch++; }
    }
  }
  return z;
}
const pz = (/** @type {number} */ a, /** @type {number} */ b) => `${b ? Math.round((100 * a) / b) : 0} %`;
const zeile = (/** @type {ReturnType<typeof messe>} */ z) => [`${z.streng} (${pz(z.streng, z.voll)})`, `${z.nichtVoll} (${pz(z.nichtVoll, z.voll)})`, `${z.milde} (${pz(z.milde, z.keine)})`,
  `${z.salatMilde} (${pz(z.salatMilde, z.salat)})`, `${((100 * z.abw) / z.n).toFixed(1)}`, pz(z.kpWeg, z.kpJa), pz(z.kpFalsch, z.kpNein)];

const mitSchwelle = (/** @type {(soll: string, ist: string) => number} */ mass, /** @type {number} */ s, /** @type {boolean} */ dazu) =>
  /** @type {Treffer} */ ((t, b, soll, m) => (dazu && heute(t, b, soll, m)) || mass(soll, t) >= s);
/** Beste Schwelle nach mittlerer Abweichung auf den uebergebenen Faellen. */
function waehle(/** @type {Fall[]} */ faelle, /** @type {(s: number) => Treffer} */ bau) {
  let best = { s: 0, w: Infinity };
  for (let s = 0.1; s < 0.96; s += 0.05) { const z = messe(faelle, (x) => rechne(x.f, x.a.text, bau(s))); if (z.abw / z.n < best.w) best = { s, w: z.abw / z.n }; }
  return best.s;
}

function probe() {
  const f = { musterloesung: "Rot und Blau", punkteliste: { punkte: [{ id: "p1", text: "Farbe rot", punkte: 1, begriffe: ["purpur"] }, { id: "p2", text: "Farbe blau", punkte: 1, begriffe: ["azurblau", "Himmel"] }] } };
  const a = (/** @type {string} */ t, /** @type {Treffer} */ v) => rechne(f, t, v).anteil;
  const x = (/** @type {string} */ g, /** @type {string} */ text) => /** @type {Fall} */ ({ f, schluessel: "", satz: 1, k: "r1", a: { text, gesamt: g, kp: { p1: g === "voll", p2: g === "voll" } } });
  const faelle = /** @type {Array<[string, unknown, unknown]>} */ ([
    ["heute: beide", a("Purpur und azurblau wie der Himmel.", heute), 1],
    ["satz: Begriffe in zwei Saetzen zaehlen nicht", a("Es ist azurblau. Der Himmel ist weit.", satz), 0],
    ["heute: dieselben zaehlen", a("Es ist azurblau. Der Himmel ist weit.", heute), 0.5],
    ["verneint im selben Teilsatz", a("Purpur ist das hier nicht.", verneint), 0],
    ["verneint im anderen Teilsatz", a("Purpur ist es, aber Gelb ist es nicht.", verneint), 0.5],
    ["CISTEM Beugung", cistem("Häuser") === cistem("Hauses"), true],
    ["Deckung", deckung("Farbe rot", "Die Farbe ist blau"), 0.5],
    ["gleicher Satz ist gleich", Math.round(aehnlich("Farbe rot", "Farbe rot") * 100), 100],
    ["Abweichung voll gegen nichts", messe([x("voll", "Gelb")], (y) => rechne(f, y.a.text, heute)).abw, 1],
    ["Urteil teilweise nach Kernpunkten", anteilUrteil(f, "teilweise", { p1: true, p2: false }), 0.5],
  ]);
  const falsch = faelle.filter(([, ist, soll]) => ist !== soll);
  console.log(`PROBE ${falsch.length ? "ROT" : "OK"} ${faelle.length - falsch.length}/${faelle.length}`, falsch.map((y) => `${y[0]}: ${y[1]}`).join("; "));
  process.exit(falsch.length ? 1 : 0);
}

function main() {
  const pool = Object.fromEntries(require(path.join(W, "tools/pool_laden.js")).laden().fragen.map((/** @type {any} */ f) => [f.id, f]));
  const lies = (/** @type {string} */ n) => JSON.parse(fs.readFileSync(path.join(__dirname, n), "utf8"));
  /** @type {Fall[]} */ const alle = [];
  for (const [s, n] of /** @type {Array<[number, string]>} */ ([[1, "bewertung_testsatz.json"], [2, "bewertung_testsatz2.json"]])) for (const [id, as] of Object.entries(lies(n).fragen)) {
    if (!pool[id]) { console.log("NICHT IM POOL " + id); continue; }
    for (const [k, a] of Object.entries(/** @type {any} */ (as))) alle.push({ f: pool[id], schluessel: `${id}/${k}`, satz: s, k, a });
  }
  const von = (/** @type {number} */ s) => alle.filter((x) => x.satz === s);
  /** @type {Array<[string, (x: Fall) => { anteil: number, kp: Record<string, boolean> | null }]>} */ const v = [];
  const fest = (/** @type {string} */ name, /** @type {Treffer} */ t) => v.push([name, (x) => rechne(x.f, x.a.text, t)]);
  fest("Wortabgleich heute", heute);
  fest("+ alle Begriffe im selben Satz", satz);
  fest("+ Verneinung im Teilsatz", verneint);
  fest("+ Satz und Verneinung", beides);
  fest("+ Wortstamm CISTEM", stamm);
  for (const [name, mass, dazu] of /** @type {Array<[string, any, boolean]>} */ ([["nur Wortdeckung mit dem Kernpunkt", deckung, false], ["heute oder Wortdeckung", deckung, true],
    ["nur Buchstabengruppen", aehnlich, false], ["heute oder Buchstabengruppen", aehnlich, true]])) {
    const s = { 1: waehle(von(2), (g) => mitSchwelle(mass, g, dazu)), 2: waehle(von(1), (g) => mitSchwelle(mass, g, dazu)) };
    v.push([`${name} (${s[1].toFixed(2)}/${s[2].toFixed(2)})`, (x) => rechne(x.f, x.a.text, mitSchwelle(mass, s[/** @type {1 | 2} */ (x.satz)], dazu))]);
  }
  const i = process.argv.indexOf("--modell");
  if (i > 0) {
    /* Werte eines Satzmodells von ausserhalb: { "ID/schluessel": { Kernpunkt: Kosinus } }. Nur Fragen mit Punkteliste; sonst wie heute. */
    const werte = JSON.parse(fs.readFileSync(process.argv[i + 1] ?? "", "utf8"));
    for (const dazu of [false, true]) {
      const u = (/** @type {number} */ s) => (/** @type {Fall} */ x) => {
        const h = rechne(x.f, x.a.text, heute);
        if (!h.kp || [x.a.text].flat().some(istWortsalat)) return h;
        const kp = Object.fromEntries(Object.entries(h.kp).map(([k, ja]) => [k, (dazu && ja) || werte[x.schluessel][k] >= s]));
        return { anteil: anteilKp(x.f, kp), kp };
      };
      const best = (/** @type {Fall[]} */ f) => [...Array(18)].map((_, n) => 0.1 + n * 0.05).map((s) => ({ s, w: messe(f, u(s)).abw })).sort((a, b) => a.w - b.w)[0]?.s ?? 1;
      const s = { 1: best(von(2)), 2: best(von(1)) };
      v.push([`${dazu ? "heute oder" : "nur"} Satzmodell (${s[1].toFixed(2)}/${s[2].toFixed(2)})`, (x) => u(s[/** @type {1 | 2} */ (x.satz)])(x)]);
    }
  }
  const ki = fs.existsSync(path.join(__dirname, "bewertung_ki_urteile.json")) ? lies("bewertung_ki_urteile.json").urteile : {};
  for (const name of Object.keys(ki)) v.push([`KI ${name}`, (x) => {
    const u = ki[name][x.schluessel];
    if (!u) throw new Error(`KI ${name}: kein Urteil zu ${x.schluessel}`);
    const kp = x.f.punkteliste ? Object.fromEntries(x.f.punkteliste.punkte.map((/** @type {any} */ p) => [p.id, u.k.includes(p.id)])) : null;
    return { anteil: anteilUrteil(x.f, u.g, kp), kp };
  }]);
  v.push(["immer nichts vorschlagen", () => ({ anteil: 0, kp: null })], ["immer alles vorschlagen", () => ({ anteil: 1, kp: null })]);
  for (const [titel, f] of /** @type {Array<[string, Fall[]]>} */ ([["Satz 1", von(1)], ["Satz 2", von(2)], ["zusammen", alle]])) {
    console.log(`\n${titel}\n| Verfahren | zu streng | nicht voll | falsche Aussage anerkannt | Wortsalat | Abweichung (von 100) | Kernpunkt verpasst | Kernpunkt zu Unrecht |\n|---|---|---|---|---|---|---|---|`);
    for (const [name, u] of v) console.log(`| ${name} | ${zeile(messe(f, u)).join(" | ")} |`);
  }
}
if (process.argv.includes("--probe")) probe(); else main();
