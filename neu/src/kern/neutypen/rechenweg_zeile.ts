/* ============================================================================
   T3 (16.12.2026, PLAN_IHK_TYPEN 4.3): EINE RECHENZEILE LESEN – Helfer von `rechenweg.ts`.
   Zeilenwert = erste Zahl rechts vom LETZTEN „=“ (erst herausschneiden, dann `zahlAusText`: „9.000 € Schulung“ ist 9000).
   Der Term links davon ist nur Begruendung: vorbereitet (Tausenderpunkt, €/Einheiten, `·`/`x`, „+ 19 %“, Namen) und
   mit `rechne` ausgewertet. Ketten „a = b = c“ pruefen jede Gleichung einzeln.
   ⛔ Importe relativ mit Endung `.ts` (E49). `rechne` bleibt unveraendert (Gleichheitsbeweis `rechner.gleichheit.test.ts`).
   ============================================================================ */
import { rechne } from "../rechner.ts";
import { zahlAusText } from "../zahlen.ts";

/** Eine Gleichung „links = rechts“ der Zeile; `null` = dieser Teil ist nicht auswertbar. */
interface Paar { links: number | null; rechts: number | null; text: string }
export interface Zeile {
  /** 1-basiert, wie der Lerner die Zeilen zaehlt (leere Zeilen zaehlen mit). */
  nr: number;
  /** `null`: keine Zahl rechts vom letzten „=“. */
  wert: number | null;
  /** Leer: Zeile ohne „=“ – nur ein Wert, zaehlt bei Treffer sicher. */
  paare: Paar[];
  /** Benennt die Zeile eine Groesse („Schulung = …“, „Schulung: …“, „9.000 € Schulung“)? klein geschrieben. */
  namen: string[];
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
  for (const [name, wert] of [...namen].sort((a, b) => b[0].length - a[0].length)) {
    const muster = new RegExp(`(?<![${BUCHSTABE}0-9_])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![${BUCHSTABE}0-9_])`, "gi");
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

/** Zerlegt die Zeile; Namen anderer Zeilen loest erst `liesZeilen` auf. */
function zerlege(roh: string): { wert: number | null; teile: string[]; namen: string[] } {
  let t = glatt(roh);
  const namen: string[] = [];
  /* „Schulung: 6 · 300 = 1.800“ */
  const doppel = /^([^:=]+):\s*(.*)$/.exec(t);
  if (doppel && istName(doppel[1]!.trim())) { namen.push(doppel[1]!.trim().toLowerCase()); t = doppel[2]!; }
  const teile = t.split("=").map((s) => s.trim());
  /* „Schulung = 6 · 300 = 1.800“ */
  if (teile.length > 1 && istName(teile[0]!)) namen.push(teile.shift()!.toLowerCase());
  const letzter = teile[teile.length - 1] ?? "";
  const m = ZAHL.exec(letzter);
  const wert = m ? zahl(m[0]) : null;
  /* „9.000 € Schulung“: Worte hinter der Zahl (ohne € und Einheit wie „Std.“) */
  if (m) {
    const hinten = ohneEnde(letzter.slice(m.index + m[0].length).replace(/€/g, "")).split(/\s+/).filter((w) => w !== "");
    const wort = hinten.filter((w) => !EINHEIT_WORT.test(w) && !/^[a-zäöü]{1,4}\.$/i.test(w) && istName(w)).join(" ");
    if (wort !== "") namen.push(wort.toLowerCase());
  }
  return { wert: wert !== null && Number.isFinite(wert) ? wert : null, teile, namen };
}

/** Liest alle Zeilen. Ein Name gilt in jeder ANDEREN Zeile; nennen ihn zwei, zaehlt die naechste darueber. */
export function liesZeilen(roh: readonly string[]): Zeile[] {
  const z = roh.map((s, i) => ({ nr: i + 1, ...zerlege(s) }));
  return z.flatMap((zeile, i) => {
    if (zeile.teile.join("") === "") return [];
    const namen = new Map<string, number>();
    /* Erst die Zeilen darunter, dann die darueber (naechste zuletzt): die naechste darueber gewinnt. */
    const reihe = [...z.slice(i + 1).reverse(), ...z.slice(0, i)];
    for (const andere of reihe) if (andere.wert !== null) for (const n of andere.namen) namen.set(n, andere.wert);
    const paare: Paar[] = [];
    const t = zeile.teile;
    for (let k = 0; k + 1 < t.length; k++) {
      const rechts = k + 2 === t.length ? zeile.wert : termWert(t[k + 1]!, namen);
      paare.push({ links: termWert(t[k]!, namen), rechts, text: t[k]! });
    }
    return [{ nr: zeile.nr, wert: zeile.wert, paare, namen: zeile.namen }];
  });
}

/** Deutsche Schreibweise fuer Gruende: „5.400“, „1.234,5“. */
export function zahlText(n: number): string {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(n);
}

/** Wie die Zeile zu einem Soll-Wert mit Toleranz `tol` steht. */
export type Lage = { art: "ok" } | { art: "unklar" } | { art: "abweichend"; grund: string };
export function lage(z: Zeile, tol: number): Lage {
  const eps = Math.max(tol, 0.01) + 1e-9;
  for (const p of z.paare) {
    if (p.links !== null && p.rechts !== null && Math.abs(p.links - p.rechts) > eps)
      return { art: "abweichend", grund: `Zeile ${String(z.nr)}: ${p.text} ergibt ${zahlText(p.links)}, nicht ${zahlText(p.rechts)}.` };
  }
  return z.paare.some((p) => p.links === null || p.rechts === null) ? { art: "unklar" } : { art: "ok" };
}
