#!/usr/bin/env node
// Prüft aenderungen_pool_d.json gegen den aktuellen Pool (gelesen über tools/pool_laden.js).
// Je Zeile: Frage existiert · Wert an `pfad` ist exakt `alt` (alt null = Pfad noch leer) · Zeile hat `neu` oder `entfernen`.
// Danach wendet es alle Zeilen auf eine KOPIE an und prüft Strukturregeln (Indizes im Bereich, Erklärungen = Optionen,
// Lücken-Anzahl = "___"-Anzahl). Schreibt nichts in pool/.
// Aufruf: node pruefe_aenderungen_d.js [liste.json]   ·   node pruefe_aenderungen_d.js --probe
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const WURZEL = path.resolve(__dirname, '../../..');

function lade() {
  const txt = cp.execFileSync('node', [path.join(WURZEL, 'tools/pool_laden.js'), '--json', 'fragen'],
    { cwd: WURZEL, maxBuffer: 1 << 28, encoding: 'utf8' });
  return JSON.parse(txt);
}
const hole = (q, p) => { let v = q; for (const k of p) { if (v == null || !(k in Object(v))) return undefined; v = v[k]; } return v; };
function setze(q, p, neu, weg) {
  let v = q; for (const k of p.slice(0, -1)) v = v[k];
  const k = p[p.length - 1];
  if (weg) { if (Array.isArray(v)) v.splice(k, 1); else delete v[k]; } else v[k] = neu;
}

function pruefe(fragen, liste) {
  const fehler = [], byId = new Map(fragen.map(f => [f.id, f]));
  liste.forEach((z, i) => {
    const tag = `#${i} ${z.id} ${JSON.stringify(z.pfad)}`;
    const q = byId.get(z.id);
    if (!q) return fehler.push(`${tag}: Frage fehlt`);
    if (!Array.isArray(z.pfad) || !z.pfad.length) return fehler.push(`${tag}: pfad leer`);
    if (!('neu' in z) && z.entfernen !== true) fehler.push(`${tag}: weder neu noch entfernen`);
    if (!z.fund) fehler.push(`${tag}: fund fehlt`);
    const ist = hole(q, z.pfad);
    if (z.alt === null) { if (ist !== undefined) fehler.push(`${tag}: alt null, Pfad belegt`); }
    else if (JSON.stringify(ist) !== JSON.stringify(z.alt)) fehler.push(`${tag}: alt stimmt nicht`);
  });
  // Kopie anwenden + Strukturregeln
  const kopie = JSON.parse(JSON.stringify(fragen.filter(f => liste.some(z => z.id === f.id))));
  const kb = new Map(kopie.map(f => [f.id, f]));
  for (const z of liste) { const q = kb.get(z.id); if (q) try { setze(q, z.pfad, z.neu, z.entfernen); } catch (e) { fehler.push(`${z.id}: anwenden ${e.message}`); } }
  for (const q of kopie) {
    const o = q.optionen, n = Array.isArray(o) ? o.length : 0;
    if (q.typ === 'mc' || q.unterTyp === 'mc') {
      if (!(q.loesungIndex >= 0 && q.loesungIndex < n)) fehler.push(`${q.id}: loesungIndex außerhalb`);
      if ('loesungIndizes' in q) fehler.push(`${q.id}: mc mit loesungIndizes`);
    }
    if (q.typ === 'mehrfach') {
      if (!Array.isArray(q.loesungIndizes) || !q.loesungIndizes.every(x => x >= 0 && x < n)) fehler.push(`${q.id}: loesungIndizes außerhalb`);
      if ('loesungIndex' in q) fehler.push(`${q.id}: mehrfach mit loesungIndex`);
      if (q.loesungIndizes && q.loesungIndizes.length >= n) fehler.push(`${q.id}: kein Distraktor`);
    }
    if (q.distraktorErklaerungen && n && q.distraktorErklaerungen.length !== n) fehler.push(`${q.id}: ${q.distraktorErklaerungen.length} Erklärungen für ${n} Optionen`);
    if ((q.typ === 'dropdown' || q.typ === 'lueckentext') && Array.isArray(q.luecken)) {
      const m = (q.frage.match(/___/g) || []).length;
      if (m !== q.luecken.length) fehler.push(`${q.id}: ${m} Lücken im Text, ${q.luecken.length} in luecken`);
    }
    if (![1, 2, 3, 4].includes(q.schwierigkeit)) fehler.push(`${q.id}: schwierigkeit ${q.schwierigkeit}`);
  }
  return fehler;
}

function probe() {
  // Fälle mit bekannter Antwort: 1 grün, 5 rot (Grenzfälle: alt falsch, alt null bei belegtem Pfad, fehlende ID,
  // Optionen ohne Erklärung, Lücke ohne ___).
  const F = [
    { id: 'X-1', typ: 'mc', schwierigkeit: 2, optionen: ['a', 'b'], loesungIndex: 0, distraktorErklaerungen: ['', 'x'], frage: 'f' },
    { id: 'X-2', typ: 'dropdown', schwierigkeit: 2, frage: 'A ___ B ___', luecken: [{}, {}] },
  ];
  const faelle = [
    ['gruen', [{ id: 'X-1', pfad: ['frage'], alt: 'f', neu: 'g', fund: 't' }], 0],
    ['alt falsch', [{ id: 'X-1', pfad: ['frage'], alt: 'nein', neu: 'g', fund: 't' }], 1],
    ['alt null, belegt', [{ id: 'X-1', pfad: ['frage'], alt: null, neu: 'g', fund: 't' }], 1],
    ['ID fehlt', [{ id: 'X-9', pfad: ['frage'], alt: 'f', neu: 'g', fund: 't' }], 1],
    ['Option ohne Erklärung', [{ id: 'X-1', pfad: ['optionen', 2], alt: null, neu: 'c', fund: 't' }], 1],
    ['Lücke entfernt, ___ bleibt', [{ id: 'X-2', pfad: ['luecken', 1], alt: {}, entfernen: true, fund: 't' }], 1],
  ];
  let ok = 0;
  for (const [name, liste, soll] of faelle) {
    const n = pruefe(JSON.parse(JSON.stringify(F)), liste).length;
    const gut = soll === 0 ? n === 0 : n >= soll;
    console.log(`${gut ? 'OK  ' : 'FALSCH'} ${name}: ${n} Fehler (soll ${soll ? '≥' + soll : 0})`);
    if (gut) ok++;
  }
  console.log(`probe ${ok}/${faelle.length}`);
  process.exit(ok === faelle.length ? 0 : 1);
}

if (process.argv[2] === '--probe') probe();
const datei = process.argv[2] || path.join(__dirname, 'aenderungen_pool_d.json');
const liste = JSON.parse(fs.readFileSync(datei, 'utf8'));
const fehler = pruefe(lade(), liste);
const ids = new Set(liste.map(z => z.id));
console.log(`${liste.length} Zeilen, ${ids.size} Fragen geprüft gegen den aktuellen Pool`);
for (const f of fehler) console.log('FEHLER', f);
console.log(fehler.length ? `URTEIL: ${fehler.length} Fehler` : 'URTEIL: alle alt-Werte stimmen, Struktur nach Anwenden ok');
process.exit(fehler.length ? 1 : 0);
