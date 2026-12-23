/* ============================================================================
   ABKUERZUNGEN TRAINIEREN (UE1, 22.12.2026)

   Quelle ist das Lexikon `tabellen/abkuerzungen.ts`, es gibt keine zweite Liste. Zwei Aufgaben je Kuerzel:
     * `lang`      – Kuerzel gezeigt, Langform tippen (die Auswahl verriete sie ueber die Anfangsbuchstaben)
     * `bedeutung` – Erklaerung gezeigt, Kuerzel aus vier waehlen
   ⛔ Eine getippte Langform wird nie als „falsch“ gewertet: „MFA = Multi-Faktor-Authentifizierung“ steht so nicht im
      Lexikon und stimmt trotzdem. Was nicht passt, heisst `unklar`, dann urteilt der Lerner neben der Loesung.
   Gebucht wird wie auf dem Generator-Schirm: eigene Zeile `ABK:<kuerzel>` und der Tageszaehler, kein Modul, kein
   Fehler-Deck. Das Feld `statistik` nimmt die Zeile ohne neue Fassung des Lernstands auf.
   Das Tor (`abkuerzungenFrei`, glossar.ts) gilt auch hier; es prueft der Schirm wie im Glossar.
   ============================================================================ */
import type { Abkuerzung } from "./glossar.ts";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import { dayKey } from "./lernen.ts";
import { pickGewichtet, shuffle, type Zufall } from "./zufall.ts";

export const ABK_RUNDE = 10;
const OPTIONEN = 4;

/** Kuerzel, deren Erklaerungen aufeinander passen: nie zusammen in einer Auswahl.
    Gegengelesen am 22.12.2026 (funde/UE1.md); ein neuer Lexikon-Eintrag gehoert mitgeprueft. */
export const VERWANDT: ReadonlyArray<readonly string[]> = [
  ["ER", "ERM"], ["IDS", "IPS", "HIDS", "NIDS", "NGFW", "WAF"], ["NAT", "PAT"], ["MFA", "2FA"], ["DHCP", "DHCPv6", "DORA", "SLAAC"],
  ["IP", "IPv4", "IPv6"], ["QM", "QS", "QMS"], ["ISO", "IEC", "DIN", "EN", "IEEE"], ["TLS", "SSL", "HTTPS", "SSH", "FTPS", "SFTP"],
  ["FTP", "FTPS", "SFTP"], ["HTTP", "HTTPS"], ["WPA2", "WPA3"], ["LAN", "WLAN", "PAN"], ["WAN", "MAN", "GAN"],
  ["VM", "VDI", "DaaS"], ["RAM", "VRAM", "DIMM"], ["ACL", "DAC", "RBAC", "ABAC"], ["KVP", "PDCA"], ["BIOS", "UEFI", "POST"],
  ["KPI", "ROI"], ["IDE", "SDK"], ["RADIUS", "AD"], ["SaaS", "PaaS", "IaaS", "DaaS", "AWS"], ["IMAP", "POP3"],
  ["SSH", "RDP"], ["IHK", "HwK"], ["AGB", "EULA", "GPL"], ["VM", "JVM"], ["UML", "PAP"], ["PKI", "CA"], ["SSD", "NVMe"], ["DHCP", "APIPA", "SLAAC"],
];

const teile = (s: string) => s.split(/[^\p{L}\p{N}]+/u);
/** Steht `kurz` als eigenes Wort in `text`, auch mit Nummer dahinter („AP1“)? */
function nennt(text: string, kurz: string): boolean {
  const w = teile(text.toLowerCase());
  return teile(kurz.toLowerCase()).every((t) => w.some((x) => x.startsWith(t) && /^\d*$/.test(x.slice(t.length))));
}
function verwandt(a: string, b: string): boolean {
  return VERWANDT.some((g) => g.includes(a) && g.includes(b));
}

export type AbkAufgabe =
  | { art: "lang"; eintrag: Abkuerzung }
  | { art: "bedeutung"; eintrag: Abkuerzung; optionen: string[] };

/** Die Auswahl zu einer Erklaerung, oder `null`, wenn die Erklaerung das Kuerzel selbst nennt oder zu wenige
    eindeutige falsche Antworten da sind. Falsche Antworten kommen aus derselben Kategorie. */
export function auswahlZu(liste: readonly Abkuerzung[], a: Abkuerzung, rng?: Zufall): string[] | null {
  if (nennt(a.def, a.kurz)) return null;
  const falsch = liste.filter((b) =>
    b.kurz !== a.kurz && b.kat === a.kat && !verwandt(a.kurz, b.kurz) && !nennt(a.def, b.kurz));
  if (falsch.length < OPTIONEN - 1) return null;
  return shuffle([a.kurz, ...shuffle(falsch, rng).slice(0, OPTIONEN - 1).map((b) => b.kurz)], rng);
}

const zeile = (kurz: string) => "ABK:" + kurz;

/** Neu 3, danach nach geglaetteter Trefferquote: oft falsch kommt bis zu dreimal so oft wie sicher gekonnt. */
export function abkGewicht(stand: Pick<Lernstand, "statistik">, kurz: string): number {
  const e = stand.statistik[zeile(kurz)];
  if (!e || !e.gesamt) return 3;
  return 1 + 3 * (1 - (e.richtig + 1) / (e.gesamt + 2));
}

/** Eine Runde ohne doppelte Kuerzel, abwechselnd Langform und Bedeutung. */
export function abkRunde(
  stand: Pick<Lernstand, "statistik">, liste: readonly Abkuerzung[], rng?: Zufall, laenge = ABK_RUNDE,
): AbkAufgabe[] {
  const rest = [...liste];
  const runde: AbkAufgabe[] = [];
  while (runde.length < laenge) {
    const eintrag = pickGewichtet(rest, (a) => abkGewicht(stand, a.kurz), rng);
    if (!eintrag) break;
    rest.splice(rest.indexOf(eintrag), 1);
    const optionen = runde.length % 2 === 1 ? auswahlZu(liste, eintrag, rng) : null;
    runde.push(optionen ? { art: "bedeutung", eintrag, optionen } : { art: "lang", eintrag });
  }
  return runde;
}

/* ---------------------------------------------------------------- die getippte Langform */

/** Klein, Umlaute ausgeschrieben, ohne Satzzeichen – in Woerter zerlegt. */
function woerter(s: string): string[] {
  const t = s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  return teile(t).filter(Boolean);
}

/** Die gueltigen Schreibweisen: je Bedeutung („ · “) mit und ohne Klammer, dazu der Inhalt der Klammer. */
function langformen(lang: string): string[][] {
  return lang.split(" · ").flatMap((t) => {
    const klammer = /\(([^)]*)\)/.exec(t);
    if (!klammer) return [t];
    /* CR2: „(haftungsbeschränkt)“ ist nur ein Zusatz, keine eigene Langform. */
    const ohne = t.replace(/\([^)]*\)/, "");
    return /^[a-zäöüß]+$/.test(klammer[1]!) ? [t, ohne] : [t, ohne, klammer[1]!];
  }).map(woerter);
}

/** Wie viele Zeichen man aendern muss (Levenshtein). */
function abstand(a: string, b: string): number {
  let vor = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const neu = [i];
    for (let j = 1; j <= b.length; j++) {
      neu.push(Math.min(vor[j]! + 1, neu[j - 1]! + 1, vor[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1)));
    }
    vor = neu;
  }
  return vor[b.length]!;
}

/** Tippfehler erlaubt: ab 5 Zeichen einer, ab 10 zwei. Der erste Buchstabe muss stimmen (Gibibyte, Kibibyte). */
function wortPasst(getippt: string, soll: string): boolean {
  if (getippt === soll) return true;
  if (getippt[0] !== soll[0] || soll.length < 5) return false;
  return abstand(getippt, soll) <= (soll.length < 10 ? 1 : 2);
}

export type AbkUrteil = "leer" | "richtig" | "unklar";

export function pruefeLangform(a: Pick<Abkuerzung, "lang">, eingabe: string): AbkUrteil {
  const ist = woerter(eingabe);
  if (!ist.length) return "leer";
  const passt = langformen(a.lang).some((soll) =>
    soll.join("") === ist.join("") ||
    (soll.length === ist.length && soll.every((w, i) => wortPasst(ist[i]!, w))));
  return passt ? "richtig" : "unklar";
}

export function bucheAbk(stand: Lernstand, kurz: string, richtig: boolean, jetzt: number = Date.now()): Lernstand {
  const s = jsonKopie(stand);
  const e = (s.statistik[zeile(kurz)] ??= { richtig: 0, gesamt: 0 });
  e.gesamt++;
  if (richtig) e.richtig++;
  const tag = dayKey(jetzt);
  s.dailyCounts[tag] = (s.dailyCounts[tag] ?? 0) + 1;
  return s;
}
