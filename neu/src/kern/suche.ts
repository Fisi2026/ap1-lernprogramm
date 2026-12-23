/* ============================================================================
   SN1 (22.12.2026): DIE SUCHE ueber Glossar, Kurs, Kurzseiten, Spickzettel und Fragen

   Alle Suchwoerter muessen vorkommen (in Titel oder Text). Gross und klein, Umlaute (ue = ü, ss = ß), Bindestriche und
   Satzzeichen sind gleichgueltig: „WLAN“ findet „W-LAN“, „uebergabe“ findet „Übergabe“.
   ⚠️ Kurze Woerter (bis 3 Zeichen) zaehlen nur am Wortanfang, ein einzelnes Zeichen nur als ganzes Wort – sonst faende
      „RAM“ jedes „Programm“ und „IP“ jedes „Prinzip“.
   ⛔ Bei Fragen wird NICHT in Loesung, Antworten oder Erklaerung gesucht: ein Treffer dort verriete die Antwort.
   ⛔ Der Kurs kommt als Parameter: `tabellen/kurs.ts` (0,5 MB) gehoert nur in faul geladene Schirme (A67).
   ============================================================================ */
import type { Frage } from "@/daten/typen";
import type { Abkuerzung, Begriff } from "./glossar";
import { abschnitte } from "./kursmd.ts";
import type { Kurzseite } from "./kurzseiten.ts";
import { sektionen } from "./spickzettel.ts";

const UMLAUT: Readonly<Record<string, string>> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
const STRICH = /[-\u2010-\u2013]/;
/** „C#“ und „C++“ blieben sonst als „c“ uebrig. */
const ZEICHEN: Readonly<Record<string, string>> = { "#": "sharp", "+": "plus" };

/** Was fuer das Zeichen an Stelle `i` in die Vergleichsform kommt; `raus` ist der bisherige Text. */
function ersatz(text: string, i: number, strich: "" | " ", raus: string): string {
  const z = text[i]!.toLowerCase();
  if (z === "\u00ad") return "";   // weiches Trennzeichen
  if (STRICH.test(z)) return strich;
  const zeichen = ZEICHEN[z];
  if (zeichen && !raus.endsWith(" ") && /[a-z+]/i.test(text[i - 1] ?? "")) return zeichen;
  const umlaut = UMLAUT[z];
  if (umlaut !== undefined || /[a-z0-9]/.test(z)) return umlaut ?? z;
  return z.normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "") || " ";
}

/** Vergleichsform: Kleinbuchstaben und Ziffern, alles andere ein einzelnes Leerzeichen, je eines aussen.
    `strich` ersetzt Bindestriche. In `karte` steht je Zeichen die Stelle im Original. */
function falte(text: string, strich: "" | " ", karte?: number[]): string {
  let raus = " ";
  karte?.push(0);
  for (let i = 0; i < text.length; i++) {
    const neu = ersatz(text, i, strich, raus);
    if (neu === "" || (neu === " " && raus.endsWith(" "))) continue;
    raus += neu;
    if (karte) for (let k = 0; k < neu.length; k++) karte.push(i);
  }
  if (!raus.endsWith(" ")) { raus += " "; karte?.push(text.length); }
  return raus;
}

/** Beide Lesarten eines Bindestrichs: zusammen („wlan“) und getrennt („w lan“). */
interface Form { eng: string; weit: string }
const form = (t: string): Form => ({ eng: falte(t, ""), weit: falte(t, " ") });

const FUELL = new Set("was ist sind wie wer warum der die das den dem des ein eine einen einer und oder im in zu zum zur von mit fuer bei".split(" "));

/** Die Suchwoerter in Vergleichsform; ohne Buchstabe oder Ziffer faellt ein Wort weg. Fuellwoerter („was ist DHCP“)
    zaehlen nur, wenn sonst nichts dasteht. */
export function suchworte(suche: string): string[] {
  const alle = [...new Set(suche.split(/\s+/).map((w) => falte(w, "").trim()).filter(Boolean))];
  const ohne = alle.filter((w) => !FUELL.has(w));
  return ohne.length > 0 ? ohne : alle;
}

/** Lange Woerter ohne Beugung: „berechnen“ findet „Berechnung“, „differenzielles“ findet „differenzielle“. */
const stamm = (w: string): string => (w.length >= 8 ? w.replace(/(es|er|en|em|e|n|s)$/, "") : w);

/** So steht das Wort im gefalteten Text, wenn es zaehlen soll (Kopfkommentar). */
function muster(wort: string): string {
  return wort.length === 1 ? ` ${wort} ` : wort.length <= 3 ? ` ${wort}` : stamm(wort);
}
/** ⚠️ Ueber einen Bindestrich hinweg nur am Wortanfang: sonst faende „RAID“ „Computer-Aided“. */
const engMuster = (m: string) => (m.startsWith(" ") ? m : ` ${m}`);
const steht = (f: Form, m: string) => f.weit.includes(m) || f.eng.includes(engMuster(m));

/** Wo die Woerter im ORIGINAL stehen: [von, bis) – sortiert, Ueberlappendes zusammengefasst. */
export function fundstellen(text: string, worte: readonly string[]): [number, number][] {
  const roh: [number, number][] = [];
  for (const strich of ["", " "] as const) {
    const karte: number[] = [];
    const s = falte(text, strich, karte);
    for (const w of worte) {
      const m = strich === "" ? engMuster(muster(w)) : muster(w);
      const vorn = m.startsWith(" ") ? 1 : 0;
      for (let p = s.indexOf(m); p >= 0; p = s.indexOf(m, p + 1)) {
        /* Steht das ganze Wort da, gilt es – nicht nur der Stamm. */
        const n = s.startsWith(w, p + vorn) ? w.length : m.trim().length;
        roh.push([karte[p + vorn]!, karte[p + vorn + n - 1]! + 1]);
      }
    }
  }
  roh.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const raus: [number, number][] = [];
  for (const [von, bis] of roh) {
    const l = raus[raus.length - 1];
    if (l && von <= l[1]) l[1] = Math.max(l[1], bis); else raus.push([von, bis]);
  }
  return raus;
}

export type Quelle = "glossar" | "kurs" | "kurz" | "spickzettel" | "frage";

export interface Eintrag {
  quelle: Quelle;
  /** eindeutig innerhalb der Quelle */
  key: string;
  titel: string;
  text: string;
  /** frage: Kennung · kurs: "3.1" · kurz: "03/<Thema>" · spickzettel: Titel des Abschnitts · glossar: "" */
  ziel: string;
  /** glossar: Modul bzw. Kategorie · kurz: Name der Seite · frage: Thema */
  marke: string;
}

/** Markdown-Zeichen weg, Zeilen bleiben. ⚠️ Zeilen eines Codeblocks bleiben, wie sie sind (`#include`, `| x |`). */
export function klartext(md: string): string {
  let imCode = false;
  return md.split("\n")
    .map((z) => {
      if (/^\s*```/.test(z)) { imCode = !imCode; return ""; }
      return imCode ? z.trim() : zeileKlar(z);
    })
    .filter(Boolean).join("\n");
}

function zeileKlar(z: string): string {
  if (/^\s*(-{3,}|\|[\s|:-]+\||<\/?details[^>]*>)\s*$/.test(z)) return "";
  return z
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<\/?(details|summary|strong)[^>]*>/g, "")
    .replace(/\s*\{#[^}]*\}\s*$/, "")
    .replace(/\[([^\]]+)\]\([^)\s]*\)/g, "$1")
    .replace(/^\s*(#{1,6}|>|[-*]|\d+\.)\s+/, "")
    .replace(/^\s*\||\|\s*$/g, "")
    .replace(/\s*\|\s*/g, " · ")
    .replace(/\*\*|`/g, "")
    .replace(/(^|[^\w*])\*([^*\s][^*]*)\*(?!\w)/g, "$1$2")
    .trim();
}

/** Teilt einen Abschnitt an seinen Zwischenueberschriften (ab ###); Codebloecke trennen nicht. */
function unterteile(koerper: string): { titel: string; koerper: string }[] {
  const raus = [{ titel: "", zeilen: [] as string[] }];
  let imCode = false;
  for (const z of koerper.split("\n")) {
    if (/^\s*```/.test(z)) imCode = !imCode;
    const m = imCode ? null : /^#{3,6}\s+(.+)$/.exec(z);
    if (m) raus.push({ titel: klartext(m[1]!), zeilen: [] });
    else raus[raus.length - 1]!.zeilen.push(z);
  }
  return raus.map((t) => ({ titel: t.titel, koerper: t.zeilen.join("\n") })).filter((t) => t.titel || t.koerper.trim());
}

function ausAbschnitt(quelle: Quelle, ziel: string, titel: string, koerper: string, marke = ""): Eintrag[] {
  return unterteile(koerper).map((t, i) => ({
    quelle, key: `${ziel}#${i}`, ziel, marke,
    titel: t.titel ? `${titel} › ${t.titel}` : titel, text: klartext(t.koerper),
  }));
}

export function kursEintraege(kurs: Readonly<Record<string, string>>): Eintrag[] {
  return Object.keys(kurs).sort().flatMap((m) => abschnitte(kurs[m]!)
    .flatMap((a) => ausAbschnitt("kurs", a.nummer, `${a.nummer} ${klartext(a.titel)}`, a.koerper)));
}

/** Die Seiten kommen als Parameter wie der Kurs. */
export function kurzEintraege(seiten: readonly Kurzseite[]): Eintrag[] {
  return seiten.flatMap((s) => [
    ...ausAbschnitt("kurz", s.id, s.titel, s.kopf, s.name),
    ...s.abschnitte.flatMap((a) => ausAbschnitt("kurz", `${s.id}/${a.id}`, klartext(a.titel), a.koerper, s.name)),
  ]);
}

export function spickzettelEintraege(quelle?: string): Eintrag[] {
  return sektionen(quelle).flatMap((s) => ausAbschnitt("spickzettel", s.titel, klartext(s.titel), s.koerper));
}

/** ⛔ `abk` gibt der Schirm nur, wenn das Tor offen ist (`abkuerzungenFrei`). */
export function glossarEintraege(begriffe: readonly Begriff[], abk: readonly Abkuerzung[]): Eintrag[] {
  return [
    ...begriffe.map((b) => ({ quelle: "glossar" as const, key: `b:${b.term}`, titel: b.term, text: b.def, ziel: "", marke: b.modul })),
    ...abk.map((a) => ({ quelle: "glossar" as const, key: `a:${a.kurz}`, titel: `${a.kurz} – ${a.lang}`, text: a.def, ziel: "", marke: a.kat })),
  ];
}

/** Fragetext ohne Platzhalter: bei gewuerfelten Fragen stuende sonst „{dauerA}“ in der Liste. */
export function frageKurz(f: Frage): string {
  const t = f.frage ?? "";
  const gewuerfelt = "variablen" in f || "varianten" in f;
  return (gewuerfelt ? t.replace(/\{[^{}]+\}/g, "…") : t).replace(/\s+/g, " ").trim();
}

export function fragenEintraege(fragen: readonly Frage[]): Eintrag[] {
  return fragen.map((f) => ({ quelle: "frage", key: f.id, titel: `${f.id} ${f.thema}`, text: frageKurz(f), ziel: f.id, marke: f.thema }));
}

/** Ein Eintrag samt Vergleichsform; einmal gebaut, bei jedem Tastendruck gelesen. */
export interface Vorbereitet { e: Eintrag; titel: Form; text: Form }
export function bereite(e: readonly Eintrag[]): Vorbereitet[] {
  return e.map((x) => ({ e: x, titel: form(x.titel), text: form(x.text) }));
}

/** Rang eines Worts: erstes Wort im Titel, ganzes Wort im Titel, Wortanfang im Titel, irgendwo im Titel, Wortanfang im Text, irgendwo; 0 = fehlt. */
function rang(titel: Form, text: Form, zusatz: Form | null, wort: string): number {
  const m = muster(wort);
  if (titel.eng.startsWith(` ${wort} `) || titel.weit.startsWith(` ${wort} `)) return 20;   // „IP – …“ vor „… IP …“
  if (steht(titel, ` ${wort} `)) return 16;
  if (steht(titel, ` ${wort}`)) return 9;
  if (steht(titel, m)) return 6;
  if (steht(text, ` ${wort}`) || (zusatz && steht(zusatz, ` ${wort}`))) return 2;
  return steht(text, m) || (zusatz && steht(zusatz, m)) ? 1 : 0;
}

/** Treffer, bester zuerst; bei Gleichstand in der Reihenfolge des Bestands. Unter zwei Zeichen wird nicht gesucht.
    `zusatz` liefert weiteren Text je Eintrag (die eigene Notiz). */
export function finde(liste: readonly Vorbereitet[], suche: string, zusatz?: (e: Eintrag) => string): Eintrag[] {
  const worte = suchworte(suche);
  if (worte.join("").length < 2) return [];
  const treffer: { e: Eintrag; punkte: number }[] = [];
  for (const v of liste) {
    const z = zusatz?.(v.e);
    const zf = z ? form(z) : null;
    let punkte = 0;
    for (const w of worte) {
      const r = rang(v.titel, v.text, zf, w);
      if (r === 0) { punkte = 0; break; }
      punkte += r;
    }
    if (punkte > 0) treffer.push({ e: v.e, punkte });
  }
  return treffer.sort((a, b) => b.punkte - a.punkte).map((t) => t.e);
}

/** Die Textzeile mit den meisten Suchwoertern, um den ersten Fund auf etwa `laenge` Zeichen gekuerzt. */
export function ausschnitt(text: string, worte: readonly string[], laenge = 180): string {
  let beste = "", meiste = -1;
  for (const z of text.split("\n")) {
    const f = form(z);
    const n = worte.filter((w) => steht(f, muster(w))).length;
    if (n > meiste) { beste = z; meiste = n; }
  }
  if (beste.length <= laenge) return beste;
  const erster = fundstellen(beste, worte)[0]?.[0] ?? 0;
  let von = Math.min(Math.max(0, erster - Math.floor(laenge / 3)), beste.length - laenge);
  let bis = von + laenge;
  /* An Wortgrenzen schneiden, ohne den Fund abzutrennen. */
  if (von > 0) { const l = beste.indexOf(" ", von); if (l >= 0 && l < erster) von = l + 1; }
  if (bis < beste.length) { const l = beste.lastIndexOf(" ", bis); if (l > erster + laenge / 3) bis = l; }
  return (von > 0 ? "… " : "") + beste.slice(von, bis).trim() + (bis < beste.length ? " …" : "");
}
