/* ============================================================================
   T3 (16.12.2026, PLAN_IHK_TYPEN 4.3): EINE RECHENZEILE LESEN – Helfer von `rechenweg.ts`.
   Zeilenwert = erste Zahl rechts vom LETZTEN „=“ (erst herausschneiden, dann `zahlAusText`: „9.000 € Schulung“ ist 9000).
   Der Term links davon ist nur Begruendung: vorbereitet (Tausenderpunkt, €/Einheiten, `·`/`x`, „+ 19 %“, Namen) und
   mit `rechne` ausgewertet. Ketten „a = b = c“ pruefen jede Gleichung einzeln.
   ⛔ Importe relativ mit Endung `.ts` (E49). `rechne` bleibt unveraendert (Gleichheitsbeweis `rechner.gleichheit.test.ts`).
   ============================================================================ */
import { rechne } from "../rechner.ts";
import { toleranzFuer, zahlAusText } from "../zahlen.ts";
import { gleicheEinheit } from "./zahlfeld.ts";

/** Eine Gleichung „links = rechts“ der Zeile; `null` = dieser Teil ist nicht auswertbar.
    `rundung` (Z315): Spielraum fuer ein Ergebnis ab 100 mit EINER Nachkommastelle („… / 1.024^3 = 5.587,9“);
    darunter waere „0,35 − 0,07 = 0,3“ sonst richtig. */
interface Paar { links: number | null; rechts: number | null; text: string; rundung?: number }
export interface Zeile {
  /** 1-basiert, wie der Lerner die Zeilen zaehlt (leere Zeilen zaehlen mit). */
  nr: number;
  /** `null`: keine Zahl rechts vom letzten „=“. */
  wert: number | null;
  /** Leer: Zeile ohne „=“ – nur ein Wert, zaehlt bei Treffer sicher. */
  paare: Paar[];
  /** Benennt die Zeile eine Groesse („Schulung = …“, „Schulung: …“, „9.000 € Schulung“)? klein geschrieben. */
  namen: string[];
  /** Alle Zahlen der Zeile, auch Zwischenwerte vor dem letzten „=“ (BR8). */
  zahlen: number[];
}

const BUCHSTABE = "A-Za-zÄÖÜäöüß";
const ZAHL = /[+\-−–]?\s?\d[\d.]*(?:,\d+)?/;
const EINHEIT = `(?:€|[${BUCHSTABE}]+\\.?)`;
/* Einheit direkt hinter einer Zahl („3 Std.“, „60 €/Std.“, „1.800 € Schulung“) – ein Wort OHNE Zahl davor bleibt stehen,
   sonst wuerde aus „Miete + 500“ die Rechnung „+ 500“ und wiche scheinbar ab. */
const NACH_ZAHL = new RegExp(`(\\d)\\s*${EINHEIT}(?:\\/${EINHEIT})?`, "g");
/* „x“ als Malzeichen: hinter Zahl, Klammer oder Name und vor Zahl, Klammer oder Wort („3 x Kurskosten“ bleibt ein Term mit Namen). */
const MAL_X = new RegExp(`(?<=[\\d)\uE000]\\s*)[xX](?=\\s*[\\d(\uE000]|\\s+[${BUCHSTABE}])`, "g");
/* Woerter hinter einer Zahl, die Einheit und kein Name sind („24 Stunden“, „1.440 Euro“). */
const EINHEIT_WORT = /^(?:€|eur|euro|std|stunden?|h|min|minuten?|sek|s|tage?n?|wochen?|monate?n?|jahre?n?|stk|stück|pers|personen|mitarbeiter(?:innen)?|kwh|wh|w|kw|a|v|gb|mb|tb|kb|kib|mib|gib|tib|bits?|bytes?|mbit|%)\.?$/i;
const PLATZ = "\uE000";

/** Deutsche Zahl einer Zeile → Wert; Vorzeichen wie `normVorzeichen`. */
function zahl(roh: string): number {
  return zahlAusText(roh.replace(/^[−–]/, "-").replace(/^\+/, ""));
}
const glatt = (s: string): string => s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
/** BR8: „38 400 000“ – Dreiergruppen mit Leerzeichen sind EINE Zahl. */
const ohneLuecken = (s: string): string => s.replace(/(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d.]| \d)/g, (z) => z.replace(/ /g, ""));
/** Z416: „1,2 · 10^13 Byte“, „10¹³“ und „1,2e13“ sind EINE Zahl. Mal zehn hoch nur, wenn das Stueck zwischen den Gleichheitszeichen
    sonst nichts enthaelt: „6 / 3 · 10^2“ ist 200, nicht 6 / 300. */
const HOCH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const E_ZAHL = new RegExp(`(?<![${BUCHSTABE}\\d.,])(\\d+(?:[.,]\\d+)?)e\\+?(\\d{1,2})(?![${BUCHSTABE}\\d])`, "gi");
const MAL_ZEHN_HOCH = new RegExp(`(^|[=;]|[${BUCHSTABE}]:)(\\s*)(?:(\\d[\\d.]*(?:,\\d+)?)\\s*[·⋅∙•*xX×]\\s*)?10\\s*\\^\\s*(\\d{1,2})(?=\\s*(?:${EINHEIT})?\\s*(?:\\([^()=]*\\))?\\s*(?:[=;]|\\.?$))`, "g");
function ausgeschrieben(mantisse: string, hoch: string): string {
  const v = Number(`${String(zahlAusText(mantisse))}e${hoch}`);
  return Number.isInteger(v) && v < 1e21 ? v.toFixed(0) : String(v).replace(".", ",");
}
function ohnePotenz(s: string): string {
  return s.replace(new RegExp(`(?<=10)[${HOCH}]+`, "g"), (h) => "^" + h.replace(/./g, (c) => String(HOCH.indexOf(c))))
    .replace(E_ZAHL, (_g, m: string, n: string) => ausgeschrieben(m, n))
    .replace(MAL_ZEHN_HOCH, (_g, vor: string, luecke: string, m: string | undefined, n: string) => vor + luecke + ausgeschrieben(m ?? "1", n));
}
const ohneEnde = (s: string): string => s.replace(/[.;:!?]+$/, "").trim();
/* Ein Name ist ein oder mehrere Woerter ohne Rechenzeichen; ein einzelnes „x“ ist ein Malzeichen, keine Benennung. */
const NAME = new RegExp(`^[${BUCHSTABE}][${BUCHSTABE}0-9_]*(?: [${BUCHSTABE}][${BUCHSTABE}0-9_]*)*$`);
const istName = (s: string): boolean => NAME.test(s) && !s.split(" ").some((w) => w === "x" || w === "X");

/** Der Wert eines Ausdrucks auf Papier – `null`, wenn er sich nicht sicher lesen laesst. */
export function termWert(roh: string, namen: ReadonlyMap<string, number>): number | null {
  let t = glatt(roh);
  if (t === "") return null;
  /* 1. Namen (laengste zuerst) durch Platzhalter: weder Einheiten- noch Zahlregel darf sie anfassen. */
  const werte: number[] = [];
  /* FQ-2 U5 (18.12.2026): „20 % von 1.800 €“ – „von“ ist hier ein Malzeichen (`rechne` teilt „%“ durch 100). */
  t = t.replace(/%\s*von(?![${BUCHSTABE}])/gi, "% *");
  for (const [name, wert] of [...namen].sort((a, b) => b[0].length - a[0].length)) {
    /* FQ-2 U3: direkt hinter einer Zahl (auch „0,34 €/kWh“) ist ein Wort Einheit, kein Name – sonst wird aus
       „12.600 Wh / 1.000“ mit einer Zeile „Wh: …“ der Term „12.600 (Wert) / 1.000“ und nichts ist lesbar. */
    const muster = new RegExp(`(?<!\\d\\s*(?:€\\s*)?(?:\\/\\s*)?)(?<![${BUCHSTABE}0-9_])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![${BUCHSTABE}0-9_])`, "gi");
    t = t.replace(muster, () => PLATZ + String(werte.push(wert) - 1) + PLATZ);
  }
  /* 2. Malzeichen auf Papier – „x“ vor den Einheiten, die es sonst als Wort hinter der Zahl schluckten. */
  t = t.replace(/[·⋅∙•]/g, "*").replace(MAL_X, "*");
  /* 3. Einheiten und € weg (hinter einer Zahl, € auch davor); ein „x“ hinter einer Einheit erst danach („1.800 Euro x 3“). */
  t = t.replace(/€\s*(?=\d)/g, "");
  for (let i = 0; i < 3; i++) t = t.replace(NACH_ZAHL, "$1").replace(MAL_X, "*");
  /* 4. Jede Zahl nach deutscher Regel lesen. */
  let kaputt = false;
  t = t.replace(/\d[\d.]*(?:,\d+)?/g, (z) => {
    const v = zahlAusText(z);
    if (!Number.isFinite(v)) kaputt = true;
    return String(v);
  });
  if (kaputt) return null;
  /* 5. Aufschlag „a + 19 %“ / Abschlag „a − 3 %“ am Ende → a·1,19 / a·0,97 (`rechne` liest „%“ sonst als /100). */
  t = t.replace(/^(.*\S)\s*([+\-−–])\s*(\d+(?:\.\d+)?)\s*%$/, (_g, a: string, op: string, p: string) =>
    `(${a})*${String(1 + (op === "+" ? 1 : -1) * Number(p) / 100)}`);
  t = t.replace(new RegExp(`${PLATZ}(\\d+)${PLATZ}`, "g"), (_g, i: string) => `(${String(werte[Number(i)])})`);
  /* Uebrige Woerter sind unbekannte Namen: nicht auswertbar (der Lerner bestaetigt). */
  if (new RegExp(`[${BUCHSTABE}]`).test(t.replace(/\b(sqrt|pi)\b/g, ""))) return null;
  const r = rechne(t);
  return r.ok ? r.wert : null;
}

/** Teile einer Zeile: Gleichungsketten, getrennt an „;“ (FQ-2 U2). Beginnt ein Stueck mit einem Rechenzeichen
    („= 5.280 €; · 0,98 = 5.174,40 €“), rechnet es mit dem Wert des Stuecks davor weiter. */
const RECHENZEICHEN = /^[·⋅∙•*xX×/:+\-−–]/;
function ketten(t: string): string[][] {
  const stuecke = t.split(/;\s*/).map((x) => x.trim()).filter((x) => x !== "");
  if (stuecke.length < 2 || !stuecke.every((x) => x.includes("="))) return [t.split("=").map((x) => x.trim())];
  const aus: string[][] = [];
  for (const st of stuecke) {
    const teile = st.split("=").map((x) => x.trim());
    const vorher = aus[aus.length - 1];
    if (vorher && RECHENZEICHEN.test(teile[0]!)) {
      const m = ZAHL.exec(vorher[vorher.length - 1]!);
      if (m) teile[0] = `${m[0].trim()} ${teile[0]!}`;
    }
    aus.push(teile);
  }
  return aus;
}

/** FQ-2 U1: „Mit 25 % Reserve: …“, „Ist-Kosten: …“ – ein Etikett, das kein reiner Name ist. Nur als Ersatzlesart:
    `liesZeilen` nimmt sie erst, wenn die Zeile damit vollstaendig UND stimmig ist („300 Euro : 2 = 150“ bleibt unklar). */
function etikett(roh: string, vorne: string, rest: string, namen: string[]): string[][] | null {
  if (!/[A-Za-zÄÖÜäöüß%)]\s*$/.test(vorne) || !/^\s/.test(roh.slice(roh.indexOf(":") + 1)) || !rest.includes("=")) return null;
  const aus = ketten(rest);
  /* „FEZ (FAZ + Dauer): 6 + 5 = 11“ – der Name vor der Klammer benennt die Zeile wie „FEZ: …“. */
  const vorKlammer = /^([^(]+)\(/.exec(vorne.trim());
  if (vorKlammer && istName(vorKlammer[1]!.trim())) namen.push(vorKlammer[1]!.trim().toLowerCase());
  /* „Bei 24 V: I = 10 W / 24 V = 0,42 A“ – die benannte Groesse vor dem ersten „=“ ist keine Rechnung. */
  const k0 = aus[0]!;
  if (aus.length === 1 && k0.length > 2 && istName(k0[0]!)) k0.shift();
  return aus;
}

/** „9.000 € Schulung“: Worte hinter der Zahl (ohne € und Einheit wie „Std.“) benennen die Zeile. */
function nameHinten(letzter: string, m: RegExpExecArray): string {
  const hinten = ohneEnde(letzter.slice(m.index + m[0].length).replace(/€/g, "")).split(/\s+/).filter((w) => w !== "");
  return hinten.filter((w) => !EINHEIT_WORT.test(w) && !/^[a-zäöü]{1,4}\.$/i.test(w) && istName(w)).join(" ");
}

/** Zerlegt die Zeile; Namen anderer Zeilen loest erst `liesZeilen` auf. */
function zerlege(roh: string): { wert: number | null; ketten: string[][]; namen: string[]; ohneEtikett: string[][] | null } {
  let t = ohnePotenz(ohneLuecken(glatt(roh)));
  const namen: string[] = [];
  /* „Schulung: 6 · 300 = 1.800“ */
  const doppel = /^([^:=]+):\s*(.*)$/.exec(t);
  let ohneEtikett: string[][] | null = null;
  if (doppel && istName(doppel[1]!.trim())) { namen.push(doppel[1]!.trim().toLowerCase()); t = doppel[2]!; }
  else if (doppel) ohneEtikett = etikett(roh, doppel[1]!, doppel[2]!, namen);
  const kette = ketten(t);
  const erste = kette[0]!;
  /* „Schulung = 6 · 300 = 1.800“ */
  if (kette.length === 1 && erste.length > 1 && istName(erste[0]!)) namen.push(erste.shift()!.toLowerCase());
  const letzteKette = kette[kette.length - 1]!;
  const letzter = letzteKette[letzteKette.length - 1] ?? "";
  const m = ZAHL.exec(letzter);
  const wert = m ? zahl(m[0]) : null;
  const wort = m ? nameHinten(letzter, m) : "";
  if (wort !== "") namen.push(wort.toLowerCase());
  return { wert: wert !== null && Number.isFinite(wert) ? wert : null, ketten: kette, namen, ohneEtikett };
}

/* BR8: „38400 Mbit = 38.400.000.000 Bit“ rechnet um, es ist keine Rechnung mit falschem Ergebnis. */
const NUR_MENGE = new RegExp(`^\\d[\\d.]*(?:,\\d+)?\\s*(${EINHEIT})$`);
/** I16: Datenrate in anderer Einheit („5.308.416.000 Bit/s = 5,31 Gbit/s“). „/s“ faellt weg, wenn es auf BEIDEN Seiten steht; der Vorsatz muss den Unterschied weiter erklaeren. */
const JE_SEKUNDE = /(?<=\d\s*[kKMGT]?(?:bits?|bytes?|b))\s*\/\s*s(?:ek)?(?![A-Za-zÄÖÜäöüß])\.?/gi;
function ohneRate(links: string, rechts: string): [string, string] {
  const l = links.replace(JE_SEKUNDE, ""), r = rechts.replace(JE_SEKUNDE, "");
  return l !== links && r !== rechts ? [l, r] : [links, rechts];
}
function umgerechnet(links: string, rechts: string): boolean {
  const a = NUR_MENGE.exec(ohneEnde(links))?.[1], b = NUR_MENGE.exec(ohneEnde(rechts))?.[1];
  const euro = (e: string) => /^(?:€|euro?)$/i.test(e);
  const arbeitstag = (e: string) => /^arbeitstag/i.test(e);   // „28 Tage = 20 Arbeitstage“ (M06-989) rechnet um
  return a !== undefined && b !== undefined && (!gleicheEinheit(a, b) || arbeitstag(a) !== arbeitstag(b)) && !(euro(a) && euro(b));
}

/** Z319: Umrechnen in der Zeile ist kein Rechenfehler: „1.750.000 Wh = 1.750 kWh · 0,29“, „55 W · 2.000 h · 5 = 550 kWh“ (der Vorsatz k, M, G, T muss den Unterschied genau erklaeren), „30 % = 117“ benennt einen Anteil. Der Lerner bestaetigt die Zeile dann selbst. */
const MENGE_VORNE = new RegExp(`^\\d[\\d.]*(?:,\\d+)?\\s*(${EINHEIT})(?![${BUCHSTABE}/])`);
const HINTER_ZAHL = new RegExp(`\\d\\s*(${EINHEIT})`, "g");
/** Vorsatz und Grundeinheit: „kWh“ = 1000er-Stufe 1 von „wh“; „B“ (Byte) und „b“ (Bit) bleiben verschieden; `null` = keine solche Einheit. */
function vorsatz(e: string): { stufe: number; basis: string } | null {
  const m = /^([kKMGT]?)(wh?|bits?|bytes?|va|v|a|hz|b|g)$/i.exec(e);
  if (!m) return null;
  const roh = m[2]!, basis = roh === "B" || /^byte/i.test(roh) ? "byte" : /^b/i.test(roh) ? "bit" : roh.toLowerCase();
  return { stufe: ["", "k", "m", "g", "t"].indexOf(m[1]!.toLowerCase()), basis };
}
function benanntOderUmgerechnet(linksText: string, rechtsText: string, links: number, erste: number): boolean {
  const l = linksText.trim(), einheit = MENGE_VORNE.exec(rechtsText.trim())?.[1];
  if (/^\d+(?:,\d+)?\s*%$/.test(l)) return erste > 1;
  if (einheit === undefined) return false;
  const ziel = vorsatz(einheit), quellen = [...l.matchAll(HINTER_ZAHL)].map((m) => vorsatz(m[1]!)).filter((v) => v !== null);
  /* Beide Seiten in derselben Grundeinheit („W“ mal Stunden wird „Wh“): die Stufen muessen den Unterschied genau erklaeren. */
  /* KE2 (EV1, EP2-2): Bei gleicher Einheit ist es eine Rechnung („600 W / 0,92 = 652,17 W“); nur ein groeber gerundetes Ergebnis („= 652 W“)
     bestaetigt der Lerner weiter selbst. */
  if (ziel && quellen.length === 1 && quellen[0]!.basis === ziel.basis && quellen[0]!.stufe === ziel.stufe && Math.abs(links - erste) <= toleranzFuer() + 1e-9) return false;
  if (ziel && quellen.length > 0) return quellen.length === 1 && ziel.basis.startsWith(quellen[0]!.basis) &&
    Math.abs(links * 1000 ** (quellen[0]!.stufe - ziel.stufe) - erste) <= 0.0005 * Math.abs(erste);
  return umgerechnet(l, `1 ${einheit}`);
}

/** CR2: „2 / 98 = 2,04 %“ – das Prozentzeichen hinter der rechten Zahl (`rest`) steht fuer die Division durch 100. */
function alsProzent(links: number | null, rechts: number | null, rest: string): number | null {
  if (links === null || rechts === null || !/^\s*(?:%|prozent)/i.test(rest)) return links;
  return Math.abs(links * 100 - rechts) <= 0.01 ? links * 100 : links;
}

/** Z315: „5 · 4 = 20 · 3 = 60“ rechnet mit dem Zwischenergebnis weiter: rechts vom ersten „=“ steht 20, nicht 60. */
function fortlaufend(links: number | null, rechts: number | null, term: string): number | null {
  const anfang = ZAHL.exec(term);
  if (links === null || rechts === null || anfang?.index !== 0) return rechts;
  const erste = zahl(anfang[0]);
  /* Grenze auch relativ: „0,05 · 0,1 = 0,01 · 100“ ist ein Rechenfehler, keine Rundung. */
  return Math.abs(erste - links) <= Math.min(0.01, 0.0005 * Math.abs(links)) + 1e-9 ? erste : rechts;
}

/** Links steht dieselbe Menge in anderer Einheit oder ein benannter Anteil, keine Rechnung mit falschem Ergebnis. */
function nurUmgerechnet(linksText: string, rechtsText: string, links: number | null, rechts: number | null): boolean {
  if (links === null || links === rechts) return false;
  const [l, r] = ohneRate(linksText, rechtsText), erste = ZAHL.exec(r);
  if (l !== linksText) return erste?.index === 0 && benanntOderUmgerechnet(l, r, links, zahl(erste[0]));   // Rate: der Vorsatz muss genau stimmen
  return umgerechnet(l, r) || (erste?.index === 0 && benanntOderUmgerechnet(l, r, links, zahl(erste[0])));
}

/** Z2 (K2): zwei Datenraten in verschiedenen Einheiten („40 Mbit/s = 5 MB/s“) – die linke in der Einheit der rechten, sonst `null`.
    Nur mit „/s“ auf beiden Seiten: Mengen ohne „/s“ bestaetigt der Lerner weiter selbst (Entscheid Nr. 4). */
function rateInZiel(linksText: string, rechtsText: string, links: number | null): number | null {
  const [l, r] = ohneRate(linksText, rechtsText);
  if (links === null || l === linksText) return null;
  const q = vorsatz(NUR_MENGE.exec(ohneEnde(l).trim())?.[1] ?? ""), z = vorsatz(MENGE_VORNE.exec(r.trim())?.[1] ?? "");
  if (!q || !z || (q.stufe === z.stufe && q.basis === z.basis)) return null;
  const bits = (b: string) => (b === "byte" ? 8 : 1);
  return links * 1000 ** (q.stufe - z.stufe) * bits(q.basis) / bits(z.basis);
}

/** Der Wert links fuer den Vergleich; `null`, wenn dort nur richtig umgerechnet wurde (der Lerner bestaetigt). */
function linkerWert(linksText: string, rechtsText: string, links: number | null, rechts: number | null): number | null {
  const rate = rateInZiel(linksText, rechtsText, links);
  if (rate === null || links === null || rechts === null) return nurUmgerechnet(linksText, rechtsText, links, rechts) ? null : links;
  /* K3 (V1): „5.000 Mbit/s = 5 Gbit/s · 60 s = 300 Gbit“ – umgerechnet ist die Zahl direkt hinter dem „=“, nicht das Ergebnis des Terms.
     Ergibt erst der Term die Rate („480 Mbit/s = 2,5 MB/s · 24 = 60 MB/s“), stimmt es ebenso. */
  const passt = (ziel: number) => Math.abs(rate - ziel) <= 0.0005 * Math.abs(ziel);
  if (passt(rechts) || passt(zahl(ZAHL.exec(rechtsText)?.[0] ?? ""))) return null;
  /* „5,31 Gbit/s = 5,31 GB/s“: gleiche Zahl, andere Einheit. Dann gilt der umgerechnete Wert, sonst stuende dort kein Fehler. */
  return Math.abs(rate - rechts) > Math.abs(links - rechts) ? rate : links;
}

/** Eine Gleichung aus zwei Nachbarn der Kette; `letzte` = rechts steht das Ergebnis, sonst ein Zwischenterm. */
function paarAus(linksText: string, rechtsText: string, letzte: boolean, namen: ReadonlyMap<string, number>): Paar {
  const term = termWert(linksText, namen);
  const m = letzte ? ZAHL.exec(rechtsText) : null;
  const ergebnis = m ? zahl(m[0]) : null;
  const rechts = letzte ? ergebnis : fortlaufend(term, termWert(rechtsText, namen), rechtsText);
  const links = alsProzent(term, rechts, m ? rechtsText.slice(m.index + m[0].length) : "");
  const gerundet = m !== null && /,\d$/.test(m[0]) && Math.abs(rechts ?? 0) >= 100;
  return {
    links: linkerWert(linksText, rechtsText, links, rechts),
    rechts: rechts !== null && Number.isFinite(rechts) ? rechts : null,
    text: linksText,
    ...(gerundet ? { rundung: 0.05 } : {}),
  };
}

/** Die Gleichungen einer Kettenliste; rechts vom letzten „=“ jeder Kette steht deren erste Zahl. */
function paareAus(liste: readonly string[][], namen: ReadonlyMap<string, number>): Paar[] {
  return liste.flatMap((t) => t.slice(1).map((rechts, k) => paarAus(t[k]!, rechts, k + 2 === t.length, namen)));
}
const stimmig = (p: readonly Paar[]): boolean => p.length > 0 &&
  p.every((x) => x.links !== null && x.rechts !== null && Math.abs(x.links - x.rechts) <= Math.max(0.01, 0.005 * Math.abs(x.rechts)));

/** Liest alle Zeilen. Ein Name gilt in jeder ANDEREN Zeile; nennen ihn zwei, zaehlt die naechste darueber. */
export function liesZeilen(roh: readonly string[]): Zeile[] {
  const z = roh.map((s, i) => ({ nr: i + 1, ...zerlege(s) }));
  return z.flatMap((zeile, i) => {
    if (zeile.ketten.every((k) => k.join("") === "")) return [];
    const namen = new Map<string, number>();
    /* Erst die Zeilen darunter, dann die darueber (naechste zuletzt): die naechste darueber gewinnt. */
    const reihe = [...z.slice(i + 1).reverse(), ...z.slice(0, i)];
    for (const andere of reihe) if (andere.wert !== null) for (const n of andere.namen) namen.set(n, andere.wert);
    let paare = paareAus(zeile.ketten, namen);
    if (zeile.ohneEtikett && paare.some((p) => p.links === null || p.rechts === null)) {
      const alt = paareAus(zeile.ohneEtikett, namen);
      if (stimmig(alt)) paare = alt;
    }
    const zahlen = (ohnePotenz(ohneLuecken(glatt(roh[i]!))).match(/\d[\d.]*(?:,\d+)?/g) ?? []).map((x) => zahl(x.replace(/\.$/, ""))).filter(Number.isFinite);
    return [{ nr: zeile.nr, wert: zeile.wert, paare, namen: zeile.namen, zahlen }];
  });
}

/** Deutsche Schreibweise fuer Gruende: „5.400“, „1.234,5“. */
export function zahlText(n: number): string {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(n);
}

/** Wie die Zeile zu einem Soll-Wert mit Toleranz `tol` steht. */
export type Lage = { art: "ok" } | { art: "unklar" } | { art: "abweichend"; grund: string };
export function lage(z: Zeile, tol: number): Lage {
  for (const p of z.paare) {
    const eps = Math.max(tol, 0.01, p.rundung ?? 0) + 1e-9;
    if (p.links !== null && p.rechts !== null && Math.abs(p.links - p.rechts) > eps)
      return { art: "abweichend", grund: `Zeile ${String(z.nr)}: ${p.text} ergibt ${zahlText(p.links)}, nicht ${zahlText(p.rechts)}.` };
  }
  return z.paare.some((p) => p.links === null || p.rechts === null) ? { art: "unklar" } : { art: "ok" };
}
