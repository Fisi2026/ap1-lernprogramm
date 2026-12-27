/* ============================================================================
   N37 U5 (E60, 27.09.2026): DER ABLAUF DES UEBEN-SCHIRMS ALS ZUSTANDSMASCHINE

   Bis U5 hielt `schirme/Ueben.tsx` den Ablauf in acht `useState` und einem Ref, und jede Regel
   (was ist "live", wann darf man zurueck, was verbraucht eine Serie) stand mitten im Zeichnen.
   Getestet werden konnte sie nur ueber jsdom und Klicks.
   Jetzt: EIN reiner Reducer (`uebenSchritt`) und eine reine Ziehung (`zieheFuerUeben`) – DOM-frei
   getestet in `uebenablauf.test.ts`. Der Schirm zeichnet nur noch und reicht Ereignisse durch.

   ⛔ WORTGLEICH UEBERNOMMEN, NICHT VERBESSERT: jede Zeile hier entspricht einer Zeile der alten
      Fassung (Kommentare mit ⛔ stehen weiter im Schirm, wo der Fehler sichtbar wurde). Der
      Schnappschuss-Test (`huelle/schnappschuss.jsdom.test.tsx`) haelt die Oberflaeche fest.
   ⚠️ Seiteneffekte (Lernstand buchen, Zufall wuerfeln, Pool nachschlagen) bleiben AUSSERHALB des
      Reducers: ein Reducer darf von React zweimal gerufen werden (dieselbe Lehre wie 14.09.2026
      im Schirm: "Ein State-Updater ist kein Ort fuer Seiteneffekte").
   ============================================================================ */
import type { Frage } from "@/daten/typen";
import type { Herkunft, Zug, Ziehkontext } from "./ziehen";
import { ziehe } from "./ziehen";
import type { Zufallsaufgabe } from "./generator";
import { unerreichbar } from "./da.ts";
import { herkunftHinweis, type HerkunftHinweis } from "./herkunfthinweis.ts";

/** U4: „Wie sicher bist du?“ – leer, solange nichts gewaehlt ist. */
export type Sicherheitswahl = "" | "sicher" | "geraten";

/** Ein Schritt im Verlauf: welche Frage, und was darauf geantwortet wurde. */
export interface VerlaufEintrag {
  id: string;
  /** `undefined`, solange nichts eingetragen wurde. */
  antwort: unknown;
  /** Z2 Nr. 7: die Wahl „Sicher“ oder „Geraten“ – ging beim Zurueckblaettern verloren, die Antwort blieb. */
  wahl?: Sicherheitswahl;
  /** E3 (08.12.2026, pruefer Fund 4): die Deck-Karte, fuer die diese Frage als Gegenstueck kam –
      hier abgelegt, sonst ist sie bei der Antwort weg. Fehlt bei allen anderen Ziehungen. */
  fuer?: string;
  /** CR3: geprueft, aber noch nicht gebucht (die Selbsteinschaetzung fehlt). */
  geprueft?: boolean;
  /** CR3: die Nummer der Ziehung (`neuerVersuch`) – legt die Zahlen einer veraenderlichen Frage fest. */
  versuch?: number;
  /** EA4-4: gebucht. Fehlt es an einer Karte aus dem Verlauf mit Eingabe, zaehlt die Antwort nicht – die Karte sagt es. */
  bewertet?: boolean;
}

/** Die Eingabe an der Zufallsaufgabe. */
export interface ZufallEingabe { antwort: unknown; geprueft: boolean }

export interface UebenZustand {
  /** Die gezogenen Pool-Fragen mit der gegebenen Antwort (nie eine Zufallsaufgabe). */
  verlauf: VerlaufEintrag[];
  /** Die gezeigte Stelle im Verlauf; -1 = noch nichts gezogen. */
  idx: number;
  herkunft: Herkunft;
  /** Zur Auswahl gibt es keine Frage. */
  leer: boolean;
  /** Die gezeigte Zufallsaufgabe – sie steht in keinem Bestand und nicht im Verlauf. */
  zufall: Zufallsaufgabe | null;
  /** EA4-6: „Zurueck“ von einer Zufallsaufgabe legt sie hier ab, „Zur aktuellen“ holt sie wieder. Vorher war sie weg. */
  geparkt?: Zufallsaufgabe | null;
  /** Was an der Zufallsaufgabe eingetragen ist (auch an der abgelegten). */
  zufallEingabe?: ZufallEingabe | undefined;
  /** Ob die oberste Karteikarte noch "live" ist (eine Zufallsaufgabe setzt es zurueck). */
  poolLive: boolean;
  /** CR3: die live-Karte ist gebucht. Wer dann zurueckblaettert, findet sie danach als Karte aus dem Verlauf – sonst zaehlte
      sie ein zweites Mal. */
  beantwortet: boolean;
  /** Themen-Serie (#60): Kennungen mit Vorrang bei der naechsten Ziehung. */
  serie: string[];
  /** Das Angebot nach einer falschen Antwort – erst auf Klick wird daraus eine Serie. */
  angebot: { frage: Frage; ids: string[] } | null;
  /** Die Themen der letzten zwei Fragen (Interleaving-Malus). Sitzungswissen, kein Fortschritt. */
  letzteThemen: string[];
  /** A130 R6: warum die neueste Deck-Ziehung kommt (beim Ziehen festgehalten, `herkunfthinweis.ts`). */
  hinweis?: HerkunftHinweis | undefined;
}

export const UEBEN_START: UebenZustand = {
  verlauf: [], idx: -1, herkunft: "deck", leer: false, zufall: null,
  poolLive: false, beantwortet: false, serie: [], angebot: null, letzteThemen: [],
};

/** Was eine Ziehung ergeben hat – berechnet AUSSERHALB des Reducers (`zieheFuerUeben`). */
type Gezogen =
  | { art: "zufall"; aufgabe: Zufallsaufgabe }
  | {
    art: "pool"; id: string; herkunft: Herkunft; thema: string | undefined; fuer?: string | undefined;
    hinweis?: HerkunftHinweis | undefined;
  }
  | { art: "leer" };

export type UebenAktion =
  | { art: "gezogen"; ergebnis: Gezogen; serieVerbraucht: boolean; versuch?: number }
  | { art: "beantwortet" }
  | { art: "geprueft" }
  | { art: "wechsle" }
  | { art: "zurueck" }
  | { art: "zurAktuellen" }
  | { art: "antwortGemerkt"; antwort: unknown }
  | { art: "wahlGemerkt"; wahl: Sicherheitswahl }
  | { art: "zufallGemerkt"; eingabe: ZufallEingabe }
  | { art: "angebot"; frage: Frage; ids: string[] }
  | { art: "serieStarten"; ids: string[] };

/** Zustand nach einer Ziehung (Teil von `uebenSchritt`). */
function nachZiehung(z: UebenZustand, a: Extract<UebenAktion, { art: "gezogen" }>): UebenZustand {
  /* Verbraucht wird beim Ziehen, nicht in `ziehe` – die Ziehung veraendert nichts. */
  const basis: UebenZustand = {
    ...z,
    serie: a.serieVerbraucht ? z.serie.slice(1) : z.serie,
    angebot: null,
    beantwortet: false,
    geparkt: null,
    zufallEingabe: undefined,
    hinweis: a.ergebnis.art === "pool" ? a.ergebnis.hinweis : undefined,
  };
  const e = a.ergebnis;
  /* CR3: nichts mehr zu ziehen – die alte Karte geht weg, sonst liesse sie sich mit „Kann ich schon“ immer wieder buchen. */
  if (e.art === "leer") return { ...basis, leer: true, zufall: null, poolLive: false };
  if (e.art === "zufall") {
    /* Eine Zufallsaufgabe kommt NICHT in den Verlauf: "Zurueck" fuehrt auf die letzte echte Frage. */
    return { ...basis, zufall: e.aufgabe, poolLive: false, herkunft: "generator", leer: false };
  }
  return {
    ...basis,
    zufall: null,
    poolLive: true,
    letzteThemen: e.thema ? [...z.letzteThemen, e.thema].slice(-2) : z.letzteThemen,
    herkunft: e.herkunft,
    verlauf: [...z.verlauf, {
      id: e.id, antwort: undefined,
      ...(e.fuer ? { fuer: e.fuer } : {}), ...(a.versuch === undefined ? {} : { versuch: a.versuch }),
    }],
    idx: z.idx + 1,
    leer: false,
  };
}

/** „Zurueck“ (Teil von `uebenSchritt`): erst weg von „leer“ und Zufallsaufgabe, sonst eine Karte im Verlauf zurueck. */
function einsZurueck(z: UebenZustand): UebenZustand {
  if (z.leer) return { ...z, leer: false };   // zur letzten echten Frage, wie nach einer Zufallsaufgabe
  if (z.zufall) return { ...z, zufall: null, geparkt: z.zufall };
  return { ...z, idx: Math.max(0, z.idx - 1), poolLive: z.poolLive && !z.beantwortet };
}

export function uebenSchritt(z: UebenZustand, a: UebenAktion): UebenZustand {
  switch (a.art) {
    case "gezogen":
      return nachZiehung(z, a);
    case "wechsle":
      /* Eine laufende Serie gehoert zum alten Fach – beim Wechsel ist sie hin. `herkunft` bleibt
         (wie vorher): sie wird erst mit der naechsten Ziehung wieder gezeigt. */
      return { ...UEBEN_START, herkunft: z.herkunft };
    case "zurueck":
      return einsZurueck(z);
    case "beantwortet":
      return { ...z, beantwortet: true, verlauf: z.verlauf.map((e, i) => (i === z.idx ? { ...e, bewertet: true } : e)) };
    case "zurAktuellen":
      return { ...z, idx: z.verlauf.length - 1, zufall: z.geparkt ?? z.zufall, geparkt: null };
    case "antwortGemerkt":
      return { ...z, verlauf: z.verlauf.map((e, i) => (i === z.idx ? { ...e, antwort: a.antwort } : e)) };
    case "wahlGemerkt":
      return { ...z, verlauf: z.verlauf.map((e, i) => (i === z.idx ? { ...e, wahl: a.wahl } : e)) };
    case "zufallGemerkt":
      return { ...z, zufallEingabe: a.eingabe };
    case "geprueft":
      return { ...z, verlauf: z.verlauf.map((e, i) => (i === z.idx ? { ...e, geprueft: true } : e)) };
    case "angebot":
      return angebotMoeglich(z, false) && a.ids.length ? { ...z, angebot: { frage: a.frage, ids: a.ids } } : z;
    case "serieStarten":
      return { ...z, serie: a.ids, angebot: null };
    default:
      return unerreichbar(a, "uebenSchritt");
  }
}

/* ---------------------------------------------------------------- Ablesen */

/** Der gezeigte Verlaufseintrag (bei einer Zufallsaufgabe der, zu dem "Zurueck" fuehrt). */
export function aktuellerEintrag(z: UebenZustand): VerlaufEintrag | undefined {
  return z.verlauf[z.idx];
}

/** Nur die NEUESTE Pool-Karte ist "live" und wird gebucht – einmal (`beantwortet`). */
export function istLive(z: UebenZustand): boolean {
  return !z.zufall && z.poolLive && z.idx === z.verlauf.length - 1;
}

/** FB1: geprueft, aber noch nicht gebucht (Bestaetigung oder Selbsteinschaetzung fehlt). */
export function wartetAufBewertung(z: UebenZustand): boolean {
  return istLive(z) && !z.beantwortet && !z.leer && aktuellerEintrag(z)?.geprueft === true;
}

/** Steht irgendwo etwas? Auch eine halb ausgefuellte Aufgabe zaehlt als Antwort, wieder geleerte Felder nicht (FB1). */
export function hatEtwasEingetragen(antwort: unknown): boolean {
  if (typeof antwort === "string") return antwort.trim() !== "";
  if (typeof antwort === "object" && antwort !== null) return Object.values(antwort).some(hatEtwasEingetragen);
  return antwort !== undefined && antwort !== null;
}

/** EA4-4: eingetragen, aber nicht geprueft – „Naechste Frage“ wuerfe die Eingabe weg. */
export function wartetAufPruefung(z: UebenZustand): boolean {
  if (z.zufall) return !z.zufallEingabe?.geprueft && hatEtwasEingetragen(z.zufallEingabe?.antwort);
  const e = aktuellerEintrag(z);
  return istLive(z) && !z.beantwortet && !z.leer && !e?.geprueft && hatEtwasEingetragen(e?.antwort);
}

/** "Zurueck" ist frei – bei einer Zufallsaufgabe nur, wenn es eine echte Frage davor gibt (N20a). */
export function kannZurueck(z: UebenZustand): boolean {
  return z.zufall || z.leer ? z.verlauf.length > 0 : z.idx > 0;
}

/** Steht man AM ENDE (dann "Naechste Frage", sonst "Zur aktuellen")? Bei einer Zufallsaufgabe immer, vor einer abgelegten nie. */
export function amEnde(z: UebenZustand): boolean {
  return !!z.zufall || z.leer || (z.idx === z.verlauf.length - 1 && !z.geparkt);
}

/** #60: ein Serien-Angebot nur nach einer FALSCHEN Antwort, und nur, wenn weder eine Serie
    laeuft noch schon ein Angebot steht. */
export function angebotMoeglich(z: UebenZustand, korrekt: boolean): boolean {
  return !korrekt && z.serie.length === 0 && !z.angebot;
}

/* ---------------------------------------------------------------- Ziehen */

export interface UebenZug {
  ergebnis: Gezogen;
  serieVerbraucht: boolean;
  /** Was im Lernstand verbucht wird (`nachDemZiehen`) – `null` bei "leer". */
  zug: Zug | null;
  /** Die gezogene Pool-Frage (fuer `nachDemZiehen`), bei einer Zufallsaufgabe `undefined`. */
  frage: Frage | undefined;
}

/** Die Ziehung des Ueben-Schirms: erst mit Generator-Zweig; passt keine Art zur Auswahl, wird ohne
    ihn noch einmal gezogen, statt die Runde zu verschenken. Rein bis auf den Zufall in `ziehe` und
    `baueZufall` (beide als Parameter bzw. im Kontext steuerbar). */
export function zieheFuerUeben(
  k: Omit<Ziehkontext, "generatorMoeglich">,
  passt: (f: Frage) => boolean,
  baueZufall: () => Zufallsaufgabe | null,
): UebenZug {
  let zug = ziehe({ ...k, generatorMoeglich: true }, passt);
  const serieVerbraucht = zug.herkunft === "serie";
  if (zug.herkunft === "generator") {
    const aufgabe = baueZufall();
    if (aufgabe) return { ergebnis: { art: "zufall", aufgabe }, serieVerbraucht, zug, frage: undefined };
    zug = ziehe({ ...k, generatorMoeglich: false }, passt);
  }
  if (!zug.id) return { ergebnis: { art: "leer" }, serieVerbraucht, zug: null, frage: undefined };
  const frage = k.nachId(zug.id);
  /* A130 R6: aus dem Stand VOR der Antwort (`herkunfthinweis.ts`). */
  const hinweis = herkunftHinweis(k.stand, zug.herkunft, zug.id, zug.fuer, k.nachId, k.heute);
  return {
    ergebnis: { art: "pool", id: zug.id, herkunft: zug.herkunft, thema: frage?.thema, ...(zug.fuer ? { fuer: zug.fuer } : {}), hinweis },
    serieVerbraucht,
    zug,
    frage,
  };
}
