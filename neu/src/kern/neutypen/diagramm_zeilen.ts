/* T8a: was beim Bearbeiten der Zeilen mit der Antwort passiert – reine Rechnung, damit die Komponente nur zeichnet. */
import type { Eintrag, Kante, Knoten, Modell } from "./diagramm_lesen.ts";

/** Ersetzt die Stelle `i`; `i` = Laenge haengt an (die leere Zeile wird zur echten). */
export const ersetzt = <T>(liste: readonly T[], i: number, x: T): T[] => [...liste.slice(0, i), x, ...liste.slice(i + 1)];

export function neueId(belegt: readonly string[]): string {
  let n = 1;
  while (belegt.includes(`n${n}`)) n++;
  return `n${n}`;
}

/** Leere Zusatzfelder stehen nicht in der Antwort. */
export function nurWennVoll({ kard, name, ...k }: Kante): Kante {
  return { ...k, ...(name && { name }), ...(kard && (kard[0] !== "" || kard[1] !== "") && { kard }) };
}

const eintragLeer = (e: Eintrag): boolean => e.name === "" && e.schluessel !== true;
/** `standard`: die Art einer neuen Zeile. Wer nur die Art umstellt (z. B. auf die namenlose Entscheidung), hat etwas eingetragen. */
const knotenLeer = (k: Knoten, standard?: string): boolean =>
  k.name === "" && (standard === undefined || k.art === standard) && [...(k.attribute ?? []), ...(k.methoden ?? [])].every(eintragLeer);
/** `standard`: die Kantenart einer neuen Zeile – wer zuerst nur die Art umstellt, hat etwas eingetragen (pruefer 16.12.). */
const kanteLeer = (k: Kante, standard?: string): boolean =>
  k.von === "" && k.nach === "" && !k.name && !k.kard && (standard === undefined || k.art === standard);
/** ⛔ Hoechstens EINE Zeile: an ihre Stelle rueckt die leere Zeile der Eingabe, der Fokus bleibt. Zwei wuerden ihn verlieren. */
const ohneLetzte = <T>(liste: readonly T[], leer: (t: T) => boolean): T[] => {
  const t = liste.at(-1);
  return liste.slice(0, t !== undefined && leer(t) && !(liste.length > 1 && leer(liste[liste.length - 2] ?? t)) ? -1 : undefined);
};
export const kuerzeListe = (x: readonly Eintrag[]): Eintrag[] => ohneLetzte(x, eintragLeer);

export const istLeer = (m: Modell, standard?: string, kantenStandard?: string): boolean =>
  m.knoten.every((k) => knotenLeer(k, standard)) && m.kanten.every((k) => kanteLeer(k, kantenStandard));

/** Nach dem Tippen faellt eine geleerte letzte Zeile weg – ausser eine Kante zeigt darauf: wer einen Namen loescht, um ihn
    neu zu tippen, darf seine Verbindungen nicht verlieren. */
export function kuerze(m: Modell, standard?: string, kantenStandard?: string): Modell {
  const kanten = ohneLetzte(m.kanten, (k) => kanteLeer(k, kantenStandard)), benutzt = new Set(kanten.flatMap((k) => [k.von, k.nach]));
  return { kanten, knoten: ohneLetzte(m.knoten, (k) => knotenLeer(k, standard) && !benutzt.has(k.id)) };
}

/** Loescht einen Knoten; seine Kanten bleiben stehen und verlieren nur dieses Ende. */
export function knotenAus(m: Modell, i: number): Modell {
  const id = m.knoten[i]?.id, ende = (x: string) => (x === id ? "" : x);
  return { knoten: m.knoten.filter((_, j) => j !== i), kanten: m.kanten.map((k) => ({ ...k, von: ende(k.von), nach: ende(k.nach) })) };
}
export const kanteAus = (m: Modell, i: number): Modell => ({ ...m, kanten: m.kanten.filter((_, j) => j !== i) });
