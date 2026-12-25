#!/usr/bin/env node
"use strict";
/* tools/fragenwerkstatt.js – EIN Aufruf prueft eine Frage nach allen Regeln (Grosse Pruefung, PR1, 22.12.2026).

   WARUM: Neue Fragen mussten bisher durch rund zehn Werkzeuge, einzeln und aus dem Gedaechtnis, dazu durch die Liste
   docs/befunde/pruefung_2026-12/lehren.md von Hand. Hier laeuft beides zusammen.

   Aufruf:
     node tools/fragenwerkstatt.js M01-003 FALL-01c        Fragen aus dem Pool pruefen
     node tools/fragenwerkstatt.js --batch neu.json        NEUE oder umgeschriebene Fragen pruefen, BEVOR sie im Pool stehen
                                                           (Array; IDs, die es gibt, gelten als neue Fassung; auch ganze Faelle)
     node tools/fragenwerkstatt.js --regeln [W05,W12]      nur die Textregeln ueber den ganzen Pool, Zahl und IDs je Regel
     node tools/fragenwerkstatt.js --probe                 Gegenprobe: je Regel ein Fall rot und einer gruen
     --schnell                                             nur die Textregeln, ohne die vorhandenen Waechter
     --teil AP2                                            neue Frage darf AP2 sein (sonst ist ap1 = 0 ein Fehler)

   AUSGABE: FEHLER (muss weg, rc 1) und LESEN (Verdacht, von Hand beurteilen, rc bleibt 0).
   ABLAUF bei --batch: eine Wegwerf-Kopie des Repos bekommt den Pool samt neuen Fragen, darin laufen die vorhandenen
   Waechter gleichzeitig. Der Arbeitsbaum wird nie beschrieben. Eintragen: als Textblock, regeln/pool.md Abschnitt 9.
   SOLLWERTE: feste Zahlen (z. B. verweis.bestand.test.ts, sollwerte.env) aendern sich mit jeder neuen Frage; die zieht das
   Kontroll-Paket nach, die Werkstatt prueft sie nicht.
   GRENZE: Ob eine Frage fachlich stimmt, sieht kein Werkzeug. Gegenpruefung bleibt Pflicht. */
const fs = require("fs"), os = require("os"), path = require("path");
const { spawn } = require("child_process");
const L = require("./kern.js");
const { PUNKTELISTE } = require(path.join(__dirname, "..", "neu", "src", "kern", "neutypen", "punkteliste.ts"));
const { istWortsalat } = require(path.join(__dirname, "..", "neu", "src", "kern", "wortsalat.ts"));
const TIPP = require("./tipp_regeln.js");
const WURZEL = path.join(__dirname, "..");

/** @typedef {any} Frage */
/* ------------------------------------------------------------------ Hilfen */
const typVon = (/** @type {Frage} */ f) => (f.typ === "bild" ? f.unterTyp || f.typ : f.typ);
/** Alle Texte eines Objekts, Feldgrenze ist ein Zeilenumbruch. @param {any} o @returns {string} */
function werte(o) {
  if (typeof o === "string") return o;
  if (Array.isArray(o)) return o.map(werte).join("\n");
  if (o && typeof o === "object") return Object.values(o).map(werte).join("\n");
  return o === undefined || o === null ? "" : String(o);
}
/** Was der Lerner als WAHR liest: ohne falsche Optionen und ohne Verwaltungsfelder. @param {Frage} f */
function wahr(f) {
  const r = Array.isArray(f.loesungIndizes) ? f.loesungIndizes : [f.loesungIndex];
  const opt = Array.isArray(f.optionen) ? f.optionen.filter((/** @type {any} */ _, /** @type {number} */ i) => r.includes(i)) : [];
  return werte([f.frage, opt, f.erklaerungKurz, f.erklaerungLang, f.musterloesung, f.paare]);
}
const erklaerung = (/** @type {Frage} */ f) => werte([f.erklaerungKurz, f.erklaerungLang]);
/** Auswahllisten einer Frage: [{opt, richtig[]}] @param {Frage} f @returns {{opt:string[], richtig:number[]}[]} */
function listen(f) {
  /** @type {{opt:string[], richtig:number[]}[]} */ const aus = [];
  const dazu = (/** @type {any} */ o, /** @type {any} */ r) => { if (Array.isArray(o)) aus.push({ opt: o.map(String), richtig: Array.isArray(r) ? r : [r] }); };
  if (f.optionen) dazu(f.optionen, f.loesungIndizes || f.loesungIndex);
  if (Array.isArray(f.luecken)) for (const l of f.luecken) if (l && l.optionen) dazu(l.optionen, l.loesung);
  for (const s of ["schritt1", "schritt2"]) if (f[s]) dazu(f[s].optionen, f[s].loesungIndex);
  return aus;
}
/** erste Fundstelle mit Umfeld @param {RegExp} re @param {string} t */
function stelle(re, t) {
  const m = re.exec(t);
  return m ? "…" + t.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, " ") + "…" : "";
}
const zahl = (/** @type {string} */ s) => Number(s.replace(/\./g, "").replace(",", "."));

/* Gleichungen „36 h · 92 €/h = 3.312 €“ in Texten nachrechnen. Bewusst eng: nur Zahlen, Einheiten und + − · ÷, keine Klammern. */
const Z = "\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?";
const EINH = "(?:[ \\u00a0]?(?:%|€|[A-Za-zÄÖÜäöüß²³]+)(?:\\/[A-Za-zÄÖÜäöüß]+)?)?";
const GLEICHUNG = new RegExp("(?:" + Z + ")" + EINH + "(?:(?: ?[·×*+−–÷/-]| :) ?(?:" + Z + ")" + EINH + ")+ ?= ?-?(?:" + Z + ")(?![\\d.,]*\\d| ?[·×*+−–÷:/-] ?\\d)", "g");
const KETTE = new RegExp("^" + EINH + " ?[·×*+−–÷/] ?\\d");
/** @param {string} text @returns {string[]} Gleichungen, die nicht aufgehen */
function falscheGleichungen(text) {
  const aus = [];
  for (const m of text.matchAll(GLEICHUNG)) {
    const davor = text.slice(0, m.index).trimEnd().slice(-1);
    if (/[·×*+−–÷/\-^]/.test(davor) || /[.,\d]$/.test(text.slice(0, m.index))) continue;   // Teil einer laengeren Rechnung oder Zahl
    if (davor === ":" && /\d ?:$/.test(text.slice(0, m.index).trimEnd())) continue;
    if (KETTE.test(text.slice(m.index + m[0].length))) continue;                 // „= 0,4 kW × 24 h = 9,6 kWh“: Zwischenschritt
    const [links = "", rechts = ""] = m[0].split("=");
    if (/^\d+\/\d+$/.test(links.trim()) || /\d+:\d\d\b/.test(links)) continue;   // Bruch als Name, Uhrzeit
    const teile = [...links.matchAll(new RegExp("([·×*+−–÷:/-]?) ?(" + Z + ")(" + EINH + ")", "g"))];
    const strich = teile.some((t) => /[+−–-]/.test(t[1] || ""));
    if (strich && teile.some((t) => /%/.test(t[3] || ""))) continue;             // „100 + 19 %“ ist keine Zahl plus Zahl
    const einheiten = new Set(teile.map((t) => (t[3] || "").trim()).filter(Boolean));
    if (strich && einheiten.size > 1) continue;                                  // „1 h + 30 min“
    let summe = 0, glied = NaN, vz = 1;
    for (const t of teile) {
      let w = zahl(t[2] || ""); const op = t[1] || "";
      if (/%/.test(t[3] || "") && teile.length > 1) w /= 100;
      if (Number.isNaN(glied)) glied = w;
      else if (/[·×*]/.test(op)) glied *= w;
      else if (/[÷:/]/.test(op)) glied /= w;
      else { summe += vz * glied; vz = op === "+" ? 1 : -1; glied = w; }
    }
    const ist = summe + vz * glied, soll = zahl(rechts.trim().replace(/^-/, "")) * (rechts.trim().startsWith("-") ? -1 : 1);
    const stellen = (rechts.split(",")[1] || "").replace(/\D.*/, "").length;
    const nah = (/** @type {number} */ a) => Math.abs(a - soll) <= 0.51 * 10 ** -stellen + 1e-9;
    if (nah(ist) || nah(ist * 100) || nah(ist / 100)) continue;                  // · 100 = Prozentwert
    if (/^ ?[kMGT][A-Za-z]/.test(text.slice(m.index + m[0].length)) && (nah(ist / 1e3) || nah(ist / 1e6) || nah(ist / 1e9))) continue;   // Wh -> kWh
    aus.push(m[0] + "  (gerechnet " + String(Math.round(ist * 10000) / 10000).replace(".", ",") + ")");
  }
  return aus;
}
/** Zieht den Variablenraum gleichmaessig ab (kein Zufall) und nennt Schritte, deren Rundung der Lerner nicht kennt. @param {Frage} f */
function rundungUngenannt(f) {
  const aus = new Set();
  const rundeText = /(?<!g)rund|nachkomma|ganze[nrs]? |cent/i;
  for (let k = 0; k < 40; k++) {
    let i = 0;
    const w = Object.fromEntries(Object.entries(f.variablen || {}).map(([n, d]) => [n, L.zieheWert(d, () => ((k * 0.618034 + ++i * 0.37) % 1))]));
    (f.schritte || []).forEach((/** @type {any} */ s, /** @type {number} */ n) => {
      if (typeof s.formel !== "string") return;
      let roh; try { roh = L.evalFormel(s.formel, w); } catch { return; }
      const d = typeof s.dezimalen === "number" ? s.dezimalen : 2;
      w["s" + (n + 1)] = Math.round(roh * 10 ** d) / 10 ** d;
      if (Math.abs(w["s" + (n + 1)] - roh) > 1e-7 && !rundeText.test(s.text + " " + f.frage)) aus.add(n + 1);
    });
  }
  return [...aus];
}
/** Punkte, die die eigene Musterloesung bekommt. @param {Frage} f */
function musterPunkte(f) {
  const max = PUNKTELISTE.maximum(f.punkteliste);
  const ein = f.punkteliste.nennungen ? PUNKTELISTE.loesung(f.punkteliste) : f.musterloesung;
  const u = PUNKTELISTE.bewerte(f.punkteliste, ein, f.musterloesung);
  return { max, ist: u.filter((/** @type {any} */ x) => x.vorschlag).reduce((/** @type {number} */ s, /** @type {any} */ x) => s + x.punkte, 0),
    fehlt: u.filter((/** @type {any} */ x) => !x.vorschlag).map((/** @type {any} */ x) => x.id) };
}

/** @type {Map<string, Set<string>>} */ const KURS = new Map();
/** Abschnittsnummern der Kursdatei eines Moduls (aus den Ueberschriften). @param {string} modul @returns {Set<string>} */
function abschnitte(modul) {
  let da = KURS.get(modul);
  if (!da) {
    const datei = fs.readdirSync(WURZEL).find((n) => n.startsWith(modul + "_") && n.endsWith(".md"));
    const text = datei ? fs.readFileSync(path.join(WURZEL, datei), "utf8") : "";
    da = new Set([...text.matchAll(/^#{1,4} [^\n]*?(\d\.\d{1,2})(?![\d.]*\d)/gm)].map((m) => m[1] || ""));
    KURS.set(modul, da);
  }
  return da;
}

/* ------------------------------------------------------------------ Regeln
   art F = Fehler, L = lesen. nurNeu = gilt nur fuer Fragen, deren ID es noch nicht gibt. ja/nein = Gegenprobe (muss treffen / darf nicht). */
const RE = (/** @type {RegExp} */ re, /** @type {(f:Frage)=>string} */ woher = werte) => (/** @type {Frage} */ f) => stelle(re, woher(f));
const NICHT_AP1 = /\bRAID\b|\bSQL\b|ER-Modell|ER-Diagramm|Entity-Relationship|Normalform|\bVLANs?\b|\bNAT\b|\bPAT\b|Spanning Tree|\bSTP\b|DHCPv6|\bDMZ\b|\bIDS\b|\bIPS\b|Stern-?Topologie|Ringtopologie|Bustopologie|Primärbereich|Sekundärbereich|Tertiärbereich|Struktogramm|Programmablaufplan|\bPAP\b/;
/** @typedef {{id:string, art:"F"|"L", nurNeu?:boolean, titel:string, pruefe:(f:Frage)=>string|undefined|false, ja:Frage, nein:Frage}} Regel */
/** @type {Regel[]} */
const REGELN = [
  { id: "W01", art: "L", titel: "festes Datum mit Jahr veraltet", pruefe: RE(/\b\d{1,2}\.\s?(?:\d{1,2}\.|[A-Z][a-zä]+ )20(2[4-9]|3\d)\b/, (f) => werte([f.frage, f.optionen, f.schritt1, f.schritt2])),
    ja: { frage: "Bis zum 31.12.2026 soll …" }, nein: { frage: "Bis zum Jahresende soll …" } },
  { id: "W02", art: "L", titel: "Datenschutzbeauftragte oder Betriebsrat: beraten, genehmigen, bestimmen mit?", pruefe: RE(/(Datenschutzbeauftragte\w*|Betriebsrat\w*)[^\n.]{0,60}(zustimm|genehmig|Veto|verantwort)|beauftragte.{0,40}verantwort/i, wahr),
    ja: { erklaerungKurz: "Der Datenschutzbeauftragte muss genehmigen." }, nein: { erklaerungKurz: "Der Datenschutzbeauftragte berät." } },
  { id: "W03", art: "L", titel: "Artikel vor der Lücke verrät das Geschlecht", pruefe: RE(/\b(eine[mnrs]?|ein|der|die|das|dem|den|des)\s+_{3}/i, (f) => (f.luecken && f.luecken.some((/** @type {any} */ l) => l && l.optionen) ? f.frage : "")),
    ja: { frage: "Eine ___ verbindet", luecken: [{ optionen: ["Router", "Bridge"], loesung: 1 }] }, nein: { frage: "Es verbindet: ___", luecken: [{ optionen: ["Router"], loesung: 0 }] } },
  { id: "W04", art: "L", titel: "zwei Lücken nebeneinander, vertauschbar?", pruefe: RE(/_{3}[ ,]*(und|oder|sowie)( de[nrm]| die| das| eine[nmr]?)? _{3}/, (f) => f.frage || ""),
    ja: { frage: "in den ___ und den ___" }, nein: { frage: "vorn ___, hinten folgt die ___" } },
  { id: "W05", art: "L", titel: "richtige Antwort steht wörtlich in der Frage", pruefe: (f) => {
      const t = " " + String(f.frage || "").toLowerCase() + " ";
      for (const l of listen(f)) for (const i of l.richtig) {
        const o = String(l.opt[i] || "").trim().toLowerCase();
        if (o.length < 2 || (o.length < 4 && !/\d/.test(o))) continue;
        const drin = (/** @type {string} */ x) => new RegExp("(?<![\\wäöüß.,])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\wäöüß]|[.,]\\d)").test(t);
        if (drin(o) && !l.opt.every((x) => drin(x.trim().toLowerCase()))) return "„" + l.opt[i] + "“";
      }
      return ""; },
    ja: { frage: "Es sind 24 Ports da. Wie viele?", optionen: ["12", "24"], loesungIndex: 1 }, nein: { frage: "Es sind 240 Ports da. Wie viele?", optionen: ["12", "24"], loesungIndex: 1 } },
  { id: "W06", art: "L", titel: "GPL: Quellcode steht den Empfängern zu, nicht der Öffentlichkeit", pruefe: RE(/GPL[^\n]{0,200}veröffentlich|veröffentlich[^\n]{0,80}GPL/, wahr),
    ja: { erklaerungKurz: "GPL: Code muss veröffentlicht werden" }, nein: { erklaerungKurz: "GPL: Empfänger erhalten den Quellcode" } },
  { id: "W07", art: "L", titel: "169.254 bei fehlendem Kabel (Windows zeigt „Medium getrennt“)", pruefe: (f) => { const t = wahr(f); return /169\.254/.test(t) && /Kabel[^.\n]{0,25}(abgezogen|gezogen|\bab\b|locker|defekt|nicht gesteckt)|LED[^.\n]{0,25}(aus\b|dunkel|erloschen)|kein Link/.test(t) ? stelle(/169\.254/, t) : ""; },
    ja: { frage: "Kabel ab, Adresse 169.254.3.7" }, nein: { frage: "DHCP aus, Adresse 169.254.3.7" } },
  { id: "W08", art: "L", titel: "Watt ist Leistungsaufnahme, Stromverbrauch steht in kWh", pruefe: RE(/\d ?k?W (Strom)?verbrauch|[Vv]erbrauch\w*:? (von |ca\. )?[\d.,]+ ?k?W\b(?!h| ?[·×*])/),
    ja: { frage: "Stromverbrauch: 45 W" }, nein: { frage: "Stromverbrauch: 45 kWh" } },
  { id: "W09", art: "L", titel: "APFS und Btrfs: Copy-on-Write, kein Journal", pruefe: RE(/(APFS|Btrfs)[^\n.]{0,60}[Jj]ournal|[Jj]ournal[^\n.]{0,60}(APFS|Btrfs)/, wahr),
    ja: { erklaerungKurz: "APFS nutzt Journaling" }, nein: { erklaerungKurz: "NTFS nutzt Journaling" } },
  { id: "W10", art: "L", titel: "Zutritt (Gebäude), Zugang (Anmeldung), Zugriff (Daten)", pruefe: RE(/Zugang[^\n.]{0,40}(Gebäude|Serverraum|Rechenzentrum)|(Gebäude|Serverraum|Rechenzentrum)[^\n.]{0,30}Zugang(?!s?daten)/, wahr),
    ja: { erklaerungKurz: "Zugang zum Serverraum" }, nein: { erklaerungKurz: "Zutritt zum Serverraum" } },
  { id: "W11", art: "L", titel: "„Inhaber“ einer GmbH, AG oder eG", pruefe: RE(/Inhaber\w*[^\n.]{0,60}(GmbH|\bAG\b|\beG\b)|(GmbH|\bAG\b|\beG\b)[^\n.]{0,40}Inhaber/),
    ja: { frage: "Die Inhaberin der Falk GmbH" }, nein: { frage: "Die Geschäftsführung der Falk GmbH" } },
  { id: "W12", art: "F", titel: "Rechenschritt rundet, der Text nennt es nicht", pruefe: (f) => { if (f.typ !== "rechenassistent" || !f.variablen) return ""; const s = rundungUngenannt(f); return s.length ? "Schritt " + s.join(", ") : ""; },
    ja: { typ: "rechenassistent", frage: "x", variablen: { a: { min: 1, max: 9, schritt: 1 } }, schritte: [{ text: "Teile durch 7.", formel: "a/7" }] },
    nein: { typ: "rechenassistent", frage: "x", variablen: { a: { min: 1, max: 9, schritt: 1 } }, schritte: [{ text: "Teile durch 7, runde auf 2 Nachkommastellen.", formel: "a/7", dezimalen: 2 }] } },
  { id: "W13", art: "F", titel: "Frage setzt eine andere Frage voraus", pruefe: RE(/(vorige|vorherige|vorigen|vorherigen|letzten) (Frage|Aufgabe)|siehe oben|wie zuvor berechnet/i, (f) => f.frage || ""),
    ja: { frage: "Nutze das Ergebnis der vorigen Aufgabe." }, nein: { frage: "Der vorherige Vorgang endet am Tag 4." } },
  { id: "W14", art: "F", titel: "Punktzahl im Text passt nicht zur Punkteliste", pruefe: (f) => {
      if (!f.punkteliste) return ""; const m = [...String(f.frage || "").matchAll(/\((\d+(?:,5)?) (?:Punkte?|P\.?)[:;)]/g)].map((x) => x[1] || ""); if (!m.length) return "";
      const max = PUNKTELISTE.maximum(f.punkteliste); return m.some((x) => zahl(x) === max) ? "" : "Text " + m.join(", ") + ", Liste " + max; },
    ja: { frage: "Nenne es (3 Punkte).", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } }, nein: { frage: "Nenne es (1 Punkt).", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } } },
  { id: "W15", art: "L", titel: "Mehrfachauswahl mit genau einer falschen Option", pruefe: (f) => (typVon(f) === "mehrfach" && f.optionen && f.optionen.length - (f.loesungIndizes || []).length === 1 ? "alle bis auf eine richtig" : ""),
    ja: { typ: "mehrfach", optionen: ["a", "b", "c", "d"], loesungIndizes: [0, 1, 2] }, nein: { typ: "mehrfach", optionen: ["a", "b", "c", "d"], loesungIndizes: [0, 1] } },
  { id: "W16", art: "F", titel: "Positionsverweis, obwohl Optionen gemischt werden", pruefe: (f) => (listen(f).length ? stelle(/\b(erste|zweite|dritte|vierte|letzte)n? (Option|Antwortmöglichkeit|Formulierung)\b|\b[Dd]ie (erste|zweite|dritte|vierte|letzte) Antwort\b|\b(Option|Antwort) [A-E]\b(?! ?\()/, werte([erklaerung(f), f.distraktorErklaerungen])) : ""),
    ja: { optionen: ["a", "b"], loesungIndex: 0, erklaerungKurz: "Die erste Formulierung ist zu eng." }, nein: { optionen: ["a", "b"], loesungIndex: 0, erklaerungKurz: "Die erste Phase ist zu eng." } },
  { id: "W17", art: "L", titel: "Merksatz mit „immer“, „nie“, „alle“: Ausnahme suchen", pruefe: RE(/Merke:[^\n]*\b(immer|nie|niemals|alle|jede[rs]?|ausschließlich)\b/, (f) => f.erklaerungLang || ""),
    ja: { erklaerungLang: "x\nMerke: Der Tarif gilt immer." }, nein: { erklaerungLang: "immer\nMerke: Der Tarif gilt meist." } },
  { id: "W18", art: "L", titel: "feste Zahl an Abmahnungen", pruefe: RE(/zweite Abmahnung|mehrere Abmahnungen|\d( bis \d| ?[–-] ?\d)? Abmahnungen/, wahr),
    ja: { erklaerungKurz: "Meist 2 bis 3 Abmahnungen." }, nein: { erklaerungKurz: "In der Regel erst nach einer Abmahnung." } },
  { id: "W19", art: "L", titel: "Bewerten oder Beurteilen ohne Maßstab in der Frage?", pruefe: (f) => (["freitext", "erklaeren"].includes(f.typ) ? stelle(/\b(Bewerte|Beurteile)n?\b/, f.frage || "") : ""),
    ja: { typ: "freitext", frage: "Bewerten Sie das Risiko." }, nein: { typ: "freitext", frage: "Nennen Sie das Risiko." } },
  { id: "W20", art: "L", titel: "Kurzerklärung ohne Inhalt", pruefe: RE(/unterscheiden sich in\b|haben (spezialisierte|unterschiedliche|verschiedene) (Aufgaben|Eigenschaften)|ist wichtig für/, (f) => f.erklaerungKurz || ""),
    ja: { erklaerungKurz: "Die Systeme unterscheiden sich in Größe." }, nein: { erklaerungKurz: "NTFS führt ein Journal, FAT32 nicht." } },
  { id: "W21", art: "L", titel: "Verb nennt die Vertragsart, nach der gefragt wird", pruefe: (f) => (/Vertragsart|welche[rn]? Vertrag|Vertragstyp/i.test(f.frage || "") ? stelle(/\b(kauft|verkauft|vermietet|mietet|verleiht|leiht|least|gekauft|gemietet)\b/, f.frage) : ""),
    ja: { frage: "Die Firma mietet Drucker. Welche Vertragsart liegt vor?" }, nein: { frage: "Die Firma bezieht Drucker. Welche Vertragsart liegt vor?" } },
  { id: "W22", art: "L", titel: "Wartung pauschal als Dienstvertrag", pruefe: RE(/Wartung[^\n.]{0,80}Dienstvertrag|Dienstvertrag[^\n.]{0,80}Wartung/, wahr),
    ja: { erklaerungKurz: "Wartung ist ein Dienstvertrag." }, nein: { erklaerungKurz: "Wartung mit Erfolgszusage ist ein Werkvertrag." } },
  { id: "W23", art: "L", titel: "Etiketten der Zuordnung enthalten einander", pruefe: (f) => {
      if (typVon(f) !== "zuordnung") return "";
      const e = [...new Set([...(f.paare || []).map((/** @type {any} */ p) => String(p[1])), ...(f.extra || []).map(String)])];
      for (const a of e) for (const b of e) if (a !== b && a.length > 2 && new RegExp("(?<![\\wäöüß])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\wäöüß])").test(b)) return "„" + a + "“ steckt in „" + b + "“";
      return ""; },
    ja: { typ: "zuordnung", paare: [["x", "Betriebsrat"], ["y", "Betriebsrat (JAV)"]] }, nein: { typ: "zuordnung", paare: [["x", "Betriebsrat"], ["y", "Gewerkschaft"]] } },
  { id: "W24", art: "L", titel: "Zuordnung: das linke Etikett nennt das rechte", pruefe: (f) => {
      if (typVon(f) !== "zuordnung") return "";
      const p = (f.paare || []).find((/** @type {any} */ x) => /[A-Za-zÄÖÜäöü]{4}/.test(String(x[1])) && String(x[0]).toLowerCase().includes(String(x[1]).toLowerCase()));
      return p ? "„" + p[1] + "“ in „" + String(p[0]).slice(0, 60) + "“" : ""; },
    ja: { typ: "zuordnung", paare: [["Router im Netz", "Router"]] }, nein: { typ: "zuordnung", paare: [["verbindet Netze", "Router"]] } },
  { id: "W25", art: "L", titel: "Musterlösung bekommt nicht alle Punkte", pruefe: (f) => { if (!f.punkteliste) return ""; const m = musterPunkte(f); return m.ist >= m.max ? "" : m.ist + " von " + m.max + ", fehlt: " + m.fehlt.join(", "); },
    ja: { musterloesung: "Es wird nichts genannt.", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } }, nein: { musterloesung: "Es wird ein Test gemacht.", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } } },
  { id: "W26", art: "L", titel: "Gleichung geht nicht auf", pruefe: (f) => falscheGleichungen(werte([f.musterweg, erklaerung(f), f.musterloesung])).join(" | "),
    ja: { erklaerungKurz: "36 h · 92 €/h = 3.213 €" }, nein: { erklaerungKurz: "Techniker: 36 h · 92 €/h = 3.312 €, 20 % von 50 = 10, 1/3 = 0,33, 2 + 3 · 4 = 14" } },
  { id: "W27", art: "F", titel: "gerades Anführungszeichen im deutschen Text", pruefe: RE(/„[^"“\n]{0,120}"/),
    ja: { frage: "„Netz\" ist" }, nein: { frage: "„Netz“ ist" } },
  { id: "W28", art: "L", titel: "Anklickbild: gezeichnete Kästen ohne Zone", pruefe: (f) => {
      if (f.typ !== "hotspot") return ""; const zonen = f.zonen || [];
      const kaesten = [...String(f.svg || "").matchAll(/<rect x='(\d+)' y='(\d+)' width='(\d+)' height='(\d+)'/g)].map((m) => m.slice(1).map(Number));
      const g = zonen[0]; if (!g) return "";
      const frei = kaesten.filter(([x, y, w, h]) => w === g.w && h === g.h && !zonen.some((/** @type {any} */ z) => z.x === x && z.y === y));
      return frei.length ? frei.length + " gleich große Kästen ohne Zone" : ""; },
    ja: { typ: "hotspot", zonen: [{ x: 1, y: 1, w: 9, h: 9 }], svg: "<rect x='1' y='1' width='9' height='9'/><rect x='20' y='1' width='9' height='9'/>" },
    nein: { typ: "hotspot", zonen: [{ x: 1, y: 1, w: 9, h: 9 }], svg: "<rect x='1' y='1' width='9' height='9'/><rect x='0' y='0' width='99' height='99'/>" } },
  { id: "W29", art: "L", titel: "Konsole: nur eine Schreibweise akzeptiert, übliche Schalter und Zweitbefehle prüfen", pruefe: (f) => { if (f.typ !== "konsole") return ""; const n = (f.aufgaben || []).filter((/** @type {any} */ a) => (a.akzeptiert || []).length < 2 && / -|\//.test(String((a.akzeptiert || [])[0]))); return n.map((/** @type {any} */ a) => a.akzeptiert[0]).join(" | "); },
    ja: { typ: "konsole", aufgaben: [{ akzeptiert: ["netstat -a"] }] }, nein: { typ: "konsole", aufgaben: [{ akzeptiert: ["netstat -a", "netstat -an"] }] } },
  { id: "W30", art: "L", titel: "Musterlösung gilt der App als Wortreihe", pruefe: (f) => (f.punkteliste && !f.punkteliste.nennungen && f.musterloesung && istWortsalat(f.musterloesung) ? "istWortsalat(musterloesung)" : ""),
    ja: { musterloesung: "Firewall, Virenscanner, Backup, Passwort, Verschlüsselung, Update, Schulung, Protokoll", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } }, nein: { musterloesung: "Die Firewall prüft den Verkehr und sperrt fremde Zugriffe.", punkteliste: { punkte: [{ id: "a", text: "Test", punkte: 1, begriffe: [["Test", "Prüfung"]] }] } } },
  { id: "W31", art: "F", titel: "Verweis zeigt auf einen Abschnitt, den die Kursdatei nicht hat", pruefe: (f) => {
      const nr = [...String(f.verweis || "").matchAll(/Abschnitte? ((?:\d\.\d{1,2}(?:, | und |\/| & )?)+)/g)].flatMap((m) => (m[1] || "").match(/\d\.\d{1,2}/g) || []);
      return nr.filter((x) => !abschnitte("0" + x[0]).has(x)).join(", "); },
    ja: { verweis: "Modul 01, Abschnitt 1.77 – Gibt es nicht" }, nein: { verweis: "Modul 01, Abschnitt 1.1 – Meilensteine" } },
  { id: "W32", art: "F", titel: "Tipp verrät die Lösung oder ist zu lang (tools/tipp_regeln.js)", pruefe: (f) => TIPP.fehler(f).join(" | "),
    ja: { typ: "mc", frage: "x", optionen: ["Router", "Switch"], loesungIndex: 0, tipp: "Denke an den Router." }, nein: { typ: "mc", frage: "x", optionen: ["Router", "Switch"], loesungIndex: 0, tipp: "Wer verbindet Netze?" } },
  { id: "W33", art: "L", titel: "Tipp nennt einen Begriff der Bewertung", pruefe: (f) => TIPP.verdacht(f),
    ja: { frage: "Warum?", schluesselbegriffe: { pflicht: [["Redundanz"]] }, tipp: "Denke an Redundanz." }, nein: { frage: "Warum?", schluesselbegriffe: { pflicht: [["Redundanz"]] }, tipp: "Was passiert beim Ausfall?" } },
  /* ---- nur fuer neue Fragen ---- */
  { id: "N01", art: "F", nurNeu: true, titel: "ap1 mindestens 1 und Katalogstelle im Grund", pruefe: (f) => (f.szenarioTeil ? "" : !f.wichtigkeit || !(f.wichtigkeit.ap1 >= 1) ? "wichtigkeit.ap1 fehlt oder ist 0" : /^ZPA 2024: T\d-\d\d/.test(f.wichtigkeit.grund || "") ? "" : "grund ohne Katalogstelle „ZPA 2024: T1-…“"),
    ja: { wichtigkeit: { ap1: 0, ap2: 1, grund: "ZPA 2024: T1-01.01 x" } }, nein: { wichtigkeit: { ap1: 2, ap2: 1, grund: "ZPA 2024: T1-01.01 x" } } },
  { id: "N02", art: "F", nurNeu: true, titel: "Stoff, der nicht zur AP1 gehört", pruefe: (f) => (f.modul === "M08" ? "ganz M08 ist nicht AP1" : stelle(NICHT_AP1, werte([f.frage, f.thema, f.paare, f.aussagen, f.musterloesung, f.spalten, f.aufgaben, f.schritt1?.frage, f.schritt2?.frage, listen(f).map((l) => l.richtig.map((i) => l.opt[i]))]))),
    ja: { typ: "szenario2", schritt1: { frage: "Welches RAID-Level …" } }, nein: { frage: "Welche Subnetzmaske …" } },
  { id: "N03", art: "F", nurNeu: true, titel: "falsche Antwort ohne Erklärung", pruefe: (f) => (["mc", "mehrfach"].includes(typVon(f)) && !f.distraktorErklaerungen ? "distraktorErklaerungen fehlt" : ""),
    ja: { typ: "mc", optionen: ["a", "b"], loesungIndex: 0 }, nein: { typ: "mc", optionen: ["a", "b"], loesungIndex: 0, distraktorErklaerungen: ["", "x"] } },
  { id: "N04", art: "F", nurNeu: true, titel: "Freitext ohne Punkteliste", pruefe: (f) => (["freitext", "erklaeren"].includes(f.typ) && !f.punkteliste ? "punkteliste fehlt" : ""),
    ja: { typ: "freitext" }, nein: { typ: "freitext", punkteliste: { punkte: [] } } },
];

/** @param {Frage} f @param {boolean} neu @param {string} teil */
function pruefeFrage(f, neu, teil) {
  const aus = [];
  for (const r of REGELN) {
    if (r.nurNeu && (!neu || (teil === "AP2" && /^N0[12]$/.test(r.id)))) continue;
    const t = r.pruefe(f);
    if (t) aus.push({ art: r.art, text: r.id + " " + r.titel + ": " + t });
  }
  return aus;
}

/* ------------------------------------------------------------------ Einheiten */
/** @param {{fragen:any[], faelle:any[]}} pool @returns {{id:string, f:Frage}[]} */
function einheiten(pool) {
  const e = pool.fragen.map((f) => ({ id: f.id, f }));
  for (const fa of pool.faelle) (fa.teilaufgaben || []).forEach((/** @type {any} */ t, /** @type {number} */ i) =>
    e.push({ id: fa.id + String.fromCharCode(97 + i), f: Object.assign({ szenarioTeil: true, thema: fa.thema }, t) }));
  return e;
}

/* ------------------------------------------------------------------ vorhandene Waechter */
/** @param {string} ort @param {string[]} cmd @param {Record<string,string>} [env] @returns {Promise<{rc:number, aus:string}>} */
function lauf(ort, cmd, env = {}) {
  return new Promise((fertig) => {
    const p = spawn(cmd[0] || "", cmd.slice(1), { cwd: ort, env: Object.assign({}, process.env, env) });
    let aus = "";
    p.stdout.on("data", (d) => { aus += d; }); p.stderr.on("data", (d) => { aus += d; });
    p.on("error", (e) => fertig({ rc: 127, aus: String(e) }));
    p.on("close", (rc) => fertig({ rc: rc === null ? 1 : rc, aus }));
  });
}
const NULL_ZEILE = /(SUMME|AUFFAELLIG|KASTEN|WOHLGEFORMT[^:]*|ZEICHENFLAECHE|IHREM KASTEN|WORTLAUT GEAENDERT|UNBELEGT|hingehoert|SCHREIBWEISEN): [1-9]/;
/** @param {string} ort @param {string[]} ids @param {string} work */
async function waechter(ort, ids, work) {
  const pq = (/** @type {string} */ k) => ({ name: "pool_query " + k, cmd: ["node", "tools/pool_query.js", k] });
  /** @type {{name:string, cmd:string[], env?:Record<string,string>, art?:string}[]} */
  const liste = [
    { name: "validate_pool", cmd: ["node", "tools/validate_pool.js"] }, { name: "validate_schema", cmd: ["node", "tools/validate_schema.js"] },
    { name: "wichtigkeit", cmd: ["python3", "tools/wichtigkeit.py", "--pruefe"] }, { name: "wissenspunkte", cmd: ["python3", "tools/wissenspunkte_pruefen.py", "--pruefe"] },
    ...["didaktik", "matrix", "gantt", "freitext", "wirtschaft"].map((s) => ({ name: "suite " + s, cmd: ["bash", "tools/suite.sh", s], env: { SUITE_WORK: work + "_" + s } })),
    { name: "Bewertung (vitest)", cmd: ["bash", "-c", "cd neu && npx vitest run src/kern/bewertung.pool.test.ts"] },
    ...["zitate", "zufall", "svg", "firmen", "begriffe"].map((k) => Object.assign(pq(k), { art: "null" })),
    ...["verrat", "antworttell", "verweise"].map((k) => Object.assign(pq(k), { art: "ids" })),
    { name: "item_flaws", cmd: ["node", "tools/item_flaws.js"], art: "ids" }, { name: "trennschaerfe", cmd: ["node", "tools/trennschaerfe.js"], art: "ids" },
    { name: "e3_gegenprobe (Verweis trägt Begriff)", cmd: ["python3", "tools/e3_gegenprobe.py", "--alle"], art: "ids" },
  ];
  await lauf(ort, ["bash", "tools/suite.sh", "--waermen"], { SUITE_WORK: work + "_w" });      // Spiegel einmal bauen, nicht fuenfmal gleichzeitig
  const erg = await Promise.all(liste.map((w) => lauf(ort, w.cmd, w.env)));
  let rot = 0;
  liste.forEach((w, i) => {
    const e = erg[i]; if (!e) return;
    const zeilen = e.aus.split("\n");
    const meine = zeilen.filter((z) => ids.some((id) => z.includes(id.replace(/^(FALL-\d\d)[a-z]$/, "$1"))));
    if (w.art === "null" ? e.rc !== 0 || NULL_ZEILE.test(e.aus) : e.rc !== 0) {
      rot++; console.log("FEHLER  " + w.name + " (rc " + e.rc + ")");
      (meine.length ? meine : zeilen.filter((z) => /FEHLER|BEFUND|✗|×|Error|erwartet|: [1-9]/.test(z))).slice(0, 12).forEach((z) => console.log("          " + z.trim().slice(0, 260)));
    } else if (w.art === "ids" && meine.length) {
      console.log("LESEN   " + w.name); meine.slice(0, 12).forEach((z) => console.log("          " + z.trim().slice(0, 200)));
    }
  });
  for (const s of ["w", "didaktik", "matrix", "gantt", "freitext", "wirtschaft"]) fs.rmSync(work + "_" + s, { recursive: true, force: true });
  console.log("Wächter: " + (liste.length - rot) + " von " + liste.length + " grün");
  return rot;
}
/** Wegwerf-Kopie: alles, was die Waechter lesen; node_modules nur verlinkt. */
function kopie() {
  const ziel = fs.mkdtempSync(path.join(os.tmpdir(), "werkstatt-"));
  for (const n of fs.readdirSync(WURZEL, { withFileTypes: true })) {
    if (["node_modules", ".git", "v2", ".tooling", "neu"].includes(n.name)) continue;
    fs.cpSync(path.join(WURZEL, n.name), path.join(ziel, n.name), { recursive: true });
  }
  fs.cpSync(path.join(WURZEL, "neu"), path.join(ziel, "neu"), { recursive: true, filter: (q) => !/[\\/](node_modules|dist|coverage)$/.test(q) });
  for (const n of ["node_modules", ".tooling", "neu/node_modules"]) if (fs.existsSync(path.join(WURZEL, n))) fs.symlinkSync(path.join(WURZEL, n), path.join(ziel, n), "junction");
  return ziel;
}
/** @param {string} ort @returns {Map<string, any[]>} */
function poolDateien(ort) {
  /** @type {Map<string, any[]>} */ const m = new Map();
  for (const n of fs.readdirSync(path.join(ort, "pool"))) if (n.endsWith(".json")) m.set(n, JSON.parse(fs.readFileSync(path.join(ort, "pool", n), "utf8")));
  return m;
}
/** Traegt die Fragen in die Kopie ein. @param {string} ort @param {any[]} batch @returns {{neu:any[], ersetzt:any[]}} */
function eintragen(ort, batch) {
  const dateien = poolDateien(ort), neu = [], ersetzt = [];
  for (const f of batch) {
    const alt = [...dateien.values()].find((l) => l.some((x) => x.id === f.id));
    if (alt) { const i = alt.findIndex((x) => x.id === f.id); ersetzt.push(alt[i]); alt[i] = f; continue; }
    neu.push(f);
    const vorn = f.teilaufgaben ? "pool_faelle" : "pool_" + String(f.modul).toLowerCase(), l = [...dateien].find(([n]) => n === vorn + ".json" || n.startsWith(vorn + "_"));
    if (!l) throw new Error(f.id + ": keine Pool-Datei " + vorn);
    l[1].push(f); l[1].sort((a, b) => (a.id < b.id ? -1 : 1));
  }
  for (const [n, l] of dateien) fs.writeFileSync(path.join(ort, "pool", n), JSON.stringify(l, null, 2) + "\n");
  return { neu, ersetzt };
}
/** Die zehn Klassen von apply_batch und die Selbstbewertung je Frage einzeln (beide brechen sonst beim ersten Fehler ab), gegen
    einen Pool OHNE die Fragen des Batches. Faellt auch die alte Fassung durch, ist es Altbestand: LESEN statt FEHLER.
    @param {string} ort @param {any[]} fragen @param {any[]} ersetzt */
async function einzeln(ort, fragen, ersetzt) {
  if (!fragen.length) return 0;
  const leer = path.join(ort, "ohne"); fs.mkdirSync(leer);
  for (const n of ["neu", "node_modules", ".tooling"]) if (fs.existsSync(path.join(ort, n))) fs.symlinkSync(path.join(ort, n), path.join(leer, n), "junction");
  if (fs.existsSync(path.join(ort, "laengen_ausnahmen.json"))) fs.copyFileSync(path.join(ort, "laengen_ausnahmen.json"), path.join(leer, "laengen_ausnahmen.json"));
  fs.cpSync(path.join(ort, "tools"), path.join(leer, "tools"), { recursive: true });   // echte Kopie: die Werkzeuge suchen den Pool neben sich
  fs.cpSync(path.join(ort, "pool"), path.join(leer, "pool"), { recursive: true });
  const weg = new Set(fragen.map((f) => f.id)), dateien = poolDateien(ort), wo = new Map();
  for (const [n, l] of dateien) { l.forEach((f) => { if (weg.has(f.id)) wo.set(f.id, n); }); fs.writeFileSync(path.join(leer, "pool", n), JSON.stringify(l.filter((f) => !weg.has(f.id)), null, 2)); }
  const pruefe = async (/** @type {any} */ f, /** @type {string} */ zusatz) => {
    const p = path.join(leer, "b_" + f.id + zusatz + ".json"); fs.writeFileSync(p, JSON.stringify([f], null, 2));
    const e = await Promise.all([lauf(leer, ["python3", "tools/apply_batch.py", "--pool", "pool/" + wo.get(f.id), "--batch", p]), lauf(leer, ["node", "tools/validate_batch.js", p])]);
    return e.filter((x) => x.rc).flatMap((x) => { const z = x.aus.split("\n").filter((y) => /KLASSE|^FEHLER|Error/.test(y)); return z.length ? z : ["rc " + x.rc + ": " + x.aus.trim().slice(-200)]; });
  };
  let rot = 0;
  for (let i = 0; i < fragen.length; i += 4) await Promise.all(fragen.slice(i, i + 4).map(async (f) => {
    const z = await pruefe(f, ""); if (!z.length) return;
    const alt = ersetzt.find((x) => x.id === f.id), auchAlt = alt ? (await pruefe(alt, "_alt")).length > 0 : false;
    if (!auchAlt) rot++;
    console.log((auchAlt ? "LESEN   " : "FEHLER  ") + f.id + " Aufbau (apply_batch, validate_batch)" + (auchAlt ? ", die alte Fassung faellt auch durch" : ""));
    [...new Set(z)].slice(0, 8).forEach((y) => console.log("          " + y.split(leer).join("").slice(0, 300)));
  }));
  fs.rmSync(leer, { recursive: true, force: true });
  return rot;
}

/* ------------------------------------------------------------------ Gegenprobe */
function probe() {
  let n = 0, rot = 0;
  const soll = (/** @type {string} */ was, /** @type {boolean} */ gut) => { n++; if (!gut) { rot++; console.log("PROBE ROT " + was); } };
  for (const r of REGELN) {
    soll(r.id + " trifft den schlechten Fall", !!r.pruefe(r.ja));
    soll(r.id + " laesst den guten Fall", !r.pruefe(r.nein));
    let leer = true; try { leer = !r.pruefe({}) || r.nurNeu === true; } catch { leer = false; }
    soll(r.id + " vertraegt eine leere Frage", leer);
  }
  soll("Gleichung: Prozentwert", falscheGleichungen("25 ÷ 200 = 12,5 %").length === 0);
  soll("Gleichung: Rundung auf gezeigte Stellen", falscheGleichungen("10 ÷ 3 = 3,33").length === 0);
  soll("Gleichung: Rundung falsch", falscheGleichungen("20 ÷ 3 = 6,66").length === 1);
  soll("Gleichung: Uhrzeit und gemischte Einheiten bleiben aus", falscheGleichungen("1 h + 30 min = 90 min").length === 0);
  soll("Gleichung: Tausenderpunkt", falscheGleichungen("1.250 · 4 = 5.000").length === 0 && falscheGleichungen("1.250 · 4 = 500").length === 1);
  soll("Gleichung: hinter Satzpunkt, Komma, Klammer und Zeilenende", ["Rechnung. 36 · 92 = 3.000", "x.\n36 · 92 = 3.000", "Also, 36 · 92 = 3.000", "(netto) 36 · 92 = 3.000"].every((t) => falscheGleichungen(t).length === 1));
  soll("Rundung: „Grundgebuehr“ gilt nicht als Rundungshinweis", rundungUngenannt({ frage: "x", variablen: { a: { min: 1, max: 9, schritt: 1 } }, schritte: [{ text: "Teile die Grundgebühr durch 7.", formel: "a/7" }] }).length === 1);
  soll("Null-Zeile", NULL_ZEILE.test("B) SUMME: 3") && !NULL_ZEILE.test("SUMME: 0   (42 maschinell)"));
  soll("N01 schweigt bei AP2", !pruefeFrage({ wichtigkeit: { ap1: 0, ap2: 2, grund: "x" } }, true, "AP2").some((b) => b.text.startsWith("N01")));
  soll("N-Regeln schweigen im Bestand", !pruefeFrage({ typ: "freitext" }, false, "AP1").some((b) => b.text.startsWith("N0")));
  console.log(rot ? "PROBE ROT " + rot + " von " + n : "PROBE OK " + n + "/" + n);
  return rot ? 1 : 0;
}

/* ------------------------------------------------------------------ Ablauf */
/** @param {string[]} a */
async function main(a) {
  if (a.includes("--probe")) return probe();
  const teil = a.includes("--teil") ? a[a.indexOf("--teil") + 1] || "AP1" : "AP1";
  const { laden } = require("./pool_laden.js");
  if (a.includes("--regeln")) {
    const w = a[a.indexOf("--regeln") + 1], nur = w ? w.split(",") : null, fremd = (nur || []).filter((x) => !REGELN.some((r) => r.id === x && !r.nurNeu));
    if (fremd.length) { console.error("Unbekannte Regel: " + fremd.join(", ") + " (--regeln W01,W05 oder ohne Angabe alle)"); return 2; }
    const es = einheiten(laden());
    for (const r of REGELN) {
      if (r.nurNeu || (nur && !nur.includes(r.id))) continue;
      const t = es.map((e) => ({ id: e.id, t: r.pruefe(e.f) })).filter((x) => x.t);
      console.log("== " + r.id + " [" + (r.art === "F" ? "FEHLER" : "LESEN") + "] " + r.titel + ": " + t.length);
      if (nur) t.forEach((x) => console.log("   " + x.id + "  " + x.t)); else if (t.length) console.log("   " + t.slice(0, 12).map((x) => x.id).join(" ") + (t.length > 12 ? " …" : ""));
    }
    return 0;
  }
  const datei = a.includes("--batch") ? a[a.indexOf("--batch") + 1] : null;
  let ids = a.filter((x) => /^(M\d\d-\d{3}|FALL-\d\d[a-z]?)$/.test(x)), ort = WURZEL, rot = 0;
  /** @type {{id:string, f:Frage}[]} */ let es;
  /** @type {Set<string>} */ const neueIds = new Set();
  const unklar = a.filter((x, i) => !ids.includes(x) && !["--schnell", "--batch", "--teil"].includes(x) && !["--batch", "--teil"].includes(a[i - 1] || ""));
  if (unklar.length) { console.error("Nicht verstanden: " + unklar.join(" ") + " (IDs wie M01-003 oder FALL-01c)"); return 2; }
  if (datei && ids.length) { console.error("--batch prüft die ganze Datei, IDs dazu weglassen: " + ids.join(" ")); return 2; }
  if (!datei && !ids.length) { console.error("Aufruf: siehe Kopf der Datei (IDs, --batch <datei>, --regeln, --probe)"); return 2; }
  try {
    if (datei) {
      const roh = fs.readFileSync(datei, "utf8"), batch = JSON.parse(roh);
      if (!Array.isArray(batch) || !batch.length) { console.error("Batch ist kein nichtleeres Array"); return 2; }
      const doppelt = batch.map((f) => f.id).filter((x, i, l) => l.indexOf(x) !== i);
      if (doppelt.length) { console.log("FEHLER  ID doppelt im Batch: " + doppelt.join(", ")); rot++; }
      const faelle = batch.filter((f) => f.teilaufgaben), fragen = batch.filter((f) => !f.teilaufgaben);
      es = einheiten({ fragen, faelle }); ids = es.map((e) => e.id);
      ort = kopie();
      const { neu, ersetzt } = eintragen(ort, batch); neu.forEach((f) => neueIds.add(f.id));
      for (const x of ersetzt) console.log("ERSETZT " + x.id + ", bisher: " + String(x.frage || x.titel || "").replace(/\s+/g, " ").slice(0, 110));
      rot += await einzeln(ort, fragen, ersetzt);
    } else {
      const alle = einheiten(laden());
      es = alle.filter((e) => ids.includes(e.id) || ids.includes(e.id.replace(/[a-z]$/, "")));
      const fehlt = ids.filter((i) => !es.some((e) => e.id.startsWith(i)));
      if (fehlt.length) { console.log("FEHLER  nicht im Pool: " + fehlt.join(", ")); rot++; }
    }
    for (const e of es) {
      const b = pruefeFrage(e.f, neueIds.has(e.id) || neueIds.has(e.id.replace(/[a-z]$/, "")), teil);
      console.log(e.id + (b.length ? "" : "  Textregeln ohne Befund"));
      for (const x of b) { if (x.art === "F") rot++; console.log("  " + (x.art === "F" ? "FEHLER " : "LESEN  ") + x.text.slice(0, 400)); }
    }
    if (!a.includes("--schnell")) rot += await waechter(ort, ids, path.join(os.tmpdir(), "werkstatt_suite_" + process.pid));
  } finally { if (ort !== WURZEL) fs.rmSync(ort, { recursive: true, force: true }); }
  console.log(rot ? "ROT: " + rot + " Fehler" : "GRUEN: keine Fehler; LESEN-Zeilen von Hand beurteilen, dann fachliche Gegenprüfung");
  return rot ? 1 : 0;
}
if (require.main === module) main(process.argv.slice(2)).then((rc) => { process.exitCode = rc; });
module.exports = { REGELN, pruefeFrage, falscheGleichungen, rundungUngenannt, einheiten };
