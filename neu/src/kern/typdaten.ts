/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 2.5): EINE SICHT AUF ALTE UND NEUE FRAGETYPEN.
   Die Tabellen bleiben getrennt (`tabellen/fragetypen.ts` ist an `referenz/logik.js` gebunden); wer Punkte, Zeit oder
   „gibt es den Typ?“ braucht, fragt hier – nicht an jeder Stelle „erst TYP, dann neue“.
   ⛔ Nur Daten, keine Bewerter (die stehen in `neutypen/register.ts`). Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import { TYP_DATEN, type TypDaten } from "./tabellen/fragetypen.ts";
import { NEUTYPEN } from "./tabellen/neutypen.ts";

const ALLE: ReadonlyMap<string, TypDaten> = new Map([...Object.entries(TYP_DATEN), ...Object.entries(NEUTYPEN)]);

/** Alle Typnamen: erst die alten in der Reihenfolge von `TYP_DATEN`, dann die sieben neuen. */
export const ALLE_TYPEN: readonly string[] = [...ALLE.keys()];

/** `simAuto`, `sek`, `punkte` eines Typs – `undefined`, wenn es ihn nicht gibt. */
export function typDaten(typ: unknown): TypDaten | undefined {
  return typeof typ === "string" ? ALLE.get(typ) : undefined;
}

/** Typen, deren Antwort der Lerner Element fuer Element bestaetigt (PLAN 2.2/2.7). Nicht dabei: `freitext`/`erklaeren`,
    die behalten ihre Selbstbewertung (`EIGENES_URTEIL`). */
export const BESTAETIGUNG: ReadonlySet<string> = new Set(Object.keys(NEUTYPEN));
