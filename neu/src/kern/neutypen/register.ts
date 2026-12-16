/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 2.3): DAS REGISTER DER NEUEN FRAGETYPEN.
   ⛔ `bewertung.ts` importiert diese Datei NIE (`freitext.ts` → `bewertung.ts`, `import/no-cycle`): `grade()` bleibt fuer
      neue Typen `null`. Wer ein Urteil braucht, ruft `neuUrteile`.
   ⛔ `tools/kern.js` laedt nur diese Datei, nicht die Typ-Dateien. Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import type { NeuTypName } from "../tabellen/neutypen.ts";
import { CODE } from "./code.ts";
import { DIAGRAMM } from "./diagramm.ts";
import { FELDER } from "./felder.ts";
import { GANTT } from "./gantt.ts";
import { NETZPLAN } from "./netzplan.ts";
import { RECHENWEG } from "./rechenweg.ts";
import { STRUKTOGRAMM } from "./struktogramm.ts";
import { leseAntwort, type ElementUrteil, type NeuFrage, type NeuTyp } from "./vertrag.ts";
import { anteil } from "./vorschlag.ts";

const NEUTYP_REGISTER: Readonly<Record<NeuTypName, NeuTyp>> = {
  felder: FELDER, rechenweg: RECHENWEG, netzplan: NETZPLAN, code: CODE, struktogramm: STRUKTOGRAMM, gantt: GANTT, diagramm: DIAGRAMM,
};
const NACH_NAME: ReadonlyMap<unknown, NeuTyp> = new Map(Object.entries(NEUTYP_REGISTER));

/** Der neue Typ dieses Namens – `undefined` fuer alte und unbekannte Typen. */
export function neuTypFuer(typ: unknown): NeuTyp | undefined { return NACH_NAME.get(typ); }

/** Die Element-Urteile zur Antwort `{ werte, bestaetigt?, fertig? }`; alter Typ → leere Liste. */
export function neuUrteile(frage: NeuFrage, antwort: unknown): ElementUrteil[] {
  return neuTypFuer(frage.typ)?.bewerte(frage, leseAntwort(antwort).werte) ?? [];
}
/** Der Nenner fuer `anteil`; alter Typ → 0. */
export function neuMaximum(frage: NeuFrage): number { return neuTypFuer(frage.typ)?.maximum(frage) ?? 0; }
/** Die Musterantwort als ganze Antwort `{ werte }`. */
export function neuLoesung(frage: NeuFrage): { werte: unknown } { return { werte: neuTypFuer(frage.typ)?.loesung(frage) }; }
/** Eine sicher falsche Antwort als ganze Antwort `{ werte }`. */
export function neuFalsch(frage: NeuFrage): { werte: unknown } { return { werte: neuTypFuer(frage.typ)?.falsch(frage) }; }
/** Erreichen die VORSCHLAEGE das Maximum? Nur fuer Proben an Musterantworten – ⛔ nicht zum Buchen (2.7). */
export function neuGrade(frage: NeuFrage, antwort: unknown): boolean {
  const alles = neuUrteile(frage, antwort);
  const vorschlaege = Object.fromEntries(alles.map((u) => [u.id, u.vorschlag]));
  return anteil(alles, vorschlaege, neuMaximum(frage)) === 1;
}
