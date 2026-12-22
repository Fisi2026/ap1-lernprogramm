/* pruef_saetze.mjs – prueft pool/sets/uebung_*.json (Pakete PS1 bis PS3) mit dem Code der App.
     node docs/befunde/pruefung_2026-12/pruef_saetze.mjs            alle vorhandenen Saetze
     node docs/befunde/pruefung_2026-12/pruef_saetze.mjs --probe    Gegenprobe an kaputten Saetzen
   Regeln: AUFTRAG.md Abschnitt 8 (PS). Die Zeit ist die Summe der `sek` aus TYP_META, eine Schaetzung. */
import fs from "node:fs";
import { createRequire } from "node:module";
import { aufgabeVon, simBewertbar } from "../../../neu/src/kern/pruefung.ts";
import { imTeil } from "../../../neu/src/kern/wichtigkeit.ts";
import { TYP_META } from "../../../neu/src/kern/tabellen/fragetypen.ts";
import { NEUTYPEN } from "../../../neu/src/kern/tabellen/neutypen.ts";
const ordner = new URL("../../../pool/sets/", import.meta.url);
const { fragen, faelle } = createRequire(import.meta.url)("../../../tools/pool_laden.js").laden();
const nach = new Map(fragen.map((f) => [f.id, f]));
for (const f of faelle) f.teilaufgaben.forEach((t, i) => nach.set(f.id + "abcdefgh"[i], { ...t, id: f.id + "abcdefgh"[i], modul: f.modul, thema: f.thema, pruefungsteil: f.pruefungsteil || "AP1" }));
const sek = (f) => (NEUTYPEN[f.typ] ?? TYP_META[f.typ === "bild" ? f.unterTyp || "mc" : f.typ] ?? { sek: 90 }).sek;

function pruefe(satz, schon = new Set()) {
  const fehler = [], da = new Set(); let n = 0, zeit = 0;
  if (satz.aufgaben?.length !== 4) return { fehler: ["nicht vier Aufgaben"], n, zeit, da };
  satz.aufgaben.forEach((a, i) => {
    if (a.nr !== i + 1) fehler.push(`Aufgabe ${i + 1}: nr ${a.nr}`);
    if (!(a.punkte >= 20 && a.punkte <= 30)) fehler.push(`Aufgabe ${a.nr}: ${a.punkte} Punkte`);
    for (const id of a.ids) {
      const f = nach.get(id); n++;
      if (!f) { fehler.push(`${id}: nicht im Pool`); continue; }
      if (da.has(id)) fehler.push(`${id}: doppelt im Satz`);
      if (schon.has(id)) fehler.push(`${id}: schon in einem anderen Satz`);
      da.add(id); zeit += sek(f);
      if (aufgabeVon(f) !== i) fehler.push(`${id}: gehoert in Aufgabe ${aufgabeVon(f) + 1}`);
      if (!simBewertbar(f)) fehler.push(`${id}: Typ ${f.typ} zieht die Simulation nicht`);
      if (!imTeil(f, "ap1") || f.modul === "M08" || f.modul === "M09") fehler.push(`${id}: nicht AP1`);
    }
  });
  const summe = satz.aufgaben.reduce((s, a) => s + a.punkte, 0);
  if (summe !== 100) fehler.push(`Summe ${summe} statt 100`);
  if (n < 36 || n > 44) fehler.push(`${n} Fragen statt etwa 40`);
  if (zeit > 5400) fehler.push(`Zeit ${Math.round(zeit / 60)} min, mehr als 90`);
  return { fehler, n, zeit, da };
}
const dateien = fs.readdirSync(ordner).filter((d) => /^uebung_\d\.json$/.test(d)).sort();
const lies = (d) => JSON.parse(fs.readFileSync(new URL(d, ordner), "utf8"));

if (process.argv.includes("--probe")) {
  const gut = lies(dateien[0]);
  const kopie = (tu) => { const k = structuredClone(gut); tu(k.aufgaben); return pruefe(k).fehler.length; };
  const faelleP = {
    "unveraendert ist gruen": pruefe(gut).fehler.length === 0,
    "unbekannte ID": kopie((a) => { a[0].ids[0] = "M01-999999"; }) > 0,
    "doppelte ID": kopie((a) => { a[0].ids[0] = a[0].ids[1]; }) > 0,
    "falsche Aufgabe": kopie((a) => { a[0].ids.push(a[1].ids.pop()); }) > 0,
    "Summe 101": kopie((a) => { a[0].punkte += 1; }) > 0,
    "M08": kopie((a) => { a[3].ids[0] = "M08-362"; }) > 0,
    "Typ code": kopie((a) => { a[1].ids[0] = fragen.find((f) => f.typ === "code").id; }) > 0,
    "leer": pruefe({ aufgaben: [] }).fehler.length > 0,
    "anderer Satz": pruefe(gut, new Set([gut.aufgaben[0].ids[0]])).fehler.length === 1,
  };
  const rot = Object.entries(faelleP).filter(([, ok]) => !ok).map(([n]) => n);
  console.log(rot.length ? "PROBE ROT: " + rot.join(", ") : `PROBE OK (${Object.keys(faelleP).length} Faelle)`);
  process.exit(rot.length ? 1 : 0);
}
let rc = 0; const alle = new Set();
for (const d of dateien) {
  const satz = lies(d), { fehler, n, zeit, da } = pruefe(satz, alle);
  da.forEach((x) => alle.add(x));
  const typen = {}; da.forEach((id) => { const t = nach.get(id).typ; typen[t] = (typen[t] || 0) + 1; });
  console.log(`${fehler.length ? "ROT" : "OK "} ${d}: ${n} Fragen (${satz.aufgaben.map((a) => a.ids.length).join("/")}), ${Math.round(zeit / 60)} min geschaetzt, ${Object.keys(typen).length} Typen ${JSON.stringify(typen)}`);
  fehler.forEach((x) => { console.log("   " + x); rc = 1; });
}
process.exit(rc);
