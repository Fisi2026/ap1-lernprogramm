/* mess_simulation.mjs (BR7/BR8): Testpruefungen 1 bis 6 mit der Ziehung der App bauen, Antworten einlesen, App gegen Pruefer vergleichen.
     node mess_simulation.mjs papier <nr> <ordner>     Pruefung ohne Loesungen (p<nr>.md)
     node mess_simulation.mjs korrektur <nr> <ordner>  Korrekturbogen aus antw_<stufe>_<nr>.json, ohne App-Ergebnis (k<nr>.md)
     node mess_simulation.mjs werte <nr> <ordner>      App gegen urteil_<nr>.json: je Pruefling Punkte und Abweichungen
     node mess_simulation.mjs --probe                  Musterantworten muessen 100, leere 0 Punkte geben
   Gezogen und bewertet wird mit den Funktionen der App, nicht mit einem Nachbau. Die Ziehung haengt vom Pool ab: Papier und
   Auswertung mit demselben Pool-Stand fahren (gezogen_<nr>.json haelt die IDs fest und wird verglichen). */
import { createRequire } from "node:module";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url), W = new URL("../../../", import.meta.url).pathname;
const { laden } = require(W + "tools/pool_laden.js"), L = require(W + "tools/kern.js");
const P = await import(W + "neu/src/kern/pruefung.ts");
const { teilPunkte, bestaetigbar, istOffen } = await import(W + "neu/src/kern/teilpunkte.ts");
const { PUNKTELISTE } = await import(W + "neu/src/kern/neutypen/punkteliste.ts");
const STUFEN = ["schwach", "mittel", "stark"], ABC = "ABCDEFGHIJKLMNOP";
const rngVon = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const misch = (n, rng) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** Die sechs Pruefungen nacheinander, mit dem Gedaechtnis der App (wie ein Lerner, der sechsmal startet). */
function ziehe() {
  const j = JSON.parse(readFileSync(W + "pool/pool_faelle.json", "utf8")), faelle = Array.isArray(j) ? j : j.faelle;
  const pool = laden().fragen.filter((f) => !String(f.id).startsWith("FALL")), aus = [], echt = Math.random;
  let benutzt = [];
  for (let nr = 1; nr <= 6; nr++) {
    const rng = rngVon(20260 + nr);
    Math.random = rng;
    const punkte = P.wuerfelPunkte(4, 20, 30, 100, rng), p = P.baueAP1Pruefung({ pool, faelle, benutzt, anzahl: 40, punkte, rng });
    benutzt = p.benutzt;
    aus.push({ nr, punkte, fragen: p.fragen.map((f, i) => ({ f, mix: mischung(f, rngVon(nr * 1000 + i)) })) });
  }
  Math.random = echt;
  return aus;
}
const wirk = (f) => (f.typ === "bild" ? f.unterTyp || "mc" : f.typ);
/** Buchstabe k steht fuer den Eintrag mix[k]; bei der Zuordnung fuer einen Text der rechten Seite. */
function mischung(f, rng) {
  const t = wirk(f);
  if (t === "mc" || t === "mehrfach") return misch(f.optionen.length, rng);
  if (t === "reihenfolge") return misch(f.schritte.length, rng);
  if (t === "dropdown") return f.luecken.map((l) => misch(l.optionen.length, rng));
  if (t === "zuordnung") { const r = [...new Set(f.paare.map((p) => p[1]))]; return misch(r.length, rng).map((i) => r[i]); }
  return null;
}
const text = (x) => (typeof x === "string" ? x : x?.text ?? x?.aussage ?? JSON.stringify(x));
const liste = (eintraege) => eintraege.map((x, k) => `  ${ABC[k]}) ${text(x)}`).join("\n");
const zellen = (f) => f.zeilen.flatMap((z, r) => z.flatMap((c, s) => (Array.isArray(c?.loesung) ? [`${r},${s}`] : [])));

/** Aufgabentext samt Angabe, wie geantwortet wird – nie mit Loesung. */
function aufgabe(f, mix) {
  const t = wirk(f), z = [];
  z.push(f.frage);
  if (f.svg) z.push("Bild (SVG-Quelltext): " + f.svg);
  const wie = (s) => z.push("ANTWORTFORM: " + s);
  switch (t) {
    case "mc": z.push(liste(mix.map((i) => f.optionen[i]))); wie('ein Buchstabe, z. B. "B"'); break;
    case "mehrfach": z.push(liste(mix.map((i) => f.optionen[i]))); wie('Liste aller richtigen Buchstaben, z. B. ["A","C"]'); break;
    case "dropdown": f.luecken.forEach((l, n) => z.push(`Lücke ${n + 1}:\n` + liste(mix[n].map((i) => l.optionen[i])))); wie('je Lücke ein Buchstabe, z. B. ["A","C"]'); break;
    case "zuordnung": f.paare.forEach((p, i) => z.push(`  ${i + 1}. ${p[0]}`)); z.push("Zuordnen zu:\n" + liste(mix)); wie('je Nummer ein Buchstabe, z. B. ["B","A","B"]'); break;
    case "reihenfolge": z.push(liste(mix.map((i) => f.schritte[i]))); wie('Buchstaben in richtiger Reihenfolge, z. B. ["C","A","B"]'); break;
    case "mtf": f.aussagen.forEach((a, i) => z.push(`  ${i + 1}. ${text(a)}`)); wie('je Aussage "W" oder "F", z. B. ["W","F"]'); break;
    case "kalkulation": { let n = 0; z.push(f.kopf.join(" | ")); f.zeilen.forEach((r) => z.push(r.map((c) => (Array.isArray(c.loesung) ? `[Feld ${++n}]` : c.v)).join(" | "))); wie("je Feld ein Text, in der Reihenfolge der Felder"); break; }
    case "rechenassistent": f.schritte.forEach((s, i) => z.push(`  Schritt ${i + 1}: ${s.text}${s.einheit ? " (in " + s.einheit + ")" : ""}`)); wie("je Schritt ein Text"); break;
    case "konsole": f.aufgaben.forEach((s, i) => z.push(`  Befehl ${i + 1}: ${s.prompt}`)); wie("je Aufgabe ein Befehl als Text"); break;
    case "lueckentext": wie(`Liste mit ${f.luecken.length} Texten, je Lücke ___ einer`); break;
    case "freitext": case "erklaeren": { const n = f.punkteliste?.nennungen; wie(n ? `Liste mit genau ${n} Texten (${n} Eingabefelder)` : "ein Text in eigenen Worten"); break; }
    case "rechenweg": wie(`{"zeilen": ["Rechenschritt", …], "ergebnis": "Ergebnis"}${f.einheit ? " (in " + f.einheit + ")" : ""}`); break;
    case "netzplan": z.push(...f.vorgaenge.map((v) => `  ${v.id}: ${v.name}, Dauer ${v.dauer}, Vorgänger ${v.vorgaenger.join(", ") || "–"}`), "Gegeben: " + JSON.stringify(f.gegeben));
      wie(`{"felder": {"A": {${f.abfrage.felder.map((x) => `"${x}": "0"`).join(", ")}}, …}, "kritischerPfad": ["A", …], "projektdauer": "0"}`); break;
    case "felder": z.push(f.spalten.join(" | ")); f.zeilen.forEach((r) => z.push(r.map((c) => c.fest ?? `[Feld ${c.id}${c.einheit ? ", in " + c.einheit : ""}${c.optionen ? ", Auswahl: " + c.optionen.join(" / ") : ""}]`).join(" | ")));
      wie(f.nennungen ? `{"zeilen": [{"0": "…", "1": "…"}, …]} mit ${f.nennungen} Zeilen` : '{"<Feldname>": "Text", …}'); break;
    case "diagramm": z.push(`Palette ${f.palette}, vorgegeben: ${JSON.stringify(f.vorgabe ?? {})}`);
      wie('{"knoten": [{"id": "k1", "art": "…", "name": "…"}], "kanten": [{"von": "…", "nach": "…", "art": "…"}]} nur Ergänzungen, Vorgegebenes per id verbinden. '
        + (f.palette === "aktivitaet" ? "Knotenarten: aktion, ende, ablaufende, entscheidung, zusammenfuehrung, teilung, synchronisation (nur aktion mit name); Kantenart: fluss (Bedingung im Feld name)." : 'Klassen: art klasse, dazu "attribute": ["…"], "methoden": ["…"]; Beziehungen: assoziation, aggregation, komposition, vererbung, dazu "vonMult": "1", "nachMult": "0..*". Anwendungsfall: akteur, usecase.')); break;
    default: throw new Error("Typ ohne Papierform: " + t);
  }
  return z.join("\n");
}
/** Antwort des Prueflings in die Form, die die App speichert. */
function eingabe(f, mix, a) {
  if (a === null || a === undefined || a === "") return undefined;
  const t = wirk(f), nr = (b, m) => m[ABC.indexOf(String(b).trim().toUpperCase())];
  switch (t) {
    case "mc": return nr(a, mix);
    case "mehrfach": case "reihenfolge": return a.map((b) => nr(b, mix));
    case "dropdown": return a.map((b, n) => nr(b, mix[n]));
    case "zuordnung": return Object.fromEntries(a.map((b, i) => [i, f.paare.findIndex((p) => p[1] === nr(b, mix))]).filter((x) => x[1] >= 0));
    case "mtf": return a.map((b) => (b === "W" ? true : b === "F" ? false : undefined));
    case "kalkulation": return Object.fromEntries(zellen(f).map((k, i) => [k, a[i]]));
    case "freitext": case "erklaeren": return Array.isArray(a) ? { text: a.join("\n"), nennungen: a } : { text: a };
    case "rechenassistent": case "konsole": case "lueckentext": return a.map((x) => String(x ?? ""));
    case "diagramm": { const n = (l) => l?.map((x) => (typeof x === "string" ? { name: x } : x));
      return { werte: { knoten: (a.knoten ?? []).map((k) => ({ name: "", ...k, ...(k.attribute ? { attribute: n(k.attribute) } : {}), ...(k.methoden ? { methoden: n(k.methoden) } : {}) })),
        kanten: (a.kanten ?? []).map((k) => { const v = k.vonMult ?? k.multVon, m = k.nachMult ?? k.multNach; return v || m ? { ...k, kard: [v ?? "", m ?? ""] } : k; }) } }; }
    case "felder": return { werte: Object.fromEntries(Object.entries(a).map(([k, v]) => [k.replace(/^Feld /, ""), v])) };   // manche Prueflinge schreiben „Feld n“
    default: return { werte: a };
  }
}
/** Musterantwort in Papierform. */
function muster(f, mix) {
  const t = wirk(f), b = (i, m) => ABC[m.indexOf(i)];
  switch (t) {
    case "mc": return b(f.loesungIndex, mix);
    case "mehrfach": return f.loesungIndizes.map((i) => b(i, mix));
    case "reihenfolge": return f.schritte.map((_, i) => b(i, mix));
    case "dropdown": return f.luecken.map((l, n) => b(l.loesung, mix[n]));
    case "zuordnung": return f.paare.map((p) => b(p[1], mix));
    case "mtf": return f.aussagen.map((a) => (a.wahr ? "W" : "F"));
    case "kalkulation": return zellen(f).map((k) => { const [r, s] = k.split(","); return f.zeilen[r][s].loesung[0]; });
    case "rechenassistent": return f.schritte.map((s) => s.loesung[0]);
    case "konsole": return f.aufgaben.map((s) => s.akzeptiert[0]);
    case "lueckentext": return f.luecken.map((l) => (Array.isArray(l) ? l[0] : l));
    case "freitext": case "erklaeren": return f.musterloesung;
    default: return L.neuLoesung(f).werte;
  }
}
const offen = (f) => istOffen(f);
/** Anteil der App ohne Eingriff, mit „alle Vorschlaege uebernehmen“ und ehrlich nach dem Pruefer bestaetigt. */
function app(f, e, urteil) {
  if (e === undefined) return { ohne: 0, blind: 0, ehrlich: 0 };
  const ohne = teilPunkte(f, e);
  if (!bestaetigbar(f)) return offen(f) ? { ohne: 0, blind: 1, ehrlich: Math.round((urteil?.anteil ?? 0) * 2) / 2 } : { ohne, blind: ohne, ehrlich: ohne };
  const u = offen(f) ? PUNKTELISTE.bewerte(f.punkteliste, e.nennungen ?? e.text, f.musterloesung) : L.neuUrteile(f, e);
  const mit = (g) => teilPunkte(f, { ...e, fertig: true, bestaetigt: Object.fromEntries(u.map((x) => [x.id, g(x)])) });
  return { ohne, blind: mit((x) => x.vorschlag), ehrlich: urteil?.kp ? mit((x) => urteil.kp[x.id] === true) : mit((x) => x.vorschlag), urteile: u };
}
const punkteVon = (p, teil) => P.simErgebnis(p.fragen.map((x) => x.f), teil, p.punkte);
const lies = (d, n) => JSON.parse(readFileSync(`${d}/${n}`, "utf8"));

const [befehl, nrText, ordner] = process.argv.slice(2), alle = ziehe(), p = alle[Number(nrText) - 1];
if (befehl === "--probe") {
  let rot = 0;
  for (const q of alle) {
    const teil = q.fragen.map(({ f, mix }) => { const e = eingabe(f, mix, muster(f, mix)); const a = offen(f) ? 1 : app(f, e).blind; if (a < 1) { rot++; console.log("ROT", q.nr, f.id, wirk(f), a); } return a; });
    const voll = punkteVon(q, teil), leer = punkteVon(q, q.fragen.map(({ f }) => app(f, undefined).ohne));
    if (voll.punkte !== 100 || leer.punkte !== 0) rot++;
    q.fragen.forEach(({ f, mix }) => aufgabe(f, mix));
  }
  console.log(rot ? "PROBE ROT" : "PROBE OK"); process.exit(rot ? 1 : 0);
}
if (befehl === "papier") {
  const z = [`# Prüfung ${p.nr} (90 Minuten, ${p.fragen.length} Fragen)`]; let fall = "";
  p.fragen.forEach(({ f, mix }, i) => { z.push(`\n## ${i + 1}`); if (f.fallSzenario && fall !== f.fallSzenario) { z.push("Ausgangslage (gilt für alle Teilaufgaben des Falls): " + f.fallSzenario); fall = f.fallSzenario; } z.push(aufgabe(f, mix)); });
  writeFileSync(`${ordner}/p${p.nr}.md`, z.join("\n") + "\n");
  writeFileSync(`${ordner}/gezogen_${p.nr}.json`, JSON.stringify({ punkte: p.punkte, ids: p.fragen.map((x) => x.f.id) }));
  console.log(`p${p.nr}.md: ${p.fragen.length} Fragen, Punkte je Aufgabe ${p.punkte.join("/")}, bestätigen oder selbst bewerten: ${p.fragen.filter((x) => offen(x.f) || bestaetigbar(x.f)).length}`);
}
if (befehl === "korrektur" || befehl === "werte") {
  if (existsSync(`${ordner}/gezogen_${p.nr}.json`) && lies(ordner, `gezogen_${p.nr}.json`).ids.join() !== p.fragen.map((x) => x.f.id).join()) throw new Error("Pool hat sich geändert: andere Fragen gezogen");
  const antw = Object.fromEntries(STUFEN.map((s) => [s, lies(ordner, `antw_${s}_${p.nr}.json`)]));
  if (befehl === "korrektur") {
    const z = [`# Korrekturbogen Prüfung ${p.nr}`]; let fall = "";
    p.fragen.forEach(({ f, mix }, i) => {
      z.push(`\n## ${i + 1}`); if (f.fallSzenario && fall !== f.fallSzenario) { z.push("Ausgangslage: " + f.fallSzenario); fall = f.fallSzenario; }
      z.push(aufgabe(f, mix), "LÖSUNGSHINWEIS: " + JSON.stringify(muster(f, mix)));
      if (f.punkteliste) z.push("KERNPUNKTE: " + f.punkteliste.punkte.map((x) => `${x.id} (${x.punkte} P): ${x.text}`).join(" · ") + ` · Maximum ${PUNKTELISTE.maximum(f.punkteliste)} P`);
      if (wirk(f) === "rechenweg") z.push("Punkte: " + [...f.zwischen, f.ergebnis].map((x) => `${x.name ?? x.id} ${x.punkte}`).join(", "));
      ["X", "Y", "Z"].forEach((n, k) => z.push(`Prüfling ${n}: ${JSON.stringify(antw[STUFEN[(k + p.nr) % 3]][i + 1] ?? "")}`));
    });
    writeFileSync(`${ordner}/k${p.nr}.md`, z.join("\n") + "\n");
  } else {
    const urteil = lies(ordner, `urteil_${p.nr}.json`);
    ["X", "Y", "Z"].forEach((n, k) => {
      const s = STUFEN[(k + p.nr) % 3], u = urteil[n], r = p.fragen.map(({ f, mix }, i) => app(f, eingabe(f, mix, antw[s][i + 1]), u[i + 1]));
      const prue = punkteVon(p, u ? p.fragen.map((_, i) => u[i + 1].anteil) : []), e = (w) => punkteVon(p, r.map((x) => x[w]));
      console.log(`Prüfung ${p.nr} ${s}: Prüfer ${prue.punkte} (Note ${prue.note.note}) | ohne Eingriff ${e("ohne").punkte} (${e("ohne").note.note}) | alle Vorschläge ${e("blind").punkte} (${e("blind").note.note}) | ehrlich ${e("ehrlich").punkte} (${e("ehrlich").note.note})`);
      p.fragen.forEach(({ f }, i) => { const d = r[i].ehrlich - u[i + 1].anteil, b = r[i].blind - u[i + 1].anteil;
        if (Math.abs(d) > 0.05 || Math.abs(b) > 0.05) console.log(`  ${i + 1} ${f.id} ${wirk(f)} Prüfer ${u[i + 1].anteil} ohne ${r[i].ohne.toFixed(2)} Vorschlag ${r[i].blind.toFixed(2)} ehrlich ${r[i].ehrlich.toFixed(2)}`); });
    });
  }
}
