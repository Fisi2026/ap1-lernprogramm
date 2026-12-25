/* ============================================================================
   DIE ZIEHUNG

   `kern/auswahl.ts` sagt, WELCHE Fragen in Frage kommen. Hier wird eine davon
   gezogen — und zwar nicht gleichverteilt, sondern in genau der Reihenfolge von
   Vorrechten, die `naechsteFrage()` in app_seiten.js hat:

     1. eine laufende THEMEN-SERIE hat Vorrang (nach einer falschen Antwort)
     2. sonst entscheidet der PLATZ im festen Zyklus (A130 Teil D, `platzImZyklus`):
        Fehler-Deck (Quote `deckQuote`), Nachpruefung (jede 6.), Generator (jede 4., Rest 2)
     3. sonst: `deckPick` mit `gewichteFrage` — Relevanz x Schwaeche x Interleaving

   ⛔ A130 (R1, R3, F13, Sim-Befund 2, Nutzer-Entscheid 09.12.2026): vorher „Fehler-Deck bei `% 5 === 0`,
      Generator bei `% 4 === 2`“ – beide Takte fielen bei jedem 20. zusammen, das Deck gewann, der Generator kam
      nur 1 von 5. Jetzt sind die Plaetze DISJUNKTE Positionen eines 60er-Zyklus: jeder Platz haelt seine
      Rate exakt, keiner verdraengt einen anderen.

   ⛔ DIE REIHENFOLGE IST DIE SACHE SELBST. Wer 2 und 3 vertauscht, aendert den
      Lernrhythmus, ohne dass ein Test es merken muesste. Deshalb steht sie hier
      als Kaskade und nicht als Sammlung von Sonderfaellen.

   ⚠️ DIESE DATEI HAT KEIN LAUFFAEHIGES GEGENSTUECK. `naechsteFrage()` schreibt
      mitten in die Oberflaeche (`qa.innerHTML`, `uebenRender`, `uebenVerlauf`) und
      laesst sich nicht ausfuehren, ohne dass man die halbe alte App nachbaut —
      und je mehr man nachbaut, desto weniger beweist der Vergleich.
      ►► Deshalb wird hier NICHT zeichengleich verglichen, sondern das VERHALTEN
         gemessen: der Rhythmus ueber lange Folgen, die Sperren, die Buchfuehrung.
         Das steht so auch im Test — damit niemand ihn fuer einen Gleichheitsbeweis
         haelt, der er nicht ist.
   ============================================================================ */
import { CONFIG } from "./tabellen/konfig.ts";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import type { Frage } from "@/daten/typen";
import { kandidaten, kandidatenMitTypWechsel, pruefformTeil, typVon } from "./auswahl";
import { deckPick, gewichteFrage } from "./lernen.ts";
import { pick } from "./zufall.ts";
import { istGekonnt } from "./gekonnt.ts";
import { teilAus, type Teil } from "./wichtigkeit.ts";
import { istFehlerKarte, istPruefKarte } from "./fehlerdeck.ts";

/** Aus app_pool.js — die acht Module, ueber die `anzahlBeantwortet` zaehlt.
    ⚠️ M09 ist bewusst NICHT dabei: die Klausurvorbereitung zaehlt nicht auf das
       Adaptiv-Gate ein. */
const MODULE = ["M01", "M02", "M03", "M04", "M05", "M06", "M07", "M08"] as const;

/** Takte der Einstreuung. Das Fehler-Deck hat KEINEN festen Takt mehr (`deckQuote`).
    A130: Generator fest 1 von 4 (F13), Nachpruefung 1 von 6 (R3, Sim-Bericht „jede 6. genuegt“). */
export const EINSTREUUNG = {
  /** Generator: eine von vier (Position `% 4 === 2`), nie zweimal hintereinander. */
  generator: 4,
  /** Nachpruefung (`art: "pruefung"`): eine von sechs, eigener Platz. */
  nachpruefung: 6,
} as const;

/** A130 R1 (WP V3, E096 F1, Nutzer-Entscheid 09.12.2026 – KEINE dritte Stufe): jede wievielte Ziehung ein
    Fehler-Deck-Platz ist. > 10 faellige -> jede 3., 1–10 -> jede 5., 0 -> keiner (Rueckgabe 0).
    Die Tagesserie liest dieselbe Schwelle (`tagesserie.ts`, F11). */
export const DECK_SCHWELLE = 10;
export function deckQuote(faellig: number): number {
  if (!(faellig > 0)) return 0;
  return faellig > DECK_SCHWELLE ? 3 : 5;
}

/** Laenge des Zyklus: kgV(3, 4, 5, 6) = 60. Position = Zaehler (nach dem Hochzaehlen) % 60. */
export const ZYKLUS = 60;

/** Verteilt `ZYKLUS / k` Positionen im Abstand k ab `start`; eine belegte Position rueckt auf die naechste freie.
    Damit ist die Rate EXAKT 1/k (Sim-Befund 2: ein Platz, der auf einen anderen faellt, geht nicht verloren). */
function verteile(k: number, belegt: ReadonlySet<number>, start: number): Set<number> {
  const out = new Set<number>();
  for (let i = 0; i < ZYKLUS / k; i++) {
    let p = (start + i * k) % ZYKLUS;
    while (belegt.has(p) || out.has(p)) p = (p + 1) % ZYKLUS;
    out.add(p);
  }
  return out;
}
const GEN_PLAETZE: ReadonlySet<number> = new Set(
  Array.from({ length: ZYKLUS }, (_, p) => p).filter((p) => p % EINSTREUUNG.generator === 2));
/** Fehler-Plaetze je Quote. Start 0 = die alte Lage (`% 5 === 0`); nur die drei Kollisionen mit dem
    Generator (10, 30, 50) ruecken um eins. */
const FEHLER_PLAETZE: Readonly<Record<number, ReadonlySet<number>>> = {
  3: verteile(3, GEN_PLAETZE, 0),
  5: verteile(5, GEN_PLAETZE, 0),
};
/** Nachpruef-Plaetze: disjunkt zum Generator UND zu den Fehler-Plaetzen BEIDER Quoten – ein Quotenwechsel
    mitten im Zyklus verschiebt keinen Nachpruef-Platz. */
const PRUEF_PLAETZE: ReadonlySet<number> = verteile(
  EINSTREUUNG.nachpruefung,
  new Set([...GEN_PLAETZE, ...FEHLER_PLAETZE[3]!, ...FEHLER_PLAETZE[5]!]),
  4,
);

export type Platz = "fehler" | "pruefung" | "generator" | "regel";

/** Welcher Platz der Zaehlerstand `zaehler` (nach dem Hochzaehlen) bei Fehler-Deck-Quote `quote` ist. */
export function platzImZyklus(zaehler: number, quote: number): Platz {
  const p = ((zaehler % ZYKLUS) + ZYKLUS) % ZYKLUS;
  if (FEHLER_PLAETZE[quote]?.has(p)) return "fehler";
  if (PRUEF_PLAETZE.has(p)) return "pruefung";
  if (GEN_PLAETZE.has(p)) return "generator";
  return "regel";
}

export function anzahlBeantwortet(stand: Lernstand): number {
  const st = stand.statistik;
  let g = 0;
  for (const m of MODULE) if (st[m]) g += st[m].gesamt ?? 0;
  return g;
}

export interface Gewichtskontext {
  relevanzAn: boolean;
  /** A27 (E084): Pruefungsteil der Einstellung – bewertete Fragen wiegen mit ihrem Ebel-Wert darin. */
  teil: Teil;
  adaptivAktiv: boolean;
  themaStat: (f: Frage) => { richtig: number; gesamt: number } | null;
  letzteThemen: string[];
}

export function gewichtsKontext(stand: Lernstand, letzteThemen: string[]): Gewichtskontext {
  return {
    relevanzAn: stand.relevanzGewichtung,
    teil: teilAus(stand.uebenAP),
    adaptivAktiv: anzahlBeantwortet(stand) > CONFIG.gate,
    themaStat: (f) =>
      stand.statistik[
        "T:" + f.modul + ":" + f.thema
      ] ?? null,
    letzteThemen,
  };
}

/** Woher die gezogene Frage kommt — die Oberflaeche zeigt das als Hinweis an,
    genau wie die alte App (`hinweisSerie`, `hinweisFD`). */
export type Herkunft = "serie" | "fehlerdeck" | "pruefung" | "generator" | "deck";

export interface Zug {
  id: string | null;
  herkunft: Herkunft;
  /** true, wenn das Deck in diesem Zug neu gemischt wurde. */
  deckNeu: boolean;
  /** Der neue `seen`-Satz, den L.deckPick geliefert hat. */
  seen: Record<string, unknown>;
  /** E3 (08.12.2026): nur bei `herkunft: "fehlerdeck"` und einem Gegenstueck – die Deck-Karte, fuer
      die die gezogene Frage `id` steht. Gebucht wird dann auf diese Karte (`VerbuchOptionen.deckFuer`). */
  fuer?: string;
}

export interface Ziehkontext {
  stand: Lernstand;
  /* ⚠️ `readonly`: hier wird nichts veraendert, und `FRAGEN` ist readonly.
     Ohne das muesste jeder Aufrufer eine Kopie machen — Arbeit ohne Zweck. */
  alle: readonly Frage[];
  nachId: (id: string) => Frage | undefined;
  /** Die Themen der letzten zwei Fragen (Interleaving-Malus). */
  letzteThemen: string[];
  /** Warteschlange "Mehr zu diesem Thema". Wird hier NICHT veraendert. */
  serie: string[];
  /** Jetzt, in Millisekunden. */
  heute: number;
  /** Zufall — als Parameter, damit ein Test denselben Zug zweimal fahren kann. */
  rng?: () => number;
  /** Darf eine Generator-Aufgabe kommen? Üben setzt true; Klausur und
      Übungsrunden nicht — dort wird der Zweig uebersprungen. */
  generatorMoeglich?: boolean;
  /** E3 (08.12.2026, PLAN_E3 §4, pruefer Fund 1): Fehler-Deck nach Wissenspunkt ziehen. Setzen
      Üben (`Ueben.tsx` `zieheImUeben`) und die Übungsrunden (`uebungsrunde.ts`); Klausur und alle anderen ziehen wie bisher das Original. */
  punktDeck?: boolean;
  /** E3: die Fragen eines Wissenspunkts (`daten/laden.ts` `nachPunkt`). Ohne sie gibt es keine Gegenstuecke. */
  nachPunkt?: (punkt: string) => readonly Frage[];
  /** A130 R3: Nachpruefungen ziehen (Vorgabe ja). Die Klausurvorbereitung schaltet sie ab. */
  nachpruefung?: boolean;
}

/** Die faelligen Fragen aus dem Fehler-Deck, nach denselben drei Bedingungen
    wie in app_seiten.js: es gibt sie noch, sie passt zur Uebungsauswahl, und sie
    war nicht unter den letzten zehn.
    E3: mit `punktDeck` zusaetzlich nur Karten, fuer die `deckKandidat` nicht `null` ist (sonst wartet die Karte).
    A130 (pruefer 9.1): NUR Fehler-Karten (`istFehlerKarte`); Nachpruefungen haben ihren eigenen Platz.
    Reihenfolge: aelteste Faelligkeit zuerst (ZI V1), bei Gleichstand die Reihenfolge im Deck. */
export function faelligeAusDeck(k: Ziehkontext, passt: (f: Frage) => boolean): string[] {
  const letzte10 = k.stand.lastShown.slice(-10);
  return faelligeKarten(k, passt, istFehlerKarte).filter((id) =>
    letzte10.indexOf(id) === -1 && (!k.punktDeck || gegenstuecke(k, passt, id) !== null));
}

/** A130 R1: die Zahl, an der die Quote haengt – faellige Fehler-Karten, die es gibt, die passen und nicht
    „Kann ich schon“ sind. OHNE die Sperre der letzten zehn (die verschiebt eine Karte nur; sonst flackerte
    die Quote an der Schwelle). */
export function faelligFuerQuote(k: Ziehkontext, passt: (f: Frage) => boolean): number {
  return faelligeKarten(k, passt, istFehlerKarte).length;
}

/** A130 R3: faellige Nachpruefungen (`art: "pruefung"`), aelteste zuerst. Gezogen wird das ORIGINAL (kein
    Gegenstueck): die Nachpruefung fragt, ob genau diese Frage nach Wochen noch sitzt. */
export function faelligeNachpruefungen(k: Ziehkontext, passt: (f: Frage) => boolean): string[] {
  const letzte10 = k.stand.lastShown.slice(-10);
  return faelligeKarten(k, passt, istPruefKarte).filter((id) => letzte10.indexOf(id) === -1);
}

function faelligeKarten(
  k: Ziehkontext, passt: (f: Frage) => boolean, art: (e: Lernstand["fehlerDeck"][string]) => boolean,
): string[] {
  const deck = k.stand.fehlerDeck ?? {};
  return Object.entries(deck)
    .filter(([id, e]) => {
      if (!art(e) || !(e.due <= k.heute)) return false;
      const f = k.nachId(id);
      /* „Kann ich schon“ (25.11.2026): auch aus dem Fehler-Deck nicht mehr ziehen. */
      return !!f && passt(f) && !istGekonnt(k.stand, id);
    })
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

/** E3: die moeglichen Gegenstuecke einer Deck-Karte `id` – `"original"`, wenn die Karte ohne Punkt wie
    bisher selbst kommt (oder `punktDeck` nicht gesetzt ist), `null`, wenn sie warten muss, sonst die
    Kandidaten der besten Naehe (erst `kern`, dann `rand`). */
function gegenstuecke(k: Ziehkontext, passt: (f: Frage) => boolean, id: string): "original" | Frage[] | null {
  const karte = k.nachId(id);
  if (!karte) return null;
  if (!k.punktDeck || !karte.wissenspunkt) return "original";
  /* pruefer Fund 3: eine gekonnte Karte kommt gar nicht. */
  if (istGekonnt(k.stand, id)) return null;
  const e = k.stand.fehlerDeck[id];
  const gez = e?.gez ?? [];
  const letzte10 = k.stand.lastShown.slice(-10);
  const moeglich = (k.nachPunkt?.(karte.wissenspunkt.id) ?? []).filter((f) =>
    f.id !== id && gez.indexOf(f.id) === -1 &&
    !istGekonnt(k.stand, f.id) && letzte10.indexOf(f.id) === -1 &&
    /* ⛔ Pflicht: Punkte kreuzen Themengrenzen – jedes Gegenstueck muss zur Auswahl passen. */
    passt(f));
  /* A120 (08.12.2026): Gegenstuecke ohne eigenen Deck-Eintrag zuerst. Gibt es keins, duerfen andere Deck-Karten
     desselben Punkts dienen – sonst blockieren sich Karten, deren Gegenstuecke alle selbst im Deck liegen, fuer
     immer (gemessen: Thema „QM-Prozesse“, M05-kvp-anwenden = nur M05-123 + M05-604). Die Antwort bucht dann
     beide: Gutschrift fuer die Karte (`bucheGegenstueck`) und die eigene Karte der Frage (`bucheEigeneKarte`). */
  /* A130 (pruefer 9.1): „ohne Eintrag“ heisst ohne FEHLER-Karte – eine offene Nachpruefung sperrt nichts. */
  const ohneEintrag = moeglich.filter((f) => !istFehlerKarte(k.stand.fehlerDeck[f.id]));
  const liste = besteNaehe(ohneEintrag.length ? ohneEintrag : moeglich);
  /* Nutzer-Entscheid 08.12.2026: kein Gegenstueck → die Karte wartet, das Original kommt nie. */
  return liste.length ? liste : null;
}

/** Erst `kern`, dann `rand`. */
function besteNaehe(fragen: Frage[]): Frage[] {
  const kern = fragen.filter((f) => f.wissenspunkt?.naehe === "kern");
  return kern.length ? kern : fragen.filter((f) => f.wissenspunkt?.naehe === "rand");
}

/** E3 (PLAN_E3 §4): Was fuer die faellige Deck-Karte `id` gezogen wird – die Karte selbst (ohne Punkt
    oder ohne `punktDeck`), ein Gegenstueck desselben Punkts, oder `null` (die Karte wartet). */
export function deckKandidat(
  k: Ziehkontext, passt: (f: Frage) => boolean, id: string, rng: () => number = k.rng ?? Math.random,
): string | null {
  const g = gegenstuecke(k, passt, id);
  if (g === null) return null;
  if (g === "original") return id;
  return pick(g.map((f) => f.id), rng) ?? null;
}

/** Zieht die naechste Frage. Veraendert NICHTS — der Aufrufer verbucht. */
export function ziehe(k: Ziehkontext, passt: (f: Frage) => boolean): Zug {
  const rng = k.rng ?? Math.random;
  /* ⛔⛔ HIER LAG EIN OFF-BY-ONE, UND ER WAERE NICHT AUFGEFALLEN:
     `naechsteFrage()` zaehlt `s.uebenZaehler++` als ERSTE Zeile hoch und prueft
     den Rest DANACH. Wer hier den alten Wert nimmt, verschiebt den ganzen
     Rhythmus um eins — die Fehler-Deck-Einstreuung kaeme auf anderen Zaehler-
     staenden, und niemand haette es gemerkt, weil "jede fuenfte" weiterhin
     gestimmt haette. Gemessen wird deshalb mit dem Wert NACH dem Hochzaehlen. */
  const zaehler = k.stand.uebenZaehler + 1;

  /* 1. laufende Themen-Serie */
  if (k.serie.length) {
    return { id: k.serie[0] ?? null, herkunft: "serie", deckNeu: false, seen: k.stand.seen };
  }

  const platz = platzImZyklus(zaehler, deckQuote(faelligFuerQuote(k, passt)));

  /* 2a. Fehler-Deck-Platz: die aelteste faellige Karte (ZI V1). Ist keine ziehbar (letzte zehn, kein
     Gegenstueck), wird der Platz zum Regelfall – nie zu einem anderen Platz. */
  if (platz === "fehler") {
    const karte = faelligeAusDeck(k, passt)[0];
    if (karte !== undefined) {
      /* E3: `faelligeAusDeck` enthaelt nur Karten mit Kandidat – `deckKandidat` ist hier nie `null`. */
      const id = deckKandidat(k, passt, karte, rng);
      return id !== null && id !== karte
        ? { id, herkunft: "fehlerdeck", deckNeu: false, seen: k.stand.seen, fuer: karte }
        : { id, herkunft: "fehlerdeck", deckNeu: false, seen: k.stand.seen };
    }
  }

  /* 2b. Nachpruef-Platz (R3): die aelteste faellige Nachpruefung, das Original selbst. */
  if (platz === "pruefung" && k.nachpruefung !== false) {
    const karte = faelligeNachpruefungen(k, passt)[0];
    if (karte !== undefined) return { id: karte, herkunft: "pruefung", deckNeu: false, seen: k.stand.seen };
  }

  /* 2c. Generator-Platz, eine von vier — und nie zweimal hintereinander. */
  if (platz === "generator" && k.generatorMoeglich && k.stand.lastTyp !== "generator") {
    return { id: null, herkunft: "generator", deckNeu: false, seen: k.stand.seen };
  }

  /* 3. der Regelfall */
  return regelZug(k, rng);
}

/** Der Regelfall: `deckPick` ueber die Kandidaten mit Typ-Wechsel, gewichtet. */
function regelZug(k: Ziehkontext, rng: () => number): Zug {
  const basis = kandidatenMitTypWechsel(k.stand, k.alle, k.nachId);
  /* Runde 426 Weg B: Pruefform-Zug zieht aus dem Teil-Deck der Pruefformen. */
  const teil = pruefformTeil(k.stand, basis, k.nachId);
  const ids = teil ?? basis;
  const ctx = gewichtsKontext(k.stand, k.letzteThemen);
  const zieheAus = (aus: readonly string[]) => deckPick(aus, k.stand.seen, k.stand.lastShown, null, rng, (id) => {
    const f = k.nachId(id);
    return f ? gewichteFrage(f, ctx) : 1;
  });
  let r = zieheAus(ids);
  let gemischt: readonly string[] = ids;
  /* CR2 (23.12.2026): Hat nur der Typ-Wechsel das Ungesehene herausgenommen, geht es vor – erst danach wird neu gemischt. */
  if (!teil && r.deckReset) {
    gemischt = kandidaten(k.stand, k.alle);
    const ohneWechsel = zieheAus(gemischt);
    if (!ohneWechsel.deckReset) r = ohneWechsel;
  }
  /* pruefer F1, seit CR2 fuer jede Auswahl: ist sie erschoepft, wird NUR sie neu gemischt – das ganze `seen` zu leeren hiesse,
     die uebrigen Fragen (anderes Thema, andere Stufe) schlossen nie eine Runde ab. */
  const seen = r.deckReset ? ohneIds(k.stand.seen, gemischt) : r.seen;
  return { id: r.id ?? null, herkunft: "deck", deckNeu: r.deckReset && !teil, seen };
}

function ohneIds(seen: Record<string, unknown>, ids: readonly string[]): Record<string, unknown> {
  const out = { ...seen };
  for (const id of ids) delete out[id];
  return out;
}

/** Schreibt fort, was nach einer gezogenen Frage im Stand vermerkt wird —
    getrennt von `ziehe`, damit die Ziehung selbst nichts veraendert. */
export function nachDemZiehen(stand: Lernstand, zug: Zug, frage: Frage | undefined): Lernstand {
  const s = jsonKopie(stand);
  s.uebenZaehler = s.uebenZaehler + 1;
  if (zug.herkunft === "deck") {
    s.seen = { ...zug.seen };
    if (zug.id) s.seen[zug.id] = true;
  }
  if (zug.id) {
    const zuletzt = s.lastShown;
    zuletzt.push(zug.id);
    if (zuletzt.length > 50) zuletzt.shift();
  }
  s.lastTyp = zug.herkunft === "generator" ? "generator" : frage ? typVon(frage) : "";
  return s;
}
