#!/usr/bin/env node
/* bild_vergleich.cjs (V1bb): AUFTRAG.md Abschnitt 5, V1 (b). Jede Ansicht aus axe.js bei 1280 und 390 px in zwei gebauten Fassungen, dazu
   Glossar und Spickzettel aufgeklappt: Bild, Text und abgeschnittener Inhalt (overflow hidden/clip, Inhalt groesser als der Kasten).
     node docs/befunde/folge_2026-12/bild_vergleich.cjs <Wurzel alt> <Wurzel neu> <Bilderordner> [Breiten, z. B. 390] [Muster der Ansichten]
   CSS_BEIDE=<Regel> gilt in beiden Fassungen: Ist danach alles gleich, war genau diese Regel der Unterschied.
   HOEHE=2600 zeigt auch, was in der Karte sonst erst nach dem Rollen erscheint. Wurzel = Ordner mit gebautem v2/. Schreibt <Ordner>/ergebnis.json. rc 1 = Ansicht nicht gezeichnet, Skriptfehler oder in NEU abgeschnitten;
   ob ein Unterschied gewollt ist, entscheidet der Leser. Gegenprobe: SABOTAGE=1 beschneidet in NEU den ersten Absatz und muss rot werden. */
"use strict";
const path = require("path"), fs = require("fs"), os = require("os"), { spawn } = require("child_process"), { chromium } = require("playwright");
const [alt, neu, ordner] = process.argv.slice(2, 5).map((x) => path.resolve(x)), BREITEN = (process.argv[5] ?? "1280,390").split(",").map(Number), NUR = process.argv[6], P1 = 8791 + (BREITEN[0] % 100) * 2; fs.mkdirSync(ordner, { recursive: true });
const W = path.resolve(__dirname, "../../.."), T = path.join(W, "tools/sichtpruefung"), UHR = "2026-12-28T10:00:00Z";
const BER = fs.readFileSync(path.join(W, "neu/src/kern/route.ts"), "utf8").split("export const BEREICHE = [")[1].split("]")[0].split(",").map((s) => s.trim().replace(/"/g, "")).filter((s) => s && s !== "frage");
const IDS = { ...JSON.parse(fs.readFileSync(path.join(T, "ids.json"), "utf8")), bild: "M01-002", fallteil: "FALL-03-t0" };
const SICHT = [...BER.map((b) => ({ name: b, hash: b })), { name: "faelle_FALL-03", hash: "faelle=FALL-03" }, ...Object.entries(IDS).map(([t, id]) => ({ name: `frage_${t}`, hash: `frage=${id}`, id }))];
function zufall() { let s = 20261203; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Kaesten, die Inhalt abschneiden; Vorlesetexte (1 px) und unsichtbare zaehlen nicht. */
function beschnitten() {
  return [...document.querySelectorAll("body *")].flatMap((e) => {
    const c = getComputedStyle(e), r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || c.visibility === "hidden" || e.closest("svg")) return [];
    const zu = (o) => o === "hidden" || o === "clip", y = zu(c.overflowY) && e.scrollHeight > e.clientHeight + 1, x = zu(c.overflowX) && e.scrollWidth > e.clientWidth + 1;
    return x || y ? [`${e.tagName.toLowerCase()}[${e.getAttribute("data-slot") ?? ""}] ${x ? `breit ${e.scrollWidth}/${e.clientWidth}` : ""}${y ? ` hoch ${e.scrollHeight}/${e.clientHeight}` : ""}${c.textOverflow === "ellipsis" ? " Punkte" : ""} „${(e.textContent ?? "").trim().slice(0, 50)}“`] : [];
  });
}
async function ruhe(p, id) {
  let v = "", n = 0; for (const ende = Date.now() + 15000; Date.now() < ende;) {
    await p.waitForTimeout(200); const t = await p.evaluate(() => document.querySelectorAll("*").length + (document.querySelector("main")?.innerText ?? "").trim());
    n = t === v ? n + 1 : 0; v = t; if (n >= 2 && t.length > 25 && !/Fragen werden geladen|Wird geladen|konnten nicht geladen/.test(t) && (!id || t.includes(id))) return true;
  } return false;
}
async function eine(b, port, a, breite, seite) {
  const k = await b.newContext({ viewport: { width: breite, height: Number(process.env.HOEHE ?? 900) }, reducedMotion: "reduce", serviceWorkers: "block" }), aus = [], fehler = [];
  try {
    await k.clock.setFixedTime(new Date(UHR)); await k.addInitScript(zufall); const p = await k.newPage(); p.on("pageerror", (e) => fehler.push(e.message.slice(0, 150)));
    const pool = p.waitForResponse(/\/assets\/pooldaten-[^/]*\.js$/, { timeout: 20000 }).then((r) => r.finished()).catch(() => fehler.push("Pool nicht geladen"));
    await p.goto(`http://127.0.0.1:${port}/#${a.hash}`); await pool; if (!(await ruhe(p, a.id))) fehler.push("nicht gezeichnet");
    const nimm = async (zusatz) => {
      if (process.env.CSS_BEIDE) await p.evaluate((t) => { const s = new CSSStyleSheet(); s.replaceSync(t); document.adoptedStyleSheets = [s]; }, process.env.CSS_BEIDE);
      if (process.env.SABOTAGE && seite === "neu") await p.evaluate(() => { const e = document.querySelector("main p, main h1"); if (e) e.style.cssText = "height:5px;overflow:hidden;display:block"; });
      const name = `${a.name}${zusatz}@${breite}`, bild = path.join(ordner, `${name}_${seite}.png`); await p.screenshot({ path: bild, fullPage: true });
      aus.push({ name, bild, text: await p.evaluate(() => document.querySelector("main")?.innerText ?? ""), zu: await p.evaluate(beschnitten), quer: await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1) });
    };
    await nimm("");
    if (a.id) { const g = p.getByRole("button", { name: "Aufgeben", exact: true }); if (await g.count()) { await g.click(); await g.waitFor({ state: "detached", timeout: 8000 }).catch(() => fehler.push("Aufgeben wirkt nicht")); await ruhe(p); await nimm("_danach"); } else fehler.push("kein Aufgeben"); }
    else if (/glossar|spick|formel|kurs|kurz/i.test(a.name)) {
      let n = 0; for (let i = 0; i < 60; i++) { const zu = p.locator('main button[aria-expanded="false"]:visible, main details:not([open]) > summary:visible').first(); if (!(await zu.count())) break; await zu.click({ timeout: 2000 }).catch(() => fehler.push("Aufklappen")); n++; await p.waitForTimeout(40); }
      if (n) { await ruhe(p); await nimm("_offen"); }
    }
  } catch (e) { fehler.push(String(e.message).slice(0, 150)); } finally { await k.close(); }
  return { aus, fehler };
}
(async () => {
  const dienste = [["alt", alt, P1], ["neu", neu, P1 + 1]].map(([n, w, port]) => { const z = path.join(os.tmpdir(), `bildv_${n}_${port}.zeiger`); fs.writeFileSync(z, path.join(w, "v2")); return spawn("python3", [path.join(T, "dienst.py"), z, String(port)], { stdio: "ignore" }); });
  let b, rot = 0; const erg = [];
  try {
    for (const port of [P1, P1 + 1]) for (let i = 0; ; i++) { try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) break; } catch { if (i > 50) throw new Error("Dienst " + port); await new Promise((r) => setTimeout(r, 100)); } }
    b = await chromium.launch(); const auf = BREITEN.flatMap((breite) => SICHT.filter((a) => !NUR || new RegExp(NUR).test(a.name)).map((a) => ({ a, breite }))); let i = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (i < auf.length) {
        const { a, breite } = auf[i++], [x, y] = [await eine(b, P1, a, breite, "alt"), await eine(b, P1 + 1, a, breite, "neu")];
        if (y.fehler.length) { rot++; console.log(`FEHLER neu ${a.name}@${breite}: ${y.fehler.join(" | ")}`); } if (x.fehler.length) console.log(`fehler alt ${a.name}@${breite}: ${x.fehler.join(" | ")}`);
        for (const n of y.aus) { const o = x.aus.find((q) => q.name === n.name); erg.push({ name: n.name, bildGleich: !!o && fs.readFileSync(o.bild).equals(fs.readFileSync(n.bild)), textGleich: o?.text === n.text, alt: o?.text ?? null, neu: n.text, zuNeu: n.zu, zuAlt: o?.zu ?? [], quer: n.quer }); }
      }
    }));
  } finally { await b?.close(); dienste.forEach((d) => d.kill()); }
  erg.sort((p, q) => p.name.localeCompare(q.name)); fs.writeFileSync(path.join(ordner, "ergebnis.json"), JSON.stringify(erg, null, 1));
  for (const e of erg) { if (e.quer) { rot++; console.log("QUER", e.name); } /* Sprunglink und Zaehler im Kopf sind in beiden Fassungen gleich und Absicht (nur fuers Vorlesen); Auslassungspunkte sind sichtbar gekuerzt. */
    const hart = e.zuNeu.filter((z) => !/ Punkte |Zum Inhalt springen|Fehler-Deck fällig/.test(z) && !(e.zuAlt.includes(z) && process.env.NUR_NEUES)); if (hart.length) { rot++; console.log("ABGESCHNITTEN", e.name, hart.length, hart[0], "| alt:", e.zuAlt.length); } }
  console.log(`${erg.length} Ansichten, Bild gleich ${erg.filter((e) => e.bildGleich).length}, nur Bild anders ${erg.filter((e) => !e.bildGleich && e.textGleich).length}, Text anders ${erg.filter((e) => !e.textGleich).length}`);
  process.exitCode = rot ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(2); });
