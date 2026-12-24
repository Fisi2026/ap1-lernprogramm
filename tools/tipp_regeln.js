"use strict";
/* tools/tipp_regeln.js – was ein Tipp (Feld `tipp`) darf (Grosse Pruefung, TI0, 22.12.2026; Nutzer-Auftrag 22.12.2026).

   REGEL: Der Tipp nennt den Denkweg oder die Formel, nie die Loesung und kein Wort, das nur in der richtigen Antwort steht.
   Hoechstens 160 Zeichen. Tipps gibt es nur in der Karteikarte, nicht in Simulation und Faellen.

   Benutzt von: tools/validate_pool.js (FEHLER = Pool ungueltig) und tools/fragenwerkstatt.js (W32 Fehler, W33 Lesen).
     node tools/tipp_regeln.js --probe     Gegenprobe
     node tools/tipp_regeln.js --stand     wie viele Fragen ab Stufe 3 einen Tipp haben, dazu alle Funde
   GRENZE: Umschreibungen der Loesung erkennt kein Muster. Die Gegenpruefung je Tipp-Paket bleibt Pflicht. */
const MAX = 160;

/** @typedef {any} Frage */
/* Woerter ohne Verrat, auch wenn sie zufaellig nur in der richtigen Antwort stehen. */
const FUELL = new Set(("aber alle allem allen aller alles also andere anderen auch auf aus bei beide beiden beim bevor bis dabei dafür damit danach dann daran darauf daraus darf " +
  "das dass davon davor dazu dein deine dem den denn der des die dies diese diesem diesen dieser dieses doch durch eine einem einen einer eines erst erste ersten etwa etwas " +
  "für gegen genau gibt habe haben hat hier hinter ihre ihrem ihren ihrer immer indem ist jede jedem jeden jeder jedes jeweils kann kein keine keinen können lässt " +
  "mehr mehrere mit muss müssen nach nacheinander nicht nichts noch nur oder ohne pro schon sein seine seinem seinen seiner sich sie sind sobald soll sollen sondern sowie statt " +
  "über überlege und unter vom von vor wann warum was weil welche welchem welchen welcher welches wenn wer werden wie wird wurde wurden zuerst zum zur zusammen zwei zwischen " +
  "achte angaben bedenke beginne denke frage gehe lies ordne prüfe rechne schreibe setze suche teile vergleiche wähle zähle").split(" "));

/** Wort ohne haeufige Endung, damit „Netze“ und „Netzen“ gleich sind. @param {string} w */
const stamm = (w) => { const k = w.toLowerCase(); return k.length > 5 ? k.replace(/(ern|en|er|es|em|e|n|s)$/, "") : k; };
/** Bedeutungstragende Woerter: ab 4 Buchstaben, Abkuerzungen ab 2, Zahlen ab 2 Stellen. @param {string} t @returns {Map<string,string>} */
function woerter(t) {
  /** @type {Map<string,string>} */ const m = new Map();
  for (const w of t.match(/\d+(?:[.,:/]\d+)*|[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9]*/g) || []) {
    const zaehlt = /^\d/.test(w) ? w.length >= 2 : w.length >= 4 || /^[A-ZÄÖÜ0-9]{2,}$/.test(w);
    if (zaehlt && !FUELL.has(w.toLowerCase())) m.set(stamm(w), w);
  }
  return m;
}
/** @param {string} t */
const glatt = (t) => t.toLowerCase().replace(/\s+/g, " ").trim();
/** Steht `teil` als ganzes Wort oder ganze Wortfolge im Text? @param {string} text @param {string} teil */
const drin = (text, teil) => {
  const gross = /^[A-ZÄÖÜ0-9]*[A-ZÄÖÜ]{2}[A-ZÄÖÜ0-9]*$/.test(teil.trim());   // „WAS“ als Kürzel ist nicht das Wort „was“
  const g = (/** @type {string} */ t) => (gross ? t.replace(/\s+/g, " ").trim() : glatt(t));
  return new RegExp("(?<![\\wäöüÄÖÜß.,])" + g(teil).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\wäöüÄÖÜß]|[.,]\\d)").test(g(text));
};
/** Alle Texte eines Werts. @param {any} o @returns {string[]} */
const texte = (o) => (typeof o === "string" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(texte) : []);
/** Was der Lerner vor der Antwort ohnehin liest (ohne Auswahllisten). @param {Frage} f */
function sichtbares(f) {
  const zellen = Array.isArray(f.zeilen) ? f.zeilen.flat().map((/** @type {any} */ z) => z && typeof z === "object" && (z.v ?? z.fest)) : [];
  return texte([f.frage, f.schritt1?.frage, f.schritt2?.frage, (f.aufgaben || []).map((/** @type {any} */ a) => a.prompt), f.geruest, f.kopf, f.code, f.vorgabe, f.typ === "trace" || f.typ === "felder" ? f.spalten : "", zellen,
    (f.schritte || []).map((/** @type {any} */ x) => x && x.text)]).join("\n");
}
/* Bei diesen Typen steckt die Loesung in einer Anordnung oder Zuordnung, die kein Muster erkennt. */
const NUR_LESEN = new Set(["zuordnung", "reihenfolge", "matrix", "baukasten", "beschriftung", "struktogramm", "mtf", "kreuztabelle", "fehlersuche", "netzplan", "gantt", "diagramm", "code", "konsole", "kalkulation"]);

/** Auswahllisten: richtige und falsche Antworten je Liste. @param {Frage} f @returns {{ja:string[], nein:string[]}[]} */
function listen(f) {
  /** @type {{ja:string[], nein:string[]}[]} */ const aus = [];
  const dazu = (/** @type {any} */ opt, /** @type {any} */ r) => {
    if (!Array.isArray(opt)) return;
    const richtig = Array.isArray(r) ? r : [r];
    aus.push({ ja: opt.filter((_, i) => richtig.includes(i)).map(String), nein: opt.filter((_, i) => !richtig.includes(i)).map(String) });
  };
  if (f.optionen) dazu(f.optionen, f.loesungIndizes || f.loesungIndex);
  for (const l of f.luecken || []) if (l && l.optionen) dazu(l.optionen, l.loesung);
  for (const s of [f.schritt1, f.schritt2]) if (s) dazu(s.optionen, s.loesungIndex);
  if (f.typ === "felder") for (const z of (f.zeilen || []).flat()) if (z && z.optionen) dazu(z.optionen, z.loesungIndizes || z.loesungIndex);
  if (f.typ === "hotspot") dazu((f.zonen || []).map((/** @type {any} */ z) => z.label || ""), (f.zonen || []).findIndex((/** @type {any} */ z) => z.richtig));
  return aus;
}
/** Was der Lerner selbst eintippt. @param {Frage} f @returns {string[]} */
function eingaben(f) {
  /** @type {any[]} */ const a = [];
  for (const l of f.luecken || []) if (Array.isArray(l)) a.push(...l);
  for (const x of f.aufgaben || []) a.push(...(x.akzeptiert || []));
  for (const z of Array.isArray(f.zeilen) ? f.zeilen.flat() : []) if (z && typeof z === "object") a.push(...[z.loesung, z.soll].flat());
  if (f.typ === "trace") a.push(...(f.zeilen || []).flat());
  for (const s of f.schritte || []) if (s && typeof s === "object" && s.loesung) a.push(...[s.loesung].flat());
  for (const w of [f.ergebnis, ...(f.zwischen || [])]) if (w && typeof w.wert === "number") a.push(w.wert);
  return a.filter((x) => typeof x === "string" || typeof x === "number")
    .flatMap((x) => (typeof x === "number" ? [String(x), String(x).replace(".", ","), x.toLocaleString("de-DE"), x.toFixed(2).replace(".", ","), x.toLocaleString("de-DE", { minimumFractionDigits: 2 })] : [x]));
}
/** Paare, deren Zuordnung die Aufgabe ist. @param {Frage} f @returns {[string,string][]} */
const paare = (f) => (f.typ === "zuordnung" ? (f.paare || []).filter(Array.isArray).map((/** @type {any[]} */ p) => [String(p[0]), String(p[1])]) : []);

/** Sichere Verstoesse. @param {Frage} f @returns {string[]} */
function fehler(f) {
  if (f.tipp === undefined) return [];
  const t = f.tipp;
  if (typeof t !== "string" || !t.trim()) return ["tipp ist leer oder kein Text"];
  /** @type {string[]} */ const aus = [];
  if (t.length > MAX) aus.push("tipp hat " + t.length + " Zeichen, erlaubt sind " + MAX);
  if (t !== t.trim() || /[\n\r\t]/.test(t)) aus.push("tipp: Leerzeichen am Rand oder Zeilenumbruch");
  if (/\{\w+\}/.test(t)) aus.push("tipp: Platzhalter werden nicht gefüllt, die Größe in Worten nennen");
  const sichtbar = sichtbares(f);
  for (const { ja, nein } of listen(f)) {
    const voll = ja.find((x) => glatt(x).length > 1 && drin(t, x) && !drin(sichtbar, x));
    if (voll) { aus.push("tipp nennt die Lösung „" + voll + "“"); continue; }
    const bekannt = woerter([sichtbar, ...nein].join("\n")), nurJa = woerter(ja.join("\n"));
    const verrat = [...woerter(t)].filter(([k]) => nurJa.has(k) && !bekannt.has(k)).map(([, w]) => w);
    if (verrat.length) aus.push("tipp: nur in der richtigen Antwort steht „" + verrat.join("“, „") + "“");
  }
  const getippt = eingaben(f).find((x) => (/^\d/.test(x) || /^[A-ZÄÖÜ]{2}$/.test(x) ? x.length > 1 : x.length > 2) && drin(t, x) && !drin(sichtbar, x));
  if (getippt) aus.push("tipp nennt die Lösung „" + getippt + "“");
  const paar = paare(f).find(([l, r]) => drin(t, l) && drin(t, r));
  if (paar) aus.push("tipp nennt das Paar „" + paar.join("“ und „") + "“");
  return aus;
}

/** Verdacht, von Hand lesen: der Tipp nennt einen Begriff, der Punkte bringt, oder der Typ laesst sich nicht pruefen. @param {Frage} f @returns {string} */
function verdacht(f) {
  if (typeof f.tipp !== "string") return "";
  const sichtbar = sichtbares(f), k = f.schluesselbegriffe || {};
  const begriffe = texte([k.pflicht, k.kuer, (f.punkteliste?.punkte || []).map((/** @type {any} */ p) => p.begriffe)]).filter((x) => x.length > 2);
  const da = [...new Set(begriffe.filter((b) => drin(f.tipp, b) && !drin(sichtbar, b)))];
  return [da.length ? "bringt Punkte: „" + da.join("“, „") + "“" : "", NUR_LESEN.has(f.typ) ? "Typ " + f.typ + " ist nur teilweise maschinell prüfbar, Tipp gegen die Lösung lesen" : ""].filter(Boolean).join(" | ");
}

function probe() {
  const mc = { typ: "mc", frage: "Welche Maske passt zu 50 Geräten?", optionen: ["255.255.255.192", "255.255.255.224", "Ein Präfix aus Tabellen", "Ein kleineres Netz"], loesungIndex: 0 };
  /** @type {[string, Frage, boolean][]} */
  const faelle = [
    ["kein Tipp", mc, false],
    ["Denkweg", { ...mc, tipp: "Suche die kleinste Zweierpotenz, die für alle Geräte reicht." }, false],
    ["leer", { ...mc, tipp: " " }, true], ["kein Text", { ...mc, tipp: 5 }, true],
    ["160 Zeichen", { ...mc, tipp: "x".repeat(160) }, false], ["161 Zeichen", { ...mc, tipp: "x".repeat(161) }, true],
    ["Umbruch", { ...mc, tipp: "Zeile\nZeile" }, true], ["Platzhalter", { ...mc, tipp: "Teile {a} durch zwei." }, true],
    ["ganze Lösung", { ...mc, tipp: "Es ist 255.255.255.192." }, true],
    ["falsche Option darf stehen", { ...mc, tipp: "Warum reicht 255.255.255.224 nicht?" }, false],
    ["Wort nur in der Lösung", { typ: "mehrfach", frage: "Was gilt?", optionen: ["Der Zielwert fehlt", "Der Termin fehlt", "Alles passt"], loesungIndizes: [0], tipp: "Achte auf den Zielwert." }, true],
    ["gebeugtes Wort", { typ: "mehrfach", frage: "Was gilt?", optionen: ["Die Zielwerte fehlen", "Der Termin fehlt"], loesungIndizes: [0], tipp: "Achte auf den Zielwerten." }, true],
    ["Wort auch in falscher Option", { typ: "mehrfach", frage: "Was gilt?", optionen: ["Der Termin steht fest", "Der Termin fehlt"], loesungIndizes: [0], tipp: "Lies den Termin genau." }, false],
    ["Auswahllücke", { typ: "dropdown", frage: "Der Wert ist ___.", luecken: [{ optionen: ["FEZ", "SAZ"], loesung: 1 }], tipp: "Gesucht ist SAZ." }, true],
    ["Lücke frei", { typ: "lueckentext", frage: "Die ___ steht vorn.", luecken: [["Agenda", "Gliederung"]], tipp: "Denke an die Gliederung." }, true],
    ["Befehl", { typ: "konsole", frage: "Prüfe die Verbindung.", aufgaben: [{ akzeptiert: ["ping 10.0.0.1"] }], tipp: "Nimm ping 10.0.0.1 dafür." }, true],
    ["Ergebnis", { typ: "rechenweg", frage: "Wie viel?", zwischen: [{ wert: 9600 }], ergebnis: { wert: 8.33 }, tipp: "Es kommt 8,33 heraus." }, true],
    ["Ergebnis als Geldbetrag", { typ: "rechenweg", frage: "Wie viel?", ergebnis: { wert: 8.3 }, tipp: "Es kommt 8,30 € heraus." }, true],
    ["Kürzel mit zwei Buchstaben", { typ: "lueckentext", frage: "Das Protokoll ___ vermittelt.", luecken: [["IP"]], tipp: "Gesucht ist IP." }, true],
    ["Zwischenwert mit Punkt", { typ: "rechenweg", frage: "Wie viel?", zwischen: [{ wert: 9600 }], ergebnis: { wert: 8.33 }, tipp: "Zuerst 9.600 bilden." }, true],
    ["Formel", { typ: "rechenweg", frage: "Wie viel?", zwischen: [{ wert: 9600 }], ergebnis: { wert: 8.33 }, tipp: "Abweichung geteilt durch Vorkalkulation, mal 100." }, false],
    ["Tabellenzelle", { typ: "kalkulation", frage: "Fülle aus.", zeilen: [[{ v: "A" }, { loesung: ["357,00"] }]], tipp: "Unten steht 357,00." }, true],
    ["Paar", { typ: "zuordnung", frage: "Ordne zu.", paare: [["Sprint", "Scrum"]], tipp: "Sprint gehört zu Scrum." }, true],
    ["eine Seite des Paars", { typ: "zuordnung", frage: "Ordne zu.", paare: [["Sprint", "Scrum"]], tipp: "Beginne mit Sprint." }, false],
    ["ganze Lösung aus kurzen Wörtern", { typ: "mc", frage: "Was gilt?", optionen: ["ab und zu", "nie"], loesungIndex: 0, tipp: "Es gilt ab und zu." }, true],
    ["Lösung steht schon in der Frage", { ...mc, frage: "Passt 255.255.255.192 oder 255.255.255.224?", tipp: "Zähle bei 255.255.255.192 die Adressen." }, false],
    ["Kürzel gegen gleiches Wort", { typ: "dropdown", frage: "Das ___ zählt.", luecken: [{ optionen: ["WAS", "WIE"], loesung: 0 }], tipp: "Überlege, was gefragt ist." }, false],
    ["Kürzel", { typ: "dropdown", frage: "Das ___ zählt.", luecken: [{ optionen: ["WAS", "WIE"], loesung: 0 }], tipp: "Gesucht ist das WAS." }, true],
    ["Schritt verraten", { typ: "szenario2", frage: "x", schritt1: { frage: "Warum?", optionen: ["Mangel", "Verzug"], loesungIndex: 0 }, tipp: "Es ist ein Mangel." }, true],
    ["Wort aus der Schrittfrage", { typ: "szenario2", frage: "x", schritt1: { frage: "Was folgt aus dem Mangel?", optionen: ["Mangel beheben", "Verzug"], loesungIndex: 0 }, tipp: "Was ist ein Mangel?" }, false],
    ["Feld Auswahl", { typ: "felder", frage: "x", zeilen: [[{ art: "auswahl", optionen: ["kaufen", "mieten"], loesungIndex: 0 }]], tipp: "Hier kaufen." }, true],
    ["Feld Mehrfach", { typ: "felder", frage: "x", zeilen: [[{ art: "mehrfach", optionen: ["128 Bit lang", "32 Bit"], loesungIndizes: [0] }]], tipp: "Er ist 128 Bit lang." }, true],
    ["Rechenschritt", { typ: "rechenassistent", frage: "x", schritte: [{ text: "Teile.", loesung: ["412"] }], tipp: "Es kommt 412 heraus." }, true],
    ["Komma-Zahl", { typ: "rechenweg", frage: "x", ergebnis: { wert: 7.5 }, tipp: "Das Ergebnis ist 7,5." }, true],
    ["getippter Wert steht in der Frage", { typ: "rechenweg", frage: "Rabatt auf 9.600 €?", zwischen: [{ wert: 9600 }], tipp: "Beginne bei 9.600 €." }, false],
    ["Zelle im Schreibtischtest", { typ: "trace", frage: "x", code: ["a = 3"], zeilen: [["E", "15"]], tipp: "E endet bei 15." }, true],
    ["richtige Zone", { typ: "hotspot", frage: "Klicke an.", zonen: [{ label: "Kern", richtig: false }, { label: "Paketierung", richtig: true }], tipp: "Klicke Paketierung an." }, true],
  ];
  const rot = faelle.filter(([, f, soll]) => fehler(f).length > 0 !== soll).map(([n]) => n);
  /** @type {[string, Frage, boolean][]} */
  const lesen = [
    ["Punkteliste", { typ: "freitext", frage: "Warum?", punkteliste: { punkte: [{ begriffe: [["Redundanz"]] }] }, tipp: "Denke an Redundanz." }, true],
    ["Pflicht", { typ: "freitext", frage: "Warum?", schluesselbegriffe: { pflicht: [["Redundanz"]], kuer: [] }, tipp: "Denke an Redundanz." }, true],
    ["Kür", { typ: "freitext", frage: "Warum?", schluesselbegriffe: { pflicht: [], kuer: ["Redundanz"] }, tipp: "Denke an Redundanz." }, true],
    ["Begriff steht in der Frage", { typ: "freitext", frage: "Wozu Redundanz?", schluesselbegriffe: { pflicht: [["Redundanz"]] }, tipp: "Denke an Redundanz." }, false],
    ["Denkweg", { typ: "freitext", frage: "Warum?", schluesselbegriffe: { pflicht: [["Redundanz"]] }, tipp: "Was passiert beim Ausfall?" }, false],
    ["Typ nicht prüfbar", { typ: "reihenfolge", frage: "Ordne.", schritte: ["a", "b"], tipp: "Was braucht das andere?" }, true],
  ];
  rot.push(...lesen.filter(([, f, soll]) => !!verdacht(f) !== soll).map(([n]) => "Lesen: " + n));
  console.log(rot.length ? "PROBE ROT: " + rot.join(", ") : "PROBE OK " + (faelle.length + lesen.length));
  return rot.length ? 1 : 0;
}

function stand() {
  const { fragen } = require("./pool_laden.js").laden();
  const ab3 = fragen.filter((/** @type {Frage} */ f) => f.schwierigkeit >= 3), mit = ab3.filter((/** @type {Frage} */ f) => f.tipp);
  console.log("Tipps: " + mit.length + " von " + ab3.length + " Fragen ab Stufe 3, dazu " + fragen.filter((/** @type {Frage} */ f) => f.tipp && f.schwierigkeit < 3).length + " darunter");
  let n = 0;
  for (const f of fragen) {
    for (const t of fehler(f)) { n++; console.log("FEHLER " + f.id + " " + t); }
    if (verdacht(f)) console.log("LESEN  " + f.id + " " + verdacht(f));
  }
  return n ? 1 : 0;
}

module.exports = { MAX, fehler, verdacht, probe };
if (require.main === module) {
  if (process.argv[2] === "--probe") process.exit(probe());
  if (process.argv[2] === "--stand") process.exit(stand());
  console.error("Aufruf: node tools/tipp_regeln.js --probe | --stand"); process.exit(2);
}
