#!/usr/bin/env node
/* spiel_pruefung.cjs (V1b): AUFTRAG.md Abschnitt 5, V1 (a). Übungsprüfung 1 bis 3 und eine freie Simulation am gebauten `v2/`:
   starten, gemischte Antworten (Muster, ein Fehler, falsch, leer) in den laufenden Stand legen, neu laden, „Weitermachen“, jede Frage ansehen,
   abgeben, jede aufklappen, offene bewerten, neu laden; Punkte je Frage gegen den Rechenkern.
     node docs/befunde/folge_2026-12/spiel_pruefung.cjs <Bilderordner> [chromium|firefox|webkit] [Prüfungen, z. B. 1,frei]   rc 1 = Abweichung */
"use strict";
const path = require("path"), fs = require("fs"), W = path.resolve(__dirname, "../../..");
const req = (p) => require(path.join(W, p)), { starteDienst, warteAufDienst } = req("tools/sichtpruefung/dienst_start.js");
const pw = require("playwright"); req("tools/kern.js");
const { teilPunkte } = req("neu/src/kern/teilpunkte.ts"), { instanziiere } = req("neu/src/kern/instanz.ts"), { richtigeAntwort } = req("neu/src/kern/antwortform.ts"), { simErgebnis } = req("neu/src/kern/pruefung.ts");
const muster = (f) => (f.typ === "freitext" || f.typ === "erklaeren" ? { text: String(f.musterloesung) } : richtigeAntwort(f)?.wert);
const LS = req("tools/sichtpruefung/schluessel.js"), SL = "fisi_ap1_simlauf", schluessel = typeof LS === "string" ? LS : LS.LS_SCHLUESSEL ?? LS.schluessel ?? Object.values(LS)[0];
const [ordner, browser = "chromium", welche = "1,2,3,frei"] = process.argv.slice(2), PORT = 8774, URL = `http://127.0.0.1:${PORT}/`; fs.mkdirSync(ordner, { recursive: true });
/** Zerstoert Teile der Musterantwort: `alles` = jeden Wert, sonst nur den ersten. */
function kaputt(x, alles, z = { n: 0 }) {
  if (!alles && z.n) return x;
  if (typeof x === "boolean") { z.n++; return !x; }
  if (typeof x === "number") { z.n++; return x === 0 ? 1 : 0; }
  if (typeof x === "string") { z.n++; return "qqq"; }
  if (Array.isArray(x)) return x.map((y) => kaputt(y, alles, z));
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, ["id", "von", "nach", "art"].includes(k) ? y : kaputt(y, alles, z)]));
  return x;
}
const gleich = (a, b) => Math.abs((a ?? 0) - (b ?? 0)) < 1e-6;
(async () => {
  const dienst = starteDienst("spielp", PORT); let schlecht = 0; const b = await (warteAufDienst(URL), pw[browser].launch());
  try {
    for (const breite of [1280, 390]) for (const w of welche.split(",")) {
      const k = await b.newContext({ viewport: { width: breite, height: 850 }, serviceWorkers: "block" }), p = await k.newPage(), fehler = [];
      p.on("pageerror", (e) => fehler.push(e.message)); p.on("console", (m) => { if (m.type() === "error") fehler.push(m.text().slice(0, 200)); });
      const stand = () => p.evaluate((s) => JSON.parse(localStorage.getItem(s) ?? "{}"), schluessel);
      await p.goto(URL + "#sim"); await p.getByRole("button", { name: w === "frei" ? "Prüfung starten" : new RegExp(`^Übungsprüfung ${w}.* starten$`) }).click();
      await p.getByLabel("Restzeit").waitFor(); await p.waitForTimeout(400);
      const lauf = await p.evaluate((s) => JSON.parse(sessionStorage.getItem(s)), SL); const fragen = lauf.fragen.map((f) => instanziiere(f));
      lauf.antworten = {}; fragen.forEach((f, i) => { const m = muster(f); if (i % 4 < 3 && m !== undefined && m !== null) lauf.antworten[i] = i % 4 ? kaputt(m, i % 4 === 2) : m; });
      const soll = fragen.map((f, i) => { try { return teilPunkte(f, lauf.antworten[i]); } catch (e) { return `Wurf ${f.id}`; } });
      /* vor dem Neuladen: Die Seite schreibt ihren Stand beim Verlassen nicht mehr, darum setzt ein Startskript ihn einmal ein. */
      await p.evaluate(([s, l]) => sessionStorage.setItem(s, l), [SL, JSON.stringify(lauf)]); await p.reload(); await p.getByRole("button", { name: "Weitermachen" }).click();
      await p.getByLabel("Restzeit").waitFor(); const quer = [];
      for (let i = 0; i < fragen.length; i++) {
        await p.locator(`section[aria-label="Frage ${i + 1} von ${fragen.length}"]`).waitFor({ timeout: 5000 }).catch(() => fehler.push(`Frage ${i + 1} nicht erreicht`));
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) quer.push(fragen[i].id);
        if (i < fragen.length - 1) await p.getByRole("button", { name: "Weiter →" }).click({ timeout: 5000 }).catch((e) => fehler.push("Weiter: " + e.message.slice(0, 80)));
      }
      const vorher = await p.evaluate((s) => JSON.parse(sessionStorage.getItem(s)).antworten, SL), veraendert = fragen.filter((f, i) => !gleich(typeof soll[i] === "number" ? soll[i] : 0, teilPunkte(f, vorher[i]))).map((f) => f.id);
      await p.getByRole("button", { name: "Abgeben", exact: true }).click(); await p.getByRole("button", { name: "Jetzt abgeben" }).click();
      const koepfe = p.locator('[data-slot="accordion-trigger"]'); await koepfe.first().waitFor(); await p.waitForTimeout(500);
      const s1 = await stand(), ab = [], tasten = {}; const zahlSoll = soll.map((x) => (typeof x === "number" ? x : 0));
      const zeigt = (t) => (/teilweise \((\d+) %\)/.exec(t)?.[1] ?? (/richtig\s*$|richtig(?!e)/.test(t.replace(/^.*\n/s, (z) => z)) && !/teilweise|falsch|nicht beantwortet|offen –/.test(t) ? 100 : /offen –/.test(t) ? null : 0));
      const texte = await koepfe.allInnerTexts(), anders = fragen.flatMap((f, i) => { const z = zeigt(texte[i]); return z === null || Number(z) === Math.round(zahlSoll[i] * 100) ? [] : [`${f.id} App ${z} Kern ${zahlSoll[i]} „${texte[i].slice(-60)}“`]; });
      const kern1 = simErgebnis(lauf.fragen, zahlSoll, lauf.punkte).prozent; if (!gleich(kern1, s1.simHistorie?.at(-1)?.prozent)) anders.push(`Prozent App ${s1.simHistorie?.at(-1)?.prozent} Kern ${kern1}`);
      await p.screenshot({ path: path.join(ordner, `${browser}_${w}_${breite}_auswertung.png`) });
      const koepfeZahl = await koepfe.count();
      for (let i = 0; i < koepfeZahl; i++) {
        await koepfe.nth(i).click(); await p.waitForTimeout(250);
        const inhalt = p.locator('[data-slot="accordion-content"][data-state="open"]').first();
        const m = await inhalt.evaluate((e) => ({ h: e.offsetHeight, s: Math.max(e.scrollHeight, e.firstElementChild.scrollHeight) })); if (m.h + 1 < m.s) ab.push(i + 1);
        for (const n of (await inhalt.locator("button:enabled").allInnerTexts()).map((t) => t.trim().slice(0, 40)).filter(Boolean)) tasten[n] = (tasten[n] ?? 0) + 1;
        for (const n of [/^Teilweise/, /: trifft zu$/, /^(Sonst trifft nichts zu|Nichts davon trifft zu)/, /^Bewertung abschließen/]) { const t = inhalt.getByRole("button", { name: n }).first(); if (await t.count() && await t.isEnabled()) { await t.click(); await p.waitForTimeout(80); } }
        if (i === 0) await p.screenshot({ path: path.join(ordner, `${browser}_${w}_${breite}_offen.png`) });
        await koepfe.nth(i).click();
      }
      await p.waitForTimeout(400); const s2 = await stand(), offen = await p.getByText(/^offen – /).count(), h2 = s2.simHistorie?.at(-1);
      await p.reload(); await p.waitForTimeout(800); const s3 = await stand();
      const nachladen = JSON.stringify(s3.simHistorie) === JSON.stringify(s2.simHistorie) && JSON.stringify(s3.letztePruefung) === JSON.stringify(s2.letztePruefung);
      const l2 = s2.letztePruefung, teil2 = fragen.map((f, i) => l2.selbst?.[i] ?? teilPunkte(f, l2.antworten[i])), kern2 = simErgebnis(lauf.fragen, teil2, lauf.punkte).prozent;
      if (!gleich(kern2, h2?.prozent)) anders.push(`nach dem Bewerten: Prozent App ${h2?.prozent} Kern ${kern2}`);
      const erg = { voll: zahlSoll.filter((x) => x === 1).length, halb: zahlSoll.filter((x) => x > 0 && x < 1).length, musterNichtVoll: fragen.filter((f, i) => i % 4 === 0 && zahlSoll[i] < 1).map((f) => f.id), wurf: soll.filter((x) => typeof x === "string"), pruefung: w, breite, fragen: fragen.length, koepfe: koepfeZahl, anders, veraendert, abgeschnitten: ab, quer, eintraege: s2.simHistorie?.length, prozent1: s1.simHistorie?.at(-1)?.prozent, prozent2: h2?.prozent, nochOffen: offen, nachladen, fehler: [...new Set(fehler)].slice(0, 5) };
      if (anders.length || veraendert.length || ab.length || quer.length || fehler.length || !nachladen || s2.simHistorie?.length !== 1 || offen) schlecht++;
      console.log(JSON.stringify(erg)); if (breite === 1280 && w === welche.split(",")[0]) console.log(JSON.stringify(tasten));
      await k.close();
    }
  } finally { await b.close(); dienst.kill(); }
  process.exit(schlecht ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
