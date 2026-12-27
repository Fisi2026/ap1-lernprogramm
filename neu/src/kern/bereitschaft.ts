/* ============================================================================
   BEREITSCHAFT MIT ABDECKUNG (A130 Teil G, LS V1/V2/V6, E096)

   Vorher (`lernen.ts` `bereitschaft`, Befund LS B1): gewichtetes Mittel NUR ueber geuebte Themen –
   eine richtige Antwort ergab „AP1 100 % gruen“ (PROBE1). Jetzt:
   - V1: JEDES Thema des Teils zaehlt mit seinem Gewicht; ein ungeuebtes Thema zaehlt mit Quote 0.
         Dazu eine Mindestzahl: ein Thema mit weniger als MIN_ANTWORTEN Antworten zaehlt nur anteilig
         (Quote × n / MIN) und kann so nicht gruen machen.
   - V2: die Quote eines Themas kommt aus den letzten FENSTER Antworten (`stand.themaVerlauf`, Schluessel
         „modul|thema“, 1 = richtig). Hat ein Thema noch keinen brauchbaren Verlauf (weniger als
         MIN_ANTWORTEN Eintraege – alte Staende, Migration 3→4 legt nur leere Felder an), gilt die Gesamtquote
         aus der Statistik als Naeherung.
   M09 zaehlt NIE mit (Nutzer-Entscheid 20.07.2026). Ein Gebiet ohne eine einzige Antwort steht nicht in
   `gebiete` („noch nichts geuebt“, kein Balken auf 0); `gesamt.score` ist dann `null`.
   ============================================================================ */
import { istBestaetigt, type Lernstand } from "./stand.ts";
import { ampelFuer, dayKey, themaZaehler } from "./lernen.ts";
import { THEMA_GEBIET } from "./tabellen/gebiete.ts";

export const MIN_ANTWORTEN = 3;
const FENSTER = 10;

export interface BereitschaftTeil {
  score: number | null;
  ampel: ReturnType<typeof ampelFuer>;
  /** Themen mit mindestens einer Antwort. */
  themen: number;
  /** Alle Themen, die im Teil zaehlen (Gewicht > 0) – der Nenner von „x von 85 Themen geuebt“. */
  themenGesamt: number;
  antworten: number;
}

/** Quote (0..100) und Antwortzahl eines Themas: Fenster aus `themaVerlauf`, sonst Zaehler der Statistik. */
export function themaQuote(stand: Pick<Lernstand, "statistik" | "themaVerlauf">, modul: string, thema: string): { quote: number; n: number } | null {
  const e = themaZaehler(stand.statistik, modul, thema);
  const gesamt = e?.gesamt ?? 0;
  const v = stand.themaVerlauf?.[modul + "|" + thema];
  if (Array.isArray(v) && v.length >= MIN_ANTWORTEN) {
    const f = v.slice(-FENSTER);
    return { quote: (f.reduce<number>((a, b) => a + b, 0) / f.length) * 100, n: Math.max(f.length, gesamt) };
  }
  if (!e || !(gesamt > 0)) return null;
  return { quote: (e.richtig / gesamt) * 100, n: gesamt };
}

export function bereitschaftAbdeckung(
  stand: Pick<Lernstand, "statistik" | "themaVerlauf">,
  gewicht: (modul: string, thema: string) => number,
): { gebiete: Record<string, BereitschaftTeil>; gesamt: BereitschaftTeil } {
  type Summe = { w: number; r: number; themen: number; themenGesamt: number; antworten: number };
  const neu = (): Summe => ({ w: 0, r: 0, themen: 0, themenGesamt: 0, antworten: 0 });
  const geb: Record<string, Summe> = {};
  const g = neu();
  for (const [key, code] of Object.entries(THEMA_GEBIET)) {
    const i = key.indexOf("|");
    const modul = key.slice(0, i), thema = key.slice(i + 1);
    if (modul === "M09") continue;
    const rel = gewicht(modul, thema);
    if (!(rel > 0)) continue;
    const m = geb[code] ?? (geb[code] = neu());
    const t = themaQuote(stand, modul, thema);
    const beitrag = t ? t.quote * Math.min(1, t.n / MIN_ANTWORTEN) : 0;
    for (const s of [m, g]) {
      s.w += rel * beitrag; s.r += rel; s.themenGesamt += 1;
      if (t) { s.themen += 1; s.antworten += t.n; }
    }
  }
  const fertig = (s: Summe): BereitschaftTeil => {
    const score = s.antworten > 0 && s.r ? Math.round(s.w / s.r) : null;
    return { score, ampel: ampelFuer(score), themen: s.themen, themenGesamt: s.themenGesamt, antworten: s.antworten };
  };
  const gebiete: Record<string, BereitschaftTeil> = {};
  for (const [code, s] of Object.entries(geb)) if (s.antworten > 0) gebiete[code] = fertig(s);
  return { gebiete, gesamt: fertig(g) };
}

/* ---------------------------------------------------------------- LS V6 */

/** Aktivitaet der letzten `tage` Tage (aeltester zuerst, heute zuletzt) aus `dailyCounts`. */
export function aktivitaet(dailyCounts: Record<string, number> | undefined, jetzt: number, tage = 14): Array<{ tag: string; n: number }> {
  const out: Array<{ tag: string; n: number }> = [];
  const d = new Date(jetzt);
  for (let i = tage - 1; i >= 0; i--) {
    const tag = dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i));
    out.push({ tag, n: dailyCounts?.[tag] ?? 0 });
  }
  return out;
}

/** Die letzten `max` fertig bewerteten Simulationen (aelteste zuerst): Prozent und, falls vorhanden, die Note. */
export function simVerlauf(hist: ReadonlyArray<{ prozent: number; note?: unknown; vorlaeufig?: unknown }> | undefined, max = 5): Array<{ prozent: number; note: string | null }> {
  return (hist ?? []).filter(istBestaetigt).slice(-max).map((e) => ({
    prozent: Math.round(e.prozent),
    note: typeof e.note === "number" || typeof e.note === "string" ? String(e.note) : null,
  }));
}
