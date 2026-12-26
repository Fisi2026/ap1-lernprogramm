/* AXE-RATSCHE IM ECHTEN BROWSER (A73 Teil 1 / N46) – laeuft in der CI im Job `rauch`.
   Frage: Hat der AUSGELIEFERTE Stand (`v2/` mit den Koepfen aus `_headers`) mehr Verstoesse gegen
   WCAG 2.2 A/AA (axe-core) als am Tag des Einfrierens? Gezaehlt werden betroffene Elemente je
   Regel-ID, summiert ueber alle Ansichten: jeder Bereich aus `kern/route.ts` und je Fragetyp eine
   feste Frage aus `ids.json`, unbeantwortet und nach „Aufgeben“ (W6, 26.12.2026), bei 1280 und 390 px. Die Grenzen (`axe_grenzen.json`) duerfen nur sinken.
   ⛔ Zufall und Uhr sind festgesetzt – eine Pruefung, die wuerfelt, ist keine Pruefung (regeln/messen.md).
   ⛔ Jeder Lauf prueft sich zuerst selbst an einer Probeseite mit bekanntem Verstoss.
   Aufruf: node tools/sichtpruefung/axe.js [--probe | --einfrieren]   (PW_KANAL wie rauch.js)
   Gegenprobe an der App: AXE_SABOTAGE=1 haengt auf `#start` ein Bild ohne alt ein -> muss ROT sein;
   AXE_SABOTAGE=danach nur in die Ansichten nach „Aufgeben“ -> ebenso ROT.
   Kennt der Pool einen Fragetyp, der hier keine Beispielfrage hat, ist der Lauf STUMM.
   Rueckgabewert: 0 gruen · 1 Zahl gestiegen · 2 STUMM (Werkzeug fehlt, Ansicht nicht gezeichnet,
   Selbsttest faellt, Grenzdatei fehlt). STUMM ist nie gruen. */
const fs = require("fs"), os = require("os"), path = require("path");
const { starteDienst, warteAufDienst } = require("./dienst_start.js");

const WURZEL = path.join(__dirname, "../..");
const PORT = 8772;
const URL = `http://127.0.0.1:${PORT}/`;
const GRENZEN = path.join(__dirname, "axe_grenzen.json");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const BREITEN = [1280, 390];
const UHR = "2026-12-01T10:00:00Z";
const WARTEN_MS = 120000;   /* grosszuegig: unter Volllast brauchte der erste Schirm ueber 30 s (gemessen 03.12.) */
const GLEICHZEITIG = Math.max(1, Math.min(4, os.cpus().length - 1));   /* je Ansicht ein eigener Kontext */
/* `huelle/Ladehuelle.tsx`: so lange das dasteht, ist der Schirm noch nicht da – ein zu frueher Lauf faende WENIGER */
const LAEDT = /Fragen werden geladen|Wird geladen|konnten nicht geladen/;
/* ids.json kennt den Typ `bild` nicht; M01-002 ist die Bildfrage aus rauch.js */
const ZUSATZFRAGEN = { bild: "M01-002", fallteil: "FALL-03-t0" };
/* Unterseiten mit eigener Adresse, die nicht in BEREICHE stehen: eine Fallaufgabe einzeln (N2, 26.12.2026) */
const UNTERSEITEN = ["faelle=FALL-03"];

/** @typedef {{ zahl: number, beispiel: string, impact: string, wo: Record<string, number> }} Befund */

/** STUMM: es wurde nicht gemessen. @param {string} grund @returns {never} */
function stumm(grund) {
  console.log("AXE: STUMM – " + grund);
  process.exit(2);
}

function werkzeuge() {
  let chromium, axe;
  try { ({ chromium } = require("playwright-core")); } catch { stumm("playwright-core fehlt (npm ci im Wurzelordner)"); }
  try { axe = require(path.join(WURZEL, ".tooling/node_modules/axe-core")); } catch { stumm("axe-core fehlt (cd .tooling && npm ci)"); }
  return { chromium, quelle: /** @type {string} */ (axe.source), version: /** @type {string} */ (axe.version) };
}

/** Fragetypen des Pools ohne Beispielfrage – bis W6 fehlten sieben von 28, ohne dass es auffiel.
    @param {string[]} gemessen @param {string[]} imPool */
function fehlendeTypen(gemessen, imPool) {
  return [...new Set(imPool)].filter((t) => !gemessen.includes(t)).sort();
}

/** @returns {{ name: string, hash: string, kennung: string }[]} */
function ansichten() {
  const t = fs.readFileSync(path.join(WURZEL, "neu/src/kern/route.ts"), "utf8");
  const bereiche = t.split("export const BEREICHE = [")[1].split("]")[0]
    .split(",").map((s) => s.trim().replace(/"/g, "")).filter((s) => s && s !== "frage");
  const ids = { ...JSON.parse(fs.readFileSync(path.join(__dirname, "ids.json"), "utf8")), ...ZUSATZFRAGEN };
  const { fragen } = require(path.join(WURZEL, "tools/pool_laden.js")).laden();
  const ohne = fehlendeTypen(Object.keys(ids), fragen.map((/** @type {{ typ: string }} */ f) => f.typ));
  if (ohne.length) throw new Error("Fragetyp ohne Beispielfrage in ids.json: " + ohne.join(", "));
  return [
    ...bereiche.map((b) => ({ name: b, hash: b, kennung: "" })),
    ...UNTERSEITEN.map((u) => ({ name: u, hash: u, kennung: "" })),
    ...Object.entries(ids).map(([typ, id]) => ({ name: `frage:${typ}`, hash: `frage=${id}`, kennung: String(id) })),
  ];
}

/** Laeuft in jeder Seite vor dem App-Code: fester Zufall (mulberry32). */
function festerZufall() {
  let s = 20261203;
  Math.random = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** @param {import("playwright-core").Page} p @param {string} quelle */
async function axeLauf(p, quelle) {
  await p.evaluate(quelle);   /* ueber CDP, also trotz scharfer CSP – die App laeuft weiter unter ihr */
  return p.evaluate(async (tags) => {
    const r = await /** @type {any} */ (window).axe.run(document, { runOnly: { type: "tag", values: tags } });
    return {
      bestanden: r.passes.length,
      elemente: r.passes.reduce((/** @type {number} */ s, /** @type {any} */ x) => s + x.nodes.length, 0),
      verstoesse: r.violations.map((/** @type {any} */ v) => ({
        id: String(v.id), impact: String(v.impact), ziele: v.nodes.map((/** @type {any} */ n) => n.target.join(" ")),
      })),
    };
  }, TAGS);
}

/** @param {Record<string, Befund>} summe @param {Awaited<ReturnType<typeof axeLauf>>} r @param {string} wo */
function addiere(summe, r, wo) {
  for (const v of r.verstoesse) {
    const s = (summe[v.id] ??= { zahl: 0, beispiel: `${wo}: ${v.ziele[0]}`, impact: v.impact, wo: {} });
    s.zahl += v.ziele.length;
    s.wo[wo] = v.ziele.length;
  }
}

/** Ratsche: unbekannte Regel hat die Grenze 0.
    @param {Record<string, number>} grenze @param {Record<string, number>} ist */
function vergleiche(grenze, ist) {
  const regeln = [...new Set([...Object.keys(grenze), ...Object.keys(ist)])].sort();
  /** @param {(a: number, b: number) => boolean} f */
  const waehle = (f) => regeln.filter((r) => f(ist[r] ?? 0, grenze[r] ?? 0))
    .map((r) => `${r} ${grenze[r] ?? 0} -> ${ist[r] ?? 0}`);
  return { gestiegen: waehle((i, g) => i > g), gesunken: waehle((i, g) => i < g) };
}

/** Bekannte Antworten, bevor irgendetwas gemessen wird. Gibt die Fehler zurueck.
    @param {import("playwright-core").Browser} b @param {string} quelle */
async function selbsttest(b, quelle) {
  const kopf = '<!DOCTYPE html><html lang="de"><head><title>Probe</title></head><body style="background:#fff"><main><h1>Probe</h1>';
  const bild = '<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="40" height="40"';
  /** @type {string[]} */
  const fehler = [];
  /* Name, Rumpf, bekannte Antwort */
  for (const [name, rumpf, soll] of /** @type {[string, string, string][]} */ ([
    ["sauber", `${bild} alt="Punkt">`, "{}"],
    ["Bild ohne alt", `${bild}>`, '{"image-alt":1}'],
    ["zwei Bilder ohne alt zaehlen doppelt", `${bild}>${bild}>`, '{"image-alt":2}'],
    ["Knopf ohne Namen", '<button style="width:40px;height:40px"></button>', '{"button-name":1}'],
    ["blasser Text", '<p style="color:#ccc">kaum lesbar</p>', '{"color-contrast":1}'],
    ["nur best-practice zaehlt nicht", "<h4>Ueberschrift uebersprungen</h4>", "{}"],
  ])) {
    const p = await b.newPage();
    await p.setContent(`${kopf}${rumpf}</main></body></html>`);
    /** @type {Record<string, Befund>} */
    const summe = {};
    addiere(summe, await axeLauf(p, quelle), name);
    await p.close();
    const ist = JSON.stringify(Object.fromEntries(Object.entries(summe).map(([k, v]) => [k, v.zahl])));
    if (ist !== soll) fehler.push(`Probe „${name}": erwartet ${soll}, gemessen ${ist}`);
  }
  const v = vergleiche({ a: 2, b: 1 }, { a: 3, c: 1 });
  if (v.gestiegen.join() !== "a 2 -> 3,c 0 -> 1" || v.gesunken.join() !== "b 1 -> 0") fehler.push("Ratsche vergleicht falsch: " + JSON.stringify(v));
  const ohne = fehlendeTypen(["mc", "bild", "fallteil"], ["mc", "code", "bild", "code"]).join();
  if (ohne !== "code") fehler.push(`Typenvergleich: erwartet code, gemessen ${ohne}`);
  return fehler;
}

/** Wartet, bis `main` fertig gezeichnet ist: Netz ruhig, Schriften da, und Text samt Elementzahl
    dreimal hintereinander gleich. Der Pool-Chunk ist da vorher abgewartet (`eineAnsicht`).
    @param {import("playwright-core").Page} p @param {{ name: string, kennung: string }} a @param {string[]} meldungen */
async function warteAufSchirm(p, a, meldungen) {
  await p.waitForLoadState("networkidle", { timeout: WARTEN_MS });
  await p.evaluate(() => document.fonts.ready.then(() => true));
  let vorher = "", gleich = 0;
  const ende = Date.now() + WARTEN_MS;
  while (Date.now() < ende) {
    await p.waitForTimeout(250);
    const [text, zahl] = await p.evaluate(() => /** @type {[string, number]} */ (
      [(document.querySelector("main")?.innerText ?? "").trim(), document.querySelectorAll("*").length]));
    const stand = `${zahl} ${text}`;
    gleich = stand === vorher ? gleich + 1 : 0;
    vorher = stand;
    if (gleich >= 2 && text.length >= 20 && !LAEDT.test(text) && text.includes(a.kennung)) {
      if (text.includes("Dieser Bereich ist abgestürzt") || text.includes("noch nicht gebaut")) break;
      return;
    }
  }
  const seite = await p.evaluate(() => `main ${document.querySelector("main") ? "da" : "fehlt"}, body „${document.body.innerText.slice(0, 100)}"`);
  throw new Error(`Ansicht ${a.name} nicht gezeichnet: „${vorher.slice(0, 120)}" · ${seite} · ${meldungen.slice(0, 3).join(" | ")}`);
}

/** @param {import("playwright-core").Page} p @param {string} quelle @param {string} wo */
async function gepruefterLauf(p, quelle, wo) {
  const r = await axeLauf(p, quelle);
  if (r.bestanden < 5) throw new Error(`Ansicht ${wo}: axe hat nur ${r.bestanden} Regeln bestanden – nicht wirklich geprueft`);
  return { ...r, wo };
}

/** Drueckt „Aufgeben“ und wartet auf Loesung und Erklaerung. Bleibt der Knopf stehen, ist nichts passiert: STUMM.
    @param {import("playwright-core").Page} p @param {{ name: string, kennung: string }} a @param {string[]} meldungen */
async function gibAuf(p, a, meldungen) {
  const knopf = p.getByRole("button", { name: "Aufgeben", exact: true });
  await knopf.click({ timeout: WARTEN_MS });
  await knopf.waitFor({ state: "detached", timeout: WARTEN_MS });
  await warteAufSchirm(p, a, meldungen);
  if (process.env.AXE_SABOTAGE === "danach") {
    await p.evaluate(() => document.querySelector("main")?.appendChild(document.createElement("img")));
  }
}

/** Eine Ansicht in einem frischen Kontext (kein geteilter Lernstand, kein „Zuschauer"); eine Frage zaehlt
    doppelt, unbeantwortet und nach „Aufgeben“.
    @param {import("playwright-core").Browser} b @param {string} quelle
    @param {{ name: string, hash: string, kennung: string }} a @param {number} breite */
async function eineAnsicht(b, quelle, a, breite) {
  const ctx = await b.newContext({ viewport: { width: breite, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  try {
    await ctx.clock.setFixedTime(new Date(UHR));
    await ctx.addInitScript(festerZufall);
    const p = await ctx.newPage();
    /** @type {string[]} */
    const meldungen = [];
    p.on("pageerror", (e) => meldungen.push("pageerror: " + e.message));
    p.on("requestfailed", (q) => meldungen.push(`Anfrage gescheitert: ${q.url()} ${q.failure()?.errorText}`));
    /* Start, Statistik u. a. zeichnen auch OHNE Pool (App.tsx OHNE_POOL) und fuellen sich danach –
       ohne diese Zeile zaehlte derselbe Stand einmal 7, einmal 14 Verstoesse (03.12.). */
    const pool = p.waitForResponse(/\/assets\/pooldaten-[^/]*\.js$/, { timeout: WARTEN_MS });
    pool.catch(() => {});   /* die Meldung kommt beim await */
    await p.goto(`${URL}#${a.hash}`, { timeout: WARTEN_MS });
    const fehler = await (await pool).finished();
    if (fehler) throw new Error(`Ansicht ${a.name}: Pool-Chunk nicht geladen – ${fehler.message}`);
    await warteAufSchirm(p, a, meldungen);
    if (process.env.AXE_SABOTAGE === "1" && a.name === "start") {
      await p.evaluate(() => document.querySelector("main")?.appendChild(document.createElement("img")));
    }
    const ergebnisse = [await gepruefterLauf(p, quelle, `${a.name}@${breite}`)];
    if (a.kennung) {
      await gibAuf(p, a, meldungen);
      ergebnisse.push(await gepruefterLauf(p, quelle, `${a.name}:danach@${breite}`));
    }
    return ergebnisse;
  } finally {
    await ctx.close();
  }
}

/** @param {import("playwright-core").Browser} b @param {string} quelle */
async function messe(b, quelle) {
  const auftraege = BREITEN.flatMap((breite) => ansichten().map((a) => ({ a, breite })));
  /** @type {Awaited<ReturnType<typeof eineAnsicht>>[]} */
  const ergebnisse = [];
  let naechster = 0;
  await Promise.all(Array.from({ length: GLEICHZEITIG }, async () => {
    while (naechster < auftraege.length) {
      const i = naechster++;
      ergebnisse[i] = await eineAnsicht(b, quelle, auftraege[i].a, auftraege[i].breite);
    }
  }));
  /** @type {Record<string, Befund>} */
  const summe = {};
  let elemente = 0;
  for (const r of ergebnisse.flat()) {   /* feste Reihenfolge, damit das Beispiel nicht wandert */
    addiere(summe, r, r.wo);
    elemente += r.elemente;
  }
  const gemessen = ergebnisse.flat().length;
  console.log(`${gemessen} Ansichten, ${elemente} bestandene Element-Pruefungen`);
  return { summe, gemessen };
}

/** @param {{ summe: Record<string, Befund>, gemessen: number }} m @param {boolean} einfrieren @returns {number} Rueckgabewert */
function urteile({ summe, gemessen }, einfrieren) {
  const ist = Object.fromEntries(Object.keys(summe).sort().map((k) => [k, summe[k].zahl]));
  for (const k of Object.keys(ist)) {
    console.log(`  [${summe[k].impact}] ${k}: ${ist[k]}  z. B. ${summe[k].beispiel}`);
    console.log("      " + Object.entries(summe[k].wo).map(([w, n]) => `${w} ${n}`).join(" · "));
  }
  const alt = fs.existsSync(GRENZEN) ? JSON.parse(fs.readFileSync(GRENZEN, "utf8")) : null;
  /* werfen statt stumm(): process.exit im try liesse Browser und dienst.py liegen (pruefer 03.12.) – der catch meldet STUMM, rc bleibt 2 */
  if (!alt && !einfrieren) throw new Error("axe_grenzen.json fehlt");
  const v = vergleiche(alt?.regeln ?? ist, ist);
  if (alt && gemessen < alt.ansichten) throw new Error(`nur ${gemessen} Ansichten gemessen, eingefroren sind ${alt.ansichten}`);
  if (v.gestiegen.length) {
    console.log("GESTIEGEN: " + v.gestiegen.join(" · "));
    console.log("AXE: ROT");
    return 1;
  }
  if (einfrieren) {
    fs.writeFileSync(GRENZEN, JSON.stringify({ ansichten: gemessen, regeln: ist }, null, 2) + "\n");
    console.log("AXE: eingefroren in tools/sichtpruefung/axe_grenzen.json");
    return 0;
  }
  if (v.gesunken.length) console.log("HINWEIS: gesunken, Grenze nachziehen (--einfrieren): " + v.gesunken.join(" · "));
  const n = Object.values(ist).reduce((a, x) => a + x, 0);
  console.log(`AXE: GRUEN (${gemessen} Ansichten, ${Object.keys(ist).length} Regeln, ${n} bekannte Verstoesse)`);
  return 0;
}

(async () => {
  const start = Date.now();
  const { chromium, quelle, version } = werkzeuge();
  const nurProbe = process.argv.includes("--probe");
  let b, dienst, code = 2;
  try {
    b = await chromium.launch({ channel: process.env.PW_KANAL || "msedge", headless: true });
    const fehler = await selbsttest(b, quelle);
    if (fehler.length) throw new Error("Selbsttest faellt: " + fehler.join(" | "));
    console.log(`axe-core ${version} · Selbsttest ok (6 Probeseiten + Ratschen- und Typenvergleich)`);
    if (nurProbe) code = 0;
    else {
      if (!fs.existsSync(path.join(WURZEL, "v2/index.html"))) throw new Error("v2/index.html fehlt");
      dienst = starteDienst("axe", PORT);
      await warteAufDienst(URL);
      code = urteile(await messe(b, quelle), process.argv.includes("--einfrieren"));
    }
  } catch (e) {
    console.log("AXE: STUMM – " + (e instanceof Error ? e.message : String(e)));
  } finally {
    if (b) await b.close();
    if (dienst) dienst.kill();
  }
  console.log(`Laufzeit ${((Date.now() - start) / 1000).toFixed(1)} s`);
  process.exit(code);
})();
