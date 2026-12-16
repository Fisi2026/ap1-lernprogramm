/* T6: die Handgriffe der Eingabe auf dem Baum – ohne React. Listen und Bloecke werden ueber ihre Identitaet gefunden,
   jeder Griff liefert einen neuen Baum. ⛔ Importe relativ mit Endung `.ts` (E49). */
import { alle, ARTEN, leseSoll, type Knoten } from "./struktogramm_baum.ts";

/** Eine Stelle, in die Bloecke gehoeren: die oberste Ebene oder ein Zweig eines Blocks. */
export interface Behaelter { name: string; schluessel: string; liste: readonly Knoten[]; faelle: boolean; in?: Knoten }

/** Name eines Blocks im Zweig: „2“, „2.1“, bei mehreren Zweigen „3-ja.1“. */
export function vorsatz(nummer: string, art: string, zweig: number): string {
  const info = ARTEN.get(art);
  return info && info.zweige.length > 1 ? `${nummer}-${info.zweige[zweig]?.[1] ?? ""}.` : `${nummer}.`;
}

/** Die Blocknummern eines Baums, in Lesereihenfolge. */
export function nummern<T extends { art: string; zweige: T[][] }>(liste: readonly T[], vor = ""): Map<T, string> {
  return new Map(liste.flatMap((k, i): Array<[T, string]> => {
    const nummer = vor + (i + 1);
    return [[k, nummer], ...k.zweige.flatMap((z, j) => [...nummern(z, vorsatz(nummer, k.art, j))])];
  }));
}

export function behaelter(baum: readonly Knoten[]): Behaelter[] {
  const zweige = [...nummern(baum)].flatMap(([k, nummer]) => k.zweige.map((liste, j): Behaelter =>
    ({ name: `Block ${nummer}: ${ARTEN.get(k.art)?.zweige[j]?.[1] ?? ""}`, schluessel: `${k.k}:${j}`, liste, faelle: k.art === "auswahl", in: k })));
  return [{ name: "Oberste Ebene", schluessel: "", liste: baum, faelle: false }, ...zweige];
}

/** Baut den Baum von unten neu; `je` bekommt die alte und die schon umgebaute Liste. */
function umbau(liste: readonly Knoten[], je: (alt: readonly Knoten[], neu: Knoten[]) => Knoten[]): Knoten[] {
  return je(liste, liste.map((k) => ({ ...k, zweige: k.zweige.map((z) => umbau(z, je)) })));
}
const stelle = (liste: readonly Knoten[], k: Knoten) => liste.indexOf(k);

const hoechste = (baum: readonly Knoten[]): number => Math.max(0, ...alle(baum).map((x) => x.k ?? 0));

/** Gibt jedem Block ohne laufende Nummer eine (Antworten aus der Musterloesung haben keine). */
export function mitNummer(baum: readonly Knoten[]): Knoten[] {
  let k = hoechste(baum);
  const je = (x: Knoten): Knoten => ({ ...x, k: x.k ?? ++k, zweige: x.zweige.map((z) => z.map(je)) });
  return baum.map(je);
}

export function neuerBlock(baum: readonly Knoten[], art: string): Knoten {
  const k = hoechste(baum) + 1;
  return { art, text: "", k, zweige: (ARTEN.get(art)?.zweige ?? []).map(() => []) };
}

export function einfuegen(baum: readonly Knoten[], ziel: readonly Knoten[], k: Knoten): Knoten[] {
  return umbau(baum, (alt, neu) => (alt === ziel ? [...neu, k] : neu));
}
export function entfernen(baum: readonly Knoten[], k: Knoten): Knoten[] {
  return umbau(baum, (alt, neu) => neu.filter((_, i) => i !== stelle(alt, k)));
}
/** Ans Ende einer anderen Liste; `ziel` darf nicht in `k` selbst liegen. */
export function versetzen(baum: readonly Knoten[], k: Knoten, ziel: readonly Knoten[]): Knoten[] {
  return umbau(baum, (alt, neu) => {
    const ohne = neu.filter((_, i) => i !== stelle(alt, k));
    return alt === ziel ? [...ohne, k] : ohne;
  });
}
/** Unter den Geschwistern eins hoch (-1) oder runter (+1). */
export function schieben(baum: readonly Knoten[], k: Knoten, um: -1 | 1): Knoten[] {
  return umbau(baum, (alt, neu) => {
    const i = stelle(alt, k), j = i + um, a = neu[i], b = neu[j];
    return i < 0 || !a || !b ? neu : neu.map((x, n) => (n === i ? b : n === j ? a : x));
  });
}
export function setzeText(baum: readonly Knoten[], k: Knoten, text: string): Knoten[] {
  return umbau(baum, (alt, neu) => neu.map((x, i) => (i === stelle(alt, k) ? { ...x, text } : x)));
}

/** Wohin `k` darf: nicht in sich selbst, Faelle nur zu Faellen, nicht dorthin, wo er schon steht. */
export function ziele(baum: readonly Knoten[], k: Knoten): Behaelter[] {
  const innen = new Set(alle([k]).map((x) => x.k));
  return behaelter(baum).filter((b) => b.faelle === (k.art === "fall") && !b.liste.includes(k) && !(b.in && innen.has(b.in.k)));
}

/** Der Anfangsstand: die Vorgabe der Frage, fest und durchnummeriert. */
export function startBaum(vorgabe: unknown): Knoten[] {
  let k = 0;
  const fest = (x: Knoten): Knoten => ({ art: x.art, text: x.text, k: ++k, fest: true, zweige: x.zweige.map((z) => z.map(fest)) });
  return (leseSoll(vorgabe) ?? []).map(fest);
}
