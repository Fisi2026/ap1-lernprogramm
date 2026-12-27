#!/usr/bin/env node
/* spiel_webdriver.cjs (V1bb): Uebungspruefung 1 in Firefox oder WebKit ueber WebDriver (Playwright bekommt diese Browser hier nicht; Weg aus X13:
   conda-forge, Pakete firefox geckodriver webkit2gtk4.1 mesalib; WebKit braucht DISPLAY, etwa von Xvfb). Ablauf und Antworten wie spiel_pruefung.cjs, Klicks ueber WebDriver.
     node docs/befunde/folge_2026-12/spiel_webdriver.cjs <Wurzel mit v2/> <conda-Umgebung> <firefox|webkit> <1280|390> <Bilderordner>   rc 1 = Abweichung
   390 px: Rahmen dieser Breite in einer Huellseite, weil Firefox kein so schmales Fenster oeffnet. */
"use strict";
const path = require("path"), fs = require("fs"), http = require("http"), { spawn } = require("child_process"), W = path.resolve(__dirname, "../../..");
const [wurzel, env, art, br, ordner] = process.argv.slice(2), breite = Number(br), req = (p) => require(path.join(W, p)); fs.mkdirSync(ordner, { recursive: true }); req("tools/kern.js");
const { teilPunkte } = req("neu/src/kern/teilpunkte.ts"), { instanziiere } = req("neu/src/kern/instanz.ts"), { richtigeAntwort } = req("neu/src/kern/antwortform.ts"), { simErgebnis } = req("neu/src/kern/pruefung.ts"), LS = req("tools/sichtpruefung/schluessel.js").LS_SCHLUESSEL, SL = "fisi_ap1_simlauf";
const N = (art === "webkit" ? 2 : 0) + (breite === 390 ? 1 : 0), P = 9310 + N * 10, U = `http://127.0.0.1:${P}`, SEITE = `http://127.0.0.1:${P + 1}/`, warte = (ms) => new Promise((r) => setTimeout(r, ms));
function kaputt(x, alles, z = { n: 0 }) {
  if (!alles && z.n) return x; if (typeof x === "boolean") { z.n++; return !x; } if (typeof x === "number") { z.n++; return x === 0 ? 1 : 0; } if (typeof x === "string") { z.n++; return "qqq"; }
  if (Array.isArray(x)) return x.map((y) => kaputt(y, alles, z)); return x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, ["id", "von", "nach", "art"].includes(k) ? y : kaputt(y, alles, z)])) : x;
}
let sid;
async function wd(m, p, b) { const r = await fetch(`${U}${sid ? `/session/${sid}` : ""}${p}`, { method: m, ...(m === "POST" && { body: JSON.stringify(b ?? {}), headers: { "content-type": "application/json" } }) }); const j = await r.json(); if (j.value?.error) throw new Error(`${j.value.error}: ${j.value.message?.slice(0, 200)}`); return j.value; }
const js = (script, ...args) => wd("POST", "/execute/sync", { script, args });
const HELFER = `const K=(r,w=document)=>[...w.querySelectorAll('button')].find(e=>new RegExp(r).test((e.getAttribute('aria-label')??e.innerText).trim())&&!e.disabled&&e.offsetHeight>0);`;
async function bis(script, was, ...a) { for (let i = 0; i < 80; i++) { const v = await js(HELFER + script, ...a); if (v) return v; await warte(100); } throw new Error("kommt nicht: " + was); }
/** Wartet, bis das Ziel in der Mitte steht und sich nicht mehr bewegt, und klickt dann ueber WebDriver. */
const klick = async (e) => {
  let vor = ""; for (let i = 0; i < 30; i++) { const r = await js("const e=arguments[0];if(arguments[1])e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();return r.top+'/'+r.left+'/'+r.height", e, i === 0); if (r === vor) break; vor = r; await warte(50); }
  for (let i = 0; ; i++) try { return await wd("POST", `/element/${Object.values(e)[0]}/click`); } catch (f) { if (!/intercept|interactable/.test(f.message)) throw f; await warte(200);
    /* WebKitWebDriver haelt manche sichtbare Knoepfe im rollenden Bereich fuer nicht bedienbar: dann Klick im Skript, mit Namen vermerkt. */
    if (i > 2) { ersatz.push(await js("const e=arguments[0],r=e.getBoundingClientRect();const o=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);e.click();return (e.getAttribute('aria-label')??e.innerText).slice(0,50)+(o&&(e===o||e.contains(o))?'':' VERDECKT von '+o?.tagName+' '+Math.round(r.top)+'/'+innerHeight)", e)); return; } }
};
/** Klappt Aufgabe i auf; `nach` zaehlt, wie oft ein zweiter Klick noetig war. */
const nach = [], ersatz = [];
async function klappe(i, auf) { for (let v = 0; v < 3; v++) { await klick(await js("return document.querySelectorAll('[data-slot=accordion-trigger]')[arguments[0]]", i)); for (let j = 0; j < 12; j++) { await warte(50); if ((await js("return document.querySelectorAll('[data-slot=accordion-trigger]')[arguments[0]].getAttribute('data-state')", i)) === (auf ? "open" : "closed")) return void (await warte(auf ? 250 : 0)); } nach.push(i + 1); } }
const knopf = async (r) => klick(await bis("return K(arguments[0])", r, r));
const bild = async (n) => fs.writeFileSync(path.join(ordner, `${art}_${breite}_${n}.png`), Buffer.from(await wd("GET", "/screenshot"), "base64"));
(async () => {
  const LIB = { ...process.env, LD_LIBRARY_PATH: "", FONTCONFIG_PATH: `${env}/etc/fonts`, MOZ_HEADLESS: "1", GDK_BACKEND: "x11", WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS: "1", WEBKIT_DISABLE_COMPOSITING_MODE: "1", LIBGL_ALWAYS_SOFTWARE: "1", __EGL_VENDOR_LIBRARY_FILENAMES: `${env}/share/glvnd/egl_vendor.d/50_mesa.json`, LIBGL_DRIVERS_PATH: `${env}/lib/dri` };
  const z = `/tmp/wd_${N}.zeiger`; fs.writeFileSync(z, path.join(wurzel, "v2")); const prozesse = [spawn("python3", [path.join(W, "tools/sichtpruefung/dienst.py"), z, String(P + 2)], { stdio: "ignore" })];
  /* Durchreiche ohne Rahmenverbot; die Huellseite hat einen eigenen Port, sonst beantwortet der Service Worker sie mit der App. */
  const hs = http.createServer((q, r) => r.end(`<!doctype html><meta charset=utf-8><body style="margin:0"><iframe src="${SEITE}#sim" style="border:0;width:390px;height:800px"></iframe>`)).listen(P + 4);
  const h = http.createServer((q, r) => { http.get({ port: P + 2, path: q.url }, (a) => { const k = { ...a.headers }; delete k["x-frame-options"]; if (k["content-security-policy"]) k["content-security-policy"] = k["content-security-policy"].replace(/frame-ancestors[^;]*;?/, ""); r.writeHead(a.statusCode, k); a.pipe(r); }).on("error", () => r.destroy()); }).listen(P + 1);
  prozesse.push(art === "firefox" ? spawn(`${env}/bin/geckodriver`, ["--port", String(P), "--websocket-port", String(P + 3), "--binary", `${env}/bin/firefox`], { env: LIB, stdio: "ignore" }) : spawn(`${env}/bin/WebKitWebDriver`, [`--port=${P}`], { env: LIB, stdio: "ignore" }));
  const aus = { browser: art, breite }, fehler = []; let geladen = 0;
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(U + "/status"); break; } catch { await warte(100); } }
    const s = await wd("POST", "/session", { capabilities: { alwaysMatch: art === "firefox" ? { "moz:firefoxOptions": { args: ["-headless"], binary: `${env}/bin/firefox` } } : { "webkitgtk:browserOptions": { binary: `${env}/libexec/webkit2gtk-4.1/MiniBrowser`, args: ["--automation"] } } } });
    sid = s.sessionId; aus.version = s.capabilities.browserVersion; await wd("POST", "/window/rect", { width: 1280, height: 900 }).catch(() => {});
    const laden = async () => { if (breite === 390) { await wd("POST", "/frame", { id: null }); await wd("POST", "/url", { url: `http://127.0.0.1:${P + 4}/` }); const f = await bis("return document.querySelector('iframe')", "Rahmen"); await wd("POST", "/frame", { id: f }); } /* Neu laden statt neu oeffnen: WebKit haelt die verlassene Seite samt Tab-Sperre, die App waere danach nur Zuschauer. */
      else { await wd("POST", "/url", { url: SEITE + "#sim" }); if (geladen++) await wd("POST", "/refresh"); } await bis("return document.querySelector('main h1, main h2, h1')", "Seite"); await js("window.__f=[];addEventListener('error',e=>__f.push(e.message));addEventListener('unhandledrejection',e=>__f.push(String(e.reason)))"); };
    await laden(); aus.innen = await js("return innerWidth"); await knopf("^Übungsprüfung 1.* starten$"); await bis("return sessionStorage.getItem(arguments[0])", "Lauf", SL); await warte(300);
    const lauf = JSON.parse(await js("return sessionStorage.getItem(arguments[0])", SL)), fragen = lauf.fragen.map((f) => instanziiere(f)); lauf.antworten = {};
    fragen.forEach((f, i) => { const m = f.typ === "freitext" || f.typ === "erklaeren" ? { text: String(f.musterloesung) } : richtigeAntwort(f)?.wert; if (i % 4 < 3 && m !== undefined && m !== null) lauf.antworten[i] = i % 4 ? kaputt(m, i % 4 === 2) : m; });
    const soll = fragen.map((f, i) => { try { return teilPunkte(f, lauf.antworten[i]) ?? 0; } catch { return 0; } });
    await js("sessionStorage.setItem(arguments[0],arguments[1])", SL, JSON.stringify(lauf)); await laden(); await knopf("^Weitermachen$"); aus.quer = [];
    for (let i = 0; i < fragen.length; i++) { await bis("return document.querySelector(`section[aria-label=\"Frage ${arguments[0]} von ${arguments[1]}\"]`)", `Frage ${i + 1}`, i + 1, fragen.length); if (await js("return document.documentElement.scrollWidth>innerWidth+1")) aus.quer.push(fragen[i].id); if (i < fragen.length - 1) await knopf("^Weiter →$"); }
    await knopf("^Abgeben$"); await knopf("^Jetzt abgeben$"); await bis("return document.querySelector('[data-slot=accordion-trigger]')", "Auswertung"); await warte(500);
    const texte = await js("return [...document.querySelectorAll('[data-slot=accordion-trigger]')].map(e=>e.innerText)"); aus.fragen = fragen.length; aus.koepfe = texte.length;
    aus.anders = texte.flatMap((t, i) => { const v = /teilweise \((\d+) %\)/.exec(t)?.[1] ?? (/offen –/.test(t) ? null : /nicht beantwortet|falsch/.test(t) ? 0 : 100); return v === null || Number(v) === Math.round(soll[i] * 100) ? [] : [`${fragen[i].id} App ${v} Kern ${soll[i]}`]; });
    aus.abgeschnitten = []; await bild("auswertung");
    for (let i = 0; i < texte.length; i++) {
      await klappe(i, true); const m = await js("const e=document.querySelector('[data-slot=accordion-content][data-state=open]');return e&&[e.offsetHeight,Math.max(e.scrollHeight,e.firstElementChild.scrollHeight),e.innerText.trim().length]"); if (!m || m[0] + 1 < m[1] || m[2] < 20) aus.abgeschnitten.push(`${i + 1} ${m}`);
      for (const r of ["^Teilweise", ": trifft zu$", "^(Sonst trifft nichts zu|Nichts davon trifft zu)", "^Bewertung abschließen"]) { const e = await js(HELFER + "return K(arguments[0],document.querySelector('[data-slot=accordion-content][data-state=open]')??document)", r); if (e) { await klick(e); await warte(80); } }
      if (i === 0) await bild("offen"); await klappe(i, false);
    }
    aus.nachgeklickt = nach; aus.ersatz = ersatz;
    await warte(300); const st = async () => JSON.parse(await js("return localStorage.getItem(arguments[0])", LS)); const s2 = await st(), l2 = s2.letztePruefung, h2 = s2.simHistorie?.at(-1); fehler.push(...await js("return window.__f"));
    aus.prozent = h2?.prozent; aus.kern = simErgebnis(lauf.fragen, fragen.map((f, i) => l2.selbst?.[i] ?? teilPunkte(f, l2.antworten[i])), lauf.punkte).prozent; aus.eintraege = s2.simHistorie?.length; aus.offen = (await js("return [...document.querySelectorAll('[data-slot=accordion-trigger]')].filter(e=>/offen –/.test(e.innerText)).length"));
    await laden(); await warte(500); const s3 = await st(); aus.nachladen = JSON.stringify(s3.simHistorie) === JSON.stringify(s2.simHistorie) && JSON.stringify(s3.letztePruefung) === JSON.stringify(l2);
  } catch (e) { fehler.push(e.message); await bild("FEHLER").catch(() => {}); } finally { await wd("DELETE", "").catch(() => {}); h.close(); hs.close(); prozesse.forEach((p) => p.kill()); }
  aus.fehler = fehler; const gut = !fehler.length && aus.koepfe === aus.fragen && !aus.anders.length && !aus.abgeschnitten.length && !aus.quer.length && aus.nachladen && aus.eintraege === 1 && !aus.offen && Math.abs(aus.kern - aus.prozent) < 1e-6; console.log(JSON.stringify(aus)); process.exit(gut ? 0 : 1);
})();
