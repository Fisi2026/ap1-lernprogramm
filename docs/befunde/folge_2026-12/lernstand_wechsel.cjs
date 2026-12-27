#!/usr/bin/env node
/* lernstand_wechsel.cjs (V1bb): AUFTRAG.md Abschnitt 5, V1 (c). Zwei gebaute Fassungen am selben Browserspeicher, mit Service Worker:
     hinher     Lernstand alt -> neu -> alt -> neu: kein altes Feld verloren
     update     Uebungspruefung in ALT begonnen, NEU kommt waehrenddessen, weitermachen, abgeben: Antworten gleich, genau ein Eintrag im Verlauf
     abgelaufen dieselbe, erst nach 4 Stunden in NEU geoeffnet und ausgewertet
     voll:<KB>  Speicher bis auf <KB> gefuellt, Pruefung abgeben, 6 Fragen ueben, neu laden: nichts vom Fortschritt weg
     node docs/befunde/folge_2026-12/lernstand_wechsel.cjs <Wurzel alt> <Wurzel neu> <Fall> [1280|390]   rc 1 = Verlust oder Fehler */
"use strict";
const path = require("path"), fs = require("fs"), os = require("os"), { spawn } = require("child_process"), { chromium } = require("playwright"), W = path.resolve(__dirname, "../../..");
const [alt, neu, fall, br = "1280"] = process.argv.slice(2), LS = require(path.join(W, "tools/sichtpruefung/schluessel.js")).LS_SCHLUESSEL, SL = "fisi_ap1_simlauf", PORT = 9400 + (process.pid % 500), U = `http://127.0.0.1:${PORT}/`;
let takt = 0; const z = path.join(os.tmpdir(), `wechsel_${PORT}.zeiger`), /* dienst.py antwortet auf aeltere Dateien mit 304, darum bekommen Startseite und Service Worker beim Umschalten die Uhrzeit von jetzt. */
  nimm = (w) => { const v = path.join(path.resolve(w), "v2"), t = new Date(Date.now() + 1000 * ++takt); for (const f of ["index.html", "app-sw.js"]) fs.utimesSync(path.join(v, f), t, t); fs.writeFileSync(z, v); }, rot = [], soll = (b, t) => { if (!b) rot.push(t); };
const { fragen } = require(path.join(W, "tools/pool_laden.js")).laden();
/** Kuenstlicher Lernstand, wie ihn v2.15.0 schreibt; die App ergaenzt Fehlendes. */
function bau(basis) {
  const ids = fragen.filter((_, i) => i % 7 === 0).slice(0, 200), t0 = Date.now(), s = { ...basis };
  s.antworten = ids.map((_, i) => ({ richtig: i % 3 > 0 })); s.dailyCounts = { "2026-12-20": 80, "2026-12-21": 120 }; s.statistik = Object.fromEntries([...new Set(ids.map((f) => f.modul))].map((m, i) => [m, { richtig: 10 + i, gesamt: 25 }]));
  s.fehlerDeck = Object.fromEntries(ids.slice(0, 40).map((f, i) => [f.id, { streak: i % 2, due: t0 + (i - 20) * 864e5, seit: t0 - 9 * 864e5 }])); s.notizen = { [ids[0].id]: "Umlaut äöü „Zitat“ <b> & € 🙂" }; s.markiert = Object.fromEntries(ids.slice(5, 15).map((f) => [f.id, true])); s.gekonnt = { [ids[60].id]: t0 };
  s.simHistorie = [55, 61.5, 70, 48].map((p, i) => ({ datum: `2026-12-1${i}`, prozent: p, note: 4, punkte: p, gesamt: 100, zeitSek: 4000 + i })); s.themaVerlauf = { [`${ids[0].modul}|${ids[0].thema}`]: [1, 0, 1] }; s.tagesziel = 35; return s;
}
(async () => {
  nimm(alt); const d = spawn("python3", [path.join(W, "tools/sichtpruefung/dienst.py"), z, String(PORT)], { stdio: "ignore" }); let b; const aus = { fall, breite: br };
  try {
    for (let i = 0; ; i++) { try { if ((await fetch(U)).ok) break; } catch { if (i > 50) throw new Error("Dienst fehlt"); await new Promise((r) => setTimeout(r, 100)); } }
    b = await chromium.launch(); const k = await b.newContext({ viewport: { width: Number(br), height: 850 } }), p = await k.newPage(); p.setDefaultTimeout(12000); p.on("pageerror", (e) => rot.push("Seitenfehler " + e.message.slice(0, 120)));
    const stand = () => p.evaluate((s) => JSON.parse(localStorage.getItem(s) ?? "null"), LS), fassung = () => p.evaluate(async () => [...document.scripts].map((s) => s.src.split("/").pop()).join() );
    const sw = () => p.waitForFunction(() => !!navigator.serviceWorker.controller), oeffne = async (h) => { await p.goto(U + "#" + h); await p.reload(); await p.locator("main h1, main h2, h1").first().waitFor(); await p.waitForTimeout(700); };
    /** Stellt um und laesst den neuen Service Worker uebernehmen wie nach einem Livegang. */
    const wechsle = async (w, sofort) => {
      const vor = await fassung(); nimm(w); await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); }).catch(() => {});
      if (!sofort) { await p.waitForFunction(async () => !!(await navigator.serviceWorker.getRegistration()).waiting, null, { timeout: 20000 }); return vor; }
      /* Ausserhalb einer Pruefung uebernimmt die App von selbst oder nach „Neu laden“, dabei laedt die Seite mitten im Messen neu. */
      for (let i = 0; i < 12; i++) { await p.waitForTimeout(500); try { if ((await fassung()) !== vor) break; await p.evaluate(async () => { await (await navigator.serviceWorker.getRegistration())?.update(); }); const h = p.getByRole("button", { name: "Neu laden" }); if (await h.count()) await h.first().click({ timeout: 1500 }); else if (i % 3 === 2) await p.reload(); } catch { /* laedt gerade */ } }
      aus.fassungen = [...(aus.fassungen ?? []), await fassung()];
      await p.waitForTimeout(700); soll((await fassung()) !== vor, "Fassung nicht gewechselt"); return vor;
    };
    await p.goto(U); await sw(); await p.waitForTimeout(500);
    if (fall === "hinher") {
      await oeffne("einst"); await p.getByRole("button").first().waitFor(); const basis = (await stand()) ?? {}, text = JSON.stringify(bau({ ...basis, version: basis.version ?? 5, uebenAP: "beide" })); await p.goto("about:blank"); await k.addInitScript(([s, t]) => { try { if (!localStorage.getItem("gesetzt")) { localStorage.setItem("gesetzt", "1"); localStorage.setItem(s, t); } } catch { /* leere Seite */ } }, [LS, text]);
      const S = [], sterne = ["M08-205", "M03-013", "M06-120", "M08-109"]; const rund = async () => { /* ein Stern, damit diese Fassung wirklich schreibt */ await oeffne("frage=" + sterne[S.length]); await p.getByRole("button", { name: /Wiederholen markieren/ }).click(); await p.waitForTimeout(300); for (const h of ["start", "stat", "fd", "markiert", "ueben", "einst"]) await oeffne(h); };
      await oeffne("start"); await rund(); /* eine Aenderung, damit die Fassung schreibt */ S.push(await stand()); for (const w of [neu, alt, neu]) { await wechsle(w, true); await rund(); S.push(await stand()); }
      const V = JSON.parse(text), fest = ["antworten", "dailyCounts", "statistik", "fehlerDeck", "notizen", "markiert", "gekonnt", "simHistorie", "themaVerlauf", "tagesziel", "uebenAP"]; aus.versionen = S.map((s) => s.version);
      aus.reparatur = await p.evaluate(() => JSON.parse(localStorage.getItem("fisi_ap1_stand_defekt") ?? "[]").map((x) => String(x.grund))); S.forEach((s, i) => { V.markiert[sterne[i]] = s.markiert[sterne[i]]; soll(!!s.markiert[sterne[i]], `Stern ${i} fehlt`); }); S.forEach((s, i) => fest.filter((f) => f !== "markiert").forEach((f) => soll(JSON.stringify(s[f]) === JSON.stringify(V[f]), `Schritt ${i}: ${f} anders ${JSON.stringify(s[f]).slice(0, 80)}`))); soll(Object.keys(S.at(-1).markiert).length === Object.keys(V.markiert).length, "Markierungen verloren"); aus.felder = S.map((s) => Object.keys(s).length); aus.sicherung = await p.evaluate(() => Object.keys(localStorage));
    } else {
      const nurNeu = fall.startsWith("voll"); if (nurNeu) await wechsle(neu, true);
      await oeffne("sim"); await p.getByRole("button", { name: /^Übungsprüfung 1.* starten$/ }).click(); await p.getByLabel("Restzeit").waitFor(); await p.waitForTimeout(300);
      const n = await p.evaluate((s) => JSON.parse(sessionStorage.getItem(s)).fragen.length, SL); const antworte = async (von, bis) => { for (let i = von; i < bis; i++) { await p.locator(`section[aria-label="Frage ${i + 1} von ${n}"]`).waitFor(); const r = p.locator("main [role=radio]:visible").first(), t = p.locator("main textarea:visible, main input:visible").first(); if (await r.count()) await r.click(); else if (await t.count() && (await t.getAttribute("type")) !== "checkbox") await t.fill("12").catch(() => {}); if (i < n - 1) await p.getByRole("button", { name: "Weiter →" }).click(); } };
      await antworte(0, 12); const lauf = () => p.evaluate((s) => JSON.parse(sessionStorage.getItem(s)), SL), v = await lauf(); aus.beantwortetVorher = Object.keys(v.antworten).length;
      if (!nurNeu) {
        const alteSkripte = await wechsle(neu, false); soll((await p.getByText("Neue Fassung verfügbar").count()) === 0, "Update-Hinweis mitten in der Prüfung"); if (fall === "update") { await antworte(12, 16); } const w = await lauf();
        if (fall === "abgelaufen") { w.startTs -= 4 * 36e5; await p.evaluate(([s, l]) => { sessionStorage.setItem(s, l); }, [SL, JSON.stringify(w)]); await k.addInitScript(([s, l]) => { try { if (!sessionStorage.getItem("alt4h")) { sessionStorage.setItem("alt4h", "1"); sessionStorage.setItem(s, l); } } catch { /* leere Seite */ } }, [SL, JSON.stringify(w)]); }
        await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); r.waiting?.postMessage({ type: "SKIP_WAITING" }); r.waiting?.postMessage("SKIP_WAITING"); }); await p.waitForTimeout(500); await p.goto("about:blank"); await p.waitForTimeout(500);
        for (let i = 0; i < 3; i++) { await p.goto(U + "#sim"); await p.waitForTimeout(900); const h = p.getByRole("button", { name: "Neu laden" }); if (await h.count()) { await h.first().click().catch(() => {}); await p.waitForTimeout(1500); } if ((await fassung()) !== alteSkripte) break; await p.goto("about:blank"); }
        soll((await fassung()) !== alteSkripte, "nach dem Neuladen noch die alte Fassung");
        if (fall === "abgelaufen") await p.getByRole("button", { name: /[Aa]uswerten/ }).click(); else { await p.getByRole("button", { name: "Weitermachen" }).click(); await p.getByLabel("Restzeit").waitFor(); const x = await lauf(); soll(JSON.stringify(x.antworten) === JSON.stringify(w.antworten), "Antworten nach dem Update anders"); soll(JSON.stringify(x.fragen) === JSON.stringify(w.fragen) && x.startTs === w.startTs, "Fragen oder Uhr anders"); }
        aus.beantwortet = Object.keys(w.antworten).length; aus.erwartet = w.antworten;
      } else {
        aus.freiKB = Number(fall.split(":")[1]); await p.evaluate((frei) => { let l = 0, h = 6e6; const passt = (n) => { try { localStorage.setItem("fuell", "x".repeat(n)); return true; } catch { return false; } }; while (h - l > 256) { const m = (l + h) >> 1; if (passt(m)) l = m; else h = m; } localStorage.setItem("fuell", "x".repeat(Math.max(0, l - frei * 1024))); }, aus.freiKB); aus.erwartet = (await lauf()).antworten;
      }
      if (fall !== "abgelaufen") { await p.getByRole("button", { name: "Abgeben", exact: true }).click(); await p.getByRole("button", { name: "Jetzt abgeben" }).click(); }
      await p.locator('[data-slot="accordion-trigger"]').first().waitFor(); await p.waitForTimeout(500); let s = await stand(); soll(s?.simHistorie?.length === 1, `Verlauf ${s?.simHistorie?.length} statt 1`);
      if (s.letztePruefung) soll(Object.entries(aus.erwartet).every(([i, a]) => JSON.stringify(s.letztePruefung.antworten[i]?.werte ?? s.letztePruefung.antworten[i]) === JSON.stringify(a?.werte ?? a)), "abgelegte Antworten anders"); aus.abgelegt = !!s.letztePruefung; aus.hinweis = (await p.locator("body").innerText()).split("\n").filter((t) => /[Ss]peicher/.test(t)).slice(0, 2);
      if (nurNeu) { const vorN = s.antworten?.length ?? 0; await p.evaluate(() => { location.hash = "ueben"; }); await p.waitForTimeout(600); await p.locator("button", { hasText: /^Start –/ }).last().click(); for (let q = 0; q < 6; q++) { await p.getByRole("button", { name: "Aufgeben", exact: true }).or(p.getByRole("button", { name: /Optionen zeigen$/ })).first().waitFor(); const o = p.getByRole("button", { name: /Optionen zeigen$/ }); if (await o.count()) await o.click(); await p.getByRole("button", { name: "Aufgeben", exact: true }).click(); await p.waitForTimeout(200); const w = p.locator("button", { hasText: /^Wusste ich nicht/ }); if (await w.count()) await w.first().click(); for (const n of [/^(Sonst trifft nichts zu|Nichts davon trifft zu)/, /^Bewertung abschließen/]) { const x = p.locator("main button:enabled", { hasText: n }); if (await x.count()) await x.first().click(); } await p.waitForTimeout(200); if (q < 5) await p.locator("button", { hasText: /^(Nächste|Weiter)/ }).last().click(); } s = await stand(); aus.geuebt = s.antworten.length - vorN; soll(aus.geuebt === 6, "Üben nicht gespeichert"); }
      const vor = await stand(); await p.reload(); await p.waitForTimeout(900); const nach = await stand(); soll(JSON.stringify(vor.simHistorie) === JSON.stringify(nach.simHistorie) && JSON.stringify(vor.fehlerDeck) === JSON.stringify(nach.fehlerDeck) && JSON.stringify(vor.antworten) === JSON.stringify(nach.antworten), "nach dem Neuladen anders"); aus.deck = Object.keys(nach.fehlerDeck).length; delete aus.erwartet;
    }
  } catch (e) { if (process.env.BILD) await b?.contexts()[0]?.pages()[0]?.screenshot({ path: process.env.BILD }); rot.push(e.message.split("\n").slice(0, 3).join(" ").slice(0, 300)); } finally { await b?.close(); d.kill(); }
  console.log(JSON.stringify({ ...aus, rot })); process.exit(rot.length ? 1 : 0);
})();
