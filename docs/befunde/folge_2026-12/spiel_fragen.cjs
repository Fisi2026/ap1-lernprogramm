#!/usr/bin/env node
/* spiel_fragen.cjs (V1bb): AUFTRAG.md Abschnitt 4, Stufe 11. Jede Frage aus d3/<paket>.json mit richtiger, halber und falscher Antwort WIRKLICH
   bedienen (1280 px Maus, 390 px nur Tastatur): beim Ueben („Markierte üben“), in der Simulation und im Fehler-Deck.
     node docs/befunde/folge_2026-12/spiel_fragen.cjs <Wurzel mit gebautem v2/> <Bilderordner> <ueben|sim|deck> <1280|390> [Paket V1] [Muster der IDs]
   Eingetragen wird, was in d3 steht, sonst die Musterantwort oder eine zerstoerte. Erwartet wird, was der Rechenkern zur GELESENEN Eingabe sagt. rc 1 = Abweichung. */
"use strict";
const path = require("path"), fs = require("fs"), os = require("os"), { spawn } = require("child_process"), { chromium } = require("playwright");
const [wurzel, ordner] = process.argv.slice(2, 4).map((x) => path.resolve(x)), [weg, br, paket = "V1", nur, laeufe = "0,1,2"] = process.argv.slice(4), breite = Number(br), taste = breite === 390;
const W = path.resolve(__dirname, "../../.."), req = (p) => require(path.join(W, p)); fs.mkdirSync(ordner, { recursive: true }); req("tools/kern.js");
const { laden } = req("tools/pool_laden.js"), { fallTeile } = req("neu/src/kern/pruefung.ts"), { teilPunkte } = req("neu/src/kern/teilpunkte.ts"), { instanziiere } = req("neu/src/kern/instanz.ts"), { richtigeAntwort } = req("neu/src/kern/antwortform.ts"), { simErgebnis } = req("neu/src/kern/pruefung.ts"), { grade } = req("neu/src/kern/bewertung.ts"), { STAND_VERSION } = req("neu/src/kern/stand.ts");
const LS = req("tools/sichtpruefung/schluessel.js").LS_SCHLUESSEL, SL = "fisi_ap1_simlauf", D3 = JSON.parse(fs.readFileSync(path.join(W, `docs/befunde/pruefung_2026-12/d3/${paket}.json`), "utf8"));
const { fragen, faelle } = laden(), alle = new Map([...fragen, ...faelle.flatMap((f) => fallTeile(f))].map((f) => [f.id, f]));
const appId = (id) => id.replace(/^(FALL-\d+)([a-z])$/, (_, a, b) => `${a}-t${b.charCodeAt(0) - 97}`), IDS = Object.keys(D3).filter((i) => !nur || new RegExp(nur).test(i));
const OFFEN = new Set(["freitext", "erklaeren"]), ARTEN = ["richtig", "halb", "falsch"], PORT = 8900 + ["ueben", "sim", "deck"].indexOf(weg) * 2 + (taste ? 1 : 0) + (weg === "sim" ? 10 + (process.pid % 900) * 2 : 0);
function kaputt(x, alles, z = { n: 0 }) {
  if (!alles && z.n) return x; if (typeof x === "boolean") { z.n++; return !x; } if (typeof x === "number") { z.n++; return x === 0 ? 1 : 0; } if (typeof x === "string") { z.n++; return "qqq"; }
  if (Array.isArray(x)) return x.map((y) => kaputt(y, alles, z)); return x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, kaputt(y, alles, z)])) : x;
}
/** Eine gezogene Fassung ohne Varianten: noch einmal gezogen, waere es eine andere Aufgabe (M04-538). */
const fest = (f) => { const { variablen: _v, varianten: _w, ...rest } = f; return rest; };
/** Die Fassung, die auf der Karte steht. */
async function gestellt(p, roh) { const t = (await p.locator("main").innerText()).replace(/\s+/g, " "); for (let i = 0; i < 200; i++) { const f = instanziiere(roh, i); if (!(roh.variablen || roh.varianten) || t.includes(f.frage.replace(/\s+/g, " ").slice(0, 400))) return fest(f); } throw new Error("gestellte Fassung nicht erkannt"); }
/** Eingabe je Art: beste richtige, erste halbe, schwaechste falsche aus d3, sonst aus der Musterantwort. */
function eingabe(id, f, art) {
  const v = (D3[id].antworten ?? []).filter((a) => a.art === art).sort((a, b) => (art === "falsch" ? a.punkte - b.punkte : art === "richtig" ? b.punkte - a.punkte : 0))[0]; if (v) return v.a;
  const m = richtigeAntwort(f)?.wert; return art === "richtig" ? m : f.typ === "code" ? { werte: art === "halb" ? m.werte.split("\n").slice(0, 3).join("\n") : "qqq" } : f.typ === "mehrfach" ? (art === "halb" ? m.slice(1) : f.optionen.map((_, i) => i).filter((i) => !m.includes(i))) : kaputt(m, art === "falsch");
}
async function druecke(p, l) { if (taste) { await l.focus({ timeout: 5000 }); if (!(await l.evaluate((e) => e === document.activeElement))) throw new Error("nicht fokussierbar"); await p.keyboard.press("Space"); } else await l.click({ timeout: 5000 }); }
async function schreibe(p, l, t) { if (taste) { await l.focus({ timeout: 5000 }); await p.keyboard.press("Control+A"); for (const [i, z] of String(t).split("\n").entries()) { if (i) await p.keyboard.press("Enter"); await p.keyboard.type(z); } } else await l.fill(String(t), { timeout: 5000 }); }
async function waehle(p, l, text) {
  const opt = (await l.locator("option").allTextContents()).indexOf(text); if (opt < 0) throw new Error("Option fehlt: " + text);
  if (!taste) return void await l.selectOption({ index: opt }); await l.focus(); for (let i = 0; i < 30 && (await l.evaluate((e) => e.selectedIndex)) !== opt; i++) await p.keyboard.press((await l.evaluate((e) => e.selectedIndex)) < opt ? "ArrowDown" : "ArrowUp");
  if ((await l.evaluate((e) => e.selectedIndex)) !== opt) throw new Error("Auswahl per Taste geht nicht");
}
/** Abruf-Übung: Die Optionen stehen beim Üben erst nach diesem Knopf da. */
async function aufdecken(p) { const k = p.getByRole("button", { name: /Optionen zeigen$/ }); if (await k.count()) await druecke(p, k); }
async function trageEin(p, f, a) {
  const m = p.locator("main"), radio = (w, text) => w.getByRole("radio", { name: text, exact: true });
  if (f.punkteliste?.nennungen) { for (let i = 0; i < a.length; i++) if (a[i]) await schreibe(p, m.getByLabel(`Nennung ${i + 1}`, { exact: true }), a[i]); return; }
  if (OFFEN.has(f.typ)) return schreibe(p, m.getByLabel("Deine Antwort", { exact: true }), a);
  if (f.typ === "code") return schreibe(p, m.locator("textarea").first(), a.werte);
  if (f.typ === "mc" || f.typ === "bild") return druecke(p, radio(m, f.optionen[a]));
  if (f.typ === "fehlersuche") return druecke(p, m.getByRole("radio").nth(a));
  if (f.typ === "szenario2") { for (const [n, k, s] of [["Schritt 1", "schritt1", a.s1], ["Schritt 2", "schritt2", a.s2]]) await druecke(p, radio(m.getByRole("radiogroup", { name: n }), f[k].optionen[s])); return; }
  if (f.typ === "mehrfach") { for (const i of a) await druecke(p, m.getByRole("checkbox", { name: f.optionen[i], exact: true })); return; }
  if (!Array.isArray(a) || !["dropdown", "lueckentext", "konsole", "rechenassistent"].includes(f.typ)) throw new Error("Typ ohne Treiber: " + f.typ);
  for (let i = 0; i < a.length; i++) {
    if (f.typ === "dropdown") await waehle(p, m.getByLabel(`Lücke ${i + 1}`, { exact: true }), f.luecken[i].optionen[a[i]]);
    else if (f.typ === "lueckentext") await schreibe(p, m.getByLabel(`Lücke ${i + 1} von ${f.luecken.length}`), a[i]);
    else if (f.typ === "konsole") await schreibe(p, m.getByLabel(new RegExp(`^Befehl ${i + 1}:`)), a[i]);
    else if (f.typ === "rechenassistent") await schreibe(p, m.getByLabel(new RegExp(`^Schritt ${i + 1}:`)), a[i]);
  }
}
const quer = (p) => p.evaluate(() => { const r = document.querySelector("main").getBoundingClientRect(); return document.documentElement.scrollWidth > innerWidth + 1 || [...document.querySelectorAll("main button, main input, main select, main textarea")].some((e) => { const q = e.getBoundingClientRect(); return q.width > 0 && !e.closest("[data-slot=table-container]") && (q.right > r.right + 1 || q.left < r.left - 1); }); });
/** Bewertet wird immer mit der Tastatur: Ein Mausklick wartet in der langen Auswertung Sekunden auf Stillstand (App selbst: 0,2 s je Klick). */
async function perTaste(p, l) { await l.focus({ timeout: 5000 }); await p.keyboard.press("Space"); await p.waitForTimeout(30); }
/** Entscheidet die offenen Punkte: richtig = alle, falsch = keinen, halb = den ersten. */
async function bewerte(p, w, art, druecke = perTaste) {
  for (let i = 0; i < 12; i++) {
    /* CSS statt getByRole: Die Namenssuche ueber 36 aufklappbare Aufgaben kostete Sekunden je Klick. */
    const ja = w.locator('button[aria-label$=": trifft zu"]'), n = await ja.count(), knopf = (r) => w.locator("button", { hasText: r }), fertig = knopf(/^Bewertung abschließen/);
    const rest = knopf(/^(Sonst trifft nichts zu|Nichts davon trifft zu)/), grob = knopf(art === "richtig" ? /^Wusste ich(?! nicht)/ : art === "halb" ? /^Teilweise/ : /^Wusste ich nicht/);
    if (i < n && (art === "richtig" || (art === "halb" && i === 0))) { await druecke(p, ja.nth(i)); continue; }
    if (await rest.count() && await rest.first().isEnabled()) { await druecke(p, rest.first()); await p.waitForTimeout(60); }
    if (await fertig.count() && await fertig.first().isEnabled()) { await druecke(p, fertig.first()); return "Punkte"; }
    if (await grob.count()) { await druecke(p, grob.first()); return "Stufe"; }
    return "ohne";
  }
}
async function seite(b, stand, hash) {
  const k = await b.newContext({ viewport: { width: breite, height: 850 }, serviceWorkers: "block" }), p = await k.newPage(), fehler = []; p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => fehler.push(e.message.slice(0, 150))); p.on("console", (m) => { if (m.type() === "error") fehler.push(m.text().slice(0, 150)); });
  const text = JSON.stringify({ version: STAND_VERSION, uebenAP: "beide", ...stand });   /* fehlende Felder ergaenzt die App */
  await k.addInitScript(([s, t]) => { if (!sessionStorage.getItem("gesetzt")) { sessionStorage.setItem("gesetzt", "1"); localStorage.setItem(s, t); } }, [LS, text]);
  await p.goto(`http://127.0.0.1:${PORT}/#${hash}`); return { k, p, fehler, stand: () => p.evaluate((s) => JSON.parse(localStorage.getItem(s) ?? "{}"), LS) };
}
async function ueben(b, id, art) {
  const aid = appId(id), s = await seite(b, { markiert: { [aid]: true } }, "markiert"), { p } = s, m = p.locator("main"), aus = { id, art };
  try {
    await druecke(p, p.getByRole("button", { name: /^Markierte üben/ })); await m.getByText(aid, { exact: true }).first().waitFor(); const f = await gestellt(p, alle.get(aid)), a = eingabe(id, f, art); await aufdecken(p); await trageEin(p, f, a);
    if (await quer(p)) aus.fehler = "ragt über den Rand"; await druecke(p, m.getByRole("button", { name: /^(Lösung|Antwort) prüfen$/ })); await p.waitForTimeout(150);
    const auto = !OFFEN.has(f.typ) && f.typ !== "code"; let soll;
    if (auto) soll = grade(f, a) === true; else { aus.bewertet = await bewerte(p, m, art); soll = art === "richtig"; if (f.typ === "code") { const t = teilPunkte(f, a); soll = t === 1 || (art === "richtig"); } }
    await p.waitForTimeout(250); if (await quer(p)) aus.fehler = "ragt nach dem Prüfen über den Rand"; await p.screenshot({ path: path.join(ordner, `ueben_${id}_${art}_${breite}.png`) });
    const st = await s.stand(), fall = aid.startsWith("FALL"), gebucht = fall ? st.fallTeile?.[aid] !== undefined : (st.antworten?.length ?? 0) === 1, ist = fall ? st.fallTeile?.[aid] === 1 : st.antworten?.[0]?.richtig === true;
    const text = await m.innerText(); aus.ist = gebucht ? ist : "nicht gebucht"; aus.soll = soll; if (!gebucht || ist !== soll) aus.fehler = `gebucht ${aus.ist}, soll ${soll}`;
    /* „Teilweise“ kommt mit Absicht nicht ins Deck (keinFehlerDeck). */
    if (!fall && gebucht && !ist && !(aid in (st.fehlerDeck ?? {})) && !(art === "halb" && aus.bewertet)) aus.fehler = "falsch, aber nicht im Fehler-Deck";
    if (auto && !/Musterlösung|Erklärung|Lösung/.test(text)) aus.fehler = "keine Lösung zu sehen"; const w = p.getByRole("button", { name: /^(Weiter|Nächste|Fertig|Runde|Zum Ergebnis)/ }).last(); if (!(await w.isEnabled().catch(() => false))) aus.fehler ??= "Weiter gesperrt";
  } catch (e) { aus.fehler = String(e.message).split("\n")[0].slice(0, 200); await p.screenshot({ path: path.join(ordner, `FEHLER_${id}_${art}_${breite}.png`) }).catch(() => {}); }
  if (s.fehler.length) aus.fehler = (aus.fehler ?? "") + " KONSOLE " + s.fehler[0]; await s.k.close(); return aus;
}
/** Eine Simulation, deren Fragen durch die Paketfragen ersetzt sind; `versatz` dreht die Arten, drei Laeufe decken alles ab. */
async function sim(b, versatz) {
  const s = await seite(b, {}, "sim"), { p } = s, m = p.locator("main"), aus = [], karten = IDS.map((i) => fest(instanziiere(alle.get(appId(i)))));
  try {
    await p.getByRole("button", { name: "Prüfung starten" }).click(); await p.getByLabel("Restzeit").waitFor(); await p.waitForTimeout(300); const lauf = await p.evaluate((x) => JSON.parse(sessionStorage.getItem(x)), SL);
    Object.assign(lauf, { fragen: karten, antworten: {}, markiert: {}, idx: 0, punkte: karten.map((_, i) => (i < karten.length - 1 ? 2 : 100 - 2 * (karten.length - 1))) }); delete lauf.zeit;
    await p.evaluate(([x, l]) => sessionStorage.setItem(x, l), [SL, JSON.stringify(lauf)]); await p.reload(); await p.getByRole("button", { name: "Weitermachen" }).click(); await p.getByLabel("Restzeit").waitFor();
    for (let i = 0; i < karten.length; i++) {
      const art = ARTEN[(i + versatz) % 3], f = instanziiere(karten[i]), z = { id: IDS[i], art }; aus.push(z); if (process.env.SPUR) console.error(Date.now() % 1e6, 'Frage', i); await m.locator(`section[aria-label="Frage ${i + 1} von ${karten.length}"]`).waitFor();
      const t0 = Date.now(); try { await trageEin(p, f, eingabe(IDS[i], f, art)); z.ms = Date.now() - t0; if (await quer(p)) z.fehler = "ragt über den Rand"; } catch (e) { z.fehler = "Eingabe: " + e.message.split("\n")[0].slice(0, 160); }
      if (i < karten.length - 1) await druecke(p, p.getByRole("button", { name: "Weiter →" }));
    }
    const ant = await p.evaluate((x) => JSON.parse(sessionStorage.getItem(x)).antworten, SL), soll = karten.map((f, i) => teilPunkte(instanziiere(f), ant[i]) ?? 0);
    await druecke(p, p.getByRole("button", { name: "Abgeben", exact: true })); await druecke(p, p.getByRole("button", { name: "Jetzt abgeben" }));
    const koepfe = p.locator('[data-slot="accordion-trigger"]'); await koepfe.first().waitFor(); await p.waitForTimeout(400); const texte = await koepfe.allInnerTexts(), st = await s.stand();
    for (const [i, z] of aus.entries()) {
      const t = texte[i], zeigt = /teilweise \((\d+) %\)/.exec(t)?.[1] ?? (/offen –/.test(t) ? null : /nicht beantwortet|falsch/.test(t) ? 0 : 100); z.punkte = soll[i]; z.app = zeigt;
      if (ant[i] === undefined) z.fehler ??= "keine Antwort gespeichert"; if (zeigt !== null && Number(zeigt) !== Math.round(soll[i] * 100)) z.fehler ??= `App ${zeigt} %, Kern ${soll[i]}`;
      if (z.art === "richtig" && !OFFEN.has(karten[i].typ) && soll[i] !== 1) z.fehler ??= `richtige Antwort nur ${soll[i]}`; if (z.art === "falsch" && soll[i] === 1) z.fehler ??= "falsche Antwort voll";
      const deck = karten[i].id in (st.fehlerDeck ?? {}); if (zeigt === 0 && !OFFEN.has(karten[i].typ) && !karten[i].id.startsWith("FALL") && !deck) z.fehler ??= "nicht im Fehler-Deck";
    }
    for (let i = 0; i < karten.length; i++) { if (process.env.SPUR) console.error(Date.now() % 1e6, 'auf', i); await koepfe.nth(i).click(); await p.waitForTimeout(220); const inh = p.locator('[data-slot="accordion-content"][data-state="open"]').first(), h = await inh.evaluate((e) => [e.offsetHeight, e.scrollHeight]); if (h[0] + 1 < h[1]) aus[i].fehler ??= "abgeschnitten"; if (OFFEN.has(karten[i].typ) || karten[i].typ === "code") { const t0 = Date.now(); aus[i].bewertet = await bewerte(p, inh, aus[i].art); aus[i].msB = Date.now() - t0; } await koepfe.nth(i).click(); }
    await p.waitForTimeout(300); const s2 = await s.stand(), l2 = s2.letztePruefung, h2 = s2.simHistorie?.at(-1), kern = simErgebnis(karten, karten.map((f, i) => l2.selbst?.[i] ?? teilPunkte(instanziiere(f), l2.antworten[i])), lauf.punkte).prozent;
    if (process.env.SPUR) fs.writeFileSync(path.join(ordner, `sim_${versatz}_${breite}_stand.json`), JSON.stringify({ texte, ant, soll, l2 }, null, 1)); const g = { id: "GESAMT", art: `Lauf ${versatz}`, prozent: h2?.prozent, kern, offen: await p.getByText(/^offen – /).count() }; if (Math.abs(kern - h2?.prozent) > 1e-6 || g.offen || s2.simHistorie.length !== 1 || h2.vorlaeufig === true) g.fehler = "Ergebnis weicht ab oder bleibt vorläufig"; aus.push(g);
    await p.screenshot({ path: path.join(ordner, `sim_${versatz}_${breite}.png`) });
  } catch (e) { aus.push({ id: "ABBRUCH", art: `Lauf ${versatz}`, fehler: e.message.split("\n")[0].slice(0, 250) }); await p.screenshot({ path: path.join(ordner, `ABBRUCH_sim_${versatz}_${breite}.png`) }); }
  if (s.fehler.length) aus.push({ id: "KONSOLE", fehler: s.fehler[0] }); await s.k.close(); return aus;
}
/** Fehler-Deck: Die Frage liegt faellig darin, die Liste nennt sie, die Wiederholung startet. Gestellt wird mit Absicht meist eine andere Frage zum
    selben Wissenspunkt; richtig beantwortet bringt sie der Frage eine Gutschrift. */
async function deck(b, id) {
  const s = await seite(b, { fehlerDeck: { [id]: { streak: 0, due: 1 } } }, "fd"), { p } = s, m = p.locator("main"), aus = { id, art: "deck" };
  try {
    await m.getByText(id, { exact: true }).first().waitFor(); await druecke(p, m.locator("button", { hasText: /^Wiederholen/ }).first());
    const pruefen = m.getByRole("button", { name: /^(Lösung|Antwort) prüfen$/ }); await p.getByRole("button", { name: /(prüfen|Optionen zeigen)$/ }).first().waitFor(); aus.gestellt = /\b(M\d\d-\d+)\b/.exec(await m.innerText())?.[1];
    const f = await gestellt(p, alle.get(aus.gestellt)), offen = OFFEN.has(f.typ) || f.typ === "code", a = OFFEN.has(f.typ) ? (f.punkteliste?.nennungen ? ["Antwort"] : "Antwort") : richtigeAntwort(f)?.wert;
    let geht = a !== undefined; await aufdecken(p); if (geht) try { await trageEin(p, f, a); } catch (e) { if (!/ohne Treiber/.test(e.message)) throw e; geht = false; }
    if (!geht) { await druecke(p, m.getByRole("button", { name: "Aufgeben", exact: true })); aus.weg = "aufgegeben"; } else { await druecke(p, pruefen); await p.waitForTimeout(150); aus.weg = offen ? await bewerte(p, m, "falsch") : "richtig"; }
    await p.waitForTimeout(250); const st = await s.stand(), e = st.fehlerDeck?.[id]; aus.richtigGebucht = st.antworten?.[0]?.richtig; aus.danach = e ? { streak: e.streak, gut: e.gut ?? 0, spaeter: e.due > Date.now() } : "heraus";
    if (aus.weg === "richtig" && (aus.richtigGebucht !== true || (e && !aus.danach.spaeter))) aus.fehler = "richtig, aber nicht so gebucht"; if (aus.weg !== "richtig" && !e) aus.fehler = "falsch, aber aus dem Deck";
  } catch (e) { aus.fehler = e.message.split("\n")[0].slice(0, 200); await p.screenshot({ path: path.join(ordner, `FEHLER_deck_${id}_${breite}.png`) }); }
  if (s.fehler.length) aus.fehler = (aus.fehler ?? "") + " KONSOLE " + s.fehler[0]; await s.k.close(); return aus;
}
(async () => {
  const z = path.join(os.tmpdir(), `spielf_${PORT}_${process.pid}.zeiger`); fs.writeFileSync(z, path.join(wurzel, "v2")); const d = spawn("python3", [path.join(W, "tools/sichtpruefung/dienst.py"), z, String(PORT)], { stdio: "ignore" }); let b; const erg = [];
  try {
    for (let i = 0; ; i++) { try { if ((await fetch(`http://127.0.0.1:${PORT}/`)).ok) break; } catch { if (i > 50) throw new Error("Dienst fehlt"); await new Promise((r) => setTimeout(r, 100)); } }
    b = await chromium.launch(); const auf = weg === "ueben" ? IDS.flatMap((i) => ARTEN.map((a) => () => ueben(b, i, a))) : weg === "sim" ? laeufe.split(",").map(Number).map((v) => () => sim(b, v)) : IDS.filter((i) => !i.startsWith("FALL")).map((i) => () => deck(b, i));
    let n = 0; await Promise.all(Array.from({ length: weg === "sim" ? 3 : 4 }, async () => { while (n < auf.length) { const t = Date.now(), r = await auf[n++](); erg.push(r); if (process.env.SPUR) console.error((Date.now() - t) / 1000, JSON.stringify(r).slice(0, 900)); } }));
  } finally { await b?.close(); d.kill(); }
  const l = erg.flat(); fs.writeFileSync(path.join(ordner, `${weg}${weg === "sim" ? laeufe.replace(/,/g, "") + (nur ? "_" + nur.length : "") : ""}_${breite}.json`), JSON.stringify(l, null, 1)); const rot = l.filter((e) => e.fehler); rot.forEach((e) => console.log(JSON.stringify(e)));
  console.log(`${weg}@${breite}: ${l.length} Zeilen, ${rot.length} mit Abweichung`); process.exitCode = rot.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(2); });
