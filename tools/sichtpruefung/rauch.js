/* RAUCHTEST IM ECHTEN BROWSER (Audit 26.09.2026, AUD-B4) – laeuft in der CI nach check.sh.
   Frage: startet der AUSGELIEFERTE Stand (`v2/`, mit den Koepfen aus `_headers`, also mit
   SCHARFER CSP) in jedem Bereich, ohne Absturz, ohne Seitenfehler, ohne CSP-Verstoss – und
   laeuft er offline? Das ist die Konsolenprobe vom 26.09., die bis dahin nur von Hand lief.
   Bereiche kommen aus `neu/src/kern/route.ts` (BEREICHE) – keine zweite Liste.
   Aufruf: node tools/sichtpruefung/rauch.js   (PW_KANAL=chrome in der CI, sonst msedge)
   Rueckgabewert 1 bei jedem Befund; Urteil als JSON auf stdout. */
const { chromium } = require("playwright-core");
const fs = require("fs"), path = require("path");
const { starteDienst, warteAufDienst } = require("./dienst_start.js");

const WURZEL = path.join(__dirname, "../..");
const PORT = 8769;
const URL = `http://127.0.0.1:${PORT}/`;
const BILDFRAGEN = ["M01-002", "M01-471", "M01-511"];   /* bild, hotspot, beschriftung */

function bereiche() {
  const t = fs.readFileSync(path.join(WURZEL, "neu/src/kern/route.ts"), "utf8");
  const block = t.split("export const BEREICHE = [")[1].split("]")[0];
  return block.split(",").map((s) => s.trim().replace(/"/g, "")).filter((s) => s && s !== "frage");
}

/** Gibt die erste Uebungspruefung leer ab, klappt jede Frage auf und nennt die abgeschnittenen.
    @param {import("playwright-core").Page} p */
async function aufgeklappt(p) {
  await p.evaluate(() => { sessionStorage.clear(); location.hash = "sim"; });
  await p.reload();
  await p.getByRole("button", { name: /^Übungsprüfung 1.* starten$/ }).click();
  for (let i = 0; i < 2 && await p.locator('[data-slot="accordion-trigger"]').count() === 0; i++) {   // „Abgeben“, dann die Rueckfrage
    await p.getByRole("button", { name: /abgeben/i }).last().click();
    await p.waitForTimeout(700);
  }
  const koepfe = p.locator('[data-slot="accordion-trigger"]');
  await koepfe.first().waitFor();
  const fragen = await koepfe.count();
  /** @type {{ i: number, hoch: number, inhalt: number }[]} */
  const ab = [];
  for (let i = 0; i < fragen; i++) {
    await koepfe.nth(i).click();
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => {
      const e = document.querySelector('[data-slot="accordion-content"][data-state="open"]');
      return e instanceof HTMLElement ? { hoch: e.offsetHeight, inhalt: Math.max(e.scrollHeight, /** @type {HTMLElement} */ (e.firstElementChild).scrollHeight) } : { hoch: 0, inhalt: 1 };
    });
    if (m.hoch + 1 < m.inhalt) ab.push({ i: i + 1, ...m });
    await koepfe.nth(i).click();
  }
  return { fragen, ab };
}

(async () => {
  const dienst = starteDienst("rauch", PORT);
  /** @type {string[]} */
  const befunde = [];
  /** @type {Record<string, any>} */
  const erg = { bereiche: {}, bildfragen: {}, aufgeklappt: {}, offline: null, csp: [], befunde };
  let b;
  try {
    await warteAufDienst(URL);
    const kopf = (await fetch(URL)).headers.get("content-security-policy"); // nosemgrep -- lokaler Pruefserver (127.0.0.1, dienst.py), kein Netz: Fehlalarm react-insecure-request
    if (!kopf) befunde.push("CSP-Kopf fehlt (dienst.py liest _headers nicht?)");
    b = await chromium.launch({ channel: process.env.PW_KANAL || "msedge", headless: true });
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.addInitScript(() => {
      /** @type {any} */ (window).__csp = [];
      document.addEventListener("securitypolicyviolation", (e) =>
        /** @type {any} */ (window).__csp.push(e.violatedDirective + " " + e.blockedURI + " " + location.hash));
    });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => befunde.push("pageerror: " + e.message));
    p.on("console", (m) => { if (m.type() === "error") befunde.push("console: " + m.text().slice(0, 160)); });

    await p.goto(URL);
    /** @param {string} hash */
    const pruefe = async (hash) => {
      await p.evaluate((h) => { location.hash = h; }, hash);
      await p.waitForTimeout(700);
      return p.evaluate(() => {
        const main = document.querySelector("main");
        const text = (main?.innerText ?? "").trim();
        return {
          zeichen: text.length,
          absturz: text.includes("Dieser Bereich ist abgestürzt"),
          nichtGebaut: text.includes("noch nicht gebaut"),
          svg: main ? main.querySelectorAll("svg[viewBox], .svgbox svg").length : 0,
        };
      });
    };
    for (const x of bereiche()) {
      const m = await pruefe(x);
      erg.bereiche[x] = m;
      if (m.absturz || m.nichtGebaut || m.zeichen < 20) befunde.push(`Bereich ${x}: ${JSON.stringify(m)}`);
    }
    for (const id of BILDFRAGEN) {
      const m = await pruefe("frage=" + id);
      erg.bildfragen[id] = m;
      if (m.absturz || m.svg === 0) befunde.push(`Bildfrage ${id}: ${JSON.stringify(m)}`);
    }
    /* K2 (Fund aus Z3): Aufgeklappt muss der ganze Inhalt zu sehen sein. Eine neue Fassung von Radix mass die Hoehe zu frueh, und jede
       Frage der Auswertung war auf 34 px abgeschnitten; jsdom kennt keine Hoehen. */
    for (const breite of [1280, 390]) {
      await p.setViewportSize({ width: breite, height: 900 });
      const m = await aufgeklappt(p);
      erg.aufgeklappt[breite] = m;
      if (m.fragen < 40 || m.ab.length) befunde.push(`Auswertung bei ${breite} px abgeschnitten: ${m.ab.length} von ${m.fragen} ${JSON.stringify(m.ab.slice(0, 3))}`);
    }
    /* offline: erst muss der SW die Seite steuern, dann ohne Netz neu laden */
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 });
    await ctx.setOffline(true);
    await p.reload();
    const off = await pruefe("ueben");
    erg.offline = off;
    if (off.absturz || off.zeichen < 20) befunde.push("offline: " + JSON.stringify(off));
    await ctx.setOffline(false);
    erg.csp = await p.evaluate(() => /** @type {any} */ (window).__csp);
    for (const v of erg.csp) befunde.push("CSP-Verstoss: " + v);
  } catch (e) {
    befunde.push("Lauf abgebrochen: " + (e && /** @type {Error} */ (e).message ? /** @type {Error} */ (e).message : String(e)));
  } finally {
    if (b) await b.close();
    dienst.kill();
  }
  console.log(JSON.stringify(erg, null, 1));
  console.log(befunde.length ? `RAUCH: ${befunde.length} BEFUND(E)` : "RAUCH: GRUEN");
  process.exit(befunde.length ? 1 : 0);
})();
