#!/usr/bin/env node
/* mess_neutypen.js (BR4, 22.12.2026) - Folgefehler und Schreibweisen bei Rechenweg, Netzplan, Balkenplan und Feldern, je Frage des Pools.
   Aufruf: node docs/befunde/pruefung_2026-12/mess_neutypen.js [--probe] */
"use strict";
const path = require("path");
const R = path.join(__dirname, "..", "..", "..");
const L = require(path.join(R, "tools", "kern.js"));
const { instanziiere } = require(path.join(R, "neu", "src", "kern", "instanz.ts"));
const { teilPunkte } = require(path.join(R, "neu", "src", "kern", "teilpunkte.ts"));
const { laden } = require(path.join(R, "tools", "pool_laden.js"));
/** Anteil, wenn der Lerner jeden Vorschlag bestaetigt. */
const punkte = (f, werte) => { const u = L.neuUrteile(f, { werte }); return teilPunkte(f, { werte, fertig: true, bestaetigt: Object.fromEntries(u.map((x) => [x.id, x.vorschlag])) }); };
const pct = (x) => Math.round(100 * x);
const de = (x, n = 2) => x.toLocaleString("de-DE", { maximumFractionDigits: n });
const alle = laden().fragen.map((f) => (["rechenweg", "netzplan", "gantt", "felder"].includes(f.typ) ? instanziiere(f) : f));
if (process.argv.includes("--probe")) { const f = alle.find((x) => x.typ === "rechenweg"), ok = punkte(f, L.neuLoesung(f).werte) === 1 && punkte(f, { zeilen: [], ergebnis: "" }) === 0; console.log(ok ? "PROBE OK" : "PROBE ROT"); process.exit(ok ? 0 : 1); }

/* Rechenweg: nur das Ergebnis · Schreibweisen des Ergebnisses · erster Schritt falsch, danach richtig weitergerechnet */
const rw = alle.filter((f) => f.typ === "rechenweg"), nur = [], form = {}, folge = [], ohneFolge = [];
for (const f of rw) {
  const w = L.neuLoesung(f).werte, e = f.ergebnis.wert, u = f.einheit ?? "";
  if (punkte(f, w) !== 1) console.log("MUSTER NICHT VOLL", f.id, pct(punkte(f, w)));
  nur.push([f.id, pct(punkte(f, { zeilen: [], ergebnis: w.ergebnis }))]);
  const v = { glatt: String(e).replace(".", ","), punkt: de(e), einheit: `${de(e)} ${u}`, eng: `${de(e)}${u}`, gleich: `= ${de(e)}`, satz: `${de(e)} ${u}.` };
  for (const [k, t] of Object.entries(v)) if (punkte(f, { ...w, ergebnis: t }) !== 1) (form[k] ??= []).push(f.id);
  const z = f.zwischen ?? [];
  if (!z.length) continue;
  const abhaengig = [...z.slice(1), f.ergebnis];
  if (!abhaengig.some((s) => s.folge)) { ohneFolge.push(f.id); continue; }
  /* Der erste Schritt, mit dem ein anderer per `folge` rechnet, ist um 10 % falsch; alles Weitere folgt der Formel. */
  const erster = z.find((s) => abhaengig.some((x) => x.folge && new RegExp(`\\b${s.id}\\b`).test(x.folge)));
  if (!erster) { ohneFolge.push(f.id); continue; }
  const ist = {}, zeilen = [];
  try {
    for (const s of [...z, f.ergebnis]) { ist[s.id] = s === erster ? Math.round(s.wert * 1.1 * 100) / 100 : s.folge && !/min|max/.test(s.folge) ? Math.round(L.evalFormel(s.folge, ist) * 100) / 100 : s.wert; if (s !== f.ergebnis) zeilen.push(`${s.name ?? s.id} = ${de(ist[s.id])}`); }
  } catch { continue; }
  const soll = 1 - erster.punkte / L.neuMaximum(f), p = punkte(f, { zeilen, ergebnis: de(ist[f.ergebnis.id]) });
  folge.push([f.id, pct(p), pct(soll)]);
}
const mittel = (a) => (a.reduce((n, x) => n + x, 0) / (a.length || 1)).toFixed(0);
console.log(`Rechenweg ${rw.length}: nur das Ergebnis = im Mittel ${mittel(nur.map((x) => x[1]))} % (${Math.min(...nur.map((x) => x[1]))} bis ${Math.max(...nur.map((x) => x[1]))})`);
console.log("  Ergebnis in ueblicher Schreibweise abgelehnt:", JSON.stringify(form));
console.log(`  ein Fehler im ersten Schritt, sonst richtig weiter: ${folge.length} Fragen, im Mittel ${mittel(folge.map((x) => x[1]))} % (zu erwarten ${mittel(folge.map((x) => x[2]))} %)`);
console.log("  weniger als erwartet:", folge.filter((x) => x[1] < x[2] - 1).map((x) => x.join("/")).join(" ") || "keine");
console.log(`  Schritte haengen zusammen, aber keine Folge-Formel: ${ohneFolge.length}`, ohneFolge.join(" "));

/* Netzplan: Fehler im Vorgang mit den meisten Nachfolgern, danach richtig weitergerechnet (Vorwaerts- und Rueckwaertsrechnung) */
for (const f of alle.filter((x) => x.typ === "netzplan")) {
  const w = structuredClone(L.neuLoesung(f).werte), felder = Object.keys(w.felder), a = [];
  for (const id of felder) for (const k of Object.keys(w.felder[id])) { const x = structuredClone(w); x.felder[id][k] = String(+x.felder[id][k] + 1); a.push(pct(punkte(f, x))); }
  const leer = pct(punkte(f, { felder: {} }));
  console.log("Netzplan", f.id, "voll", pct(punkte(f, w)), "leer", leer, "ein Feld falsch, Rest Musterloesung:", Math.min(...a), "bis", Math.max(...a));
}
/* Balkenplan: erster Vorgang dauert laut Lerner einen Tag laenger, alle folgenden rechnet er richtig weiter */
for (const f of alle.filter((x) => x.typ === "gantt" && x.abfrage?.balken)) {
  const w = structuredClone(L.neuLoesung(f).werte), v = f.vorgaenge, z = {};
  if (!w.zeiten) continue;
  const erster = v.find((x) => v.some((y) => y.vorgaenger.includes(x.id)) && w.zeiten[x.id]);
  for (const x of v) { const start = x.vorgaenger.length ? Math.max(...x.vorgaenger.map((p) => z[p].ende)) + 1 : f.zeitachse.von; z[x.id] = { start, ende: start + x.dauer - 1 + (x === erster ? 1 : 0) }; }
  const zeiten = Object.fromEntries(Object.keys(w.zeiten).map((id) => [id, { start: String(z[id].start), ende: String(z[id].ende) }]));
  console.log("Balkenplan", f.id, "voll", pct(punkte(f, w)), "erster Vorgang falsch, Rest richtig weiter:", pct(punkte(f, { ...w, zeiten })), "leer", pct(punkte(f, {})));
}
/* Felder: Schreibweisen je Zahlfeld */
for (const f of alle.filter((x) => x.typ === "felder")) {
  const w = L.neuLoesung(f).werte, ab = [];
  if (!w || w.zeilen) continue;
  for (const z of f.zeilen.flat()) if (z.art === "zahl") for (const t of [de(z.loesung[0]), `${de(z.loesung[0])} ${z.einheit ?? ""}`, `= ${de(z.loesung[0])}`]) if (punkte(f, { ...w, [z.id]: t }) !== 1) ab.push(z.id + ":" + t);
  console.log("Felder", f.id, "voll", pct(punkte(f, w)), "abgelehnt:", ab.join(" | ") || "nichts");
}
