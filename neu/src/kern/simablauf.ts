/* ============================================================================
   N37 U5 (E60, 27.09.2026): DER ABLAUF DER PRUEFUNGSSIMULATION ALS ZUSTANDSMASCHINE

   Drei Lagen – Start, Lauf, Auswertung –, bis U5 als vier `useState` in `schirme/Simulation.tsx`.
   Jetzt: EIN reiner Reducer (`simSchritt`) und reine Helfer fuer Start, Uhr und Abgabe, DOM-frei
   getestet in `simablauf.test.ts`. Der Schirm zeichnet und haelt nur noch die Uhr (setInterval).

   ⛔ WORTGLEICH UEBERNOMMEN: Regeln und Zahlen wie vorher im Schirm (Fragenzahl 12..80, Vorgabe 40,
      Mindestens 8 Fragen, Dauer aus `simDauerMin` oder anteilig zu 90 Minuten fuer 40 Fragen).
   ⚠️ DIE UHR LAEUFT NACH DER WANDUHR (`jetzt - startTs`), nicht nach gezaehlten Ticks: ein gedrosselter
      Hintergrund-Tab wuerde die Pruefungszeit sonst verlaengern (app_sim.js R3). Deshalb nimmt `tick`
      die Zeit als Wert entgegen, statt einen Zaehler hochzuzaehlen.
   ⚠️ Der Lauf lebt im Schirm, dazu eine Kopie im `sessionStorage` fuer das Neuladen (`simmerker.ts`); was bleiben soll (Anzahl, Gedaechtnis, Historie, Fehler-Deck), bucht
      der Schirm AUSSERHALB des Reducers in den Lernstand.
   ============================================================================ */
import type { Frage, SimKarte } from "@/daten/typen";
import type { Fall } from "@/daten/faelle";
import type { Lernstand } from "./stand";
import { bauePruefung, bewerte, ergebnis, leereSelbst, offeneFragen, vorschlagMinuten, type DeckSpur, type Selbst, type SimErgebnis } from "./simulation";
import { offenNeu, type SelbstWert } from "./teilpunkte";
import { leseAntwort } from "./neutypen/vertrag.ts";
import { istObjekt } from "./pruefe.ts";
import { bucheZeit, zeitenJeFrage, type Zeitmessung } from "./pruefungszeit.ts";
import { unerreichbar } from "./da.ts";

/** Der laufende Versuch — bewusst nicht im Lernstand. */
export interface Lauf {
  fragen: SimKarte[];
  antworten: Record<number, unknown>;
  markiert: Record<number, boolean>;
  idx: number;
  dauerMin: number;
  startTs: number;
  punkte: number[];
  /** S4: der Name der festen Uebungspruefung, sonst fehlt das Feld. */
  satz?: string;
  /** U3: wie lange welche Frage offen war; fehlt in einer Kopie von frueher. */
  zeit?: Zeitmessung;
}

export interface Auswertung {
  fragen: SimKarte[];
  /** Der Punkteanteil 0..1 je Frage (Teilpunkte; offene Aufgaben: die Selbstbewertung, bis dahin 0;
      zu bestaetigende: bis zur Entscheidung der Vorschlag, S1). */
  teil: number[];
  /** Die Selbstbewertungen der offenen Aufgaben (Index in `fragen`), nach der Abgabe gesetzt; leere stehen gleich auf 0 (N1). */
  selbst: Selbst;
  erg: SimErgebnis;
  punkte: number[];
  zeitSek: number;
  /** Der Platz im Verlauf (`simHistorie`), sobald gebucht ist – die Nachbuchung sucht den Eintrag dort (CR3). */
  platz?: number;
  /** N47 B (10.10.2026): die gegebenen Antworten – die Auswertung zeigt je Frage die gesperrte
      Eingabe mit markierter Loesung (Nutzer-Entscheid: Loesung ueberall, wo geprueft ist). */
  antworten: Lauf["antworten"];
  /** S4: was „nicht gewusst“ am Fehler-Deck geaendert hat (Index in `fragen`), damit sich ein Fehlklick zuruecknehmen laesst. */
  deckSpur?: Record<number, DeckSpur>;
  /** U3: Sekunden je Frage und die Dauer der Pruefung; beide fehlen, wenn nicht gemessen wurde. */
  zeiten?: number[];
  dauerMin?: number;
}

export interface SimZustand {
  lauf: Lauf | null;
  fertig: Auswertung | null;
  /** Die eingetippte Fragenzahl (noch nicht begrenzt – das tut `startAnzahl`). */
  anzahl: number;
  restSek: number;
}

export function simStart(stand: Lernstand): SimZustand {
  return { lauf: null, fertig: null, anzahl: stand.simAnzahl || 40, restSek: 0 };
}

export type SimAktion =
  | { art: "anzahl"; anzahl: number }
  | { art: "gestartet"; lauf: Lauf }
  | { art: "tick"; jetzt: number }
  | { art: "antwort"; i: number; antwort: unknown }
  | { art: "sprung"; i: number; jetzt: number }
  | { art: "marke" }
  | { art: "abgegeben"; auswertung: Auswertung }
  | { art: "selbst"; i: number; wert: SelbstWert; spur?: DeckSpur | undefined }
  /** G2: die Bestaetigung einer Frage nach der Abgabe (Haken oder Abschluss); nur `bestaetigt`/`fertig` zaehlen. */
  | { art: "bestaetigt"; i: number; antwort: unknown }
  | { art: "neu" };

export function simSchritt(z: SimZustand, a: SimAktion): SimZustand {
  switch (a.art) {
    case "anzahl":
      return { ...z, anzahl: a.anzahl };
    case "gestartet":
      return { ...z, lauf: a.lauf, fertig: null, restSek: a.lauf.dauerMin * 60 };
    case "tick":
      return z.lauf ? { ...z, restSek: restZeit(z.lauf, a.jetzt) } : z;
    case "antwort":
      return imLauf(z, (l) => ({ ...l, antworten: { ...l.antworten, [a.i]: a.antwort } }));
    case "sprung":
      return imLauf(z, (l) => ({ ...bucheZeit(l, a.jetzt), idx: a.i }));
    case "marke":
      return imLauf(z, (l) => ({ ...l, markiert: { ...l.markiert, [l.idx]: !l.markiert[l.idx] } }));
    case "abgegeben":
      return { ...z, fertig: a.auswertung, lauf: null };
    case "selbst":
      return inAuswertung(z, (f) => ({ ...mitSelbst(f, a.i, a.wert), ...(a.spur && { deckSpur: { ...f.deckSpur, [a.i]: a.spur } }) }));
    case "bestaetigt":
      return inAuswertung(z, (f) => mitBestaetigt(f, a.i, a.antwort));
    case "neu":
      return { ...z, fertig: null };
    default:
      return unerreichbar(a, "simSchritt");
  }
}

/* ---------------------------------------------------------------- Helfer */

/** Aendert den laufenden Versuch – ohne Lauf bleibt alles, wie es ist. */
const imLauf = (z: SimZustand, f: (l: Lauf) => Lauf): SimZustand => (z.lauf ? { ...z, lauf: f(z.lauf) } : z);
/** Aendert die Auswertung nach der Abgabe – ohne Auswertung bleibt alles, wie es ist. */
const inAuswertung = (z: SimZustand, f: (a: Auswertung) => Auswertung): SimZustand => (z.fertig ? { ...z, fertig: f(z.fertig) } : z);

/** Die Fragenzahl, mit der gestartet wird: 12..80, leer oder 0 → 40. */
export function startAnzahl(anzahl: number): number {
  return Math.max(12, Math.min(80, anzahl || 40));
}

/** Baut den Lauf – oder `null`, wenn der Bestand keine Pruefung hergibt (unter 8 Fragen).
    `benutzt` und `n` gehoeren danach in den Lernstand (`simUsedIds`, `simAnzahl`). */
export function bereiteLauf(
  stand: Lernstand,
  anzahl: number,
  punkte: number[],
  pool: readonly Frage[],
  faelle: readonly Fall[],
  jetzt: number,
): { lauf: Lauf; benutzt: string[]; n: number } | null {
  const n = startAnzahl(anzahl);
  const p = bauePruefung(stand, n, punkte, pool, faelle);
  if (p.fragen.length < 8) return null;
  const dauer = stand.simDauerMin > 0 ? stand.simDauerMin : vorschlagMinuten(p.fragen);
  return {
    lauf: { fragen: p.fragen, antworten: {}, markiert: {}, idx: 0, dauerMin: dauer, startTs: jetzt, punkte, zeit: { seit: jetzt, ms: {} } },
    benutzt: p.benutzt,
    n,
  };
}

/** Die Restzeit in Sekunden nach der Wanduhr; <= 0 heisst: abgeben. */
export function restZeit(lauf: Lauf, jetzt: number): number {
  return lauf.dauerMin * 60 - Math.floor((jetzt - lauf.startTs) / 1000);
}

/** Anteile und Ergebnis zu den gegebenen Antworten – nach der Abgabe, einer Selbstbewertung oder einer Bestaetigung. */
export function werteNeu(a: Pick<Auswertung, "fragen" | "antworten" | "punkte">, selbst: Selbst): Pick<Auswertung, "teil" | "erg"> {
  const teil = bewerte(a.fragen, a.antworten, selbst);
  const offen = offeneFragen(a.fragen, selbst, a.antworten).length > 0;
  return { teil, erg: { ...ergebnis(a.fragen, teil, a.punkte), ...(offen && { vorlaeufig: true }) } };
}

/** Rechnet die Auswertung mit einer neuen Selbstbewertung neu – Punkte, Prozent und Note ziehen mit. */
export function mitSelbst(a: Auswertung, i: number, wert: SelbstWert): Auswertung {
  const selbst: Selbst = { ...a.selbst, [i]: wert };
  return { ...a, selbst, ...werteNeu(a, selbst) };
}

/** G2: uebernimmt aus `antwort` NUR `bestaetigt` und `fertig` in die gegebene Antwort von Frage `i` und rechnet neu.
    ⛔ Die Eingabe selbst (`werte`, Text, Nennungen) bleibt, wie sie abgegeben wurde. Nur solange die Frage auf die
       Bestaetigung wartet (`offenNeu`); danach – und fuer alle anderen Fragen – bleibt die Auswertung unveraendert (gleiches Objekt). */
export function mitBestaetigt(a: Auswertung, i: number, antwort: unknown): Auswertung {
  const f = a.fragen[i];
  const alt = a.antworten[i];
  if (!f || !istObjekt(alt) || !offenNeu(f, alt)) return a;
  const n = leseAntwort(antwort);
  const antworten = { ...a.antworten, [i]: { ...alt, bestaetigt: n.bestaetigt, fertig: n.fertig } };
  return { ...a, antworten, ...werteNeu({ ...a, antworten }, a.selbst) };
}

/** Wertet den Lauf aus. Die benoetigte Zeit ist die Dauer minus die (nicht negative) Restzeit. */
export function werteAus(lauf: Lauf, restSek: number): Auswertung {
  const selbst = leereSelbst(lauf.fragen, lauf.antworten);
  const { teil, erg } = werteNeu(lauf, selbst);
  const zeitSek = Math.max(0, lauf.dauerMin * 60 - Math.max(0, restSek));
  const zeiten = zeitenJeFrage(lauf, lauf.startTs + zeitSek * 1000);
  return { fragen: lauf.fragen, teil, selbst, erg, punkte: lauf.punkte, zeitSek, antworten: lauf.antworten, ...(zeiten && { zeiten, dauerMin: lauf.dauerMin }) };
}
