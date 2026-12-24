/* ============================================================================
   KURS-MARKDOWN — der Leser fuer die Moduldateien 01..08 (A67, Teil T3)

   Eigener Parser (Entscheid V2 = R1), Modell wie `kern/spickzettel.ts`, dessen
   `teile()` fuer fett/kursiv/code weiterlaeuft. Dazu kommen, was der Kurs braucht:
   <details>/<summary>, Codebloecke, Links, <br>, <strong>, Ueberschriften mit Ebene,
   Zitate ueber mehrere Zeilen, verschachtelte Listen, `{#anker}` abschneiden.

   ⛔ NIE HTML: Was dieser Leser nicht kennt (z. B. `<include>`), bleibt TEXT und wird
      von React maskiert. Links gehen nur auf `#…`-Ziele; alles andere wird Text.
   ⚠️ Jede `## X.Y`-Ueberschrift bekommt die feste ID `kurs-X-Y` (aus der Nummer, nicht
      aus dem Titel — 17 von 42 Ueberschriften tragen keinen `{#…}`).
   ============================================================================ */
import { folge, teile, type Teil } from "./spickzettel.ts";

export type Fliess =
  | Teil
  | { art: "umbruch" }
  | { art: "link"; text: string; href: string; /** "3.1", wenn der Anker `#31-…` heisst */ abschnitt: string | null };

interface Punkt {
  /** 0 = oberste Ebene. */
  ebene: number;
  teile: Fliess[];
  /** FB1: nur in gemischten Listen (Striche unter Nummern oder umgekehrt) – die eigene Nummer, `null` = Strich. */
  nummer?: number | null;
}

export type KBlock =
  | { art: "ueberschrift"; ebene: number; teile: Fliess[]; id: string | null }
  | { art: "absatz"; teile: Fliess[] }
  | { art: "zitat"; zeilen: Fliess[][] }
  | { art: "liste"; geordnet: boolean; /** Nummer des ersten Punkts (nur geordnet) */ start: number; punkte: Punkt[] }
  | { art: "tabelle"; kopf: Fliess[][]; zeilen: Fliess[][][] }
  | { art: "code"; sprache: string; text: string }
  | { art: "details"; titel: Fliess[]; kinder: KBlock[] }
  | { art: "trenner" };

/* ---- Inline --------------------------------------------------------------- */

/* Code-Spans zuerst (darin steht `<br>` o. ae. als Text), dann Link, <br>, <strong>, <em>, zuletzt **fett** – das darf Code und
   Links enthalten (CR2, 23.12.2026: „**`/64` ist …**“ zeigte Sternchen). Davor *kursiv mit **Fett** darin* (EA1: Merksatz in 3.2). */
const INLINE = /(`[^`]+`)|\[([^\]]+)\]\(([^)\s]*)\)|<br\s*\/?>|<strong>(.*?)<\/strong>|<em>(.*?)<\/em>|(?<![\w*])\*(?![\s).])((?:[^*`]*\*\*[^*`]+\*\*)+[^*`]*)(?<!\s)\*(?![\w*])|\*\*((?:[^*`]|`[^`]+`|\*[^*]+\*)+)\*\*/g;

/** Aus dem Anker `#31-marktgaengig` den Abschnitt "3.1"; sonst null. */
export function ankerAbschnitt(href: string): string | null {
  const m = /^#(\d)(\d)-/.exec(href);
  return m ? `${m[1]}.${m[2]}` : null;
}

export function fliess(zeile: string): Fliess[] {
  const raus: Fliess[] = [];
  let pos = 0;
  for (const m of zeile.matchAll(INLINE)) {
    if (m.index > pos) raus.push(...teile(zeile.slice(pos, m.index)));
    pos = m.index + m[0].length;
    if (m[1] !== undefined) raus.push({ art: "code", text: m[1].slice(1, -1) });
    else if (m[2] !== undefined) {
      const href = m[3] ?? "";
      // ⛔ nur Ziele innerhalb der Seite; `javascript:`, `http:` … bleiben Text
      if (href.startsWith("#")) raus.push({ art: "link", text: m[2], href, abschnitt: ankerAbschnitt(href) });
      else raus.push({ art: "text", text: m[2] });
    } else if (m[4] !== undefined) raus.push({ art: "fett", text: m[4] });
    else if (m[5] !== undefined) raus.push({ art: "kursiv", text: m[5] });
    else if (m[6] !== undefined) raus.push(...fliess(m[6]).map((t): Fliess => (t.art === "text" ? { art: "kursiv", text: t.text } : t)));
    else if (m[7] !== undefined) raus.push(...fliess(m[7]).map((t): Fliess => (t.art === "link" || t.art === "umbruch" ? t : { art: "fett", text: t.text })));
    else raus.push({ art: "umbruch" });
  }
  if (pos < zeile.length) raus.push(...teile(zeile.slice(pos)));
  return raus;
}

/* ---- Bloecke -------------------------------------------------------------- */

const ANKER_ENDE = /\s*\{#[^}]*\}\s*$/;

function ueberschriftId(text: string, ebene: number): string | null {
  const m = /^(\d)\.(\d)\s/.exec(text);
  return ebene === 2 && m ? `kurs-${m[1]}-${m[2]}` : null;
}

function tabelle(rohzeilen: readonly string[]): KBlock {
  const zellen = rohzeilen.map((r) =>
    r.trim().replace(/^\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim()),
  );
  return { art: "tabelle", kopf: (zellen[0] ?? []).map(fliess), zeilen: zellen.slice(2).map((r) => r.map(fliess)) };
}

/** Wie viele Leerzeichen eine Zeile einrueckt (Tab = 4). */
function einzug(z: string): number {
  const f = /^[ \t]*/.exec(z)![0];
  return f.replace(/\t/g, "    ").length;
}

/** Zeilen eines Blocks verbinden: mit Leerzeichen, vor `<br>` ohne; zwei Leerzeichen am Zeilenende sind in Markdown ein Umbruch (CR1, K7). */
function verbinde(zeilen: readonly string[]): string {
  let text = "";
  zeilen.forEach((z, k) => {
    const x = z.trim();
    const fuge = k === 0 || x.startsWith("<br") ? "" : / {2}$/.test(zeilen[k - 1]!) && zeilen[k - 1]!.trim() ? "<br>" : " ";
    text += fuge + x;
  });
  return text;
}

/* Jeder Leser bekommt die Zeilen und die Startzeile `i`, liefert den Block und die naechste Zeile (oder null = passt nicht). */
type Lauf = { block: KBlock; weiter: number } | null;

const PUNKT = /^\s*[-*]\s+\S/;
const NUMMER = /^\s*\d+\.\s+\S/;
const STRICH = /^\s*\|/;
const ABSATZ_STOPP = /^\s*$|^\s*-{3,}\s*$|^\s*```|^\s*<\/?details|^#{1,6}\s|^>|^\s*[-*]\s+\S|^\s*\d+\.\s+\S|^\s*\|/;

// Codeblock — Inhalt ist TEXT, auch `<include>`
function leseCode(zeilen: readonly string[], i: number): Lauf {
  const zaun = /^\s*```\s*(\S*)\s*$/.exec(zeilen[i]!);
  if (!zaun) return null;
  let j = i + 1;
  while (j < zeilen.length && !/^\s*```\s*$/.test(zeilen[j]!)) j++;
  return { block: { art: "code", sprache: zaun[1] ?? "", text: zeilen.slice(i + 1, j).join("\n") }, weiter: j + 1 };
}

// <details> … </details> (verschachtelt zaehlen)
function leseDetails(zeilen: readonly string[], i: number): Lauf {
  const z = zeilen[i]!;
  if (!/^\s*<details[^>]*>\s*(<summary>.*)?$/.test(z)) return null;
  let tiefe = 1;
  let j = i + 1;
  while (j < zeilen.length) {
    if (/<details[^>]*>/.test(zeilen[j]!)) tiefe++;
    if (/<\/details>/.test(zeilen[j]!)) { tiefe--; if (tiefe === 0) break; }
    j++;
  }
  /* Einzeilige Form `<details><summary>…</summary>`: der Rest der Zeile ist die erste Innenzeile. */
  const rest = z.replace(/^\s*<details[^>]*>\s*/, "");
  let innen = [...(rest ? [rest] : []), ...zeilen.slice(i + 1, j)];
  let titel: Fliess[] = [];
  const s = innen.findIndex((x) => /^\s*<summary>/.test(x));
  if (s >= 0) {
    const m = /<summary>(.*?)(<\/summary>|$)/.exec(innen[s]!);
    titel = fliess((m?.[1] ?? "").trim());
    innen = [...innen.slice(0, s), ...innen.slice(s + 1)];
  }
  return { block: { art: "details", titel, kinder: kbloecke(innen.join("\n")) }, weiter: j + 1 };
}

function leseUeberschrift(zeilen: readonly string[], i: number): Lauf {
  const h = /^(#{1,6})\s+(.*)$/.exec(zeilen[i]!);
  if (!h) return null;
  const text = h[2]!.replace(ANKER_ENDE, "").trim();
  const ebene = h[1]!.length;
  return { block: { art: "ueberschrift", ebene, teile: fliess(text), id: ueberschriftId(text, ebene) }, weiter: i + 1 };
}

function leseZitat(zeilen: readonly string[], i: number): Lauf {
  if (!/^>/.test(zeilen[i]!)) return null;
  const l = folge(zeilen, i, /^>/);
  return { block: { art: "zitat", zeilen: [fliess(verbinde(l.map((x) => x.replace(/^>\s?/, ""))))] }, weiter: i + l.length };
}

function leseTabelle(zeilen: readonly string[], i: number): Lauf {
  if (!STRICH.test(zeilen[i]!)) return null;
  const l = folge(zeilen, i, STRICH);
  return { block: tabelle(l), weiter: i + l.length };
}

/** Eine Leerzeile haelt die Liste nur, wenn danach noch ein Punkt/Einzug folgt. */
function leerzeileHaeltListe(n: string | undefined, muster: RegExp, hatPunkte: boolean): boolean {
  return n !== undefined && (muster.test(n) || (/^\s+\S/.test(n) && hatPunkte));
}

interface Listenpunkt { ebene: number; nummer: number | null; zeilen: string[] }

/** Der Punkt, den eine Listenzeile eroeffnet; `wurzel` ist der Einzug der ersten Zeile. */
function neuerPunkt(x: string, wurzel: number): Listenpunkt {
  const nummer = /^\s*(\d+)\./.exec(x)?.[1];
  return {
    ebene: Math.max(0, Math.round((einzug(x) - wurzel) / 2)),
    nummer: nummer === undefined ? null : Number(nummer),
    zeilen: [x.replace(/^\s*(?:[-*]|\d+\.)\s+/, "")],
  };
}

function leseListe(zeilen: readonly string[], start0: number): Lauf {
  const z = zeilen[start0]!;
  const istPunkt = PUNKT.test(z);
  if (!istPunkt && !NUMMER.test(z)) return null;
  const muster = istPunkt ? PUNKT : NUMMER;
  const wurzel = einzug(z);
  const punkte: Listenpunkt[] = [];   // erst sammeln: Fett darf ueber die Zeile gehen (CR2)
  const start = istPunkt ? 1 : Number(/^\s*(\d+)\./.exec(z)![1]);
  let i = start0;
  while (i < zeilen.length) {
    const x = zeilen[i]!;
    if (/^\s*```/.test(x)) break;             // EA1: Codeblock unter einem Punkt, ebenso ein eigener Block
    if (/^\s*<\/?details/.test(x)) break; // <details> unter einem Punkt: eigener Block
    if (/^\s*$/.test(x)) {
      if (!leerzeileHaeltListe(zeilen[i + 1], muster, punkte.length > 0)) break;
      i++; continue;
    }
    if (PUNKT.test(x) || NUMMER.test(x)) {
      punkte.push(neuerPunkt(x, wurzel));
      i++; continue;
    }
    // eingerueckte Fortsetzungszeile gehoert zum letzten Punkt
    if (/^\s+\S/.test(x) && punkte.length) {
      punkte[punkte.length - 1]!.zeilen.push(x);
      i++; continue;
    }
    break;
  }
  const gemischt = punkte.some((p) => (p.nummer === null) !== istPunkt);
  return { block: { art: "liste", geordnet: !istPunkt, start, punkte: punkte.map((p) => {
    const punkt: Punkt = { ebene: p.ebene, teile: fliess(verbinde(p.zeilen)) };
    if (gemischt) punkt.nummer = p.nummer;
    return punkt;
  }) }, weiter: i };
}

/* Absatz: aufeinanderfolgende Textzeilen, die kein anderer Block eroeffnet.
   `<br>`-Zeilen gehoeren dazu (der Kurs setzt sie an den Zeilenanfang). */
function leseAbsatz(zeilen: readonly string[], i: number): Lauf {
  let j = i + 1;
  while (j < zeilen.length && !ABSATZ_STOPP.test(zeilen[j]!)) j++;
  return { block: { art: "absatz", teile: fliess(verbinde(zeilen.slice(i, j))) }, weiter: j };
}

/** Reihenfolge wie im Original: Trenner, Code, Details, Ueberschrift, Zitat, Liste, Tabelle, sonst Absatz. */
const LESER: readonly ((zeilen: readonly string[], i: number) => Lauf)[] = [leseTrenner, leseCode, leseDetails, leseUeberschrift, leseZitat, leseListe, leseTabelle, leseAbsatz];

function leseTrenner(zeilen: readonly string[], i: number): Lauf {
  return /^\s*-{3,}\s*$/.test(zeilen[i]!) ? { block: { art: "trenner" }, weiter: i + 1 } : null;
}

export function kbloecke(quelle: string): KBlock[] {
  const zeilen = quelle.replace(/\r\n?/g, "\n").split("\n");
  const raus: KBlock[] = [];
  let i = 0;
  while (i < zeilen.length) {
    if (/^\s*$/.test(zeilen[i]!)) { i++; continue; }
    for (const leser of LESER) {
      const l = leser(zeilen, i);
      if (!l) continue;
      raus.push(l.block);
      i = l.weiter;
      break;
    }
  }
  return raus;
}

/* ---- Abschnitte ----------------------------------------------------------- */

export interface Abschnitt {
  /** "3.1" */
  nummer: string;
  /** "kurs-3-1" */
  id: string;
  /** Ueberschrift ohne `## 3.1 ` und ohne `{#…}`. */
  titel: string;
  /** Der Abschnitt OHNE Ueberschriftszeile. */
  koerper: string;
}

/** Zerlegt einen Modultext in seine `## X.Y`-Abschnitte (Kopf vor dem ersten wird ignoriert).
    ⚠️ Codebloecke werden uebersprungen — eine `## `-Zeile darin trennt nicht. */
export function abschnitte(quelle: string): Abschnitt[] {
  const zeilen = quelle.replace(/\r\n?/g, "\n").split("\n");
  const raus: Abschnitt[] = [];
  let aktuell: { a: Omit<Abschnitt, "koerper">; z: string[] } | null = null;
  let imCode = false;
  const schliesse = () => {
    if (aktuell) raus.push({ ...aktuell.a, koerper: aktuell.z.join("\n") });
    aktuell = null;
  };
  for (const z of zeilen) {
    if (/^\s*```/.test(z)) imCode = !imCode;
    const m = !imCode ? /^##\s+(\d)\.(\d)\s+(.*)$/.exec(z) : null;
    if (m) {
      schliesse();
      aktuell = {
        a: { nummer: `${m[1]}.${m[2]}`, id: `kurs-${m[1]}-${m[2]}`, titel: m[3]!.replace(ANKER_ENDE, "").trim() },
        z: [],
      };
    } else if (!imCode && /^#{1,2}\s/.test(z)) {
      schliesse(); // andere H1/H2 (z. B. "Modulübersicht") beenden den Abschnitt
    } else if (aktuell) aktuell.z.push(z);
  }
  schliesse();
  return raus;
}

/** Höchste Mindestbreite einer Spalte in Zeichen: darüber bricht der Text um (A3). */
const SPALTE_ZEICHEN = 16;
const laenge = (z: Fliess[] | undefined): number => (z ?? []).reduce((n, t) => n + ("text" in t ? t.text.length : 0), 0);

/** Mindestbreite je Spalte: kurze Spalten bleiben einzeilig, lange brechen ab `SPALTE_ZEICHEN` um. */
export function spaltenbreiten(kopf: Fliess[][], zeilen: Fliess[][][]): string[] {
  return kopf.map((k, j) => `${Math.min(SPALTE_ZEICHEN, Math.max(laenge(k), ...zeilen.map((r) => laenge(r[j]))))}ch`);
}
