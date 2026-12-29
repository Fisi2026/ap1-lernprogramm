/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): DAS ZAHLFELD der neuen Typen.
   `zahlAusText` allein genuegt nicht („10.0.0.0“ → 10000, „1500 falsch“ → 1500). Gelesen wird deshalb ueber
   `zahlMitEinheit`; die Einheit des Feldes darf dastehen oder fehlen, eine ANDERE ist falsch.
   ============================================================================ */
import { mitRate, normVorzeichen, ohneGleich, zahlMitEinheit } from "../bewertung.ts";
import { istDreher } from "../tippfehler.ts";
import { zahlAusText, ZEITEN } from "../zahlen.ts";

const glatt = (s: string): string => s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
const ohnePunkt = (s: string): string => s.replace(/\.$/, "");

/* Schreibweisen DERSELBEN Einheit, die `EINHEITEN` nicht kennt: ein Zahlfeld ist sicher, der Lerner koennte sich
   „12 Stunden“ im Std.-Feld also nicht selbst gutschreiben (pruefer 16.12.2026). */
const GLEICHE: ReadonlyArray<readonly string[]> = [
  ...ZEITEN, ["stk", "stück"],
  ["%", "prozent"], ["pkt", "punkt", "punkte", "punkten"],
  ["he", "höheneinheit", "höheneinheiten"],
];
/* 28.12.2026: ausgeschriebene Einheiten („2 Ampere“ im A-Feld, M03-923). Nicht in `GLEICHE`: dort hiesse das „A“ in „Angebot A = 5“ Ampere. */
const LANG: ReadonlyMap<string, string> = new Map([["ampere", "a"], ["volt", "v"], ["voltampere", "va"], ["kilowatt", "kw"], ["wattstunde", "wh"], ["wattstunden", "wh"],
  ["kilowattstunde", "kwh"], ["kilowattstunden", "kwh"], ["kilobit", "kbit"], ["megabit", "mbit"], ["gigabit", "gbit"], ["kilobit/s", "kbit/s"], ["megabit/s", "mbit/s"], ["gigabit/s", "gbit/s"]]);
const istEinheit = (w: string): boolean => GLEICHE.some((g) => g.includes(w.toLowerCase())) || (zahlMitEinheit("1 " + w)?.einheit ?? "") !== "";
/** „Mb“ (Bit) ist nicht „MB“, „mW“ nicht „MW“: bei kurzen Einheiten zaehlt die Schreibung von b und einem m am Anfang –
    ausser der Lerner tippt alles klein („100 mb“). „MBit“ = „Mbit“ = „Mb“. */
export function gleicheEinheit(ist: string, soll: string): boolean {
  const i = ist.toLowerCase(), s = soll.toLowerCase();
  if (GLEICHE.some((g) => g.includes(i) && g.includes(s))) return true;
  if ((LANG.get(i) ?? i) === (LANG.get(s) ?? s) && (LANG.has(i) || LANG.has(s))) return true;
  const kurz = (e: string) => e.replace(/bytes?/gi, "B").replace(/bits?/gi, "b");
  if (kurz(soll).length > 5) return i === s;
  const klein = ist === i, bZaehlt = !klein || /bit|byte/.test(i);
  const form = (e: string) => kurz(e).replace(/./g, (c, n: number) =>
    ((bZaehlt && /b/i.test(c)) || (!klein && n === 0 && /m/i.test(c)) ? c : c.toLowerCase()));
  return form(ist) === form(soll);
}

/** Zahl und Einheit am Ende der Eingabe – `null`, wenn keine Einheit dasteht. */
function zerlegt(eingabe: string, soll: string): { rest: string; einheit: string } | null {
  const t = ohnePunkt(eingabe);
  const n = soll !== "" && t.toLowerCase().endsWith(soll.toLowerCase()) ? soll.length : /[^0-9]*$/.exec(t)![0].length;
  const rest = t.slice(0, t.length - n).trimEnd(), einheit = t.slice(t.length - n).trim();
  return einheit !== "" && /[0-9]$/.test(rest) ? { rest, einheit } : null;
}

/** Die eingegebene Zahl – `null`, wenn es keine saubere Zahl ist (Adresse, Zahl + Wort, fremde Einheit). */
export function saubereZahl(eingabe: unknown, einheit = ""): number | null {
  const soll = ohnePunkt(glatt(einheit)), roh = normVorzeichen(glatt(ohneGleich(String(eingabe ?? ""))));
  const t = soll.endsWith("/s") ? mitRate(roh) : roh;   // „200 Mbps“, „200 Mbit pro Sekunde“ (M03-919)
  const teile = soll === "" ? null : zerlegt(t, soll);
  if (teile) {
    /* Mit Einheit ist „1.200.150.100“ eine Menge, keine Adresse: `zahlMitEinheit` entscheidet das an einer bekannten Einheit. */
    if (gleicheEinheit(teile.einheit, soll)) return zahlMitEinheit(teile.rest + " €", true)?.wert ?? null;
    if (teile.einheit.toLowerCase() === soll.toLowerCase()) return null;   // nur die Schreibung trennt: „100 Mb“ im MB-Feld
  }
  const z = zahlMitEinheit(t, true);
  if (!z) return null;
  /* Feld ohne Einheit: jede bekannte Einheit zaehlt wie in der Kalkulation (Nutzer-Entscheid 10). */
  if (z.einheit === "" || soll === "") return z.wert;
  return z.einheit === zahlMitEinheit("1 " + soll)?.einheit ? z.wert : null;   // „5 Euro“ im €-Feld
}

/** KE2 (EP1-2): Zeitpunkt oder Dauer in der Einheit der Aufgabe: „Tag 4“, „am 4. Tag“, „2 Tage“. Eine andere Einheit („4 Stunden“) bleibt `null`. */
export function zeitpunkt(eingabe: unknown, einheit: string): number | null {
  const direkt = saubereZahl(eingabe, einheit);
  if (direkt !== null || einheit === "") return direkt;
  const t = glatt(String(eingabe ?? "")).replace(/^(?:am|an|in|nach)\s+/i, "");
  const vorn = /^(\p{L}+)\s*(\d+(?:,\d+)?)\.?$/u.exec(t), geordnet = /^(\d+)\.\s*(\p{L}+)$/u.exec(t);
  const wort = vorn?.[1] ?? geordnet?.[2], zahl = vorn?.[2] ?? geordnet?.[1];
  return wort !== undefined && zahl !== undefined && gleicheEinheit(wort, einheit) ? saubereZahl(zahl) : null;
}

/* Worte und Zeichen, die das Ergebnis umkehren, einschraenken oder einen zweiten Wert bzw. eine andere Einheit nennen. */
const VERDREHT = /[!<>≤≥≠≈]|(?:^|[^\p{L}])(?:nicht|nie|ohne|kein\p{L}*|falsch|minus|statt|anstatt|oder|und|bzw|bis|weniger|mehr|mindestens|höchstens|maximal|minimal|unter|über|pro|je|mal|cent|ct|tausend|tsd|mio|mrd|million\p{L}*|milliard\p{L}*)(?![\p{L}])/iu;
/** KZ3: uebliche Schreibweisen eines Betrags oder Anteils: „1.530,- €“, „14 T€“, „120 v. H.“. */
export function betragLesbar(eingabe: string): string {
  return glatt(eingabe).replace(/(\d),(?:-{1,2}|–|—)(?!\d)/g, "$1").replace(/(\d)\s*v\.\s?H\.?(?!\p{L})/giu, "$1 %")
    .replace(/(\d[\d.]*(?:,\d+)?)\s*T\s?(€|EUR|Euro)(?!\p{L})/gu, (ganz, z: string, e: string) => {
      const wert = zahlAusText(z) * 1000;
      return Number.isInteger(wert) ? `${String(wert)} ${e}` : ganz;
    });
}

/* Vorn nur Worte in Schreibschrift: kein Zeichen, kein Kuerzel wie „CHF“ oder „mA“, nichts, was den Wert aendert (Gegenpruefung KZ3). */
const VORSPANN = /^(?:(?:\p{L}\p{Ll}+\.?|€|EUR|~)[\s,]*)*$/u;
const AENDERT = /(?:^|[^\p{L}])(?:von|dollar|franken|pfund|halb\p{L}*|hälfte|drittel|viertel|doppelt\p{L}*|abzüglich|abzgl|zuzüglich|zzgl|plus|\p{L}+(?:tausend|hundert))(?![\p{L}])/iu;
const EURO = /^(?:€|eur|euro|euros)$/i;
/** Einheit mit einem Buchstabendreher („Eruo“)? */
const verschrieben = (w: string, soll: string): boolean => [...GLEICHE, ["euro"]].some((g) =>
  (g.includes(soll.toLowerCase()) || (g[0] === "euro" && EURO.test(soll))) && g.some((e) => e.length > 3 && istDreher(e, w.toLowerCase())));
/** KZ3 (Z414, Z481): Steht GENAU EINE Zahl im Feld („Tag 18“, „macht 3.360 € ohne Steuer“), wird sie zum Bestaetigen vorgeschlagen.
    Nie bei `VERDREHT` (ausser „ohne“ hinter dem Betrag), einem Rechenzeichen, einer anderen Einheit oder einem Wort statt der Einheit hinter der Zahl. */
export function einzigeZahl(eingabe: string, einheit: string): string {
  const t = glatt(eingabe), soll = ohnePunkt(glatt(einheit));
  const m = /^([^0-9]*?)([-−–]?\d[\d.]*(?:,\d+)?)([^0-9]*)$/.exec(t);
  if (!m || !VORSPANN.test(m[1]!) || AENDERT.test(t) || VERDREHT.test(t.replace(/(€|eur|euro) ohne /i, "$1 ")) || /[+*·×/^:=]/.test(m[1]! + m[3]!)) return t;
  const passt = (w: string): boolean => (EURO.test(w) && EURO.test(soll)) || (soll !== "" && (gleicheEinheit(ohnePunkt(w), soll) || verschrieben(w, soll)));
  const worte = (x: string): string[] => x.split(/[\s,;.!?()]+/).filter((w) => w !== "");
  const hinten = worte(m[3]!);
  if ([...worte(m[1]!), ...hinten].some((w) => !passt(w) && (istEinheit(w) || EURO.test(w)))) return t;
  if (hinten.length > 0 && hinten.findIndex(passt) !== 0) return t;   // hinter der Zahl zuerst die Einheit, „18 insgesamt“ bleibt offen
  if (hinten.filter(passt).length > 1) return t;
  return m[2]!.replace(/\.$/, "");
}

/** KZ1: Worte um das Ergebnis („GP = 4 Tage“, „620 € teurer“) fallen weg – nur ohne weitere Ziffer, hinten nur nach einer Einheit,
    nie bei `VERDREHT` oder einer fremden Einheit im Vorspann; die Einheit des Feldes darf dort stehen („Dauer in Minuten = 4“). Den Rest der Worte kann die App nicht lesen: der Aufrufer laesst den Lerner bestaetigen. */
export function ohneWorte(eingabe: string, einheit = ""): string {
  const soll = ohnePunkt(glatt(einheit));
  const eigene = (w: string): boolean => soll !== "" && (gleicheEinheit(w, soll) || (EURO.test(w) && EURO.test(soll)));
  const t = glatt(eingabe), vor = /^([^0-9=:]+)[=:]\s*/.exec(t);
  if (VERDREHT.test(t) || (vor && vor[1]!.split(/[\s()[\],;]+/).filter((w) => !eigene(w)).join(" ").split(/[^\p{L}%€]+/u).some((w) => w !== "" && istEinheit(w)))) return t;
  const rest = vor ? t.slice(vor[0].length) : t;
  const nach = /^([^\p{L}€%]*[0-9]\s*[^\s0-9]+)\s+([^0-9=]+)$/u.exec(rest);
  return nach && !nach[2]!.split(/[^\p{L}%€]+/u).some((w) => w !== "" && istEinheit(w)) ? nach[1]! : rest;
}
