/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 2.1–2.3): DIE SCHNITTSTELLE DER NEUEN FRAGETYPEN.
   Je Typ EINE Datei `neutypen/<typ>.ts` mit EINEM Export in Grossbuchstaben; gesammelt in `register.ts`.
   ⛔ Importe relativ mit Endung `.ts`, nie ueber `@/` (E49). `bewertung.ts` importiert hiervon nichts (Zyklus).
   ============================================================================ */
import { istObjekt, istWahrheit, tabelleVon } from "../pruefe.ts";

/** Das Urteil ueber EIN Soll-Element. `punkte` darf ein Bruchteil sein (Punkteblock, Nutzer-Entscheid 16). */
export interface ElementUrteil {
  id: string;
  punkte: number;
  /** Was die App fuer richtig haelt. */
  vorschlag: boolean;
  /** `true`: gilt ohne Rueckfrage. `false`: zaehlt erst, wenn der Lerner es bestaetigt (F1). */
  sicher: boolean;
  grund?: string;
}

/** Rohes JSON: die Form prueft `pruefe`, jeder Bewerter liest vorsichtig. */
export type NeuFrage = Readonly<Record<string, unknown>>;
/** Wie in `kern/validierung.ts`: meldet „Feld '…' fehlt oder ist ungueltig“, wenn `bed` nicht wahr ist. */
export type Need = (feld: string, bed: unknown) => void;

export interface NeuTyp {
  /** Wirft nie; leere oder kaputte `werte` = alle Elemente falsch und sicher. Aendert die Frage nicht. */
  bewerte(frage: NeuFrage, werte: unknown): ElementUrteil[];
  /** Befunde fuer `validateFragen`. */
  pruefe(frage: NeuFrage, need: Need): void;
  /** Der Nenner (bei freier Wahl die n punktstaerksten Elemente). */
  maximum(frage: NeuFrage): number;
  /** `werte` der Musterantwort – die Summe der Vorschlaege erreicht `maximum`. */
  loesung(frage: NeuFrage): unknown;
  /** Sicher falsche `werte` – mindestens ein Element hat `vorschlag: false`. */
  falsch(frage: NeuFrage): unknown;
}

/** Die Antwort aller neuen Typen. Der Vorschlag steht bewusst nicht darin, er wird immer neu gerechnet. */
export interface NeuAntwort {
  werte: unknown;
  bestaetigt: Record<string, boolean>;
  fertig: boolean;
}

/** Liest eine Antwort aus dem Zustand oder der Ablage; alles Unpassende gilt als nicht da. */
export function leseAntwort(antwort: unknown): NeuAntwort {
  if (!istObjekt(antwort)) return { werte: undefined, bestaetigt: {}, fertig: false };
  return { werte: antwort.werte, bestaetigt: tabelleVon(antwort.bestaetigt, istWahrheit), fertig: antwort.fertig === true };
}

/** Platzhalter bis zum Typ-Paket: bewertet nichts, und keine Frage des Typs wird gueltig. */
export function nochNichtGebaut(typ: string): NeuTyp {
  return {
    bewerte: () => [],
    pruefe: (_frage, need) => need("typ (" + typ + " ist noch nicht gebaut)", false),
    maximum: () => 0,
    loesung: () => undefined,
    falsch: () => undefined,
  };
}
