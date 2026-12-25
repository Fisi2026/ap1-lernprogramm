/* T6: DER BAUMVERGLEICH. Je Geschwisterliste die beste reihenfolgetreue Zuordnung Soll ↔ Lerner (gleiche Art), darunter
   ebenso je Zweig. Wer keinen Platz findet, ist falsch – samt allem darunter. Ausnahme (BR3, 22.12.2026): Ist nur die
   Schleifenart verwechselt, zaehlt der Inhalt weiter (Folgefehler); die Schleife selbst bleibt ohne Platz und damit falsch.
   ⛔ Importe relativ mit Endung `.ts` (E49). */
import { norm, type Knoten, type SollKnoten } from "./struktogramm_baum.ts";

type Paar = readonly [SollKnoten, Knoten];
interface Zuordnung { wert: number; paare: Paar[] }
const LEER: Zuordnung = { wert: 0, paare: [] };

/** Nur richtiger Text bringt Gewicht; freier Text (bestaetigbar) entscheidet Gleichstaende gegen falschen Baustein. */
function textWert(s: SollKnoten, l: Knoten, bausteine: ReadonlySet<string>): number {
  if (norm(s.text) === norm(l.text)) return 1;
  return bausteine.has(norm(l.text)) || norm(l.text) === "" ? 0 : 0.5;
}
function paar(s: SollKnoten, l: Knoten, bausteine: ReadonlySet<string>): Zuordnung {
  const t = textWert(s, l, bausteine);
  /* Die kleinen Zuschlaege entscheiden nur Gleichstaende: richtiger Text ohne Punkte, sonst lieber ein Block mit Punkten. */
  let wert = (t === 1 ? (s.punkte ?? 0) : 0) + t * 0.001 + (s.punkte ?? 0) * 0.0001 + 0.01;
  const paare: Paar[] = [[s, l]];
  s.zweige.forEach((z, i) => {
    const unten = ordne(z, l.zweige[i] ?? [], bausteine);
    wert += unten.wert;
    paare.push(...unten.paare);
  });
  return { wert, paare };
}

const SCHLEIFEN: ReadonlySet<string> = new Set(["solange", "wiederhole", "zaehle"]);
const artVerwechselt = (s: SollKnoten, l: Knoten): boolean => s.art !== l.art && SCHLEIFEN.has(s.art) && SCHLEIFEN.has(l.art);

export function ordne(soll: readonly SollKnoten[], ist: readonly Knoten[], bausteine: ReadonlySet<string>): Zuordnung {
  /* `zeile[j]`: das Beste fuer die restlichen Soll-Bloecke gegen `ist` ab Stelle j; von hinten aufgebaut. */
  let zeile: Zuordnung[] = Array.from({ length: ist.length + 1 }, () => LEER);
  for (const s of soll.toReversed()) {
    const neu: Zuordnung[] = Array.from({ length: ist.length + 1 }, () => LEER);
    for (let j = ist.length - 1; j >= 0; j--) {
      const l = ist[j];
      let best = beste(zeile[j] ?? LEER, neu[j + 1] ?? LEER);
      if (l && (l.art === s.art || artVerwechselt(s, l))) {
        const hier = l.art === s.art ? paar(s, l, bausteine) : ordne(s.zweige[0] ?? [], l.zweige[0] ?? [], bausteine), rest = zeile[j + 1] ?? LEER;
        best = beste({ wert: hier.wert + rest.wert, paare: [...hier.paare, ...rest.paare] }, best);
      }
      neu[j] = best;
    }
    zeile = neu;
  }
  return zeile[0] ?? LEER;
}
const beste = (a: Zuordnung, b: Zuordnung): Zuordnung => (a.wert >= b.wert ? a : b);

