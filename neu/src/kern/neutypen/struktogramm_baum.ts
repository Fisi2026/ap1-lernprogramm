/* T6 (PLAN_IHK_TYPEN 4.6): das Struktogramm als Baum. Frage (`soll`, `vorgabe`, `alternativ`) und Antwort (`werte.baum`)
   werden auf EINE Form gebracht: jeder Block hat `art`, `text` und eine Liste von Zweigen (ein Fall ist selbst ein Block).
   ⛔ Importe relativ mit Endung `.ts` (E49). */
import { istObjekt, istText, istZahl } from "../pruefe.ts";

/** Je Art: Anzeigename, Schluessel des Textes in der Frage und die Zweige als [Schluessel, Anzeigename]. */
export interface ArtInfo { titel: string; textFeld: string; zweige: ReadonlyArray<readonly [string, string]> }

export const ARTEN: ReadonlyMap<string, ArtInfo> = new Map<string, ArtInfo>([
  ["anweisung", { titel: "Anweisung", textFeld: "text", zweige: [] }],
  ["wenn", { titel: "Verzweigung (wenn)", textFeld: "bed", zweige: [["ja", "ja"], ["nein", "nein"]] }],
  ["solange", { titel: "Solange-Schleife (kopfgesteuert)", textFeld: "bed", zweige: [["rumpf", "Rumpf"]] }],
  ["wiederhole", { titel: "Wiederhole-bis-Schleife (fußgesteuert)", textFeld: "bed", zweige: [["rumpf", "Rumpf"]] }],
  ["zaehle", { titel: "Zählschleife", textFeld: "bed", zweige: [["rumpf", "Rumpf"]] }],
  ["auswahl", { titel: "Fallauswahl", textFeld: "bed", zweige: [["faelle", "Fälle"]] }],
  ["fall", { titel: "Fall", textFeld: "fall", zweige: [["kinder", "Inhalt"]] }],
]);

export interface Knoten {
  art: string;
  text: string;
  zweige: Knoten[][];
  /** Laufende Nummer in der Eingabe (stabiler Schluessel). */
  k?: number;
  /** Aus der Vorgabe: steht fest. */
  fest?: boolean;
}
export interface SollKnoten extends Knoten {
  zweige: SollKnoten[][];
  id?: string;
  punkte?: number;
}

/** Tiefer schachtelt keine Aufgabe; schuetzt vor kaputten Ablagen. */
const TIEFE = 12;

/** Vergleichsform: Gross/Klein, Leerzeichen und die Schreibweise der Zuweisung sind gleich. */
export const norm = (t: string): string => t.toLowerCase().replace(/\s+/g, "").replace(/:=|←/g, "=");

function sollKnoten(x: unknown, inFaellen: boolean, tiefe: number): SollKnoten | null {
  if (!istObjekt(x) || tiefe > TIEFE) return null;
  const art = inFaellen ? "fall" : x.art;
  if (!istText(art) || (art === "fall") !== inFaellen) return null;
  const info = ARTEN.get(art);
  const text = info ? x[info.textFeld] : undefined;
  if (!info || !istText(text) || text.trim() === "") return null;
  const zweige: SollKnoten[][] = [];
  for (const [feld] of info.zweige) {
    const z = sollListe(x[feld], art === "auswahl", tiefe + 1);
    if (!z) return null;
    zweige.push(z);
  }
  return { art, text, zweige, ...(istText(x.id) ? { id: x.id } : {}), ...(istZahl(x.punkte) ? { punkte: x.punkte } : {}) };
}
function sollListe(x: unknown, inFaellen: boolean, tiefe: number): SollKnoten[] | null {
  if (!Array.isArray(x)) return null;
  const aus: SollKnoten[] = [];
  for (const e of x) {
    const k = sollKnoten(e, inFaellen, tiefe);
    if (!k) return null;
    aus.push(k);
  }
  return aus;
}
/** Ein Baum der Frage (`{ art: "folge", kinder }`); `null`, sobald irgendetwas darin nicht stimmt. */
export function leseSoll(x: unknown): SollKnoten[] | null {
  return istObjekt(x) && x.art === "folge" ? sollListe(x.kinder, false, 0) : null;
}

/** Die Eingabe des Lerners; Unpassendes faellt weg. */
export function leseBaum(x: unknown, inFaellen = false, tiefe = 0): Knoten[] {
  if (!Array.isArray(x) || tiefe > TIEFE) return [];
  return x.flatMap((e: unknown): Knoten[] => {
    if (!istObjekt(e) || !istText(e.art) || !istText(e.text) || (e.art === "fall") !== inFaellen) return [];
    const info = ARTEN.get(e.art);
    if (!info) return [];
    const roh: unknown[] = Array.isArray(e.zweige) ? e.zweige : [];
    const zweige = info.zweige.map((_, i) => leseBaum(roh[i], e.art === "auswahl", tiefe + 1));
    return [{ art: e.art, text: e.text, zweige, ...(istZahl(e.k) ? { k: e.k } : {}), ...(e.fest === true ? { fest: true } : {}) }];
  });
}

/** Alle Bloecke in Lesereihenfolge. */
export function alle<T extends { zweige: T[][] }>(liste: readonly T[]): T[] {
  return liste.flatMap((k) => [k, ...k.zweige.flatMap((z) => alle(z))]);
}
