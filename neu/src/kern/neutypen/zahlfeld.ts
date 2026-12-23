/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): DAS ZAHLFELD der neuen Typen.
   `zahlAusText` allein genuegt nicht („10.0.0.0“ → 10000, „1500 falsch“ → 1500). Gelesen wird deshalb ueber
   `zahlMitEinheit`; die Einheit des Feldes darf dastehen oder fehlen, eine ANDERE ist falsch.
   ============================================================================ */
import { normVorzeichen, ohneGleich, zahlMitEinheit } from "../bewertung.ts";

const glatt = (s: string): string => s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
const ohnePunkt = (s: string): string => s.replace(/\.$/, "");

/* Schreibweisen DERSELBEN Einheit, die `EINHEITEN` nicht kennt: ein Zahlfeld ist sicher, der Lerner koennte sich
   „12 Stunden“ im Std.-Feld also nicht selbst gutschreiben (pruefer 16.12.2026). */
const GLEICHE: ReadonlyArray<readonly string[]> = [
  ["s", "sek", "sekunde", "sekunden"], ["min", "minute", "minuten"], ["h", "std", "stunde", "stunden"], ["d", "tag", "tage", "tagen"],
  ["woche", "wochen"], ["monat", "monate", "monaten"], ["jahr", "jahre", "jahren"], ["stk", "stück"],
];
/** „Mb“ (Bit) ist nicht „MB“, „mW“ nicht „MW“: bei kurzen Einheiten zaehlt die Schreibung von b und einem m am Anfang –
    ausser der Lerner tippt alles klein („100 mb“). „MBit“ = „Mbit“ = „Mb“. */
export function gleicheEinheit(ist: string, soll: string): boolean {
  const i = ist.toLowerCase(), s = soll.toLowerCase();
  if (GLEICHE.some((g) => g.includes(i) && g.includes(s))) return true;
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
  const t = normVorzeichen(glatt(ohneGleich(String(eingabe ?? ""))));
  const soll = ohnePunkt(glatt(einheit));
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
