/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 2.3): DAS REGISTER DER NEUEN FRAGETYPEN.
   ⛔ `bewertung.ts` importiert diese Datei NIE (`freitext.ts` → `bewertung.ts`, `import/no-cycle`): `grade()` bleibt fuer
      neue Typen `null`. Wer ein Urteil braucht, ruft `neuUrteile`.
   ⛔ Startpaket B (16.12.2026): KEINE statischen Importe der Typ-Dateien mehr – die Bewerter liegen in `alle.ts` und
      kommen mit dem Pool (`daten/laden.ts` `ladePool()` ruft `setzeNeutypen`). Vor dem Laden kennt das Register keinen
      Typ: Fragen der neuen Typen gibt es nur im Pool, also erst danach. (`genGantt` liefert `typ: "gantt"`, aber nur fuer
      den Gantt-Schirm, der keine Funktion dieser Datei ruft.) Spart ~30 KB gzip im Einstieg (E31, 190-KB-Grenze).
      `tools/kern.js` und `pruefstand.ts` (ueber `ladePool`) setzen das Register ebenso. Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import type { NeuTypName } from "../tabellen/neutypen.ts";
import { leseAntwort, type ElementUrteil, type NeuFrage, type NeuTyp } from "./vertrag.ts";
import { anteil } from "./vorschlag.ts";

let nachName: ReadonlyMap<unknown, NeuTyp> = new Map();

/** Traegt die Bewerter ein (`alle.ts` `NEUTYP_REGISTER`) – aus `ladePool()`, `tools/kern.js`. */
export function setzeNeutypen(r: Readonly<Record<NeuTypName, NeuTyp>>): void { nachName = new Map(Object.entries(r)); }

/** Der neue Typ dieses Namens – `undefined` fuer alte und unbekannte Typen. */
export function neuTypFuer(typ: unknown): NeuTyp | undefined { return nachName.get(typ); }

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
