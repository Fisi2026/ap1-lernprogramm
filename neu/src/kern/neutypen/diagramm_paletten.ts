/* ============================================================================
   T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): DIE PALETTEN – welche Knoten- und Kantenarten ein Diagramm kennt, als Daten.
   Eingabe, Zeichnung, Pruefung und Vergleich lesen nur diese Tabelle. T8b ergaenzt `usecase`, `aktivitaet`, `klasse`.
   ============================================================================ */

/** Listen, die ein Knoten tragen kann. `kurz` bildet die Element-`id`: `k1.attr0`. */
export type ListenName = "attribute" | "methoden";
export interface ListenFeld { feld: ListenName; kurz: string; titel: string; schluessel: boolean }

interface KnotenArt { titel: string; listen: readonly ListenFeld[] }
interface KantenArt {
  titel: string;
  /** `false`: „von A nach B“ und „von B nach A“ sind dieselbe Kante. */
  gerichtet: boolean;
  /** Traegt die Kante an jedem Ende eine Kardinalitaet? */
  kard: boolean;
  /** Welche Knotenarten sie verbindet: [von, nach]. */
  erlaubt: ReadonlyArray<readonly [string, string]>;
}
/** Die erste Art ist die Vorgabe einer neuen Zeile. */
export interface Palette {
  knoten: ReadonlyMap<string, KnotenArt>;
  kanten: ReadonlyMap<string, KantenArt>;
}

const PALETTEN: ReadonlyMap<unknown, Palette> = new Map<unknown, Palette>([
  ["er", {
    knoten: new Map([
      ["entitaet", { titel: "Entität", listen: [{ feld: "attribute", kurz: "attr", titel: "Attribut", schluessel: true }] }],
    ]),
    kanten: new Map([
      ["beziehung", { titel: "Beziehung", gerichtet: false, kard: true, erlaubt: [["entitaet", "entitaet"]] }],
    ]),
  }],
]);

export function paletteVon(name: unknown): Palette | undefined { return PALETTEN.get(name); }
