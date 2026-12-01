/* ============================================================================
   A27 (E083, E084, 30.11.2026): WICHTIGKEIT JE FRAGE UND JE PRUEFUNGSTEIL
   Pool-Feld `wichtigkeit: { ap1, ap2, grund }` nach der Ebel-Skala 0–3 (3 essenziell, 2 wichtig,
   1 ergaenzend, 0 im Teil nicht relevant), Massstab Pruefungskatalog ZPA 2024. Bewertet ist bisher nur
   M05 (QUALITAET_M05.md); alle uebrigen Fragen fallen auf die alte Regel zurueck (`pruefungsteil` +
   `THEMA_RELEVANZ`), bis ihre Qualitaetsrunde (A28) sie bewertet.
   Nutzer-Entscheide 30.11.2026 (AskUserQuestion, BUILD_LOG 326):
   * „Beide“ gewichtet mit dem hoeheren Wert, max(ap1, ap2).
   * „Nur AP2“ zieht bewertete Fragen mit ap2 >= 1 mit; Wert 0 im Teil = dort nie gezogen.
   * Bereitschaft je Teil: Gewicht eines Themas = Mittel der Fragengewichte im Teil (die Statistik
     kennt nur Themen); ein Thema mit Mittel 0 zaehlt im Teil nicht.
   * ap1 = ap2 = 0 ist ein Waechter-Befund (gehoert auf die Loeschliste), `grund` ist immer Pflicht.
   ⛔ Jede dieser Regeln steht NUR hier; `auswahl.ts`, `lernen.ts` und `kennzahlen.ts` rufen sie auf.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49) – Werkzeuge laden die Datei direkt.
   ============================================================================ */
import { GEBIETE, THEMA_GEBIET, THEMA_RELEVANZ } from "./tabellen/gebiete.ts";

export type Teil = "ap1" | "ap2" | "beide";
export interface Wichtigkeit { ap1: number; ap2: number; grund: string }
export interface MitWichtigkeit {
  modul?: unknown;
  thema?: unknown;
  pruefungsteil?: unknown;
  wichtigkeit?: Wichtigkeit | null;
}

/** Die Einstellung `uebenAP` als Teil; alles Unbekannte ist „beide“ (Vorgabe in stand.ts). */
export function teilAus(uebenAP: unknown): Teil {
  return uebenAP === "ap1" || uebenAP === "ap2" ? uebenAP : "beide";
}

/** Ebel-Wert der Frage im Teil; `null` = noch nicht bewertet (Rueckfall auf die alte Regel). */
export function wichtigkeitIn(f: MitWichtigkeit, teil: Teil): number | null {
  const w = f.wichtigkeit;
  if (!w) return null;
  if (teil === "ap1") return w.ap1;
  if (teil === "ap2") return w.ap2;
  return Math.max(w.ap1, w.ap2);
}

/** Gehoert die Frage in den Teil? Bewertet: Wert > 0. Unbewertet: die Regel von vor A27 ueber `pruefungsteil`. */
export function imTeil(f: MitWichtigkeit, teil: Teil): boolean {
  const w = wichtigkeitIn(f, teil);
  if (w !== null) return w > 0;
  if (teil === "ap1") return f.pruefungsteil !== "AP2";
  if (teil === "ap2") return f.pruefungsteil === "AP2";
  return true;
}

/** Grundgewicht der Frage im Teil (0 = gehoert nicht hinein). Unbewertet: `THEMA_RELEVANZ`, Vorgabe 2. */
export function teilGewicht(f: MitWichtigkeit, teil: Teil): number {
  if (!imTeil(f, teil)) return 0;
  return wichtigkeitIn(f, teil) ?? (THEMA_RELEVANZ[String(f.thema)] || 2);
}

/** E084 Punkt 5: der Pruefungsteil, der aus `wichtigkeit` folgt – `null`, wenn nicht bewertet oder 0/0. */
export function teilAbgeleitet(f: MitWichtigkeit): "AP1" | "AP2" | null {
  const w = f.wichtigkeit;
  if (!w) return null;
  if (w.ap1 > 0) return "AP1";
  if (w.ap2 > 0) return "AP2";
  return null;
}

/** Themengewichte eines Teils fuer die Bereitschaft: Schluessel „modul|thema“ -> Mittel der Fragengewichte.
    M09 zaehlt nie (eigener Bereich). */
export function themenGewichte(fragen: readonly MitWichtigkeit[], teil: Teil): Record<string, number> {
  const summe: Record<string, { s: number; n: number }> = {};
  for (const f of fragen) {
    if (f.modul === "M09") continue;
    const k = String(f.modul) + "|" + String(f.thema);
    const e = summe[k] ?? (summe[k] = { s: 0, n: 0 });
    e.s += teilGewicht(f, teil); e.n += 1;
  }
  const out: Record<string, number> = {};
  for (const [k, e] of Object.entries(summe)) out[k] = e.s / e.n;
  return out;
}

/** Teil eines Gebiets laut `GEBIETE` (A* -> ap1, B* -> ap2, M9 -> null). */
export function teilDesGebiets(code: string): "ap1" | "ap2" | null {
  const e = GEBIETE.find((g) => g[0] === code);
  return e?.[2] === "AP1" ? "ap1" : e?.[2] === "AP2" ? "ap2" : null;
}

/** Gewichtsfunktion fuer `bereitschaft` im Teil ap1/ap2. Thema im Pool: Mittel aus `themenGewichte`.
    Thema nicht im Pool (Pool noch nicht geladen, Thema geloescht): die alte Relevanz, aber nur im Teil seines
    Gebiets – genau das, was die unbewerteten Fragen dieses Themas ergaeben (Waechter 4e2b3: ein Thema = ein Teil). */
export function bereitschaftsGewicht(fragen: readonly MitWichtigkeit[], teil: "ap1" | "ap2"): (modul: string, thema: string) => number {
  const g = themenGewichte(fragen, teil);
  return (modul, thema) => {
    const k = modul + "|" + thema;
    if (k in g) return g[k]!;
    const code = THEMA_GEBIET[k];
    return code && teilDesGebiets(code) === teil ? (THEMA_RELEVANZ[thema] || 2) : 0;
  };
}
