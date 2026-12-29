/* ============================================================================
   N34 T2 (E50, E52, 26.09.2026): ZAHLEN-HILFEN AUS `logik.js`
   Uebernommen aus `referenz/logik.js` (Z. 717-751): `rundeAuf`, `runde2`, `toleranzFuer`,
   `zahlAusText` – Regeln UND Kommentare wortgleich, nur typisiert. Hier und nicht erst in T5,
   weil die Bewertung (`gradeRechenassistent`) sie braucht (Nutzer-Entscheid E52).
   Gehalten von `bewertung.gleichheit.test.ts` gegen `referenz/logik.js`.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49). Diese Datei importiert nichts.
   ============================================================================ */

/* Kaufmännisch auf 2 Dezimalen runden (Halbe aufwärts, vorzeichenrichtig).
   Der Epsilon-Zuschlag fängt Binärdarstellungsfehler ab (1.005 -> 1.01).      */
export function rundeAuf(x: unknown, dezimalen?: unknown): number {
  const v = Number(x);
  if (!isFinite(v)) return NaN;
  const d = (typeof dezimalen === "number" && dezimalen >= 0 && dezimalen <= 6) ? Math.floor(dezimalen) : 2;
  const p = Math.pow(10, d);
  const s = v < 0 ? -1 : 1;
  /* winziges ABSOLUTES Epsilon gegen Binärdarstellungsfehler (1.005 -> 1.01).
     Bewusst nicht relativ zum Betrag: das verfälschte große Werte (2e12 -> 2e12+2). */
  return s * Math.round((Math.abs(v) + 1e-9) * p) / p;
}
export function runde2(x: unknown): number { return rundeAuf(x, 2); }

/* Toleranz zur Rundungsvorgabe: Standard 1 Cent bei 2 Dezimalen (Nutzer-Entscheid G2.6);
   bei gröberer Vorgabe die halbe letzte Stelle, damit korrekt gerechnete, nur anders
   gerundete Eingaben nicht als falsch gelten. Ganzzahlige Schritte bleiben streng.   */
export function toleranzFuer(dezimalen?: unknown): number {
  const d = (typeof dezimalen === "number" && dezimalen >= 0) ? Math.floor(dezimalen) : 2;
  if (d >= 2) return 0.01;
  if (d === 1) return 0.05;
  return 0.01;
}

/* Deutsche Zahleingabe -> Number: "3.000,50" / "3000,5" / "3000.5" / "1 234" */
export function zahlAusText(s: unknown): number {
  if (typeof s === "number") return isFinite(s) ? s : NaN;
  let t = String(s ?? "").trim().replace(/\s| /g, "");
  if (t === "") return NaN;
  t = t.replace(/[€$]|euro?/gi, "");
  if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", ".");   /* Komma = Dezimaltrenner */
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+\.\d{1,2}[.;!?]?$/.test(t)) {   /* Nutzer-Entscheid 14.12.2026: „1.019.60“ = 1.019,60 */
    t = t.replace(/[.;!?]$/, "");
    const i = t.lastIndexOf("."); t = t.slice(0, i).replace(/\./g, "") + t.slice(i);
  }
  else if ((t.match(/\./g) ?? []).length > 1) t = t.replace(/\./g, "");  /* nur Tausenderpunkte */
  else if (/^-?0\.\d+$/.test(t)) { /* A130 FT V8: „0.500" mit führender 0 ist 0,5 – kein Tausenderpunkt */ }
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");    /* 3.000 = dreitausend */
  const v = parseFloat(t);
  return isFinite(v) ? v : NaN;
}

/* A130 FT V8 (09.12.2026): Zahl mit Blick auf den Sollwert. Endet die Eingabe auf „%" und ist der Sollwert
   kleiner als 1 (ein Anteil wie 0,25), gilt „25 %" als 0,25. Ist der Sollwert >= 1, bleibt „25 %" = 25. */
export function zahlFuerSoll(s: unknown, soll: number): number {
  const m = typeof s === "string" ? /^\s*(-?[0-9.,\s ]+?)\s*%\s*[.;!?]?\s*$/.exec(s) : null;
  if (m && Math.abs(soll) < 1) return zahlAusText(m[1]) / 100;
  return zahlAusText(s);
}

/** Zeiteinheiten mit ihren Schreibweisen; auch das Zahlfeld der neuen Typen liest sie (`neutypen/zahlfeld.ts`). */
export const ZEITEN: ReadonlyArray<readonly string[]> = [
  ["s", "sek", "sec", "sekunde", "sekunden"], ["min", "minute", "minuten"], ["h", "std", "stunde", "stunden"], ["d", "tag", "tage", "tagen", "arbeitstag", "arbeitstage", "arbeitstagen"],
  ["woche", "wochen"], ["mon", "monat", "monate", "monaten"], ["jahr", "jahre", "jahren"],
];
/** KE2 (EP1-2): Die Trainings rechnen in Tagen; „3 Tage“, „Tag 4“ und „4. Tag“ meinen die Zahl. Andere Einheiten bleiben stehen und zaehlen falsch. */
export function ohneTage(s: string): string {
  return tageszahl(ohneAm(s));
}
/** „am Tag 5“ und „am 5. Tag“ sind „Tag 5“ und „5. Tag“; vor anderem bleibt „am“ stehen („am 5 Tage“, „am Montag“). */
export function ohneAm(s: string): string {
  return s.replace(/^\s*am\s+(?=(?:arbeits)?tag\s*[0-9]|[0-9]+\.\s*(?:arbeits)?tag\.?\s*$)/i, "");
}
function tageszahl(s: string): string {
  return /^(?:arbeits)?tag\s*([0-9]+)$/i.exec(s)?.[1] ?? /^([0-9]+(?:[.,][0-9]+)?)(?:\.?\s*(?:(?:arbeits)?tage?n?|d))$/i.exec(s)?.[1] ?? s;
}
