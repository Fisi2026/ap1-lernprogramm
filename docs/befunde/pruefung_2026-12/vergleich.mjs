#!/usr/bin/env node
/* vergleich.mjs (GV1, 23.12.2026): Rechnet der Kern nach einem Umbau noch genau dasselbe? Zehntausende Eingaben mit festem Startwert.
     node vergleich.mjs aufzeichnen        vor jedem CK-Paket, nach hoch.sh: Pruefsumme je Gruppe nach vergleich.json (Code und Fragen vom Commit HEAD)
     node vergleich.mjs vergleichen        nach dem Umbau: Arbeitsbaum gegen vergleich.json; rc 1 = Abweichung
     node vergleich.mjs gegen [<commit>]   dasselbe Zeile fuer Zeile gegen den Code eines Commits (ohne Angabe: der aufgezeichnete); zeigt die Eingaben
     node vergleich.mjs --probe            zwei Laeufe gleich, jede Gruppe gefuellt, eingebaute Fehler fallen auf
   Die Fragen stammen immer aus dem aufgezeichneten Commit, damit fremde Pool-Aenderungen nicht stoeren; Uhr, Zufall und Zeitzone stehen fest.
   Eine Abweichung ist ein Fehler im Umbau. Die Aufzeichnung wird nie angepasst, nur vor dem naechsten Paket neu gezogen (AUFTRAG.md Abschnitt 11). */
import { createHash } from "node:crypto";
import { execFile, execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

process.env.TZ = "Europe/Berlin";
const HIER = path.dirname(fileURLToPath(import.meta.url)), W = path.resolve(HIER, "../../.."), DATEI = path.join(HIER, "vergleich.json");
const JETZT = Date.UTC(2026, 11, 23, 9), TAG = 86400000;
const git = (...a) => execFileSync("git", ["-C", W, ...a], { maxBuffer: 1 << 28 }).toString().trim();
const ablage = mkdtempSync(path.join(tmpdir(), "vergleich-"));
process.on("exit", () => rmSync(ablage, { recursive: true, force: true }));

/** Ein Ordner aus einem Commit, ausserhalb des Arbeitsbaums. */
function auspacken(commit, ...pfade) {
  const ziel = path.join(ablage, commit.slice(0, 10) + "-" + pfade.join("-").replace(/\W/g, "_"));
  if (existsSync(ziel)) return ziel;
  try { git("cat-file", "-e", commit + "^{tree}"); } catch { git("fetch", "-q", "--depth=1", "origin", commit); }   // flacher Klon: alter Stand fehlt
  mkdirSync(ziel, { recursive: true });
  execFileSync("tar", ["-xf", "-", "-C", ziel], { input: execFileSync("git", ["-C", W, "archive", commit, ...pfade], { maxBuffer: 1 << 29 }) });
  return ziel;
}
/** Quelltext eines Commits, lauffaehig: `neu/src` und `kurz` aus dem Commit, Pakete aus dem Arbeitsbaum. */
function codeVon(commit) {
  const ziel = auspacken(commit, "neu", "kurz");
  if (!existsSync(path.join(ziel, "neu/node_modules"))) symlinkSync(path.join(W, "neu/node_modules"), path.join(ziel, "neu/node_modules"));
  return ziel;
}

const mb = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** JSON mit allem, was JSON verschluckt; Reihenfolge der Schluessel zaehlt mit. */
const alsText = (x) => JSON.stringify(x, (_k, v) => (v === undefined ? "«undefined»" : typeof v === "number" && !Number.isFinite(v) ? `«${v}»` : Object.is(v, -0) ? "«-0»"
  : v instanceof Set ? { menge: [...v] } : v instanceof Map ? { karte: [...v] } : typeof v === "function" ? "«Funktion»" : v)) ?? "«undefined»";

/* ------------------------------------------------------------------ Eingaben */
const TEXTE = (s) => { const w = s.split(/\s+/); return [s, s.toLowerCase(), s.toUpperCase(), ` ${s} .`, s + "!", s.slice(1), s.slice(0, -1), w.slice(0, Math.ceil(w.length / 2)).join(" "), w.toReversed().join(" "),
  s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss"), s.replace(/\./g, ""), s.replace(/,/g, "."), s.replace(/\s/g, "\u00a0"), "nicht " + s, s + " €", "= " + s, "-" + s]; };
const KAPUTT = [undefined, null, "", " ", 0, -1, 99, NaN, true, "x", [], {}, [null], [[]], { 0: null }, { werte: null }, { werte: [] }, { werte: "x" }, { werte: { zeilen: 5, ergebnis: null, knoten: "x", felder: [] } }, { text: 5 }, { text: "", selbst: null }];
/** Knapp daneben: dort entscheiden Toleranz und Rundung. */
const KNAPP = [0.01, 0.011, 0.05, 0.051, -0.01, -0.05, -0.06, 0.5, 1];
const knapp = (t) => { const m = /^(-?[\d.]+(?:,\d+)?)(\D*)$/.exec(t); if (!m) return []; const n = Number(m[1].replace(/\./g, "").replace(",", ".")); return KNAPP.map((d) => String(Number((n + d).toFixed(4))).replace(".", ",") + m[2]); };
/** Aus der richtigen Antwort: je Stelle einmal verfaelscht, geleert, anders geschrieben. */
function varianten(a, rng, tiefe = 0) {
  if (typeof a === "string") { const l = [...knapp(a), ...TEXTE(a)]; return tiefe ? l.filter(() => rng() < 0.35) : l; }
  if (typeof a === "number") return [a + 1, a - 1, String(a), null, ...(Number.isInteger(a) && a < 40 ? [] : KNAPP.slice(0, 6).map((d) => a + d))];
  if (typeof a === "boolean") return [!a, null];
  if (Array.isArray(a)) {
    const aus = [a.slice(1), a.slice(0, -1), a.toReversed(), [...a.slice(1), a[0]], [...a, a[0]], [...a, 99], a.map(() => null)];
    a.forEach((x, i) => varianten(x, rng, tiefe + 1).slice(0, tiefe ? 3 : 8).forEach((v) => aus.push(a.with(i, v))));
    return aus;
  }
  if (a && typeof a === "object") {
    const aus = [];
    for (const k of Object.keys(a)) {
      const ohne = { ...a }; delete ohne[k]; aus.push(ohne);
      varianten(a[k], rng, tiefe + 1).slice(0, 12).forEach((v) => aus.push({ ...a, [k]: v }));
    }
    return aus;
  }
  return [];
}
const auswahl = (l, n, rng) => (l.length <= n ? l : l.map((x) => [rng(), x]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]));

/* ------------------------------------------------------------------ Gruppen */
/** Rechnet alle Gruppen mit dem Code unter `quelle` und den Fragen unter `pool`: Map Gruppe -> Zeilen. */
async function rechne(quelle, pool) {
  const neu = path.join(quelle, "neu"), vite = await import(pathToFileURL(createRequire(path.join(W, "neu/package.json")).resolve("vite")).href);
  const server = await vite.createServer({
    root: neu, configFile: false, logLevel: "error", appType: "custom", cacheDir: path.join(ablage, "cache"), define: { __APP_VERSION__: '"0.0.0"' },
    resolve: { alias: { "@pool": path.join(pool, "pool"), "@": path.join(neu, "src") } }, optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null, fs: { strict: false } },
  });
  const M = (n) => server.ssrLoadModule(`/src/${n}.ts`), K = (n) => M("kern/" + n), echtJetzt = Date.now, echtZufall = Math.random, echtFehler = console.error;
  const gruppen = new Map();
  let zeilen = [], rng = mb(1);
  /** Startet eine Gruppe mit eigenem Zufall: Eine Aenderung in einer Gruppe verschiebt die anderen nicht. */
  const gruppe = async (name, tun) => {
    gruppen.set(name, (zeilen = [])); const t0 = performance.now();
    rng = mb([...name].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7));
    Math.random = mb(4711); Date.now = () => JETZT; console.error = (...a) => zeilen.push("FEHLERMELDUNG " + alsText(a.map((x) => (x instanceof Error ? x.message : x))));
    try { await tun(); } finally { Math.random = echtZufall; Date.now = echtJetzt; console.error = echtFehler; }
    if (process.env.ZEITEN) console.error(`${((performance.now() - t0) / 1000).toFixed(1)} s, ${zeilen.length} Zeilen: ${name}`);
  };
  /** Ein Aufruf: Eingabe, Ergebnis oder Wurf, und ob der Aufruf seine Eingabe veraendert hat. */
  const ruf = (name, fn, ...arg) => {
    const vorher = alsText(arg);
    let r;
    try { r = alsText(fn(...arg)); } catch (e) { r = "WURF " + (e instanceof Error ? e.message : String(e)); }
    const nachher = alsText(arg);
    zeilen.push(`${name}(${vorher.slice(1, -1)}) = ${r}${nachher === vorher ? "" : " EINGABE JETZT " + nachher}`);
  };
  /** Wie `ruf`, aber statt der ganzen Eingabe steht nur eine kurze Kennung in der Zeile. */
  const kurz = (kennung, fn) => { let r; try { r = alsText(fn()); } catch (e) { r = "WURF " + (e instanceof Error ? e.message : String(e)); } zeilen.push(`${kennung} = ${r}`); };
  try {
    const laden = await M("daten/laden"); await laden.ladePool();
    const { FAELLE } = await M("daten/faelle"), FRAGEN = laden.FRAGEN, nachId = laden.frageMitId, nachPunkt = laden.nachPunkt;
    const B = await K("bewertung"), T = await K("teilpunkte"), R = await K("neutypen/register"), F = await K("freitext"), AF = await K("antwortform"), I = await K("instanz"), P = await K("pruefung");
    const { PUNKTELISTE: PL } = await K("neutypen/punkteliste"), S = await K("stand"), V = await K("verbuchen"), RA = await K("rechenaufgabe"), G = await K("generatoren"), GEN = await K("generator"), RE = await K("rechner"), Z = await K("zahlen"), AW = await K("auswahl");
    const wirk = (f) => (f.typ === "bild" ? `bild/${f.unterTyp || "mc"}` : f.typ);
    const teile = FAELLE.flatMap((fall) => P.fallFuerSim([fall], {})?.teile ?? []);
    const alle = [...FRAGEN, ...teile];

    /* 1. Bewertung: jede Frage, jeder Typ – richtig, teilweise, falsch, leer, kaputt */
    for (const typ of [...new Set(alle.map(wirk))].sort()) await gruppe(`bewertung ${typ}`, () => {
      const liste = alle.filter((f) => wirk(f) === typ), je = typ === "freitext" || typ === "erklaeren" ? 3 : Math.max(12, Math.min(150, Math.round(4000 / liste.length)));   // Freitext: 10 ms je Aufruf
      for (const roh of liste) for (const versuch of I.istVeraenderlich(roh) ? [0, 1, 2] : [0]) {
        const f = I.instanziiere(roh, versuch), offen = f.typ === "freitext" || f.typ === "erklaeren";
        if (versuch || f !== roh) kurz(`${f.id}#${versuch} gestellt`, () => f);
        const muster = offen ? undefined : AF.richtigeAntwort(f)?.wert, texte = offen ? String(f.musterloesung ?? "") : "";
        const richtig = offen ? { text: texte } : muster;
        const eingaben = [richtig, ...(offen ? [] : [AF.falscheAntwort(f)?.wert]), ...KAPUTT,
          ...auswahl(offen ? [...TEXTE(texte), ...texte.split(/(?<=[.;])\s+/)].flatMap((t) => [{ text: t }, { text: t, nennungen: t.split(/[,;\n]\s*/) }]) : varianten(richtig, rng), je, rng)];
        for (const a of eingaben) kurz(`${f.id}#${versuch} ${alsText(a)}`, () => {
          const u = offen && f.punkteliste ? PL.bewerte(f.punkteliste, a?.nennungen ?? a?.text, f.musterloesung) : R.neuTypFuer(f.typ) ? R.neuUrteile(f, a) : B.grade(f, a);
          const aus = [u, T.teilPunkte(f, a), T.offenNeu(f, a), B.gradeSim(f, a)];
          if (a && typeof a === "object" && T.bestaetigbar(f)) for (const wahl of [true, false]) {
            const ids = R.neuTypFuer(f.typ) ? u.map((x) => x.id) : (f.punkteliste?.punkte ?? []).map((x) => x.id);
            aus.push(T.teilPunkte(f, { ...a, fertig: true, bestaetigt: Object.fromEntries(ids.map((id) => [id, wahl])) }));
          }
          return aus;
        });
      }
    });

    await gruppe("bewertung einzelwerte", async () => {
      const NV = await K("neutypen/zahlfeld"), RZ = await K("neutypen/rechenweg_zeile");
      const zahl = () => { const n = Math.floor(rng() * 10 ** Math.floor(rng() * 8)), d = Math.floor(rng() * 1000); return [String(n), n.toLocaleString("de-DE"), `${n},${d}`, `${n.toLocaleString("de-DE")},${d}`, `${n}.${d}`, `${n} ${d}`, `-${n}`, `−${n}`, `0,${d}`, `0.${d}`][Math.floor(rng() * 10)]; };
      const einheit = () => ["", " €", "€", " %", "%", " GB", " MB", " Gbit/s", " kWh", " Tage", " Std.", " W", ".", " Stück", " Äpfel", " MiB"][Math.floor(rng() * 16)];
      for (let i = 0; i < 2500; i++) {
        const a = zahl() + einheit(), b = rng() < 0.5 ? a.replace(/[.,]/g, (z) => (rng() < 0.5 ? z : "")) : zahl() + einheit();
        ruf("zahlMitEinheit", B.zahlMitEinheit, a, rng() < 0.5); ruf("zahlAusText", Z.zahlAusText, a); ruf("zahlFuerSoll", Z.zahlFuerSoll, a, rng());
        ruf("gradeLuecke", B.gradeLuecke, [a], b); ruf("schrittZahl", B.schrittZahl, a, rng() * 100, einheit().trim()); ruf("saubereZahl", NV.saubereZahl, a, einheit().trim());
        const x = [zahl(), zahl(), zahl()], op = () => [" + ", " - ", " · ", " x ", " / ", " : ", "*"][Math.floor(rng() * 7)];
        ruf("liesZeilen", RZ.liesZeilen, [`Preis: ${x[0]}${op()}${x[1]} = ${x[2]}${einheit()}`, `Preis${op()}${x[1]}${einheit()} = ${x[0]}; ${op().trim()} 2 = ${x[1]}`, `${x[2]} € Schulung`]);
      }
      const BE = B.befehlSchluessel ? B : await K("befehl");   // CK1: aus bewertung.ts nach befehl.ts gezogen, aeltere Staende haben beides dort
      const befehle = FRAGEN.filter((f) => f.typ === "konsole").flatMap((f) => f.aufgaben.flatMap((x) => x.akzeptiert));
      for (const c of new Set(befehle)) for (const v of TEXTE(String(c))) { ruf("normBefehl", BE.normBefehl, v); ruf("befehlSchluessel", BE.befehlSchluessel, v, rng() < 0.5); }
    });

    await gruppe("freitext", () => {
      const offene = alle.filter((f) => f.typ === "freitext" || f.typ === "erklaeren");
      offene.forEach((f, i) => {
        const m = String(f.musterloesung ?? ""), fremd = String(offene[(i + 7) % offene.length].musterloesung ?? ""), b = (f.schluesselbegriffe?.pflicht ?? []).flat().map(String);
        for (const [n, t] of [...TEXTE(m), fremd, b.join(" "), b.join(", "), b.slice(1).join(". "), "kein " + b.join(" kein "), undefined, 5].entries()) if (n < 1 || (n + i) % 4 === 0)
          kurz(`${f.id} Antwort ${n}`, () => [F.einschaetzen(t, f), F.gradeTeilpunkte(t, f), F.autoCheckText(t, m), F.normFreitext(t)]);
      });
    });

    /* 2. Rechner, Formeln, Generatoren */
    await gruppe("rechner und formeln", () => {
      const stueck = ["1", "2,5", "0", "10", "3.5", "a", "s1", "pi", "sqrt(", "ln(", "sin(", "(", ")", ")", "+", "-", "*", "/", "×", "÷", "−", "^", "%", " ", "**", "€"];
      for (let i = 0; i < 6000; i++) {
        const s = Array.from({ length: 1 + Math.floor(rng() * 9) }, () => stueck[Math.floor(rng() * stueck.length)]).join("");
        ruf("rechne", RE.rechne, s); ruf("evalFormel", RA.evalFormel, s, { a: 7, s1: 12.5 });
        const n = (rng() - 0.3) * 10 ** Math.floor(rng() * 9);
        ruf("formatZahl", RA.formatZahl, n, [undefined, 0, 1, 2, 3][i % 5]); ruf("schreibweisen", RA.loesungsSchreibweisen, n, [undefined, 0, 1, 2][i % 4]); ruf("formatiere", RE.formatiere, n); ruf("rundeAuf", Z.rundeAuf, n, i % 4);
        if (i < 12) ruf("toleranzFuer", Z.toleranzFuer, [undefined, null, -1, 0, 0.5, 1, 1.9, 2, 3, "1", NaN, Infinity][i]);
      }
    });
    for (const art of Object.keys(G.GENERATOREN)) await gruppe(`generator ${art}`, () => {
      const st = S.leererStand();
      for (let i = 0; i < 400; i++) {
        const r = mb(i * 7919 + 13); let g;
        kurz(`${art} ${i}`, () => { g = GEN.aufgabeDerArt(st, art, r); return [g, r()]; });
        if (g?.typ === "generator") for (const e of [GEN.felder(g).map((x) => String(x[0])), GEN.felder(g).map((x) => String(x.at(-1)).toLowerCase()), GEN.felder(g).map((x) => String(x[0]) + "0"), []]) kurz(`${art} ${i} ${alsText(e)}`, () => [GEN.bewerteZufall(g, e), GEN.alleRichtig(g, e)]);
      }
    });
    await gruppe("generator gantt", () => { for (let i = 0; i < 400; i++) { const r = mb(i * 31 + 5); kurz(`gantt ${i}`, () => [G.genGantt(r), r()]); } });
    await gruppe("netzplan und gantt rechnen", async () => {
      const TP = G.netzplanBerechne ? G : await K("terminplan");   // CK1: aus generatoren.ts gezogen
      for (let i = 0; i < 1500; i++) {
        const n = 1 + Math.floor(rng() * 9), v = Array.from({ length: n }, (_x, j) => ({ id: String.fromCharCode(65 + j), name: "V" + j, dauer: Math.floor(rng() * 9), vorgaenger: Array.from({ length: j }, (_y, k) => String.fromCharCode(65 + k)).filter(() => rng() < 0.35) }));
        if (i % 25 === 0) v[0].vorgaenger = [String.fromCharCode(64 + n)]; if (i % 40 === 0) v.reverse();
        ruf("netzplanBerechne", TP.netzplanBerechne, structuredClone(v)); ruf("ganttBerechne", TP.ganttBerechne, structuredClone(v));
      }
    });

    /* 3. Ziehung und Verbuchung: Lerner, die wirklich ueben */
    const UA = await K("uebenablauf"), ZI = await K("ziehen"), SE = await K("serie"), TS = await K("tagesserie"), UR = await K("uebungsrunde"), KL = await K("klausur"), GK = await K("gekonnt");
    const lerner = [{ uebenAP: "ap1" }, { uebenAP: "ap2", levelModus: "manuell", level: 2 }, { uebenAP: "beide", pruefungsform: true }, { uebenAP: "ap1", gebiete: ["A2", "A3"], themen: ["M01|Netzplan & Puffer"] }, { uebenAP: "ap1", wirtschaftNur: true }, { uebenAP: "beide", relevanzModus: false, gebiete: ["B3"] }];
    const staende = [];
    for (const [nr, teil] of lerner.entries()) await gruppe(`ueben lerner ${nr + 1}`, () => {
      let s = { ...S.leererStand(), ...teil }, themen = [], serie = [];
      for (let i = 0; i < 700; i++) {
        const heute = JETZT + Math.floor(i / 35) * TAG + (i % 35) * 60000; let z;
        Date.now = () => heute;
        const vorher = alsText(s);
        kurz(`Zug ${i}`, () => { z = UA.zieheFuerUeben({ stand: s, alle: FRAGEN, nachId, letzteThemen: themen, serie, heute, rng, punktDeck: nr !== 1, nachPunkt }, (f) => AW.uebenUndAuswahl(s, f), () => GEN.zufallsaufgabe(s, rng)); return { ...z, zug: z.zug && { ...z.zug, seen: Object.keys(z.zug.seen).length }, frage: z.frage?.id }; });
        if (alsText(s) !== vorher) zeilen.push("STAND BEIM ZIEHEN VERAENDERT");
        if (z?.serieVerbraucht) serie = serie.slice(1);
        if (!z?.zug) { if (!i) zeilen.push("leer"); if (nr === 4) continue; break; }
        s = ZI.nachDemZiehen(s, z.zug, z.frage);
        const u = rng(), korrekt = u < 0.62, zufall = z.ergebnis.art === "zufall" ? z.ergebnis.aufgabe : null, f = zufall ?? z.frage;
        themen = [...themen, f.thema].slice(-2);
        const opt = { heute, keinFehlerDeck: !!zufall || (u > 0.62 && u < 0.7), frageZu: nachId, ...(z.ergebnis.fuer ? { deckFuer: z.ergebnis.fuer } : {}) };
        if (zufall) s = GEN.verbucheZufall(s, zufall, korrekt);
        s = u > 0.97 && !zufall ? GK.ueberspringe(s, f, f.id, heute, opt) : V.verbuche(s, f, korrekt, opt);
        if (!zufall && i % 60 === 59) { kurz(`Serie ${i}`, () => (serie = SE.starteSerie(SE.serienKandidaten(s, FRAGEN, nachId, f), rng))); }
        if (i % 20 === 19) zeilen.push(`Stand ${i} ${alsText(s)}`);
      }
      zeilen.push(`Ende ${alsText(s)}`); staende.push([s, JETZT + 20 * TAG]);
    });
    /* Fuer alles Weitere zaehlen feste Staende, nicht die eben gerechneten: Ein Fehler in der Verbuchung soll nicht jede Gruppe faerben. */
    const feste = [S.leererStand(), ...[1, 2, 3, 4].map((n) => { const r = mb(n * 101), s = S.leererStand(); s.uebenAP = ["ap1", "beide", "ap2", "ap1"][n - 1]; s.uebenZaehler = n * 17; s.pruefungsdatum = "2027-02-24";
      for (const f of FRAGEN) if (n === 4 ? f.modul < "M03" && r() < 0.8 : r() < 0.25) {   // Stand 4: viel geuebt, aber nur zwei Module
        const k = `T:${f.modul}:${f.thema}`, ok = r() < 0.6; for (const x of [k, f.modul]) { const e = (s.statistik[x] ??= { richtig: 0, gesamt: 0 }); e.gesamt++; if (ok) e.richtig++; }
        ((s.themaVerlauf ??= {})[`${f.modul}|${f.thema}`] ??= []).push(ok ? 1 : 0); s.seen[f.id] = true; if (!ok) s.fehlerDeck[f.id] = { streak: Math.floor(r() * 3), due: JETZT + Math.floor((r() - 0.6) * 10) * TAG, seit: JETZT - Math.floor(r() * 20) * TAG, ...(r() < 0.3 ? { art: "pruefung" } : {}) };
        else if (r() < 0.05) (s.gekonnt ??= {})[f.id] = JETZT; else if (r() < 0.05) s.markiert[f.id] = true;
      }
      for (let i = 0; i < 40; i++) if (r() < 0.7) s.dailyCounts[new Date(JETZT - i * TAG).toISOString().slice(0, 10)] = Math.floor(r() * 40);
      s.simHistorie.push({ datum: "2026-12-20", prozent: 61, note: 4, punkte: 61, gesamt: 100, zeitSek: 5000 }); return s; })];
    const mitStand = (tun) => feste.forEach((s, n) => { const vorher = alsText(s); tun(s, n); if (alsText(s) !== vorher) zeilen.push(`STAND ${n} VERAENDERT`); });

    await gruppe("auswahl und serien", () => mitStand((s, n) => {
      kurz(`${n} Kandidaten`, () => AW.kandidaten(s, FRAGEN)); kurz(`${n} Typwechsel`, () => AW.kandidatenMitTypWechsel({ ...s, lastTyp: "mc" }, FRAGEN, nachId)); kurz(`${n} Bestand`, () => AW.uebenBestand(s, FRAGEN)); kurz(`${n} leerWegenTeil`, () => AW.leerWegenTeil({ ...s, gebiete: ["B3"] }, FRAGEN));
      for (let i = 0; i < 40; i++) { const k = { stand: s, alle: FRAGEN, nachId, nachPunkt, heute: JETZT + i * TAG, rng: mb(i + n * 100) };
        kurz(`${n}/${i} Tagesserie`, () => { const t = TS.baueTagesserie(s, FRAGEN, k.rng, k.heute); return { ...t, fragen: t.fragen?.map?.((f) => f.id) }; });
        if (i < 6) { kurz(`${n}/${i} Kurzuebung`, () => UR.baueKurzuebung(k)); kurz(`${n}/${i} Themenrunde`, () => UR.themenRunde(k, null, 12)); kurz(`${n}/${i} Planrunde`, () => UR.planRunde(k, "M03|Hardware-Komponenten", 5)); kurz(`${n}/${i} aehnlich`, () => UR.aehnlicheAufgabe(k, FRAGEN[i * 137])); } }
    }));
    await gruppe("klausurvorbereitung", () => {
      let s = { ...feste[2] }; const set = KL.KLAUSUR_SET;
      kurz("Bestand", () => [KL.klausurBestand(set, nachId), KL.klausurFortschritt(set, s), KL.klausurVorbei(set, JETZT)]);
      for (let i = 0; i < 300; i++) { let z; kurz(`Zug ${i}`, () => { z = KL.zieheFuerKlausur({ stand: s, alle: FRAGEN, nachId, letzteThemen: [], serie: [], heute: JETZT, set, themen: i % 3 ? [] : [1, 2], rng }); return { ...z, zug: z.zug && { ...z.zug, seen: Object.keys(z.zug.seen).length }, frage: z.frage?.id }; }); if (z?.zug) s = ZI.nachDemZiehen(s, z.zug, z.frage); }
    });

    /* 4. Simulation von der Ziehung bis zur Buchung */
    const SA = await K("simablauf"), SI = await K("simulation"), US = await K("uebungssatz");
    await gruppe("simulation", () => {
      let s = feste[1]; const saetze = US.startbareSaetze(FRAGEN, FAELLE);
      for (let i = 0; i < 25; i++) {
        Math.random = mb(900 + i);
        const satz = i >= 22 ? saetze[i - 22] : undefined, b = satz ? { lauf: US.satzLauf(satz, JETZT), benutzt: [], n: 0 } : SA.bereiteLauf({ ...s, simDauerMin: i % 5 ? 0 : 60 }, [40, 12, 80, 0][i % 4], SI.punkteVerteilung(), FRAGEN, FAELLE, JETZT);
        if (!b) { zeilen.push(`${i} kein Lauf`); continue; }
        zeilen.push(`${i} gezogen ${alsText({ ...b, lauf: { ...b.lauf, fragen: b.lauf.fragen.map((f) => [f.id, f.frage]) } })}`);
        b.lauf.fragen.forEach((f, k) => { const u = rng(), offen = f.typ === "freitext" || f.typ === "erklaeren", r = offen ? { text: String(f.musterloesung ?? "") } : AF.richtigeAntwort(f)?.wert; if (u < 0.85) b.lauf.antworten[k] = u < 0.5 ? r : u < 0.7 && !offen ? AF.falscheAntwort(f)?.wert : auswahl(varianten(r, rng), 1, rng)[0]; });
        let a = SA.werteAus(b.lauf, 5400 - i * 300);
        const zeig = (x) => ({ ...x, fragen: x.fragen.length, antworten: undefined });
        zeilen.push(`${i} Ergebnis ${alsText(zeig(a))} ${alsText(SI.jeAufgabe(a.fragen, a.teil, a.punkte))} offen ${alsText(SI.offeneFragen(a.fragen, a.selbst, a.antworten))}`);
        s = SI.verbucheSimulation({ ...s, simUsedIds: b.benutzt }, a.fragen, a.teil, a.erg, a.zeitSek, JETZT + i * TAG, a.selbst, a.antworten);
        for (const k of SI.offeneFragen(a.fragen, a.selbst, a.antworten)) {
          const f = a.fragen[k];
          if (T.bestaetigbar(f)) { const alt = a.antworten[k], neu = { ...alt, fertig: true, bestaetigt: Object.fromEntries((R.neuTypFuer(f.typ) ? R.neuUrteile(f, alt) : f.punkteliste.punkte).map((x) => [x.id, rng() < 0.5])) }; a = SA.mitBestaetigt(a, k, neu); s = SI.verbucheBestaetigung(s, f, alt, neu, a.teil[k], a.erg, JETZT + i * TAG); }
          else { const w = [0, 0.5, 1][Math.floor(rng() * 3)]; a = SA.mitSelbst(a, k, w); s = SI.verbucheSelbstbewertung(s, f, undefined, w, a.erg, JETZT + i * TAG); }
        }
        zeilen.push(`${i} danach ${alsText(zeig(a))} ${alsText({ deck: s.fehlerDeck, hist: s.simHistorie })}`);
      }
      for (let n = 0; n <= 100; n += 0.5) ruf("note", P.note, n);
      for (const f of alle) kurz(f.id, () => [P.aufgabeVon(f), P.metaFuer(f), P.simBewertbar(f)]);
    });

    /* 5. Lernstand: laden, wandern, reparieren, sichern */
    await gruppe("lernstand", async () => {
      const LD = await K("lernstanddatei"), speicher = (m) => ({ getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } });
      const pruefe = (n, text) => {
        kurz(`${n} laden`, () => { const m = new Map([[S.LS_SCHLUESSEL, text]]), r = S.lade(speicher(m), JETZT); return [r, S.speichere(r.stand, speicher(m)), [...m]]; });
        kurz(`${n} Datei`, () => LD.ausDatei(text)); kurz(`${n} Datei mit Kopf`, () => LD.ausDatei(`{"format":"fisi-ap1-lernstand","stand":${text}}`));
      };
      feste.forEach((s, n) => { pruefe(`fest ${n}`, alsText(s)); kurz(`fest ${n} als Datei`, () => LD.alsDatei(s, JETZT, "0.0.0")); });
      for (const [k, w] of Object.entries(feste[1])) for (const v of [undefined, null, 0, -1, 1e9, "x", "", true, [], {}, { a: 1 }, [null], [1, "a"], { "M01-001": { streak: "x", due: null } }, { "M01|X": [1, 5, 0] }, { "M01|X": [1, 0, 1] }, w && typeof w === "object" ? { ...w, __proto__x: 1, falsch: "?" } : w]) pruefe(`${k}=${alsText(v)}`, JSON.stringify({ ...S.leererStand(), [k]: v }));
      for (let v = 0; v <= 7; v++) pruefe(`Fassung ${v}`, JSON.stringify({ ...feste[1], version: v }));
      for (const t of ["", "{", "null", "[]", "5", "\"x\"", "{}"]) pruefe(`Text ${t}`, t);
    });
    await gruppe("verbuchen und urteil", () => {
      const urteile = [true, false, null, undefined, { korrekt: true }, { korrekt: false }, { anteil: 1, offen: false }, { anteil: 0.5, offen: false }, { anteil: 0.49, offen: false }, { anteil: 1, offen: true }];
      for (const typ of [...new Set(alle.map((f) => f.typ)), "generator", "x"]) for (const u of urteile) for (const a of [undefined, {}, { selbst: true }, { selbst: null }, { selbst: false }]) for (const auf of [false, true]) ruf("urteilAus", V.urteilAus, typ, a, u, auf);
      mitStand((s, n) => { for (let i = 0; i < 250; i++) { const f = FRAGEN[Math.floor(rng() * FRAGEN.length)], opt = { heute: JETZT + i * 3600000, frageZu: nachId, keinFehlerDeck: rng() < 0.2, kannIchSchon: rng() < 0.1, deckFuer: rng() < 0.4 ? auswahl(nachPunkt(f.wissenspunkt?.id ?? ""), 1, rng)[0]?.id : undefined }, ok = rng() < 0.5;
        kurz(`${n} ${f.id} ${ok} ${alsText({ ...opt, frageZu: 0 })}`, () => { const x = V.verbuche(s, f, ok, opt); return Object.fromEntries(Object.entries(x).filter(([k, v]) => alsText(v) !== alsText(s[k]))); }); } });
    });

    /* 6. Anzeigen, die rechnen: Kennzahlen, Lernplan, Suche, Texte */
    await gruppe("kennzahlen und lernplan", async () => {
      const KZ = await K("kennzahlen"), LP = await K("lernplan"), BE = await K("bereitschaft"), SS = await K("startseite"), FD = await K("fehlerdeck"), HH = await K("herkunfthinweis"), WI = await K("wichtigkeit");
      mitStand((s, n) => {
        for (const d of [0, 1, 6, 30, 62, 63, 64, 90]) { const j = JETZT + d * TAG, th = LP.planThemen(s, FRAGEN), ka = LP.planKarten(s, nachId, j);
          kurz(`${n}/${d}`, () => [KZ.kennzahlen(s, j, nachId), SS.alsNaechstes(s, FRAGEN, j), SS.naechstesTeile(SS.alsNaechstes(s, FRAGEN, j)), BE.aktivitaet(s.dailyCounts, j), ka, LP.tempo(s, th, ka, j), LP.tagesvorschlag(s, th, ka, j), LP.geschaetztePunkte(s, th, j), LP.wochen(s.dailyCounts, j)]);
          kurz(`${n}/${d} Deck`, () => { const x = FD.deckStand(s, nachId, j, laden.punktTitel); return alsText(x, 0).replace(/"frage":\{.*?"id":"(.*?)".*?\}/g, "$1").length + alsText([x.faellig, x.spaeter, x.ausserhalb, x.verwaist].map((l) => l.map((e) => [e.id, e.streak, e.faelligAb, e.punkt]))); }); }
        kurz(`${n} Themen`, () => [LP.planThemen(s, FRAGEN), LP.staerken(LP.planThemen(s, FRAGEN)), LP.entwicklung(s, LP.planThemen(s, FRAGEN)), KZ.bereitschaft(s), KZ.bereitschaftJeTeil(s, FRAGEN)]);
        for (const id of Object.keys(s.fehlerDeck).slice(0, 150)) kurz(`${n} ${id}`, () => [HH.herkunftHinweis(s, "fehlerdeck", id, undefined, nachId, JETZT), HH.herkunftHinweis(s, "pruefung", id, undefined, nachId, JETZT), FD.wannWieder(s.fehlerDeck[id].due, JETZT)]);
      });
      for (const f of FRAGEN) kurz(f.id, () => [WI.imTeil(f, "ap1"), WI.imTeil(f, "ap2"), AW.istPruefform(f), AW.istWirtschaft?.(f)]);
    });
    await gruppe("suche, lexikon, tooltips", async () => {
      const SU = await K("suche"), GL = await K("glossar"), GT = await K("glossartip"), EI = await K("einstieg"), AK = await K("abktraining"), SP = await K("spickzettel");
      const beg = GL.begriffe(FRAGEN), abk = GL.abkuerzungen(), liste = SU.bereite([...SU.glossarEintraege(beg, abk), ...SU.fragenEintraege(FRAGEN)]);
      kurz("Begriffe", () => beg); kurz("Abkuerzungen", () => abk);
      for (const w of ["RAM", "w-lan", "uebergabe", "Netz plan", "C#", "192.168", "ip", "Käufermarkt", "dsgvo art", "x", "", "server backup", "€", "usb-c", "Skonto", "DIN", "berechnen"]) {
        kurz(`suche ${w}`, () => SU.finde(liste, w).slice(0, 60).map((e) => [e.key, SU.ausschnitt(e.text, SU.suchworte(w))])); kurz(`lexikon ${w}`, () => [GL.passendeBegriffe(beg, w), GL.passendeAbk(abk, w)]);
        kurz(`spickzettel ${w}`, () => SP.gefiltert(SP.sektionen(), w).map((x) => x.titel)); for (const t of ["ap1", "ap2", "beide"]) kurz(`einstieg ${w} ${t}`, () => EI.vorschlaege(w, t, () => 1));
      }
      for (const f of FRAGEN) kurz(f.id, () => { const t = GT.tipTreffer(f, true); return [t.map((x) => [x.start, x.end, x.term]), GT.tipTeile(f.frage, t).length]; });
      feste.forEach((s, n) => { for (let i = 0; i < 30; i++) kurz(`abk ${n}/${i}`, () => AK.abkRunde(s, abk, mb(i * 3 + n))); });
      for (const a of abk) for (const t of TEXTE(String(a.lang)).slice(0, 10)) kurz(`${a.kurz} ${t}`, () => AK.pruefeLangform(a, t));
    });
    await gruppe("kurstext", async () => {
      const KM = await K("kursmd"), KS = await K("kurzseiten"), VW = await K("verweis"), { SPICKZETTEL } = await K("tabellen/spickzettel"), { KURS } = await K("tabellen/kurs");
      const texte = { spick: SPICKZETTEL, ...KURS };
      for (const [n, t] of Object.entries(texte)) { kurz(`${n} Abschnitte`, () => KM.abschnitte(t)); t.split(/\n(?=## )/).forEach((x, i) => { kurz(`${n}.${i}`, () => KM.kbloecke(x)); kurz(`${n}.${i} verwuerfelt`, () => KM.kbloecke(auswahl(x.split("\n"), 60, rng).join("\n"))); kurz(`${n}.${i} kurz`, () => KS.zerlege("03", x)); }); }
      for (const f of FRAGEN) kurz(f.id, () => VW.zerlegeVerweis(String(f.verweis ?? "")));
    });
    await gruppe("validierung", async () => {
      const VA = await K("validierung"), { varianten: verderbe } = await M("testhilfe/verderben");
      const je = new Map(); for (const f of FRAGEN) { const l = je.get(wirk(f)) ?? []; if (l.length < 3) je.set(wirk(f), [...l, f]); }
      for (const f of [...je.values()].flat()) for (const [i, x] of verderbe(f).entries()) kurz(`${f.id}~${i}`, () => { const r = VA.validateFragen([x]); return [r.gueltig.length, r.fehler]; });
    });
  } finally { Math.random = echtZufall; Date.now = echtJetzt; console.error = echtFehler; await server.close(); }
  return gruppen;
}

/* ------------------------------------------------------------------ Befehle */
const summe = (z) => createHash("sha256").update(z.join("\n")).digest("hex").slice(0, 24);
const zaehle = (g) => [...g.values()].reduce((n, z) => n + z.length, 0);
/** Vergleicht zwei Laeufe Zeile fuer Zeile; druckt je Gruppe die ersten Abweichungen. */
function zeige(alt, neu) {
  let rot = 0;
  for (const name of new Set([...alt.keys(), ...neu.keys()])) {
    const a = alt.get(name) ?? [], b = neu.get(name) ?? [], ab = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => i).filter((i) => a[i] !== b[i]);
    if (!ab.length) continue;
    rot++; console.log(`\nABWEICHUNG ${name}: ${ab.length} von ${Math.max(a.length, b.length)} Zeilen`);
    for (const i of ab.slice(0, 4)) {
      const x = a[i] ?? "(fehlt)", y = b[i] ?? "(fehlt)"; let k = 0; while (k < x.length && x[k] === y[k]) k++;
      console.log(`  Zeile ${i}: ${x.slice(0, 160)}\n    vorher  …${x.slice(Math.max(0, k - 40), k + 140)}\n    nachher …${y.slice(Math.max(0, k - 40), k + 140)}`);
    }
  }
  return rot;
}
const [befehl, wert] = process.argv.slice(2), alt = existsSync(DATEI) ? JSON.parse(readFileSync(DATEI, "utf8")) : null;

if (befehl === "aufzeichnen") {
  const offen = git("status", "--porcelain", "--", "neu/src", "pool", "kurz");
  if (offen) { console.log("ROT: erst committen, die Aufzeichnung gehoert zu einem Commit:\n" + offen); process.exit(1); }
  const commit = git("rev-parse", "HEAD");
  if (!git("branch", "-r", "--contains", commit)) { console.log("ROT: erst hoch.sh, sonst findet der naechste Lauf den Commit nicht"); process.exit(1); }
  const g = await rechne(codeVon(commit), auspacken(commit, "pool"));
  writeFileSync(DATEI, JSON.stringify({ commit, zeilen: zaehle(g), gruppen: Object.fromEntries([...g].map(([n, z]) => [n, [z.length, summe(z)]])) }, null, 1) + "\n");
  console.log(`AUFGEZEICHNET ${commit.slice(0, 10)}: ${zaehle(g)} Ergebnisse in ${g.size} Gruppen`);
} else if (befehl === "vergleichen" && alt) {
  const g = await rechne(W, auspacken(alt.commit, "pool"));
  const rot = [...new Set([...g.keys(), ...Object.keys(alt.gruppen)])].filter((n) => !g.has(n) || alt.gruppen[n]?.[1] !== summe(g.get(n)));
  for (const n of rot) console.log(`ABWEICHUNG ${n}`);
  console.log(rot.length ? `ROT: ${rot.length} von ${g.size} Gruppen, Einzelheiten: node vergleich.mjs gegen` : `GLEICH: ${zaehle(g)} Ergebnisse in ${g.size} Gruppen wie ${alt.commit.slice(0, 10)}`);
  process.exitCode = rot.length ? 1 : 0;
} else if (befehl === "gegen" && (wert || alt)) {
  const commit = git("rev-parse", wert ?? alt.commit), pool = auspacken(alt?.commit ?? commit, "pool");
  const rot = zeige(await rechne(codeVon(commit), pool), await rechne(W, pool));
  console.log(rot ? `\nROT: ${rot} Gruppen weichen von ${commit.slice(0, 10)} ab` : `GLEICH wie ${commit.slice(0, 10)}`); process.exitCode = rot ? 1 : 0;
} else if (befehl === "--probe") {
  /* Je Zeile: Datei, Text, falscher Text, Gruppe, die es merken muss. */
  const FEHLER = JSON.parse(readFileSync(path.join(HIER, "vergleich_probe.json"), "utf8"));
  const commit = git("rev-parse", "HEAD"), pool = auspacken(commit, "pool"), gut = await rechne(codeVon(commit), pool), falsch = [];
  if ([...(await rechne(codeVon(commit), pool))].some(([n, z]) => summe(z) !== summe(gut.get(n)))) falsch.push("zwei Laeufe ungleich");
  for (const [n, z] of gut) { const w = z.filter((x) => x.includes(" = WURF ")).length; if (z.length < 15 || (w > z.length / 2 && !n.includes("formeln"))) falsch.push(`${n}: ${z.length} Zeilen, ${w} Wuerfe`); }
  /* Je Fehler ein eigener Prozess auf einer Kopie, drei gleichzeitig: Alle nacheinander braeuchten eine Viertelstunde. */
  const soll = path.join(ablage, "soll.json"); writeFileSync(soll, JSON.stringify([...gut].map(([n, z]) => [n, summe(z)])));
  const reihe = FEHLER.entries(), arbeiter = async () => {
    for (const [i, [datei, von, nach, erwartet]] of reihe) {
      const kaputt = path.join(ablage, "kaputt" + i), p = path.join(kaputt, "neu/src/kern", datei);
      cpSync(codeVon(commit), kaputt, { recursive: true, verbatimSymlinks: true });
      const s = readFileSync(p, "utf8");
      if (s.split(von).length !== 2) { falsch.push(`${datei}: „${von}“ steht nicht genau einmal da`); continue; }
      writeFileSync(p, s.replace(von, () => nach));
      const rot = await new Promise((ok) => execFile(process.execPath, [fileURLToPath(import.meta.url), "--kopie", kaputt, pool, soll], { maxBuffer: 1 << 26 }, (_e, aus) => { try { ok(JSON.parse(aus.trim().split("\n").at(-1))); } catch { ok([]); } }));
      rmSync(kaputt, { recursive: true, force: true });
      const da = rot.some((n) => n.startsWith(erwartet));
      console.log(`${da ? "gefunden  " : "UEBERSEHEN"} ${datei}: ${von.slice(0, 70)} | ${rot.length} Gruppen: ${rot.slice(0, 3).join(", ")}`);
      if (!da) falsch.push(`${datei}: ${von}`);
    }
  };
  await Promise.all([1, 2, 3].map(arbeiter));
  console.log(falsch.length ? "PROBE ROT\n" + falsch.join("\n") : `PROBE OK: ${zaehle(gut)} Ergebnisse, ${FEHLER.length} eingebaute Fehler gefunden`); process.exitCode = falsch.length ? 1 : 0;
} else if (befehl === "--kopie") {   // nur fuer --probe: Gruppen, die in der Kopie anders rechnen
  const g = await rechne(wert, process.argv[4]);
  console.log(JSON.stringify(JSON.parse(readFileSync(process.argv[5], "utf8")).filter(([n, x]) => summe(g.get(n) ?? []) !== x).map(([n]) => n)));
} else { console.log("Aufruf: node vergleich.mjs aufzeichnen | vergleichen | gegen [<commit>] | --probe"); process.exitCode = 2; }
