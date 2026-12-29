/* ============================================================================
   N34 T2 (E50, E52, 26.09.2026): DIE BEWERTUNG AUS `logik.js`
   Uebernommen aus `referenz/logik.js` (Z. 896-1149): alle `grade*`, ihre Hilfen
   (`normAntwort`, `distanzEins`, `gradeLueckeTolerant`, `dropdownAkzeptiert`,
   die drei `…Treffer`), die Registry MIT Bewertern (`TYP`) und `grade`/`gradeSim`.
   Regeln UND Begruendungs-Kommentare wortgleich, nur typisiert.
   Gehalten von `bewertung.gleichheit.test.ts`: jede Funktion gegen `referenz/logik.js`
   (die Wurzel-Fassung fiel mit T6c), ueber ALLE Fragen des Pools mit richtiger, falscher, verbogener und
   kaputter Antwort.
   ⛔ Seit T2 bewertet die App HIER, nicht mehr ueber `L.grade*` (Nutzer-Entscheid E52).
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ⚠️ Die Fragen sind hier bewusst LOSE getypt: eine Bewertung darf nie werfen, nur weil eine
      Antwort die falsche Form hat (#79) – die Laufzeitpruefungen stehen im Code, wie in logik.js.
   ============================================================================ */
import { TIPP_MINLAENGE } from "./tabellen/konfig.ts";
import { da } from "./da.ts";
import { befehlSchluessel } from "./befehl.ts";
import { istEndlich } from "./pruefe.ts";
import { lueckeMitTippfehler, ohneArtikel, schreibregel } from "./tippfehler.ts";
import { ohneUmlaute } from "./umlaute.ts";
import { TYP_DATEN, type TypDaten } from "./tabellen/fragetypen.ts";
import { ohneAm, ohneTage, toleranzFuer, zahlAusText, zahlFuerSoll, ZEITEN } from "./zahlen.ts";
import { istAdressform, istIp } from "./zahlform.ts";

/** Die Felder, die die Bewerter lesen – je Typ ein Teil davon. */
export interface BewertbareFrage {
  typ?: string;
  unterTyp?: string;
  loesungIndex?: unknown;
  loesungIndizes?: number[];
  luecken?: unknown[];
  paare?: unknown[][];
  schritte?: unknown[];
  zonen?: Array<{ richtig?: unknown }>;
  fehlerZeile?: unknown;
  elemente?: Array<{ quadrant?: unknown }>;
  ziele?: Array<{ loesung?: unknown }>;
  /** N37 U4: bei trace/kalkulation ein Feld je Zeile, bei fehlersuche/kreuztabelle Text – die Bewerter pruefen es. */
  zeilen?: unknown[];
  aufgaben?: Array<{ akzeptiert?: unknown[] }>;
  aussagen?: Array<{ wahr?: unknown }>;
  schritt1?: { loesungIndex?: unknown };
  schritt2?: { loesungIndex?: unknown };
  loesung?: unknown[][];
  /** KE2: nur `gradeKalkulation` liest sie, um die gefragte Einheit zu finden; bei `trace` heissen die Koepfe `spalten`. */
  kopf?: unknown;
  spalten?: unknown;
  frage?: unknown;
  /** S3: Folgefehler je Zelle bei kalkulation/trace (`folgewerte.ts`), nur in der Simulation. */
  folgeformeln?: unknown;
}
export type Bewerter = (frage: BewertbareFrage, antwort: unknown) => boolean;

type Feld = Record<PropertyKey, unknown>;
/* N38 Q1: DIE EINE Umwandlung dieser Datei, begruendet. `feld(x)[k]` ist genau der JS-Zugriff `x[k]`
   aus logik.js: ein Wert (auch unknown) oder – bei null/undefined – ein TypeError. Behauptet wird nur
   „man kann hineinsehen“; was herauskommt, bleibt `unknown` und wird dort geprueft, wo es gebraucht wird.
   Schluessel werden mit `String(k)` gebildet: fuer alles ausser Symbolen (kommen aus JSON nie) ist das
   dieselbe Umwandlung, die JS beim Zugriff selbst macht (ToPropertyKey). */
const feld = (x: unknown): Feld => x as Feld;
/** Eine Liste – sonst ein TypeError, wie ihn logik.js beim ersten `.some`/`.map` darauf warf. */
function liste(x: unknown, was: string): unknown[] {
  if (!Array.isArray(x)) throw new TypeError("[bewertung] keine Liste: " + was);
  return x;
}

/* ---------------- Bewertung der Antworten ---------------- */
export function gradeMC(frage: BewertbareFrage, antwortIndex: unknown): boolean { return antwortIndex === frage.loesungIndex; }

/* FB-R2.6a (2026-07-21): Normalisierung fuer getippte Antworten (Lueckentext, Dropdown im
   Freitext-Modus, Rechenassistent, Trace, Konsole).
   ZWEI LUECKEN GESCHLOSSEN, beide gemessen:
     1. UMLAUTE/ss. Bis hierher wurde „Unterstuetzungsprozesse" gegen „Unterstützungsprozesse"
        als FALSCH gewertet – am Handy tippt man Umlaute aber haeufig aus. Die Freitext-Bewertung
        (normText in app_util.js) macht das seit jeher; nur diese Stelle nicht. Betrifft Zahlen
        nicht und ist deshalb gefahrlos.
     2. SATZZEICHEN AM ENDE. „Beschaffung." galt als falsch. Nur am Wortende abgeschnitten,
        damit IP-Adressen und Dezimalzahlen im Inneren unberuehrt bleiben.
   BEWUSST NICHT GEAENDERT – TAUSENDERPUNKT: „1.500" wird weiterhin nicht als 1500 akzeptiert.
   Grund: Zeile 2 ersetzt Komma durch Punkt, damit ist „1,500" bereits „1.500". Wuerde man den
   Tausenderpunkt entfernen, waere „1.500" nicht mehr von der Dezimalzahl 1,5 unterscheidbar.
   Das ist ein echter Zielkonflikt und liegt als Entscheidung beim Nutzer, nicht beim Code.
   NUTZER-ENTSCHEID 11.12.2026 (Zugprobe, Fund S2/S3 befund_rechnen_alle.md): „Komma ≠ Tausender“ – „1,024“ ist im Deutschen
   die Dezimalzahl 1,024 und gilt NICHT fuer die Loesung 1.024 (Tausendergruppe); „1024“ und „1.024“ bleiben richtig.
   Diese Zeile bleibt (sie bedient auch Text wie „7,1“/„7.1“); den Widerspruch faengt `trennerKonflikt` in `gradeLuecke` ab.
   „Zahlengleich zaehlt“: „577.5“ = „577,5“ = „577,50“, solange keine Tausendergruppe vorliegt (`zahlMitEinheit(…, true)`). */
export function normAntwort(s: unknown): string {
  return ohneUmlaute(String(s ?? "").trim().toLowerCase())
    .replace(/,/g, ".").replace(/\s+/g, " ")
    // Leerraum VOR dem Schlusszeichen mit abschneiden (26.11.2026, BUILD_LOG 291, Nutzer-Entscheid):
    // „Router ." ergab „router " und galt als falsch – gefunden per fast-check (eigenschaften.test.ts).
    .replace(/[\s.,;:!?]+$/, "")
    // Zugprobe P3 (10.12.2026, Nutzer-Entscheid): nur ein oder zwei Dezimalnullen abschneiden („35,0“, „35,00“).
    // Vorher `\.0+` – „35.000“ wurde „35“, also galt „35“ als richtig fuer 35.000 (12 Fragen). Eine Tausendergruppe
    // bleibt stehen; der Entscheid vom 04.08. (Tausenderpunkt, Kommentar oben) ist davon nicht beruehrt.
    .replace(/^([0-9]+)\.0{1,2}$/, "$1");
}
/* A130 FT V9 (09.12.2026): Leerzeichen und Bindestrich zaehlen beim Vergleich nicht. „RAID5" = „RAID 5",
   „Email" = „E-Mail", „25 %" = „25%". Ziffern bleiben erhalten (kein Leerzeichen ZWISCHEN zwei Ziffern, kein
   fuehrender Bindestrich), damit „1 20"/„120" und „-5"/„5" getrennt bleiben; „stufe 1"/„stufe 3" ebenso. */
export function lueckenSchluessel(s: unknown): string {
  return normAntwort(s)
    .replace(/(?<=[a-z])-+(?=[a-z])/g, "")
    .replace(/(?<![0-9]) +| +(?![0-9])/g, "");
}
export function gradeLuecke(akzeptiert: readonly unknown[], eingabe: unknown): boolean {
  const e = normAntwort(eingabe);
  const k = lueckenSchluessel(eingabe);
  if (akzeptiert.some((a) => (normAntwort(a) === e || lueckenSchluessel(a) === k) && !trennerKonflikt(a, eingabe))) return true;
  return zahlTrifft(akzeptiert, eingabe) || strichTrifft(akzeptiert, e) || normSuffix(e) !== e && gradeLuecke(akzeptiert, normSuffix(e));
}

/* ZUGPROBE P3 (10.12.2026, Nutzer-Entscheid „alle Funde umsetzen“): ZUSAETZLICHE Wege zu „richtig“ in
   `gradeLuecke` – nur Erweiterungen, was vorher richtig war, bleibt richtig.
   1. ZAHL MIT/OHNE TAUSENDERPUNKT UND EINHEIT. „35000“ fuer 35.000 (M03-315, M03-224, M03-722, M08-302),
      „1.200 W“ fuer 1200 (M03-783), „240 €“ fuer „240 EUR“ (M06-092), „4 Bits“/„2 Platten“ (M04-058, M06-045),
      „6 Terabyte“ (M06-028), „7,50“ fuer „7,5 %“ (M07-941), „−200“/„+800“ (kalkulation/trace).
      Verglichen wird der ZAHLENWERT, aber nur bei sauberen deutschen Zahlen (`ZAHL_TEXT`): „35“ bleibt ≠ „35.000“
      (Entscheid BUILD_LOG 405), „1,500“ ist 1,5 und „1.500“ ist 1500, IP-Adressen und Versionen sind keine Zahl.
      EINHEIT: aus `EINHEITEN` hinter der Zahl. Traegt eine Loesung der Luecke eine Einheit („6 TB“), muss eine
      getippte Einheit zu einer Loesung mit DEMSELBEN Wert passen („6 GB“ und „2000 TB“ neben „2 TB“ bleiben falsch);
      traegt keine Loesung eine, darf sie fehlen oder dastehen.
   2. STRICH-ZELLE: Loesung „–“ (M01-514) – „-“, „—“, „−“, „kein“, „keine“ gelten gleich (leer bleibt falsch).
   3. NORM-JAHR: „ISO 9001:2015“ = „ISO 9001“ (M04-030, M05-113) – das Suffix „:19xx/:20xx“ faellt weg. */
const EINHEITEN: Readonly<Record<string, string>> = {
  w: "w", watt: "w", va: "va", "€": "eur", eur: "eur", euro: "eur",
  tb: "tb", tbyte: "tb", tbytes: "tb", terabyte: "tb", terabytes: "tb", gb: "gb", gbyte: "gb", gbytes: "gb", gigabyte: "gb", gigabytes: "gb",
  mb: "mb", mbyte: "mb", mbytes: "mb", megabyte: "mb", megabytes: "mb", kb: "kb", kbyte: "kb", kbytes: "kb", kilobyte: "kb", kilobytes: "kb",
  /* A140 (15.12.2026): Binaerpraefixe als EIGENE Einheit – „45 KiB“ = 45, aber „45 KB“ trifft „45 KiB“ nicht. */
  tib: "tib", tibyte: "tib", tibytes: "tib", tebibyte: "tib", tebibytes: "tib", gib: "gib", gibyte: "gib", gibytes: "gib", gibibyte: "gib", gibibytes: "gib",
  mib: "mib", mibyte: "mib", mibytes: "mib", mebibyte: "mib", mebibytes: "mib", kib: "kib", kibyte: "kib", kibytes: "kib", kibibyte: "kib", kibibytes: "kib",
  bit: "bit", bits: "bit", byte: "byte", bytes: "byte", host: "host", hosts: "host", adresse: "host", adressen: "host", hostadresse: "host", hostadressen: "host", platte: "platte", platten: "platte", "%": "%",
};
/* pruefer 10.12.: Tausendergruppen beginnen nie mit 0 – „0.931“ (gbit2gibit, englisch) ist keine 931. */
const ZAHL_TEXT = /^([+-]?)((?:[1-9][0-9]{0,2}(?:\.[0-9]{3})+|[1-9][0-9]{0,2}(?: [0-9]{3})+|[0-9]+)(?:,[0-9]+)?)$/;
/** Minuszeichen-Varianten (Unicode-Minus, Halbgeviert-, Geviertstrich – iOS-Autokorrektur) → „-“, fuehrendes „+“ weg. */
export function normVorzeichen(s: string): string {
  return s.trim().replace(/^[−–—]/, "-").replace(/^([+-])\s+(?=[0-9])/, "$1").replace(/^\+(?=[0-9])/, "");
}
/** Nur fuer die EINGABE (`zahlTrifft`): Zahl mit Dezimalpunkt – sonst null. Loesungen lesen weiter streng („1.10“ als Version ≠ 1,1). */
function eingabeMitPunkt(t: string): number | null {
  /* Nutzer-Entscheid 11.12.2026 „Zahlengleich zaehlt“: „577.5“ ist 577,5, wenn es keine Tausendergruppe ist („1.024“ bleibt 1024). */
  if (/^[+-]?[0-9]+\.[0-9]+$/.test(t)) return /^[+-]?[1-9][0-9]{0,2}\.[0-9]{3}$/.test(t) ? null : parseFloat(t);
  /* Nutzer-Entscheid 14.12.2026: „1.019.60“ = 1.019,60 – ein- oder zweistellige Endgruppe nach Tausendergruppen ist dezimal;
     kollidiert nicht mit „1.019.600“ (letzte Gruppe dreistellig = Tausender). */
  const c = /^([+-]?[1-9][0-9]{0,2}(?:\.[0-9]{3})+)(\.[0-9]{1,2})$/.exec(t);
  return c ? parseFloat(c[1]!.replace(/\./g, "") + c[2]!) : null;
}
/** Saubere deutsche Zahl mit optionaler Einheit aus `EINHEITEN` – sonst null. */
export function zahlMitEinheit(s: unknown, punktDezimal = false): { wert: number; einheit: string } | null {
  let t = normVorzeichen(String(s ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ")).replace(/[.;!?]$/, "").trim();
  if (istAdressform(t)) return null;   /* A140 */
  let einheit = "";
  const m = /^(.*?[0-9]) ?([a-zäöü€%]+)$/i.exec(t);
  if (m) {
    const e = EINHEITEN[m[2]!.toLowerCase()];
    if (e === undefined) return null;
    einheit = e; t = m[1]!;
  }
  const punkt = punktDezimal ? eingabeMitPunkt(t) : null;
  if (punkt !== null) return { wert: punkt, einheit };
  const z = ZAHL_TEXT.exec(t);
  if (!z || (einheit === "" && istIp(t))) return null;
  const wert = parseFloat(z[2]!.replace(/[. ]/g, "").replace(",", "."));
  return isFinite(wert) ? { wert: z[1] === "-" ? -wert : wert, einheit } : null;
}
/* Zugprobe-Rest (11.12.2026, pruefer-Sollte Code A): Einheiten der Loesungen, die NICHT in `EINHEITEN` stehen
   („800 Mbit“, „12 Sekunden“ – die Generatoren tragen sie; GiB/KiB stehen seit A140 in `EINHEITEN`). Sie geben keinen Weg zu „richtig“
   (sonst traefe „100“ die Loesung „100BaseT“), zaehlen aber als gefragte Einheit: dann ist „7,45 GB“ falsch, „7,45“ bleibt richtig. */
function fremdeEinheiten(akzeptiert: readonly unknown[]): string[] {
  return akzeptiert.flatMap((a) => {
    const t = normVorzeichen(String(a ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ")).replace(/[.;!?]$/, "").trim();
    const m = /^(.*?[0-9]) ?([a-zäöü€%/]+)$/i.exec(t);
    if (!m || EINHEITEN[m[2]!.toLowerCase()] !== undefined || !ZAHL_TEXT.exec(m[1]!) || istIp(m[1]!)) return [];
    return [m[2]!.toLowerCase()];
  });
}
/* Nutzer-Entscheid 11.12.2026 „Komma ≠ Tausender“: Zahlen im Text nach deutscher Regel lesen – Punkt mit Dreiergruppen
   (erste Gruppe 1–3 Ziffern ohne fuehrende 0) ist Tausender, sonst ist ein einzelner Trenner (Komma ODER Punkt) dezimal.
   Ergibt das fuer Loesung und Eingabe verschiedene Zahlen („1.024“ = 1024, „1,024“ = 1,024), ist der Textvergleich kein Treffer.
   Mehrere Trenner ohne Tausenderform (IP, Version) und IP-artige Gruppen bleiben wie bisher (Komma = Punkt). */
const ZAHL_TOKEN = /[0-9]+(?:[.,][0-9]+)*/g;
function zahlKanon(t: string): string {
  if (!istIp(t) && /^[1-9][0-9]{0,2}(?:\.[0-9]{3})+(?:,[0-9]+)?$/.test(t)) return t.replace(/\./g, "").replace(",", ".");
  return t.replace(/,/g, ".");
}
function trennerKonflikt(a: unknown, e: unknown): boolean {
  const ka = (String(a ?? "").match(ZAHL_TOKEN) ?? []).map(zahlKanon);
  const ke = (String(e ?? "").match(ZAHL_TOKEN) ?? []).map(zahlKanon);
  return ka.length === ke.length && ka.some((x, i) => x !== ke[i]);
}
/** CR2: „4.000 Sekunden“ trifft „4000 sekunden“ – Einheiten ausserhalb von `EINHEITEN` vergleicht nur der Text, hier ohne Tausenderpunkte. */
function ohneTausenderpunkt(akzeptiert: readonly unknown[], eingabe: unknown): boolean {
  const m = /^([1-9][0-9]{0,2}(?:\.[0-9]{3})+) ?([a-zäöü/]+)$/i.exec(String(eingabe ?? "").trim());
  if (!m) return false;
  const glatt = `${m[1]!.replace(/\./g, "")} ${m[2]!}`;
  return akzeptiert.some((a) => normAntwort(a) === normAntwort(glatt));
}
function zahlTrifft(akzeptiert: readonly unknown[], eingabe: unknown): boolean {
  /* 28.12.2026: „110 Prozent“ (M07-921) – nur wo die Loesung selbst „%“ nennt, sonst zaehlte „1.500 Prozent“ im Euro-Feld. */
  const e = akzeptiert.some((a) => /%/.test(String(a))) ? String(eingabe ?? "").replace(/(?<=[0-9]\s*)prozent(?=[.!]?\s*$)/i, "%") : eingabe;
  const ist = zahlMitEinheit(e, true);
  if (!ist) return ohneTausenderpunkt(akzeptiert, eingabe);
  const soll = akzeptiert.map((a) => zahlMitEinheit(a)).filter((x): x is { wert: number; einheit: string } => x !== null);
  const einheiten = new Set([...soll.map((x) => x.einheit).filter(Boolean), ...fremdeEinheiten(akzeptiert)]);
  /* Je Loesung Wert UND Einheit: „2000 TB“ trifft „2000“ nicht, wenn eine andere Loesung „2 TB“ heisst. */
  /* CR2 (23.12.2026): Steht die gefragte Groesse ohne Einheit in der Liste („4000“, „4 tb“), zaehlt eine Zahl ohne Einheit nur in dieser –
     sonst waere „4“ statt 4000 GB richtig. */
  const nurOhne = ist.einheit === "" && soll.some((x) => x.einheit === "");
  return soll.some((x) => Math.abs(x.wert - ist.wert) < 1e-9 && !(nurOhne && x.einheit !== "") &&
    (ist.einheit === "" || x.einheit === ist.einheit || (x.einheit === "" && einheiten.size === 0)));
}
const STRICHE = new Set(["-", "–", "—", "−", "kein", "keine"]);
function strichTrifft(akzeptiert: readonly unknown[], e: string): boolean {
  return STRICHE.has(e) && akzeptiert.some((a) => STRICHE.has(normAntwort(a)) && normAntwort(a) !== "kein" && normAntwort(a) !== "keine");
}
function normSuffix(e: string): string {
  return e.replace(/(\b(?:iso|din|en)\b.*[0-9]) ?:(?:19|20)[0-9]{2}$/, "$1");
}
/* TIPPFEHLER-TOLERANZ (2026-08-04, Nutzer-Entscheid). Levenshtein-Distanz GENAU 1, mit
   frühem Ausstieg – die volle Matrix wird nie gebraucht, weil alles ab Distanz 2 falsch ist.
   ⚠️ ABSICHTLICH NUR EIN ZEICHEN. Bei Distanz 2 fallen im Bestand Paare wie „7,1"/„7,5" und
   „stufe 1"/„stufe 3" zusammen; gemessen am 04.08. an allen getippten Typen. */
export function distanzEins(a: string, b: string): boolean {
  if (a === b) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    let d = 0;
    for (let i = 0; i < a.length; i++) { if (a[i] !== b[i] && ++d > 1) return false; }
    return d === 1;
  }
  const kurz = a.length < b.length ? a : b, lang = a.length < b.length ? b : a;
  let x = 0, y = 0, f = 0;
  while (x < kurz.length && y < lang.length) {
    if (kurz[x] === lang[y]) x++; else if (++f > 1) return false;
    y++;
  }
  return true;
}
/* Toleranter Vergleich für GETIPPTE Einzelantworten. Bewusst NICHT in gradeLuecke selbst:
   dieselbe Funktion bedient `trace` (Zellen wie „Stufe 1"/„Stufe 2"), den Freitextmodus von
   `dropdown` („ISO 9001"/„ISO 9000", „Wartung"/„Warnung") und die nicht-numerischen Schritte
   des Rechenassistenten. Dort ist die Toleranz gefährlich und bleibt aus – Nutzer-Entscheid
   04.08. nach Messung aller vier getippten Typen. NUR `lueckentext` ruft diese Fassung.
   (Die Mindestlaenge `TIPP_MINLAENGE` steht mit ihrer Messung in `tabellen/konfig.ts`.) */
/* 28.12.2026 (M01-487, M06-028): Zaehlen „5“ und „fünf“ allein, stehen sie auch vor der Einheit fuereinander („fünf Tage“ = „5 Tage“). */
const ZAHLWORT = /^(?:eins?|zwei|drei|vier|(?:fue|fü)nf|sechs|sieben|acht|neun|zehn|elf|zw(?:oe|ö)lf|[a-zäöüß]*(?:zehn|zig|(?:ss|ß)ig|hundert|tausend))$/;
function zahlwortFormen(akzeptiert: readonly unknown[], e: string): string[] {
  const m = /^(\S+)( .+)$/.exec(e);
  const zahlen = m ? akzeptiert.map(normAntwort).filter((x) => /^\d+$/.test(x) || ZAHLWORT.test(x)) : [];
  return m && zahlen.includes(m[1]!) ? zahlen.map((x) => x + m[2]!) : [];
}
export function gradeLueckeTolerant(akzeptiert: readonly unknown[], eingabe: unknown): boolean {
  if (gradeLuecke(akzeptiert, eingabe)) return true;
  const e = normAntwort(eingabe);
  /* Z480 (Nutzer-Auftrag 23.12.2026): auch Buchstabendreher und 5 Buchstaben, dafuer nie mehr ein anderes echtes Wort
     („Warnung“ fuer „Wartung“); Artikel davor stoert nicht. Die Zeilen darunter sind die Regel des Originals (Gleichheitstest). */
  if (schreibregel.an) {
    const ohne = ohneArtikel(e);
    return (ohne !== e && gradeLuecke(akzeptiert, ohne)) || zahlwortFormen(akzeptiert, e).some((x) => gradeLuecke(akzeptiert, x)) || akzeptiert.some((a) => lueckeMitTippfehler(ohneArtikel(normAntwort(a)), ohne));
  }
  if (e.length < TIPP_MINLAENGE || /[0-9]/.test(e)) return false;
  /* Z400: „nie Analyse“ ist kein Tippfehler von „die Analyse“ (M08-351). */
  if (/^(?:nie|kein)\s/.test(e)) return false;
  return akzeptiert.some((a) => {
    const n = normAntwort(a);
    return n.length >= TIPP_MINLAENGE && !/[0-9]/.test(n) && distanzEins(n, e);
  });
}
export function gradeLueckentext(frage: BewertbareFrage, eingaben: unknown): boolean {
  const luecken = frage.luecken!;
  if (!Array.isArray(eingaben) || eingaben.length !== luecken.length) return false;
  return luecken.every((l, i) => gradeLueckeTolerant(liste(l, "Luecke"), eingaben[i]));
}
export function gradeZuordnung(frage: BewertbareFrage, zuordnung: unknown): boolean { // zuordnung: {linksIndex: rechtsIndex}
  // Text-basiert: korrekt, wenn die zugeordnete rechte Kategorie inhaltlich passt.
  // Für eindeutige Kategorien identisch zum Index-Vergleich; nötig für many-to-one
  // (z. B. mehrere Aussagen → dieselbe Kategorie "Wasserfallmodell"/"SCRUM").
  if (!zuordnung || typeof zuordnung !== "object") return false; // Guard (#79): L.grade darf nie werfen
  const paare = frage.paare!;
  return paare.every((_, i) => {
    const j = feld(zuordnung)[i];
    const p = feld(paare)[String(j)];
    return j != null && !!p && feld(p)[1] === paare[i]![1];
  });
}
export function gradeMehrfach(frage: BewertbareFrage, indizes: unknown): boolean { // indizes: Array gewählter Options-Indizes
  if (!Array.isArray(indizes)) return false;
  // oxlint-disable-next-line typescript/prefer-nullish-coalescing -- kaputte Daten (z. B. 0 statt Liste) sollen auf [] fallen; bewertung.gleichheit.test prueft genau das
  const soll = (frage.loesungIndizes || []).slice().sort((a, b) => a - b);
  /* N38 Q1: `Number(a) - Number(b)` ist fuer JSON-Werte genau das `a - b` von vorher (ToNumeric) – kein Filter. */
  const ist: unknown[] = indizes.slice().sort((a, b) => Number(a) - Number(b));
  return soll.length === ist.length && soll.every((v, i) => v === ist[i]);
}
export function gradeReihenfolge(frage: BewertbareFrage, reihenfolge: unknown): boolean { // Original-Indizes in Nutzer-Reihenfolge
  if (!Array.isArray(reihenfolge) || reihenfolge.length !== frage.schritte!.length) return false;
  return reihenfolge.every((v, i) => v === i);
}
/* Dropdown-Luecke im Bestand: { optionen: Text[]; loesung: Index; akzeptiert?: Text[] } – gelesen per `feld`. */
export function gradeDropdown(frage: BewertbareFrage, auswahl: unknown): boolean { // gewählter Options-Index je Lücke
  const luecken = frage.luecken!;
  if (!Array.isArray(auswahl) || auswahl.length !== luecken.length) return false;
  return luecken.every((l, i) => auswahl[i] === feld(l).loesung);
}
// #102 Freitext-Modus des dropdown-Typs (pro Aufgabe umschaltbar): jede Lücke als Text prüfen.
// Akzeptiert = korrekte Option (l.optionen[l.loesung]) + optionale zusätzliche Schreibweisen (l.akzeptiert).
// Toleranz identisch zu gradeLuecke (normAntwort: Groß/Klein, Trim, Zahlen/Umlaut) – Nutzer-Entscheid.
export function dropdownAkzeptiert(l: unknown): unknown[] {   // N38 Q1: jede Luecke, wie in logik.js
  const x = feld(l);
  return [feld(x.optionen)[String(x.loesung)]].concat(Array.isArray(x.akzeptiert) ? x.akzeptiert : []);
}
/* Z480 (Nutzer-Auftrag 23.12.2026 „kleiner Tippfehler soll keine Punkte kosten“) loest fuer diese Stelle den Entscheid vom 04.08. ab.
   Schutz: gleicht die Eingabe einer FALSCHEN Option (auch mit Tippfehler), gibt es keine Toleranz. */
function dropdownTextTrifft(l: unknown, eingabe: unknown): boolean {
  const richtig = dropdownAkzeptiert(l);
  if (gradeLuecke(richtig, eingabe)) return true;
  if (!schreibregel.an) return false;
  const optionen = feld(l).optionen, loesung = feld(l).loesung;
  const falsch = Array.isArray(optionen) ? optionen.filter((_, i) => i !== loesung) : [];
  return !gradeLueckeTolerant(falsch, eingabe) && gradeLueckeTolerant(richtig, eingabe);
}
export function gradeDropdownText(frage: BewertbareFrage, eingaben: unknown): boolean { // Freitext je Lücke
  const luecken = frage.luecken!;
  if (!Array.isArray(eingaben) || eingaben.length !== luecken.length) return false;
  return luecken.every((l, i) => dropdownTextTrifft(l, eingaben[i]));
}
export function gradeHotspot(frage: BewertbareFrage, index: unknown): boolean { // angeklickte Zone
  const z = frage.zonen ? feld(frage.zonen)[String(index)] : undefined;
  return !!(frage.zonen && z && feld(z).richtig);
}
export function gradeFehlersuche(frage: BewertbareFrage, zeileIndex: unknown): boolean { // angeklickte Zeile
  return zeileIndex === frage.fehlerZeile;
}
/** Ein fuehrendes „=“ schadet nicht („= 1.250“, BR4 22.12.2026). */
export const ohneGleich = (t: string): string => t.replace(/^\s*=\s*(?=[^\s=])/, "");
/** Masseinheiten ausserhalb von `EINHEITEN`: Stehen sie dort, wo eine andere gefragt ist, ist der Wert falsch (BR4). */
const MASSE: ReadonlySet<string> = new Set(["kbit", "mbit", "gbit", "bit/s", "kbit/s", "mbit/s", "gbit/s", "kb/s", "mb/s", "gb/s", "wh", "kwh", "mwh", "kw",
  "mw", "kg", "ct", "cent", "mio", "mrd"]);
/** Keine Masse, sondern Zaehlwoerter: „254 Hosts“ im Adressen-Schritt bleibt richtig. */
const ZAEHLWORT: ReadonlySet<string> = new Set(["host", "platte"]);
const zeitart = (wort: string): number => ZEITEN.findIndex((g) => g.includes(wort));
/** Das Einheitenwort in einer Form: „Mb“ mit kleinem b ist Megabit, „MB“ Megabyte; „Megabit“ und „Mbits“ sind „mbit“, „MByte/s“ ist „mb/s“. */
const einheitWort = (w: string): string => w.replace(/^([KMG])b(?=\/s$|$)/, "$1bit").toLowerCase()
  .replace(/^(?:(k)ilo)?wattstunden?$/, "$1wh").replace(/^kilowatt$/, "kw").replace(/^(?:(k)ilo|(m)ega|(g)iga|([kmg]))bits?(?=\/s$|$)/, "$1$2$3$4bit").replace(/^(?:(k)ilo|(m)ega|(g)iga|([kmg]))bytes?(?=\/s$)/, "$1$2$3$4b");
/** „630 MB pro Sekunde“, „630 MB / s“ und „630 MBps“ sind „630 MB/s“ (28.12.2026: zaehlten im Mbit/s-Schritt); „mbps“ und „Mbps“ sind Mbit/s. */
export const mitRate = (t: string): string => t.replace(/(?<=[0-9]\s*)([kmgt])bps\.?\s*$/i, (g, p: string) => (/Bps/.test(g) ? g : `${p}bit/s`)).replace(/(?<=[0-9]\s*[a-z]+)(?:\s*\/\s*|\s+(?:pro|je)\s+|(?<=[kmgt]b)p)(?:s|sek|sec|sekunde)\.?\s*$/i, "/s");
/** Steht hinter der Zahl eine andere Masseinheit als die des Schritts? Ohne Einheit am Schritt nie („25 %“ fuer 0,25). */
function andereEinheit(t: string, einheit: string): boolean {
  /* „800 Mbit“ im Mbit/s-Schritt ist nur das vergessene „/s“. */
  const roh = /[0-9]\s*([a-zäöüß€%][a-zäöüß/]*)\.?\s*$/i.exec(t)?.[1];
  if (roh === undefined) return false;
  const wort = einheitWort(roh);
  if (einheit === "" || wort === einheit || (/bit$/.test(wort) && `${wort}/s` === einheit)) return false;
  /* 28.12.2026: Werk- und Kalendertage sind keine Projekttage, wie im Rechenweg. */
  if (/^(?:werk|kalender)tag/.test(wort) && zeitart(einheit) === zeitart("tag")) return true;
  /* EA1: „21,6 Stunden“ im Minuten-Schritt zaehlte voll. */
  if (zeitart(wort) >= 0 && zeitart(einheit) >= 0) return zeitart(wort) !== zeitart(einheit);
  const ist = EINHEITEN[wort === "prozent" ? "%" : wort];
  return ist === undefined ? MASSE.has(wort) : !ZAEHLWORT.has(ist) && ist !== EINHEITEN[einheit];
}
/* CR2 (23.12.2026): „1.500 €/Monat“ und „1.500 € netto“ – der Zusatz hinter dem Euro sagt nichts ueber den Betrag. */
const EURO_ZUSATZ = /(?<=[0-9])\s*(€|eur|euro)\s*(?:(?:\/|pro\b|je\b|im\b)\s*[a-zäöüß]+|netto|brutto|jährlich|monatlich)\.?\s*$/i;
/* EA1: ebenso „8.760 Stunden pro Jahr“ und „43.200 Minuten im Monat“ – galten als 8,76 und 43,2. */
const ZEIT_ZUSATZ = /(?<=[0-9]\s*[a-zäöüß]+)\s*(?:pro|je|im)\s+(?:tag|woche|monat|jahr)\.?\s*$/i;
/** Z400: „13 nicht“ ist keine 13 – das Wort hinter der Zahl fiel sonst wie eine Einheit weg. */
const VERNEINT = /\b(?:nicht|nie|niemals|kein\p{L}*|falsch)\s*[.!]?\s*$/iu;
/** Die Zahl, die in einem Rechenschritt gemeint ist – NaN, wenn keine. BR4 (22.12.2026): „1.000 W“ galt als 1, weil `zahlAusText`
    den Tausenderpunkt nur ohne Einheit dahinter erkennt; darum faellt das Wort hinter der Zahl vorher weg. Eine ANDERE bekannte
    Einheit („5 GB“ im MB-Schritt) macht den Wert falsch wie in `zahlTrifft` und im Rechenweg. */
export function schrittZahl(eingabe: unknown, soll: number, einheit: unknown): number {
  if (typeof eingabe !== "string") return zahlFuerSoll(eingabe, soll);
  const ohneEuro = mitRate(normVorzeichen(ohneGleich(eingabe)).replace(EURO_ZUSATZ, " $1"));
  const t = String(einheit ?? "").includes("/") ? ohneEuro : ohneEuro.replace(ZEIT_ZUSATZ, "");
  if (VERNEINT.test(t)) return NaN;
  /* 28.12.2026: „Tag 5“ im Schritt mit Einheit „Tag“ (M01-500) ist ein Zeitpunkt wie „5. Tag“; im Schritt „Tage“ (Dauer) nicht. */
  if (einheit === "Tag" && /^(?:(?:arbeits)?tag\s*[0-9]+\.?|[0-9]+\.\s*(?:arbeits)?tag\.?)$/i.test(ohneAm(t))) return zahlAusText(t.replace(/\D/g, ""));
  if (istAdressform(t) || andereEinheit(t, String(einheit ?? "").toLowerCase())) return NaN;   /* A140: „10.0.0.0“ ist keine 10000 */
  /* Zugprobe P3 (10.12.2026): ein Schritt mit Einheit „%“ fragt den Prozentsatz selbst (M07-536 s2, M07-543 s2: 0,05 %) –
     „0,05 %“ ist dann 0,05, nicht 0,0005. */
  const gefragt = EINHEITEN[String(einheit ?? "").toLowerCase()], ist = zahlMitEinheit(t, true);
  if (gefragt !== undefined && ist !== null && ist.einheit === gefragt) return ist.wert;
  if (einheit === "%") return zahlAusText(t.replace(/\s*%\s*$/, ""));
  return zahlFuerSoll(t.replace(/(?<=[0-9])\s*[a-zäöüß][a-zäöüß/]*\.?\s*$/i, ""), soll);
}
/* Rechenschritt: { wert?: Zahl; dezimalen?: Zahl; loesung?: Text[] } – gelesen per `feld`. */
export function gradeRechenassistent(frage: BewertbareFrage, eingaben: unknown): boolean { // Array je Schritt
  const schritte = frage.schritte!;
  if (!Array.isArray(eingaben) || eingaben.length !== schritte.length) return false;
  return schritte.every((schritt, i) => {
    const s = feld(schritt);   // wie vorher `s.wert`: null/undefined werfen hier
    /* #35: berechnete Schritte werden NUMERISCH mit Toleranz geprüft (Nutzer-Entscheid:
       2 Dezimalen, 1 Cent). Das fängt abweichende Schreibweisen und Zwischenrundungen ab.
       Schritte ohne berechneten Wert bleiben beim bisherigen Schreibweisen-Vergleich.   */
    if (istEndlich(s.wert)) {
      const e = schrittZahl(eingaben[i], s.wert, s.einheit);
      if (!isFinite(e)) return false;
      return Math.abs(e - s.wert) <= toleranzFuer(s.dezimalen) + 1e-9;
    }
    return gradeLuecke(liste(da(s.loesung, "Loesung des Rechenschritts"), "Loesung des Rechenschritts"), eingaben[i]);   /* vorher warf `.some` auf undefined */
  });
}
export function gradeMatrix(frage: BewertbareFrage, zuordnung: unknown): boolean { // {elementIndex: quadrantIndex}
  if (!zuordnung) return false;
  return frage.elemente!.every((e, i) => feld(zuordnung)[i] === e.quadrant);
}
/** Jedes Ziel traegt genau seine Loesung (Beschriftung und Baukasten). */
function zieleStimmen(frage: BewertbareFrage, zuordnung: unknown): boolean {
  if (!zuordnung) return false;
  return frage.ziele!.every((z, i) => feld(zuordnung)[i] === z.loesung);
}
export function gradeBeschriftung(frage: BewertbareFrage, zuordnung: unknown): boolean { // {zielIndex: labelText}
  return zieleStimmen(frage, zuordnung);
}
export function gradeTrace(frage: BewertbareFrage, eingaben: unknown): boolean { // 2D-Array [zeile][spalte]
  const zeilen = frage.zeilen!;
  if (!Array.isArray(eingaben) || eingaben.length !== zeilen.length) return false;
  return zeilen.every((row, r) => {
    const z: unknown = eingaben[r];
    return Array.isArray(row) && Array.isArray(z) && z.length === row.length &&
      row.every((_, c) => traceZelle(frage, r, c, z[c]));
  });
}
/** Stimmt diese eine Zelle des Schreibtischtests? 28.12.2026: Nennt der Spaltenkopf eine Einheit (M03-315 „(EUR)“, M01-514 „(Wochen)“) oder
    ist er ein Netzplan-Zeitpunkt (M01-050), gilt dieselbe Regel wie in der Kalkulation; sonst bleibt es beim Textvergleich. */
export function traceZelle(frage: BewertbareFrage, r: number, c: number, eingabe: unknown): boolean {
  const zeile: unknown = frage.zeilen![r], row: readonly unknown[] = Array.isArray(zeile) ? zeile : [];
  const spalten: readonly unknown[] = Array.isArray(frage.spalten) ? frage.spalten : [], kopf = String(spalten[c] ?? "");
  if (verlangteEinheit(kopf) === undefined && !/^(?:FAZ|FEZ|SAZ|SEZ)$/.test(kopf)) return gradeLuecke([String(row[c])], eingabe);
  return kalkulationsZelle({ ...frage, kopf: spalten, zeilen: [row.map((x, i) => (i === c ? { loesung: [String(x)] } : { v: x }))] }, 0, c, eingabe);
}
/** KZ3 (Z418): `ping -c 4` scheitert unter Windows, `ping -n 4` meint unter Linux etwas anderes. Kennt die Loesung nur den einen Schalter, zaehlt der andere nicht. */
function andererPing(a: { akzeptiert?: readonly unknown[] }, eingabe: unknown): boolean {
  const art = (s: unknown): string => /^\s*(?:sudo\s+)?ping(?:\.exe)?\s(?:.*\s)?[-/]([nc])\s*\d+(?:\s|$)/i.exec(String(s ?? ""))?.[1]?.toLowerCase() ?? "";
  const ist = art(eingabe), soll = new Set((a.akzeptiert ?? []).map(art).filter((x) => x !== ""));
  return ist !== "" && soll.size > 0 && !soll.has(ist);
}
function konsoleZeile(a: { akzeptiert?: readonly unknown[] }, eingabe: unknown): boolean {
  if (andererPing(a, eingabe)) return false;
  const k = befehlSchluessel(eingabe);
  const kA = befehlSchluessel(eingabe, true);
  return (a.akzeptiert ?? []).some((ok) => {
    if (k === "") return false;
    const mit = befehlSchluessel(ok, true);
    return mit !== befehlSchluessel(ok) ? mit === kA : befehlSchluessel(ok) === k;
  });
}
/** Je Aufgabe: richtig? (Markierung je Zeile in `fragetypen/Konsole.tsx`). */
export function konsoleZeilen(frage: BewertbareFrage, eingaben: unknown): boolean[] {
  const arr = Array.isArray(eingaben) ? eingaben : [];
  return frage.aufgaben!.map((a, i) => konsoleZeile(a, arr[i]));
}
export function gradeKonsole(frage: BewertbareFrage, eingaben: unknown): boolean { // Array je Aufgabe
  const aufgaben = frage.aufgaben!;
  if (!Array.isArray(eingaben) || eingaben.length !== aufgaben.length) return false;
  return aufgaben.every((a, i) => konsoleZeile(a, eingaben[i]));   /* every: bricht wie vorher bei der ersten falschen Zeile ab */
}
export function gradeKalkulation(frage: BewertbareFrage, eingaben: unknown): boolean { // {"r,c": wert} nur für Lösungszellen
  if (!eingaben) return false;
  return frage.zeilen!.every((row, r) => Array.isArray(row) && row.every((_zelle, c) => kalkulationsZelle(frage, r, c, feld(eingaben)[r + "," + c])));
}
/** Stimmt diese eine Zelle? Feste Zellen gelten als richtig. Auch fuer die Markierung je Feld in `fragetypen/Rechnen.tsx`. */
export function kalkulationsZelle(frage: BewertbareFrage, r: number, c: number, eingabe: unknown): boolean {
  const row = frage.zeilen![r];
  const loesung = Array.isArray(row) ? feld(row[c]).loesung : undefined;
  if (!Array.isArray(row) || !Array.isArray(loesung)) return true;
  const l = loesung.map(String);
  /* 28.12.2026: „= 110“ zaehlte nicht, wo die Loesung auch „110 %“ nennt (M07-921, M03-942). */
  const glatt = typeof eingabe === "string" ? ohneGleich(eingabe) : eingabe, zahl = ohneEinheitDerZeile(glatt, frage, row, c);
  /* Eine Einheit hinter „= 5“ zaehlt nur, wo die Loesung selbst eine nennt: „= 5 GB“ bleibt im Netzplan falsch. */
  const fremd = zahl === glatt && /[\p{L}€%]\.?\s*$/u.test(String(glatt ?? "")) && !l.some((x) => /[\p{L}€%]/u.test(x));
  /* „= 86,40 Euro“ wie „86,40 Euro“ (M03-942) – nur wo die Frage mit Geld rechnet. */
  const geld = /(?:€|eur|euro)\.?\s*$/i.test(String(glatt ?? "")) && /€|\beuro?\b/i.test(JSON.stringify([frage.frage, frage.kopf, frage.zeilen]));
  const ist = fremd && !geld ? eingabe : zahl;
  return gradeLuecke(l, ist) || zahlZelleTrifft(l, ist);
}
/** Die Einheit, die eine Beschriftung verlangt: „in Stunden“ geht vor „(kWh)“ und „(Ist − Soll, EUR)“. „pro Jahr“, „4 Jahre“ und „(Mbit ÷ Mbit/s)“ nennen keine. */
function verlangteEinheit(text: unknown): string | undefined {
  const t = String(text ?? "").toLowerCase();
  return [...t.matchAll(/(?<!\p{L})in\s+([\p{L}/]+)/gu), ...t.matchAll(/\((?:[^()]*,\s*)?([\p{L}/]+)\)/gu)].map((m) => m[1]!)
    .find((w) => MASSE.has(w) || EINHEITEN[w] !== undefined || zeitart(w) >= 0);
}
const NETZPLAN_ZEIT = /^(?:FAZ|FEZ|SAZ|SEZ)$/;
/** Nennt die Frage eine andere Zeit als Tage? */
const andereZeitAlsTage = (frage: BewertbareFrage): boolean =>
  String(frage.frage ?? "").toLowerCase().split(/[^\p{L}]+/u).some((w) => zeitart(w) >= 0 && zeitart(w) !== zeitart("tag"));
/** 28.12.2026: „12 Punkte“ in einer Nutzwertanalyse, deren Kopf Punkte oder gewichtete Werte nennt (M02-943, M02-924) – nur nicht als Gewicht. */
const punkteDerNutzwertanalyse = (wort: string, koepfe: readonly unknown[], kopf: unknown): boolean =>
  /^(?:pkt|punkte?n?)$/.test(wort) && koepfe.some((k) => /punkte|nutzwert|gewichtete/i.test(String(k))) && !/^gewicht(?:ung)?(?!\p{L})/iu.test(String(kopf));
/** Ist das Wort die verlangte Einheit (`ja`), eine andere (`falsch`) oder gar keine bekannte? */
function gegenVerlangte(wort: string, soll: string): "ja" | "falsch" | "unbekannt" {
  const e = EINHEITEN[wort];
  if (wort === soll || (e !== undefined && e === EINHEITEN[soll]) || (zeitart(wort) >= 0 && zeitart(wort) === zeitart(soll))) return "ja";
  /* 28.12.2026: „480.000 MB“ in der Mbit-Zeile (M03-050) zaehlte, weil `zahlTrifft` ohne Einheit an der Loesung jede bekannte nimmt. */
  return MASSE.has(wort) || (e !== undefined && !ZAEHLWORT.has(e)) ? "falsch" : "unbekannt";
}
/** KE2 (EP1-3, Z429): Die Einheit, die der Zeilenname oder der Spaltenkopf verlangt, darf hinter der Zahl stehen. Netzplan-Tabellen nennen
    keine: dort zaehlt „Tage“, wenn die Frage keine andere Zeit nennt. Jede andere Einheit bleibt falsch. */
function ohneEinheitDerZeile(eingabe: unknown, frage: BewertbareFrage, row: readonly unknown[], c: number): unknown {
  const text = String(eingabe ?? ""), koepfe: readonly unknown[] = Array.isArray(frage.kopf) ? frage.kopf : [], kopf = koepfe[c] ?? "";
  const andereZeit = andereZeitAlsTage(frage);
  /* 28.12.2026: „Tag 3“ ist im Netzplan ein Zeitpunkt (M01-503); ein Puffer ist eine Dauer. */
  if (NETZPLAN_ZEIT.test(String(kopf)) && !andereZeit && /^(?:am\s|(?:arbeits)?tag)/i.test(text.trim())) return ohneTage(text.trim());
  const m = /^(\s*[-−–+]?[0-9][0-9.,]*(?: [0-9]{3})*)\s*([\p{L}/]+|[€%])\.?\s*$/u.exec(text);
  if (!m) return eingabe;
  const wort = einheitWort(m[2]!);
  if (punkteDerNutzwertanalyse(wort, koepfe, kopf)) return m[1];
  const soll = verlangteEinheit(feld(row[0]).v) ?? verlangteEinheit(kopf);
  if (soll !== undefined) return { ja: m[1], falsch: "", unbekannt: eingabe }[gegenVerlangte(wort, soll)];
  return /^(?:FAZ|FEZ|SAZ|SEZ|GP|FP)$/.test(String(kopf)) && zeitart(wort) === zeitart("tag") && !andereZeit ? m[1] : eingabe;
}
/* N48 P3 (Nutzer-Entscheid 11.10.2026, BUILD_LOG 136): ZAHLENZELLEN WIE DER RECHENASSISTENT.
   Gemessen: die Textpruefung lehnte „300 €" in 21 Kalkulationen ab (82 von 82 Proben) und
   „5.000,00" in 4 – der Rechenassistent nahm dieselben Eingaben an (4.600 von 4.600). Darum
   zusaetzlich zum Textvergleich: sind ALLE Loesungseintraege reine Zahlen, gilt die Eingabe
   als richtig, wenn `zahlAusText` sie auf einen der gelisteten Werte bringt (Toleranz wie
   `toleranzFuer()`, 1 Cent). Zellen mit „%" oder Text bleiben beim Textvergleich (3 von 106).
   ⚠️ Die Entscheidung vom 04.08. („1.500" ist nicht 1500) gilt weiter fuer `normAntwort`;
   hier entscheidet `zahlAusText`, das „1.500" ohne Komma als Tausenderpunkt liest. */
function zahlZelleTrifft(loesung: readonly string[], eingabe: unknown): boolean {
  if (!loesung.length || !loesung.every((s) => /^-?[0-9.,]+$/.test(s.trim())) || loesung.some(istAdressform)) return false;
  /* ⛔ Nur SAUBERE Zahleingaben: `parseFloat` in `zahlAusText` ignoriert angehaengten Text –
     „1.000,00###falsch" galt sonst als 1000 (gefunden von bewertung.gleichheit, 11.10.). */
  /* Zugprobe P3 (10.12.2026): „−200“, „–200“, „- 200 €“ und „+800“ wie „-200“/„800“ (`normVorzeichen`). */
  const roh = normVorzeichen(ohneGleich(String(eingabe ?? "")).replace(/€|EUR|eur/g, ""));
  if (!/^-?[0-9][0-9., ]*$/.test(roh) || istAdressform(roh)) return false;   /* A140: Adressen nur als Text */
  const ist = zahlAusText(roh);
  if (!isFinite(ist)) return false;
  return loesung.some((s) => Math.abs(zahlAusText(s) - ist) <= toleranzFuer() + 1e-9);
}
export function gradeBaukasten(frage: BewertbareFrage, zuordnung: unknown): boolean { // {zielIndex: bausteinText}
  return zieleStimmen(frage, zuordnung);
}
export function gradeMtf(frage: BewertbareFrage, antwort: unknown): boolean { // Array Bool je Aussage (true=wahr markiert). "richtig" nur bei 100 %.
  const aussagen = frage.aussagen!;
  if (!Array.isArray(antwort) || antwort.length !== aussagen.length) return false;
  return aussagen.every((a, i) => typeof antwort[i] === "boolean" && antwort[i] === !!a.wahr);
}
// Teil-Trefferzahl je Aussage (nur Anzeige/Teilpunkte; Wertung fürs Fehler-Deck bleibt gradeMtf=100 %).
export function mtfTreffer(frage: BewertbareFrage, antwort: unknown): number {
  if (!Array.isArray(antwort)) return 0;
  return frage.aussagen!.reduce((n, a, i) => n + (typeof antwort[i] === "boolean" && antwort[i] === !!a.wahr ? 1 : 0), 0);
}
export function gradeSzenario2(frage: BewertbareFrage, antwort: unknown): boolean { // {s1,s2} Indizes. "richtig" nur wenn BEIDE Schritte korrekt.
  if (!antwort || typeof antwort !== "object") return false;
  const a = antwort as { s1?: unknown; s2?: unknown };
  return a.s1 === frage.schritt1!.loesungIndex && a.s2 === frage.schritt2!.loesungIndex;
}
// Teil-Trefferzahl je Schritt (0..2; nur Anzeige/Teilpunkte; Wertung fürs Fehler-Deck bleibt gradeSzenario2=100 %).
export function szenario2Treffer(frage: BewertbareFrage, antwort: unknown): number {
  if (!antwort || typeof antwort !== "object") return 0;
  const a = antwort as { s1?: unknown; s2?: unknown };
  return (a.s1 === frage.schritt1!.loesungIndex ? 1 : 0) + (a.s2 === frage.schritt2!.loesungIndex ? 1 : 0);
}
export function gradeKreuztabelle(frage: BewertbareFrage, antwort: unknown): boolean { // 2D-Bool-Array (zeilen×spalten). "richtig" nur bei 100 %.
  const loesung = frage.loesung!;
  if (!Array.isArray(antwort) || antwort.length !== loesung.length) return false;
  return loesung.every((row, r) => {
    const z: unknown = antwort[r];
    return Array.isArray(z) && z.length === row.length &&
      row.every((soll, c) => (z[c] === true) === !!soll);
  });
}
// Teil-Trefferzahl je Zelle (nur Anzeige/Teilpunkte; Wertung fürs Fehler-Deck bleibt gradeKreuztabelle=100 %).
export function kreuztabelleTreffer(frage: BewertbareFrage, antwort: unknown): number {
  let n = 0;
  frage.loesung!.forEach((row, r) => {
    row.forEach((soll, c) => {
      const zeile: unknown = Array.isArray(antwort) ? antwort[r] : undefined;
      const v: unknown = Array.isArray(zeile) ? zeile[c] : undefined;
      if ((v === true) === !!soll) n++;   // richtig gesetzt ODER richtig leer gelassen
    });
  });
  return n;
}

/* ---------------- Fragetyp-Registry (#79) ----------------
   Eine Quelle der Wahrheit je Aufgabentyp. Die DATEN (simAuto/sek/punkte) stehen seit T1 in
   `tabellen/fragetypen.ts`; hier kommen die Bewerter dazu:
     - grade: Bewertungsfunktion (frage, antwort) -> bool; null = nicht automatisch
              bewertbar (freitext/erklaeren) bzw. Bewertung über unterTyp (bild).
   ⛔ Schlüssel-Reihenfolge == TYPEN (der Gleichheitstest prueft sie). */
export const BEWERTER: Record<string, Bewerter | null> = {
  mc: gradeMC,
  freitext: null,
  lueckentext: gradeLueckentext,
  zuordnung: gradeZuordnung,
  bild: null,
  erklaeren: null,
  mehrfach: gradeMehrfach,
  mtf: gradeMtf,
  kreuztabelle: gradeKreuztabelle,
  szenario2: gradeSzenario2,
  reihenfolge: gradeReihenfolge,
  dropdown: gradeDropdown,
  hotspot: gradeHotspot,
  fehlersuche: gradeFehlersuche,
  rechenassistent: gradeRechenassistent,
  matrix: gradeMatrix,
  beschriftung: gradeBeschriftung,
  trace: gradeTrace,
  konsole: gradeKonsole,
  kalkulation: gradeKalkulation,
  baukasten: gradeBaukasten,
};

/** Die ganze Registry wie `L.TYP`: Daten aus T1 + Bewerter. */
export const TYP: Record<string, TypDaten & { grade: Bewerter | null }> = {};
for (const [t, daten] of Object.entries(TYP_DATEN)) TYP[t] = { grade: BEWERTER[t] ?? null, ...daten };   /* TYPEN = Object.keys(TYP_DATEN), gleiche Reihenfolge */

/* Zentrale Bewertung (Registry-Dispatch mit Fallback). Löst bild -> unterTyp auf.
   Rückgabe: bool, oder null wenn nicht automatisch bewertbar bzw. Typ unbekannt. */
export function grade(frage: BewertbareFrage | null | undefined, antwort: unknown): boolean | null {
  if (!frage) return null;
  const t = frage.typ === "bild" ? (frage.unterTyp || "mc") : frage.typ;
  const fn = t === undefined ? undefined : TYP[t]?.grade;
  return (typeof fn === "function") ? fn(frage, antwort) : null;
}
/** Sagt, ob dieser Typ ueberhaupt maschinell bewertet werden kann (bis N34 T6b in `kern/logik.ts`). */
export function istAutomatischBewertbar(typ: string): boolean {
  return typeof TYP[typ]?.grade === "function";
}
/* Zentrale Bewertung fuer Simulationen (AP1 + M09-Klausur, 2026-07-21). simAbgeben in app_sim.js
   hatte bisher eine EIGENE if-Kaskade fuer nur 5 Typen (mc/lueckentext/zuordnung/dropdown/
   mehrfach) - bereits die DRITTE Kopie derselben Typliste (nach der L.TYP-Registry und
   L.SIM_TYPEN). gradeSim buendelt das ueber grade/TYP: liefert IMMER bool (nie null),
   auch bei unbeantworteter oder nicht automatisch bewertbarer Frage (freitext/erklaeren). */
export function gradeSim(frage: BewertbareFrage | null | undefined, antwort: unknown): boolean {
  if (antwort == null) return false;
  return grade(frage, antwort) === true;
}
