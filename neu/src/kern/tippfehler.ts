/* ============================================================================
   TIPPFEHLER (Große Prüfung, Paket Z480, 23.12.2026): Was ist ein Schreibfehler, was ein anderes Wort?
   Nutzer-Auftrag: „Ein kleiner Tippfehler soll keine Punkte kosten, aber nie darf dadurch etwas Falsches zählen.“
   Verziehen wird GENAU EIN Fehler je Wort: Buchstabendreher, ein Buchstabe zu viel, zu wenig oder falsch.
   Nie verziehen: Ziffern, Woerter unter 5 Buchstaben, ein Wechsel der Vorsilbe („Anmeldung“/„Abmeldung“) und jedes
   Wort aus `VERWECHSLUNG` – echte deutsche Woerter und Fachwoerter, die einem Loesungswort so nahe stehen.
   Befehle (`konsole`, `code`) laufen nie hier durch: ein Tippfehler im Befehl laeuft auch in echt nicht.
   ============================================================================ */
import { VERWECHSLUNG } from "./verwechslung.ts";

/** Schalter fuer die Gleichheitstests gegen das Original, das diese Regeln nicht kennt; in der App immer an. */
export const schreibregel = { an: true };
/** @public – nur Gleichheitstests und Messungen rufen ihn (knip). */
export function schalteSchreibregel(an: boolean): boolean { const vorher = schreibregel.an; schreibregel.an = an; return vorher; }

/** Ab dieser Laenge zaehlt auch ein falscher Buchstabe; bei 5 Buchstaben nur Dreher, fehlend und doppelt. */
const LANG = 6;
/** Ab dieser Laenge darf das Wort mit Fehler auch Teil einer Zusammensetzung sein. */
const TEILWORT = 8;
/** Vorsilben, deren Wechsel den Sinn dreht. „aufwendig“/„aufwaendig“ bleibt ein Tippfehler (gleiche Vorsilbe). */
const VORSILBE = /^(?:auf|aus|ab|an|ein|ver|vor|zer|er|be|ge|ent|un|um|zu|in|im|ex|de|re|up|down|ueber|unter|hin|her|haupt|mikro|makro|intra|inter|intern|extern)/;

/** Zahl der gleichen Buchstaben am Wortanfang. */
function gleichVorn(a: string, b: string): number {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return i;
}

/** Zwei Nachbarbuchstaben vertauscht, sonst gleich („Verschlsüselung“). */
export function istDreher(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const i = gleichVorn(a, b);
  return i < a.length - 1 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

/** `kurz` ist `lang` ohne genau einen Buchstaben. */
function fehltEiner(kurz: string, lang: string): boolean {
  if (kurz.length + 1 !== lang.length) return false;
  const i = gleichVorn(kurz, lang);
  return kurz.slice(i) === lang.slice(i + 1);
}

/** Umlaute stehen hier als zwei Buchstaben: „Gebhüren“ ist auch nur EIN Dreher, „Gebhren“ auch nur EIN fehlender Buchstabe. */
function umlautFehler(soll: string, ist: string): boolean {
  return [...soll.matchAll(/[aou]e/g)].some(({ index: i, 0: u }) => {
    const vor = soll.slice(0, i), nach = soll.slice(i + 2);
    return ist === vor + nach || (nach !== "" && ist === vor + nach[0] + u + nach.slice(1)) ||
      (vor !== "" && ist === vor.slice(0, -1) + u + vor.slice(-1) + nach);
  });
}

function einFalscher(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const i = gleichVorn(a, b);
  return i < a.length && a.slice(i + 1) === b.slice(i + 1);
}

/** Beide beginnen mit einer Vorsilbe, aber mit verschiedenen, oder eine kommt hinzu oder faellt weg. */
function andereVorsilbe(soll: string, ist: string): boolean {
  const s = VORSILBE.exec(soll)?.[0] ?? "", i = VORSILBE.exec(ist)?.[0] ?? "";
  return s !== i && (soll.slice(s.length) === ist.slice(i.length) || (s !== "" && i !== ""));
}

/** „nicht“ und „nichts“, „keiner“ und „einer“ sind nie dasselbe. */
const NIE = /^(?:nichts?|kein(?:e[nmrs]?)?|eine[nmrs]?|ohne)$/;

/* Der Wortstamm („rout“, „serv“, „http“) und die Teilwortsuche („symmetrisch“ in „asymmetrisch“) treffen auch andere Fachwoerter.
   Nur diese belegten Paare sperren: eine allgemein engere Stammregel kostete 14 von 672 richtigen Antworten Punkte (gemessen, Z480). */
const ANDERES: ReadonlyArray<readonly [begriff: RegExp, wort: RegExp]> = [
  [/^router[ns]?$/, /^rout(?!er)/], [/^routen?$/, /^router/], [/^server[ns]?$/, /^servic/], [/^(?:http|smtp|imap|ldap)s$/, /^(?:http|smtp|imap|ldap)$/],
  [/^symmetrisch/, /^asymmetrisch/], [/^asymmetrisch/, /^symmetrisch/], [/^synchron/, /^asynchron/],
  [/^falsch(?:e[nmrs]?)?$/, /^falschlieferung/],   // Z490: das Wort aus der Frage ist keine Antwort
  [/^rechten?$/, /^rech(?!t)/], [/^rechner[ns]?$/, /^rech(?!ner)/],
];
export const istAnderesFachwort = (begriff: string, wort: string): boolean => ANDERES.some(([b, w]) => b.test(begriff) && w.test(wort));

/** Schnelle Absage vor jedem genauen Vergleich (rund 99 % der Paare): Hinter der ersten Abweichung muessen die Buchstaben, um hoechstens
    zwei Stellen verschoben, weitergehen. Ohne sie dauerte eine lange Antwort zehnmal so lange (gemessen, Z480). */
function kannNahSein(soll: string, ist: string): boolean {
  let p = 0;
  while (p < soll.length && soll[p] === ist[p]) p++;
  for (let k = p + 3; k < Math.min(p + 6, soll.length); k++) {
    const c = soll[k];
    if (c !== ist[k] && c !== ist[k - 1] && c !== ist[k + 1] && c !== ist[k - 2]) return false;
  }
  return true;
}

/** Nur der Buchstabenvergleich; beide Woerter normalisiert (`normFreitext`). */
function nah(soll: string, ist: string): boolean {
  if (soll.length < LANG - 1 || Math.abs(soll.length - ist.length) > 2 || !kannNahSein(soll, ist) || /[0-9]/.test(soll + ist) || NIE.test(soll) || NIE.test(ist) || istAnderesFachwort(soll, ist)) return false;
  return (istDreher(soll, ist) || umlautFehler(soll, ist) || fehltEiner(ist, soll) || fehltEiner(soll, ist) || (soll.length >= LANG && einFalscher(soll, ist))) && !andereVorsilbe(soll, ist);
}

/** Ist `ist` das Wort `soll` mit genau einem Schreibfehler? */
export function istTippfehler(soll: string, ist: string): boolean {
  return nah(soll, ist) && !VERWECHSLUNG.has(ist);
}

/** Wie `istTippfehler`, dazu Beugung („küntfigen“) und der ANFANG einer Zusammensetzung („Verschlsüselungsverfahren“). Am Wortende bewusst nicht:
    dort traefen „inkompetent“ (kompetenz), „Serverschlüssel“ (verschlüsselt) und „Simulation“ (Emulation) – Gegenpruefung Z480. */
export function enthaeltTippfehler(soll: string, wort: string): boolean {
  if (wort.length < LANG - 2 || soll.length - wort.length > 2 || !kannNahSein(soll, wort) || wort.includes(soll) || VERWECHSLUNG.has(wort) || istAnderesFachwort(soll, wort)) return false;
  if (nah(soll, wort)) return true;
  const mehr = wort.length - soll.length;
  if (soll.length < LANG || mehr < 0 || (mehr > 3 && soll.length < TEILWORT)) return false;
  return [soll.length, soll.length - 1, soll.length + 1, soll.length - 2]
    .some((n) => n < wort.length && nah(soll, wort.slice(0, n)) && !VERWECHSLUNG.has(wort.slice(0, n)));
}

/** Verneinungen mit Schreibfehler: sonst faellt „nciht verschlüsselt“ durch die Verneinungsregel und zaehlt als richtig. */
const VERNEINUNGEN = ["nicht", "kein", "keine", "keinen", "keinem", "keiner", "keines", "ohne"];
/** Echte Woerter, die einer Verneinung nur aehneln (und die Verneinungen selbst, die kennt `freitext.ts`). */
const KEINE_VERNEINUNG = new Set([...VERNEINUNGEN, ...("nichts sicht licht dicht gicht richt nacht recht nicht ein eine einen einem einer eines klein kleine kleinen kleinem kleiner kleines " +
  "fein feine feinen feinem feiner feines rein reine reinen reinem reiner reines dein deine deinen deinem deiner deines sein seine seinen seinem seiner seines " +
  "mein meine meinen meinem meiner meines wein beine beinen steine keim keime keimen keile keilen lohne wohne ohren hohe bohne bohrne kenne kennen keins leinen peinen kern kerne kernen kerns").split(" ")]);
export const istVerneinungstippfehler = (wort: string): boolean =>
  !KEINE_VERNEINUNG.has(wort) && VERNEINUNGEN.some((v) => istDreher(v, wort) || fehltEiner(wort, v) || fehltEiner(v, wort) || einFalscher(v, wort));

/** Getippte Luecke: dieselben Woerter in derselben Reihenfolge, je Wort hoechstens ein Schreibfehler. Mit Ziffern nie. */
export function lueckeMitTippfehler(soll: string, ist: string): boolean {
  const woerter = (t: string): string[] => t.replace(/[^a-z0-9]+/g, " ").trim().split(" ");
  const s = woerter(soll), i = woerter(ist);
  /* EA1: Aus „*“ wird nichts – dann gaelte jedes Feld ohne Buchstaben als richtig, auch das leere. */
  return s[0] !== "" && s.length === i.length && !/[0-9]/.test(soll + ist) && s.every((w, k) => w === i[k] || istTippfehler(w, i[k] ?? ""));
}
/** „die Artvollmacht“ = „Artvollmacht“ (Z421). */
export const ohneArtikel = (t: string): string => t.replace(/^(?:der|die|das|den|dem|ein|eine|einen|einem|einer) (?=\S)/, "");
