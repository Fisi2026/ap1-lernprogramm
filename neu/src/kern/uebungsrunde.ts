/* ============================================================================
   KURZE RUNDEN MIT FESTER REIHENFOLGE (UE1, LP2, 22.12.2026)

   Vier Wege stellen Karten fuer eine Runde zusammen, alle OHNE eigene Zieh- oder Buchungsregel:
     * Fehlerdeck nach Thema – die faelligen Karten eines Themas (`faelligeAusDeck`, `deckKandidat`)
     * aehnliche Aufgabe     – eine andere Frage zum selben Wissenspunkt (`daten/laden.ts` `nachPunkt`)
     * Kurzuebung            – eine Folge gewoehnlicher Uebungszuege (`ziehe`), bis das Zeitbudget voll ist
     * Schritt im Lernplan   – ebenso, bis die Zahl erreicht ist (`planRunde`)
   ⛔ Eine Deck-Karte mit Wissenspunkt kommt auch hier nie selbst, sondern als Gegenstueck (Nutzer-Entscheid
      08.12.2026). Deshalb traegt jede Karte `fuer`: gebucht wird mit `bucheMitPunkt(buche, fuer)`.
   ⛔ Diese Datei veraendert keinen Lernstand. Importe relativ mit Endung `.ts` (E49).
   ============================================================================ */
import type { Frage } from "@/daten/typen";
import type { Lernstand } from "./stand";
import type { DeckEintrag, DeckStand } from "./fehlerdeck.ts";
import { uebenPasst } from "./auswahl.ts";
import { istFehlerKarte } from "./fehlerdeck.ts";
import { istGekonnt } from "./gekonnt.ts";
import { themaKey } from "./lernen.ts";
import { metaFuer } from "./pruefung.ts";
import { deckKandidat, faelligeAusDeck, nachDemZiehen, ziehe, type Ziehkontext } from "./ziehen.ts";
import { TAG_MS } from "./tabellen/konfig.ts";
import { pick } from "./zufall.ts";

export interface RundenKarte {
  id: string;
  /** Die Deck-Karte, fuer die `id` als Gegenstueck kommt (`VerbuchOptionen.deckFuer`). */
  fuer?: string;
}

/** Was die Wege brauchen; der Rest von `Ziehkontext` steht hier fest. */
export type RundenKontext = Pick<Ziehkontext, "stand" | "alle" | "nachId" | "nachPunkt" | "heute" | "rng">;

function ziehkontext(k: RundenKontext): Ziehkontext {
  return { ...k, letzteThemen: [], serie: [], punktDeck: true };
}

/* ---------------------------------------------------------------- Fehlerdeck nach Thema */

export interface DeckThema {
  /** `<modul>|<thema>` */
  key: string;
  modul: string;
  thema: string;
  faellig: DeckEintrag[];
  spaeter: DeckEintrag[];
}

/** Die Listen „faellig“ und „spaeter“ des Decks nach Thema; das Thema mit den meisten faelligen Karten zuerst. */
export function deckNachThema(d: Pick<DeckStand, "faellig" | "spaeter">): DeckThema[] {
  const m = new Map<string, DeckThema>();
  const sammle = (liste: readonly DeckEintrag[], teil: "faellig" | "spaeter") => {
    for (const e of liste) {
      if (!e.frage) continue;
      const { modul, thema } = e.frage;
      const key = themaKey(modul, thema);
      let t = m.get(key);
      if (!t) m.set(key, (t = { key, modul, thema, faellig: [], spaeter: [] }));
      t[teil].push(e);
    }
  };
  sammle(d.faellig, "faellig");
  sammle(d.spaeter, "spaeter");
  return [...m.values()].sort((a, b) =>
    b.faellig.length - a.faellig.length || b.spaeter.length - a.spaeter.length || a.key.localeCompare(b.key, "de"));
}

/** Die Runde zu einem Thema (`key` `null` = alle Themen, hoechstens `hoechstens` Karten): je faelliger Karte das, was auch Üben dafuer zoege, jede Frage hoechstens einmal.
    Eine Karte, die schon dran war (selbst oder ueber ihr Gegenstueck), kommt in derselben Runde nicht noch einmal.
    Kann kuerzer sein als die Zahl der faelligen Karten: ohne freies Gegenstueck wartet eine Karte. */
export function themenRunde(k: RundenKontext, key: string | null, hoechstens = Infinity): RundenKarte[] {
  const zk = ziehkontext(k);
  const imTeil = (f: Frage) => uebenPasst(k.stand, f);
  const runde: RundenKarte[] = [];
  const belegt = new Set<string>();
  for (const karte of faelligeAusDeck(zk, imTeil)) {
    if (runde.length >= hoechstens) break;
    const f = k.nachId(karte);
    if (!f || belegt.has(karte) || (key !== null && themaKey(f.modul, f.thema) !== key)) continue;
    const id = deckKandidat(zk, (x) => imTeil(x) && !belegt.has(x.id), karte, k.rng);
    if (id === null || belegt.has(id)) continue;
    belegt.add(id).add(karte);
    runde.push(id === karte ? { id } : { id, fuer: karte });
  }
  return runde;
}

/* ---------------------------------------------------------------- aehnliche Aufgabe */

/** Eine andere Frage zum selben Wissenspunkt, oder `null`: im Pruefungsteil, nicht „Kann ich schon“, nicht unter
    den letzten zehn und nicht selbst als Fehler-Karte im Deck (die kommt nie als Original). Erst Fragen, die den Punkt im Kern treffen, darunter die mit der naechsten Schwierigkeit. */
export function aehnlicheAufgabe(k: RundenKontext, f: Frage): string | null {
  const punkt = f.wissenspunkt?.id;
  if (!punkt || !k.nachPunkt) return null;
  const letzte10 = k.stand.lastShown.slice(-10);
  const imDeck = (id: string) => { const e = k.stand.fehlerDeck[id]; return !!e && istFehlerKarte(e); };
  const moeglich = k.nachPunkt(punkt).filter((x) =>
    x.id !== f.id && uebenPasst(k.stand, x) && !istGekonnt(k.stand, x.id) && !letzte10.includes(x.id) &&
    !imDeck(x.id));
  const abstand = (x: Frage) =>
    (x.wissenspunkt?.naehe === "kern" ? 0 : 10) + Math.abs(x.schwierigkeit - f.schwierigkeit);
  const bester = Math.min(...moeglich.map(abstand));
  return pick(moeglich.filter((x) => abstand(x) === bester), k.rng)?.id ?? null;
}

/* ---------------------------------------------------------------- Kurzuebung */

/** Fuenf Minuten, gerechnet mit den Richtwerten je Fragetyp (`metaFuer`). */
export const KURZUEBUNG_SEK = 300;
/** Laengere Aufgaben (Netzplan, Diagramm, Tabellen) wuerden die Runde allein fuellen. */
export const KURZUEBUNG_HOECHSTENS_SEK = 120;
/** So viele Zuege hintereinander duerfen nicht passen, bevor die Runde schliesst. */
const FEHLZUEGE = 40;

export interface Kurzuebung { karten: RundenKarte[]; sek: number }

/** Eine Folge gewoehnlicher Uebungszuege, jede Frage hoechstens einmal, bis `passt` nichts mehr zulaesst.
    Gezogen wird auf einer Kopie des Stands, damit Deck-Quote, Gewichte und Themenwechsel wie beim Üben gelten.
    `im` = was der Weg ueberhaupt stellen darf, `passt` = was jetzt noch in die Runde passt, `nimm` meldet jede genommene Frage. */
function zieheFolge(
  k: RundenKontext, auswahl: Pick<Lernstand, "gebiete" | "themen">,
  im: (f: Frage) => boolean, passt: (f: Frage) => boolean, nimm: (f: Frage) => void,
): RundenKarte[] {
  let stand: Lernstand = { ...k.stand, ...auswahl, wirtschaftNur: false };
  const karten: RundenKarte[] = [];
  const belegt = new Set<string>();
  const themen: string[] = [];
  /* Gebucht wird erst beim Ueben. Ohne das hier bliebe dieselbe Karte die aelteste faellige und kaeme zweimal. */
  const erledigt = (id: string) => {
    belegt.add(id);
    const e = stand.fehlerDeck[id];
    if (e) e.due = k.heute + TAG_MS;
  };
  let daneben = 0;
  while (daneben < FEHLZUEGE) {
    const offen = k.alle.filter((f) => !belegt.has(f.id) && im(f) && passt(f));
    if (!offen.length) break;
    const zk: Ziehkontext = { ...ziehkontext({ ...k, stand, alle: offen }), letzteThemen: themen.slice(-2) };
    const zug = ziehe(zk, im);
    const f = zug.id === null ? undefined : k.nachId(zug.id);
    stand = nachDemZiehen(stand, zug, f);
    if (!f || belegt.has(f.id) || !passt(f)) { daneben++; continue; }
    daneben = 0;
    erledigt(f.id);
    if (zug.fuer) erledigt(zug.fuer);
    themen.push(f.thema);
    nimm(f);
    karten.push(zug.fuer ? { id: f.id, fuer: zug.fuer } : { id: f.id });
  }
  return karten;
}

/** Stellt eine Kurzuebung aus dem ganzen Pruefungsteil zusammen (ohne die Themenauswahl von Üben, wie die Tagesserie). */
export function baueKurzuebung(k: RundenKontext, budget: number = KURZUEBUNG_SEK): Kurzuebung {
  let sek = 0;
  const passtZeit = (f: Frage) => metaFuer(f).sek <= Math.min(KURZUEBUNG_HOECHSTENS_SEK, budget - sek);
  const karten = zieheFolge(k, { gebiete: [], themen: [] }, (f) => uebenPasst(k.stand, f), passtZeit,
    (f) => { sek += metaFuer(f).sek; });
  return { karten, sek };
}

/* ---------------------------------------------------------------- Schritt im Lernplan */

/** `n` Fragen aus einem Thema (`key`) oder quer durch den Pruefungsteil (`null`). Weniger, wenn es nicht mehr gibt. */
export function planRunde(k: RundenKontext, key: string | null, n: number): RundenKarte[] {
  let frei = n;
  return zieheFolge(k, { gebiete: [], themen: key === null ? [] : [key] },
    (f) => uebenPasst(k.stand, f) && (key === null || themaKey(f.modul, f.thema) === key),
    () => frei > 0, () => { frei--; });
}
