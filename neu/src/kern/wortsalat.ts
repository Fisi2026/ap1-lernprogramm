/* ============================================================================
   WORTSALAT (Große Prüfung, Paket B3, 22.12.2026): Fachwoerter ohne Aussage.
   Der Begriffs-Abgleich zaehlt Woerter, keine Gedanken: „Gewichtung Kriterien Punkte Summe …“ traf jeden Kernpunkt
   (gemessen in docs/befunde/pruefung_2026-12/funde/B2.md: 33 von 40). Hier wird nur erkannt, dass KEINE Aussage dasteht;
   die Folge ist „kein Vorschlag“, nie „falsch“ – der Lerner entscheidet weiter selbst.
   Bewusst vorsichtig: Stichworte sind erlaubt (BEWERTUNG.md Regel 7). Satzzeichen, Zeilen, Pfeile oder
   Fuellwoerter gelten als Aufbau, dann greift die Regel nicht.
   ============================================================================ */

/** Unter so vielen Woertern ist eine knappe Antwort moeglich („Mietvertrag, Gebrauch auf Zeit gegen Entgelt“). */
const MIN_WOERTER = 8;
/** Anteil gross geschriebener Woerter (Nomen, Abkuerzungen), ab dem die Reihe keine Aussage mehr traegt. */
const NOMEN_ANTEIL = 0.75;
/** Satzbau im Inneren. Punkt und Doppelpunkt zaehlen nur vor einem Leerzeichen – „802.1X“ und „RAID 5“ sind Fachwoerter. */
const AUFBAU = /[.:](?=\s)|[;!?=()<>→+\n•]|\s[-–]\s/;
const FUELLWORT = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|ist|sind|wird|werden|hat|haben|kann|muss|soll|und|oder|weil|wenn|dass|damit|mit|ohne|für|von|vom|zu|zum|zur|bei|beim|im|in|am|an|auf|aus|nach|vor|durch|über|unter|gegen|pro|je|als|wie|statt|nicht|kein|keine|nur|man|er|sie|es|sich)$/i;

/** Z7 (27.12.2026): Die GANZE Antwort sagt nur, dass man es nicht weiss. „weiß“ und „keine Ahnung“ sind in M06-016 und M02-750 auch
    Begriffe der Punkteliste und bekamen dafuer einen Punkt vorgeschlagen. „Die IT hat keine Ahnung“ bleibt eine Aussage. */
const NICHTSSAGEND = /^(?:(?:ich )?(?:habe? )?(?:leider )?keine ahnung|(?:(?:das )?wei(?:ß|ss) ich|(?:ich )?wei(?:ß|ss))(?: es| das)?(?: leider)? nicht)$/i;
export const istNichtssagend = (antwort: unknown): boolean =>
  typeof antwort === "string" && NICHTSSAGEND.test(antwort.trim().replace(/[.!?…]+$/, "").replace(/\s+/g, " "));

export function istWortsalat(antwort: unknown): boolean {
  if (typeof antwort !== "string") return false;
  const text = antwort.trim().replace(/[.!?]+$/, "");
  if (AUFBAU.test(text)) return false;
  const woerter = text.split(/[\s,/]+/).filter((w) => /\p{L}/u.test(w));
  if (woerter.length < MIN_WOERTER || woerter.some((w) => FUELLWORT.test(w))) return false;
  return woerter.filter((w) => /^\p{Lu}/u.test(w)).length / woerter.length >= NOMEN_ANTEIL;
}
