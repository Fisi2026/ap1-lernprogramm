/* mess_zufall.mjs (ZT1): Zufallstest am gebauten Stand `v2/` im echten Browser – zufaellige Klicks, Tasten, Eingaben, Bereichswechsel,
   Zurueck, Neuladen, Breitenwechsel und Zeitspruenge mit festem Startwert.
     node mess_zufall.mjs [schritte je lauf] [startwert,startwert,…] [--probe | --alle]
   --alle oeffnet jede Frage des Pools einmal, klickt und tippt 15-mal hinein und prueft dann die Antwort.
   Gemeldet wird: Seitenfehler, Konsolenfehler, CSP-Verstoss, Absturzkasten, leerer Bereich, „NaN/undefined/[object“ im Text, Rollen quer,
   Haenger ueber 5 s, und ein Lernstand, an dem die App beim naechsten Laden etwas reparieren muesste. Mit den letzten 25 Schritten.
   Nur 127.0.0.1; jede andere Adresse ist gesperrt. --probe baut je einen Fehler ein: jede Art muss gemeldet werden. */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url), W = new URL("../../../", import.meta.url).pathname;
const { chromium } = require("playwright");
const { starteDienst, warteAufDienst } = require(W + "tools/sichtpruefung/dienst_start.js");
const { lade, LS_SCHLUESSEL } = await import(W + "neu/src/kern/stand.ts");
const { BEREICHE } = await import(W + "neu/src/kern/route.ts");
const { laden } = require(W + "tools/pool_laden.js");
const arg = process.argv.slice(2), PROBE = arg.includes("--probe"), ALLE = arg.includes("--alle");
const [N, S] = arg.filter((a) => !a.startsWith("--"));
const SCHRITTE = Number(N || 1000), STARTE = String(S || "1,2").split(",").map(Number), PORT = 8791, URL_ = `http://127.0.0.1:${PORT}/`;
const IDS = laden().fragen.map((f) => f.id);
const TEXTE = ["", " ", "0", "-1", "3,5", "1.234,56", "1e999", "abc", "ß", "🙂🙂", "<b>x</b>", "'; --", "\\", "(((", "[a-", "%", "9".repeat(60), "Wort ".repeat(200), "null", "__proto__", "constructor", "2027-02-24", "5/0", "192.168.1.1", "A=1;B"];
const TASTEN = ["Enter", "Space", "Tab", "Shift+Tab", "Escape", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End", "Backspace", "Delete", "1", "2", "w", "f", "/", "?"];
const rngVon = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/** Was gerade bedienbar und im Bild ist, plus der Zustand der Seite. */
function schau() {
  const w = innerWidth, h = innerHeight, aus = [];
  const wahl = "button,a[href],input,textarea,select,summary,[role=button],[role=option],[role=menuitem],[role=tab],[role=checkbox],[role=radio],[role=switch],[role=combobox],[tabindex='0'],svg [data-idx],.svgbox svg";
  const el = [...document.querySelectorAll(wahl)];
  el.forEach((e, i) => {
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || e.disabled || e.type === "file") return;
    const sicht = r.top >= 0 && r.bottom <= h && r.left >= 0 && r.right <= w;
    aus.push({ i, x: r.x + r.width / 2, y: r.y + r.height / 2, sicht, art: e.tagName.toLowerCase() + (e.type ? ":" + e.type : ""), haupt: !!e.closest("main,[role=dialog],[role=listbox]"),
      name: (e.getAttribute("aria-label") || e.innerText || e.name || "").trim().slice(0, 40).replace(/\s+/g, " ") });
  });
  const main = document.querySelector("main"), text = document.body.innerText;
  return { el: aus, fort: !location.href.startsWith("http"), hash: location.hash, haupt: main ? main.innerText.trim().length : -1, dialog: !!document.querySelector("[role=dialog]"),
    absturz: /ist abgestürzt/.exec(text)?.[0] ?? null, quer: document.documentElement.scrollWidth - w,
    muell: [...document.querySelectorAll("body *")].filter((e) => e.childElementCount === 0 && !["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(e.tagName) && /\bNaN\b|\bundefined\b|\[object |Infinity/.test(e.textContent)).map((e) => (e.parentElement?.innerText ?? e.textContent).slice(0, 120)).slice(0, 2),
    laedt: /Fragen werden geladen|Wird geladen/.test(text), csp: (window.__csp ?? []).splice(0) };
}

async function lauf(b, start, melde, stoere, ids = null) {
  const rng = rngVon(start), z = (n) => Math.floor(rng() * n), aus = (l) => l[z(l.length)];
  const ctx = await b.newContext({ viewport: { width: aus([390, 1280]), height: 844 }, acceptDownloads: true, serviceWorkers: "block" });
  await ctx.route((u) => !u.href.startsWith(URL_) && u.protocol.startsWith("http"), (r) => r.abort());
  await ctx.addInitScript((s) => {
    Math.random = (() => { let a = s; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();
    window.__csp = []; document.addEventListener("securitypolicyviolation", (e) => window.__csp.push(e.violatedDirective + " " + e.blockedURI));
    window.addEventListener("unhandledrejection", (e) => console.error("VERSPRECHEN " + e.reason));
  }, start);
  const p = await ctx.newPage(), spur = [], zaehl = { klick: 0, taste: 0, eingabe: 0, wechsel: 0, neu: 0, zeit: 0, ansichten: new Set() };
  /* Uhr: jeder vierte Startwert beginnt am Tag vor dem Termin. Zusammen hoechstens 23 Tage vor, denn ab 2^31 ms (24,8 Tage) stehen
     die Zeitgeber der Testuhr still und jeder nachgeladene Bereich bleibt auf „Wird geladen“ (gemessen, kein Fehler der App). */
  let vor = 0;
  await p.clock.install({ time: new Date(start % 4 === 3 ? "2027-02-23T23:40:00" : "2026-12-23T10:00:00") });
  p.setDefaultTimeout(5000);
  const fund = (art, was) => melde({ start, art, was, spur: spur.slice(-25) });
  p.on("pageerror", (e) => fund("seitenfehler", String(e.stack ?? e).slice(0, 500)));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_FAILED/.test(m.text())) fund("konsole", m.text().slice(0, 400)); });
  p.on("dialog", (d) => (rng() < .5 ? d.accept() : d.dismiss()).catch(() => {}));
  ctx.on("page", (q) => { if (q !== p) q.close().catch(() => {}); });
  await p.goto(URL_);
  await p.waitForFunction(() => !/geladen/.test(document.querySelector("main")?.innerText ?? "geladen"), null, { timeout: 60000 }).catch(() => fund("start", "Fragen nicht geladen"));
  let quer = "";
  for (let n = 0; n < (ids ? ids.length * 17 : SCHRITTE); n++) {
    let s;
    try { s = await p.evaluate(schau); } catch (e) {
      await p.waitForTimeout(300);
      try { s = await p.evaluate(schau); } catch (e2) { fund("haenger", String(e2).slice(0, 200)); break; }
    }
    if (s.fort) { await p.goto(URL_); continue; }   /* „Zurueck“ vor die erste Seite verlaesst die App: kein Fund */
    zaehl.ansichten.add(s.hash);
    if (stoere) await stoere(p, n);
    if (s.absturz) { fund("absturz", s.hash + " " + s.absturz + " " + (await p.evaluate(() => document.querySelector("main")?.innerText ?? document.body.innerText)).slice(0, 300)); await p.goto(URL_ + "#start"); await p.reload(); continue; }
    if (s.haupt >= 0 && s.haupt < 5 && !s.laedt || s.haupt < 0 && !s.dialog) { await p.waitForTimeout(1500); const t = await p.evaluate(schau); if (t.haupt < 5) { fund("leer", t.hash + " main " + t.haupt); await p.goto(URL_ + "#start"); continue; } }
    for (const m of s.muell) fund("muell", s.hash + " " + m);
    for (const c of s.csp) fund("csp", s.hash + " " + c);
    if (s.quer > 1 && quer !== s.hash) { quer = s.hash; fund("quer", `${s.hash} ${s.quer} px bei ${p.viewportSize().width}`); }
    if (n % 50 === 49) {
      const roh = await p.evaluate((k) => localStorage.getItem(k), LS_SCHLUESSEL), m = { [LS_SCHLUESSEL]: roh };
      const l = lade({ getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, removeItem: () => {} }, 1766480400000);
      if (l.befund === "unlesbar" || l.reparaturen.length) fund("lernstand", l.befund + " " + l.reparaturen.join("; "));
    }
    let w = rng();
    try {
      if (ids) {   /* 0 = oeffnen, 1–15 = hineinklicken und tippen, 16 = pruefen */
        const k = n % 17, zu = s.el.find((e) => /^(Prüfen|Antwort prüfen|Lösung|Auswerten|Aufdecken)/i.test(e.name));
        if (k === 0) { spur.push("nach #frage=" + ids[n / 17]); zaehl.wechsel++; await p.evaluate((x) => { location.hash = "frage=" + x; }, ids[n / 17]); await p.waitForTimeout(60); continue; }
        if (k === 16) { if (zu) { spur.push("prüfen „" + zu.name + "“"); zaehl.geprueft = (zaehl.geprueft ?? 0) + 1; await p.evaluate((n2) => { [...document.querySelectorAll("main button")].find((x) => x.innerText.trim().startsWith(n2))?.click(); }, zu.name); await p.waitForTimeout(60); } continue; }
        if (!s.hash.endsWith(ids[(n - k) / 17])) { await p.evaluate((x) => { location.hash = "frage=" + x; }, ids[(n - k) / 17]); await p.waitForTimeout(40); continue; }
        s.el = s.el.filter((e) => e.haupt && e !== zu && !e.art.startsWith("a") && !/Aufgeben|melden|Notiz|arkier|Kann ich|orlesen|Tipp|Normal weiter|Nächste|Vollbild|Mehr Bereiche|Zur Startseite|Taschenrechner|Fehler-Deck|Trefferquote|heute|Tage bis/i.test(e.name)); w = w < .85 ? w * .8 : .8;
      }
      if (w < .72 && s.el.length) {
        const innen = s.el.filter((e) => e.haupt), voran = innen.filter((e) => /^(Prüfen|Weiter|Nächste|Lösung|Start|Los|Prüfung (starten|abgeben)|Abgeben|Ja|Voll|Teil|Nicht|Üben|Neue)/i.test(e.name));
        /* gerade Startwerte arbeiten sich voran (pruefen, weiter, abgeben), ungerade klicken blind */
        const e = aus(start % 2 === 0 && voran.length && rng() < .3 ? voran : innen.length && rng() < .9 ? innen : s.el);
        if (!e.sicht) {
          const r = await p.evaluate(([i, wahl]) => { const x = document.querySelectorAll(wahl)[i]; if (!x) return null; x.scrollIntoView({ block: "center" }); const r = x.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; },
            [e.i, "button,a[href],input,textarea,select,summary,[role=button],[role=option],[role=menuitem],[role=tab],[role=checkbox],[role=radio],[role=switch],[role=combobox],[tabindex='0'],svg [data-idx],.svgbox svg"]);
          if (!r) continue;
          Object.assign(e, r);
        }
        spur.push(`${n} ${s.hash} Klick ${e.art} „${e.name}“`);
        await p.mouse.click(e.x, e.y, { clickCount: rng() < .1 ? 2 : 1 }); zaehl.klick++;
        if (/input:(text|number|search|date|)$|textarea/.test(e.art)) {
          const t = aus(TEXTE); spur.push(`${n} Eingabe ${JSON.stringify(t.slice(0, 40))}`); zaehl.eingabe++;
          if (rng() < .5) await p.keyboard.press("Control+A");
          await p.keyboard.insertText(t);
        } else if (e.art.startsWith("select")) { spur.push(`${n} Auswahl`); for (let k = z(4); k >= 0; k--) await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); }
      } else if (w < .86) { const t = aus(TASTEN); spur.push(`${n} ${s.hash} Taste ${t}`); await p.keyboard.press(t); zaehl.taste++; }
      else if (w < .95) {
        const h = rng() < .45 ? "frage=" + aus(IDS) : aus(BEREICHE); spur.push(`${n} nach #${h}`); zaehl.wechsel++;
        await p.evaluate((x) => { location.hash = x; }, h);
      } else if (w < .965) { spur.push(`${n} Zurueck`); await p.evaluate(() => { setTimeout(() => history.back()); }); await p.waitForTimeout(400); }
      else if (w < .975) { spur.push(`${n} Neuladen`); zaehl.neu++; await p.reload(); await p.waitForFunction(() => !/geladen/.test(document.querySelector("main")?.innerText ?? "geladen"), null, { timeout: 30000 }); }
      else if (w < .985) { const b2 = aus([320, 390, 768, 1280]); spur.push(`${n} Breite ${b2}`); await p.setViewportSize({ width: b2, height: aus([600, 844]) }); }
      else { const min = aus([1, 20, 95, 60 * 24, 60 * 24 * 22].filter((m) => vor + m < 60 * 24 * 23)) ?? 0; vor += min; spur.push(`${n} Zeit +${min} min`); zaehl.zeit++; await p.clock.fastForward(min * 60000); }
      if (rng() < .2) await p.waitForTimeout(z(200));
    } catch (e) { if (process.env.DIAG) console.log("DIAG", start, n, JSON.stringify(await p.evaluate(() => [location.href, document.readyState, document.querySelector("main")?.innerText.slice(0, 300) ?? "KEIN MAIN " + document.body.innerText.slice(0, 200), /.{0,60}geladen.{0,60}/.exec(document.querySelector("main")?.innerText ?? "")?.[0]]).catch(String))); if (!/Target|closed/.test(String(e))) fund("haenger", String(e).slice(0, 250)); else { fund("zu", String(e).slice(0, 200)); break; } }
  }
  const st = await p.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "{}"), LS_SCHLUESSEL).catch(() => ({}));
  await ctx.close();
  return { start, ...zaehl, ansichten: zaehl.ansichten.size, antworten: st.antworten?.length, sim: st.simHistorie?.length, deck: Object.keys(st.fehlerDeck ?? {}).length };
}

const dienst = starteDienst("zufall", PORT), funde = new Map();
const melde = (f) => { const k = f.art + "|" + f.was.replace(/\d+/g, "#").slice(0, 160), a = funde.get(k); if (a) a.zahl++; else funde.set(k, { zahl: 1, ...f }); };
let rc = 0;
try {
  await warteAufDienst(URL_);
  const b = await chromium.launch();
  if (PROBE) {
    const soll = ["seitenfehler", "konsole", "muell", "quer", "leer", "lernstand", "absturz"];
    await lauf(b, 5, melde, async (p, n) => {
      /* ohne HTML-Text: die Sicherheitsregeln (Trusted Types) lehnen ihn ab */
      const f = { 3: () => { setTimeout(() => { throw new Error("eingebaut"); }); }, 5: () => { Promise.reject(new Error("eingebaut")); }, 8: () => { document.body.append(Object.assign(document.createElement("p"), { id: "x1", textContent: "Punkte: NaN" })); },
        11: () => { const d = Object.assign(document.createElement("div"), { id: "x2" }); d.style.width = "3000px"; d.style.height = "1px"; document.body.append(d); }, 14: () => { document.querySelectorAll("#x1,#x2").forEach((e) => e.remove()); document.querySelector("main").replaceChildren(); },
        49: (k) => { localStorage.setItem(k, JSON.stringify({ version: 5, level: "kaputt" })); }, 53: () => { document.body.append(Object.assign(document.createElement("p"), { textContent: "Dieser Bereich ist abgestürzt" })); } }[n % 60];
      if (f) await p.evaluate(f, LS_SCHLUESSEL).catch(() => {});
    });
    const da = new Set([...funde.values()].map((f) => f.art)), fehlt = soll.filter((a) => !da.has(a));
    console.log(fehlt.length ? "PROBE ROT, nicht gemeldet: " + fehlt : "PROBE OK: " + soll.join(", ")); rc = fehlt.length ? 1 : 0;
  } else {
    if (ALLE) await Promise.all([0, 1, 2].map(async (k) => console.log(JSON.stringify(await lauf(b, STARTE[0] * 10 + k, melde, null, IDS.filter((_, i) => i % 3 === k))))));
    const offen = ALLE ? [] : [...STARTE];
    await Promise.all([0, 1, 2].map(async () => { while (offen.length) { const s = offen.shift(); console.log(JSON.stringify(await lauf(b, s, melde))); } }));
    for (const f of funde.values()) console.log("\nFUND x" + f.zahl + " [" + f.art + "] Start " + f.start + ": " + f.was + "\n  " + f.spur.join("\n  "));
    console.log(funde.size ? `ZUFALL: ${funde.size} FUND(E)` : "ZUFALL: GRUEN"); rc = funde.size ? 1 : 0;
  }
  await b.close();
} finally { dienst.kill(); }
process.exit(rc);
