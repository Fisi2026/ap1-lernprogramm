/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): ADRESSFORM ODER ZAHL – aus `bewertung.ts` hierher gezogen, damit auch das
   Zahlfeld der neuen Typen (`neutypen/zahlfeld.ts`) sie liest. Regeln und Kommentare wortgleich.
   Ganz unten steht `mitKomma`, die deutsche Schreibweise einer Zahl.
   ⛔ Diese Datei importiert nichts: `bewertung.ts` liest sie, ein Import zurueck waere ein Zyklus.
   ============================================================================ */
/* A140 (15.12.2026): ADRESSFORM – vier durch Punkte getrennte Zifferngruppen, auch mit „/nn“ („10.0.0.0/8“).
   Solche Eingaben und Loesungen werden NIE als Zahl verglichen, nur als Text: sonst galt in der Kalkulation
   „100.0.0“ oder „10.000“ fuer „10.0.0.0“ und „192.168.2.11“ fuer „192.168.21.1“ (`zahlAusText` streicht alle Punkte).
   Ohne „/nn“ bleibt eine Zahl, was eine sein kann: eine Gruppe ueber 255 („1.234.567.8“ = 1.234.567,8, Entscheid 14.12.) oder
   Gruppen 2–4 dreistellig, dann entscheidet weiter `istIp` („1.000.000.000“ bleibt eine Zahl, „192.168.100.200“ nicht). */
export function istAdressform(s: unknown): boolean {
  const t = String(s ?? "").trim();
  const m = /^([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})(\/[0-9]{1,2})?$/.exec(t);
  if (!m) return false;
  if (m[5] !== undefined) return true;
  if ([m[1], m[2], m[3], m[4]].some((g) => Number(g) > 255)) return false;
  return [m[2], m[3], m[4]].every((g) => g!.length === 3) ? istIp(t) : true;
}
/* Zugprobe-Rest (11.12.2026, pruefer-Kann Code A): vier Gruppen wie eine IPv4-Adresse („192.168.100.128“,
   „255.255.255.255“, pool_m04) sind keine Zahl. Nur wenn die Gruppen 2–4 dreistellig 100–255 sind – „1.000.000.000“ bleibt eine Zahl,
   und mit Einheit dahinter („1.200.150.100 €“) ist es eine Menge, keine Adresse. */
export function istIp(t: string): boolean {
  const g = /^([0-9]{1,3})\.([0-9]{3})\.([0-9]{3})\.([0-9]{3})$/.exec(t);
  return g !== null && Number(g[1]) <= 255 && [g[2], g[3], g[4]].every((x) => Number(x) >= 100 && Number(x) <= 255);
}
/** Dezimalpunkt als Komma: 1.5 → „1,5“. Rundet nicht und setzt keine Tausenderpunkte. */
export const mitKomma = (n: number): string => String(n).replace(".", ",");
