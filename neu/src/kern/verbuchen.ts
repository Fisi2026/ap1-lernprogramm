/* ============================================================================
   EINE ANTWORT VERBUCHEN

   Die alte App tut das in `app_verbuchen.js` — **34 Zeilen**, und fast jede davon
   ruft nur `L.*` auf. Das ist kein Zufall: die Regeln, wann eine Frage ins
   Fehler-Deck wandert, wann sie es verlaesst und wann ein Thema aufsteigt, stehen
   in logik.js. Diese Datei uebersetzt sie nicht — sie ruft sie.

   ⛔ WAS HIER PASSIERT, IST DER LERNSTAND SELBST. Ein Fehler faellt nicht sofort
      auf: er zeigt sich Wochen spaeter als "warum kommt diese Frage nie wieder"
      oder "warum bin ich immer noch auf Anfaenger". Deshalb steht neben dieser
      Datei `verbuchen.gleichheit.test.ts`, der `app_verbuchen.js` WIRKLICH
      AUSFUEHRT und ueber lange Antwortfolgen Zeichen fuer Zeichen vergleicht.

   ⚠️ `heute` ist ein Parameter, kein `Date.now()` mitten im Code. Sonst haengt
      jede Faelligkeit an der Uhr des Rechners, und kein Test kann einen zweiten
      Tag ueberhaupt erreichen.
   ============================================================================ */
import { CONFIG } from "./tabellen/konfig.ts";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import { istEndlich, istObjekt } from "./pruefe.ts";
import { adaptivBuchen, fdOnCorrect, fdOnWrong, themaKey } from "./lernen.ts";
import { zaehleAntwort, zaehleHeute } from "./zaehlen.ts";
import {
  fdAustritt, fdNachpruefungAnlegen, fdPunktFalsch, fdPunktNurGut, fdPunktOriginalRichtig, fdFehlerKarteWartet, fdGeraten, fdPunktRichtig, merkeSeit,
  punktZiel,
  type Deck,
} from "./deckpunkt.ts";
import { TYP_META_DEFAULT } from "./tabellen/fragetypen.ts";
import { BESTAETIGUNG, typDaten } from "./typdaten.ts";

/* ⛔⛔ GEMESSEN AM 14.09.2026, vom Typpruefer gefunden: **der Typraum zur LAUFZEIT ist
   groesser als `FRAGETYPEN`.** logik.js baut Zufallsaufgaben und gibt ihnen
   `typ: "generator"` (dazu einmal `typ: "gantt"`) — die stehen in KEINER Pool-Datei
   und kommen trotzdem beim Verbuchen an, sobald die neue Oberflaeche sie anbietet.
   ►► Deshalb nimmt `verbuche` nicht `Frage`, sondern das Wenige, das es wirklich
      liest. `Frage` passt da hinein; eine erfundene Erweiterung von `FRAGETYPEN`
      waere gelogen, denn im Bestand gibt es diese Typen nicht. */
export interface VerbuchbareFrage {
  id: string;
  modul: string;
  thema?: string;
  /** bewusst `string`: "generator" und "gantt" entstehen erst zur Laufzeit. */
  typ: string;
  /** E3 (08.12.2026): der Wissenspunkt der Frage (Pool-Feld), falls sie einen hat. */
  wissenspunkt?: { id: string; naehe: "kern" | "rand" } | undefined;
}

/** E3: Typpunkte einer Frage (`tabellen/fragetypen.ts`, unbekannter Typ wie in logik.js: Vorgabe).
    G1 (16.12.2026, PLAN_IHK_TYPEN 2.5): ueber `typDaten`, sonst bekaemen die neuen Typen die Vorgabe 1 statt ihrer 3. */
export function typpunkte(typ: string): number {
  return (typDaten(typ) ?? TYP_META_DEFAULT).punkte;
}

/** Aus app_pool.js: UNTERRICHT_MODUL[0]. Die Klausurvorbereitung ist kein
    gewoehnliches Modul — ihre Fehler sind SOFORT wieder faellig. */
export const UNTERRICHT_MODUL = "M09";

export function istUnterricht(f: VerbuchbareFrage): boolean {
  return !!f && f.modul === UNTERRICHT_MODUL;
}

export interface VerbuchOptionen {
  /** Der Zeitpunkt in Millisekunden. Vorgabe: jetzt. */
  heute?: number;
  /** Wie in der alten App: manche Wege buchen bewusst NICHT ins Fehler-Deck. */
  keinFehlerDeck?: boolean;
  /** E3 (08.12.2026, PLAN_E3 §5): die Deck-Karte, fuer die diese Frage als Gegenstueck gezogen wurde
      (`Zug.fuer`). Üben und die Übungsrunden (`Rundenlauf.tsx`) geben das weiter; alle anderen Wege buchen wie bisher. */
  deckFuer?: string | undefined;
  /** E3: schlaegt eine Pool-Frage nach (Wissenspunkt und Typ des Originals, `daten/laden.ts` `frageMitId`).
      Fehlt es, bucht das Deck wie vor E3 – der Kern bleibt ohne Pool rechenbar. Seit WP V5 (10.12.2026) geben es
      Tagesserie, Markiert und Ueben bei JEDER Buchung mit (`schirme/bucheMitPunkt.ts`, Gutschrift an die Punkt-Geschwister). */
  frageZu?: ((id: string) => VerbuchbareFrage | undefined) | undefined;
  /** A130 R2 (WP V1): „Kann ich schon“. Die eigene Deck-Karte tritt AUS (statt nur einen Treffer zu buchen);
      ein Gegenstueck (`deckFuer`) bucht wie ein Treffer. Legt keine Nachpruefung an (die Frage ist ausgeblendet). */
  kannIchSchon?: boolean | undefined;
  /** U4: Der Lerner hat „Geraten“ gewaehlt. Wirkt nur bei einer richtigen Antwort: keine Gutschrift, in drei Tagen noch einmal. */
  geraten?: boolean | undefined;
}

/** U4: Zaehlt diese Antwort als geraten? Die Klausurvorbereitung kennt keine Nachpruefung. */
const istGeraten = (frage: VerbuchbareFrage, korrekt: boolean, opt: VerbuchOptionen): boolean =>
  korrekt && opt.geraten === true && !istUnterricht(frage);

/** A130 R3 (ZI V4, E096 F9): nur diese Typen bekommen nach der ersten richtigen Antwort eine Nachpruefung. */
const NACHPRUEF_TYPEN: ReadonlySet<string> = new Set(["mc", "mehrfach", "mtf"]);
/** A130 R4 (LS V2): so viele Antworten je Thema merkt `themaVerlauf`. */
const THEMA_VERLAUF_LAENGE = 10;

/* --- Fehler-Deck ---
   ⚠️ M09 bekommt ein Erstintervall von 0 Tagen: eine falsch beantwortete Frage
      der Klausurvorbereitung ist SOFORT wieder faellig und kommt noch in
      derselben Sitzung zurueck. Wer am Vorabend einer Klausur uebt, bekaeme
      seine Fehler sonst erst am Pruefungsmorgen wieder vorgelegt. */
function bucheDeck(
  deck: Lernstand["fehlerDeck"],
  frage: VerbuchbareFrage,
  korrekt: boolean,
  jetzt: number,
  keinFehlerDeck: boolean | undefined,
  opt: VerbuchOptionen = {},
): void {
  if (istGeraten(frage, korrekt, opt)) {
    const k = opt.deckFuer === undefined ? undefined : deck[opt.deckFuer];
    if (k && fehlerKarte(k)) fdFehlerKarteWartet(k, jetzt);
    fdGeraten(deck, frage.id, jetzt);
    return;
  }
  bucheGegenstueck(deck, frage, korrekt, jetzt, opt);
  if (korrekt) schreibeAnderenGut(deck, frage, jetzt, opt);
  bucheEigeneKarte(deck, frage, korrekt, jetzt, keinFehlerDeck, opt);
}

/** A130: ist der Eintrag eine Fehler-Karte? (Gleiche Regel wie `istFehlerKarte` in `fehlerdeck.ts` – hier
    lokal, weil `fehlerdeck.ts` diese Datei importiert und ein Ring-Import die Ladereihenfolge bricht.) */
function fehlerKarte(e: Deck[string] | undefined): boolean {
  return !!e && (e.art === undefined || e.art === "fehler");
}

/* E3 (PLAN_E3 §6): ein Gegenstueck bucht auf seine Deck-Karte K. Richtig schreibt gut (sicher → K raus),
   falsch und „halb gewusst“ setzen K zurueck. Fehlt `deck[K]`, passiert nichts (pruefer Fund 7).
   Die Frage selbst wird danach wie bisher gebucht (eigener Eintrag nur bei „falsch“, Entscheid „je Frage“). */
function bucheGegenstueck(
  deck: Lernstand["fehlerDeck"],
  frage: VerbuchbareFrage,
  korrekt: boolean,
  jetzt: number,
  opt: VerbuchOptionen,
): void {
  const karte = opt.deckFuer;
  /* A130: Gutschrift nur fuer FEHLER-Karten (pruefer 9.1). */
  if (!karte || karte === frage.id || !fehlerKarte(deck[karte])) return;
  const original = opt.frageZu?.(karte);
  const punkt = frage.wissenspunkt ?? opt.frageZu?.(frage.id)?.wissenspunkt;
  if (!original?.wissenspunkt || !punkt || punkt.id !== original.wissenspunkt.id) return;
  if (korrekt) {
    fdPunktRichtig(deck, karte, frage.id, typpunkte(frage.typ), punkt.naehe, punktZiel(typpunkte(original.typ)), jetzt,
      istUnterricht(original));
  } else {
    fdPunktFalsch(deck, karte, jetzt, istUnterricht(original) ? CONFIG.fdTageFehlerUnterricht : undefined);
  }
}

/* A130 R2 (WP V5), Nutzer-Entscheide 10.12.2026: JEDER richtige Treffer einer Frage mit Wissenspunkt – nicht nur
   der Gegenstueck-Zug (`deckFuer`), auch Tagesserie, Regelfall, Markiert – schreibt allen ANDEREN Fehler-Karten
   desselben Punkts gut („Bei jedem Treffer“), und zwar nur `gut`/`gez`; `streak`/`due` bleiben („Nur gut/gez
   buchen“, `fdPunktNurGut`). Ausgenommen: die eigene Karte (`bucheEigeneKarte`) und die Gegenstueck-Karte K
   (`bucheGegenstueck` bucht sie voll). Nur Fehler-Karten (Plan 9.1); ohne `frageZu` passiert nichts. */
function schreibeAnderenGut(
  deck: Lernstand["fehlerDeck"],
  frage: VerbuchbareFrage,
  jetzt: number,
  opt: VerbuchOptionen,
): void {
  const zu = opt.frageZu;
  if (!zu) return;
  const punkt = frage.wissenspunkt ?? zu(frage.id)?.wissenspunkt;
  if (!punkt) return;
  for (const andere of Object.keys(deck)) {
    if (andere === opt.deckFuer || andere === frage.id || !fehlerKarte(deck[andere])) continue;
    const o = zu(andere);
    if (o?.wissenspunkt?.id !== punkt.id) continue;
    fdPunktNurGut(deck, andere, frage.id, typpunkte(frage.typ), punkt.naehe, punktZiel(typpunkte(o.typ)), jetzt,
      istUnterricht(o));
  }
}

/** Die eigene Deck-Karte der beantworteten Frage (wie vor E3). */
function bucheEigeneKarte(
  deck: Lernstand["fehlerDeck"],
  frage: VerbuchbareFrage,
  korrekt: boolean,
  jetzt: number,
  keinFehlerDeck: boolean | undefined,
  opt: VerbuchOptionen,
): void {
  const fdTage = istUnterricht(frage) ? CONFIG.fdTageFehlerUnterricht : undefined;
  const d = deck as Deck;
  const e = d[frage.id];
  if (e && !fehlerKarte(e)) {
    bucheNachpruefung(d, e, frage.id, korrekt, jetzt, fdTage, opt);
  } else if (e) {
    bucheFehlerKarte(d, e, frage, korrekt, jetzt, fdTage, opt);
  } else if (!korrekt && !keinFehlerDeck) {
    fdOnWrong(d, frage.id, jetzt, fdTage);
    d[frage.id]!.seit = jetzt;
  }
}

/* A130 R3: Nachpruefung. Richtig, wenn faellig (oder „Kann ich schon“) -> weg; richtig VOR der Faelligkeit
   aendert nichts (die Pruefung steht noch aus). Falsch, auch „halb gewusst“ -> wieder Fehler-Karte mit
   NEUEM `seit` (pruefer 9.1). */
function bucheNachpruefung(
  d: Deck, e: Deck[string], id: string, korrekt: boolean, jetzt: number, fdTage: number | undefined, opt: VerbuchOptionen,
): void {
  if (korrekt) { if (opt.kannIchSchon || e.due <= jetzt) delete d[id]; }
  else { fdOnWrong(d, id, jetzt, fdTage); d[id]!.seit = jetzt; }
}

/** Eine bestehende Fehler-Karte der Frage buchen. */
function bucheFehlerKarte(
  d: Deck, e: Deck[string], frage: VerbuchbareFrage, korrekt: boolean, jetzt: number, fdTage: number | undefined,
  opt: VerbuchOptionen,
): void {
  /* E3: das ORIGINAL einer Punkt-Karte tritt bei „richtig“ nicht ueber die Serie aus (nur wenn der Punkt sicher ist). */
  const hatPunkt = !!(frage.wissenspunkt ?? opt.frageZu?.(frage.id)?.wissenspunkt);
  if (korrekt && opt.kannIchSchon) {
    /* A130 R2 (WP V1): „Kann ich schon“ auf das Original = Austritt, ohne 7-Tage-Frist (der Lerner sagt es selbst). */
    delete d[frage.id];
  } else if (korrekt && hatPunkt) {
    fdPunktOriginalRichtig(d, frage.id, jetzt);
  } else if (korrekt) {
    /* A130 R2: ohne Punkt tritt die Karte nach `fdStreakWeg` Treffern aus – aber erst 7 Tage nach `seit`
       (`fdAustritt`, F12). M09 ausgenommen: die Klausurvorbereitung hat keine Wochen. */
    const seit = merkeSeit(e, jetzt);
    fdOnCorrect(d, frage.id, jetzt);
    if (!d[frage.id] && !istUnterricht(frage)) { d[frage.id] = { ...e, seit }; fdAustritt(d, frage.id, jetzt); }
  } else {
    const seit = merkeSeit(e, jetzt);
    fdOnWrong(d, frage.id, jetzt, fdTage);
    d[frage.id]!.seit = seit;
  }
}

/** A130 R3 (ZI V4, F9): erste richtige Antwort einer mc/mehrfach/mtf-Frage -> `geprueft` (einmal je Frage)
    und eine Nachpruefung in 21 Tagen, wenn die Frage keinen Deck-Eintrag hat. Nicht bei M09, Generator,
    „Kann ich schon“ und Wegen ohne Fehler-Deck. */
function merkeErstenTreffer(s: Lernstand, frage: VerbuchbareFrage, jetzt: number, opt: VerbuchOptionen): void {
  if (opt.kannIchSchon || opt.keinFehlerDeck || istUnterricht(frage) || !NACHPRUEF_TYPEN.has(frage.typ)) return;
  const g = (s.geprueft ??= {});
  if (Object.prototype.hasOwnProperty.call(g, frage.id)) return;
  g[frage.id] = jetzt;
  fdNachpruefungAnlegen(s.fehlerDeck, frage.id, jetzt);
}

/** A130 R4 (LS V2, pruefer 9.2 „D bucht themaVerlauf“): die letzten 10 Antworten je Thema, 1 = richtig. */
function bucheThemaVerlauf(s: Lernstand, frage: VerbuchbareFrage, korrekt: boolean): void {
  if (!frage.thema || frage.typ === "generator") return;
  const v = (s.themaVerlauf ??= {});
  const liste = (v[themaKey(frage.modul, frage.thema)] ??= []);
  liste.push(korrekt ? 1 : 0);
  while (liste.length > THEMA_VERLAUF_LAENGE) liste.shift();
}

/** Bucht eine beantwortete Frage und liefert den NEUEN Stand.

    ⛔ Die Vorlage (`app_verbuchen.js`) aendert den Stand an Ort und Stelle, weil
       die alte Oberflaeche ihn danach einfach neu zeichnet. React braucht ein
       neues Objekt, sonst sieht es die Aenderung nicht. Kopiert wird ueber JSON —
       genau die Form, in der der Stand ohnehin gespeichert wird, also verliert
       die Kopie nichts, was ueberhaupt ueberleben koennte. */
export function verbuche(
  stand: Lernstand,
  frage: VerbuchbareFrage,
  korrekt: boolean,
  opt: VerbuchOptionen = {},
): Lernstand {
  const jetzt = typeof opt.heute === "number" ? opt.heute : Date.now();
  const s = jsonKopie(stand);

  /* --- Statistik je Modul und je Feinthema --- */
  zaehleAntwort(s, frage.modul, korrekt);
  zaehleAntwort(s, "T:" + frage.modul + ":" + frage.thema, korrekt);

  /* --- die letzten 30 Antworten (Adaptivitaet) --- */
  const antworten = s.antworten;
  antworten.push({ richtig: korrekt });
  if (antworten.length > 30) antworten.shift();

  zaehleHeute(s, jetzt);

  /* A130: `geprueft` VOR dem Deck lesen – eine Frage, die gerade erst ins Deck kam (falsch), bekommt keine. */
  const ersterTreffer = korrekt && !s.fehlerDeck[frage.id] && !istGeraten(frage, korrekt, opt);
  bucheDeck(s.fehlerDeck, frage, korrekt, jetzt, opt.keinFehlerDeck, opt);
  if (ersterTreffer) merkeErstenTreffer(s, frage, jetzt, opt);
  bucheThemaVerlauf(s, frage, korrekt);

  /* --- adaptive Stufe JE THEMA ---
     Nur im Automatik-Modus; "manuell" bleibt Uebersteuerung durch den Lerner.
     Generator-Pseudofragen tragen kein echtes Thema und werden nicht gewertet. */
  if (s.levelModus === "auto" && frage.thema && frage.typ !== "generator") {
    adaptivBuchen(
      s.themaLevel,
      s.themaTrack,
      themaKey(frage.modul, frage.thema),
      korrekt,
      s.level,
    );
  }

  return s;
}

/** Merkt sich, dass eine Frage gezeigt wurde — getrennt vom Verbuchen, weil die
    alte App es auch trennt (app_seiten.js: `seen` beim Ziehen, `lastShown` beim
    Zeichnen). `lastShown` ist auf 50 begrenzt; daran haengt die Sperrfrist. */
export function merkeGezeigt(stand: Lernstand, id: string): Lernstand {
  const s = jsonKopie(stand);
  s.seen[id] = true;
  const zuletzt = s.lastShown;
  zuletzt.push(id);
  if (zuletzt.length > 50) zuletzt.shift();
  return s;
}

/* ------------------------------------------------------------------ das Urteil */

/** Was gebucht werden soll — oder `null`, wenn es dafuer noch zu frueh ist. */
export interface Buchung {
  korrekt: boolean;
  keinFehlerDeck: boolean;
}

/** Typen, bei denen der MENSCH urteilt: `freitext` und `erklaeren` haben in
    `TYP` keinen Bewerter. Dort wird erst gebucht, wenn er sich eingeschaetzt hat. */
export const EIGENES_URTEIL: ReadonlySet<string> = new Set(["freitext", "erklaeren"]);

/** Leitet aus Typ, Antwort und Maschinen-Urteil die Buchung ab.

    ⛔ DIE MITTE ZAEHLT ALS NICHT RICHTIG, KOMMT ABER NICHT INS FEHLER-DECK.
       So macht es die alte App (app_loeser.js:704 —
       `fertig(o[2] === true, { keinFehlerDeck: o[2] === null })`), und daran
       haengt der Lernrhythmus: "halb gewusst" soll nicht wie "nicht gewusst"
       behandelt werden, aber auch nicht als Treffer durchgehen.

    ⚠️ `aufgegeben` ist eine NEUE Entscheidung, nicht geerbt: die alte App kennt
       keinen Aufgeben-Knopf. Gebucht wird als falsch UND mit Fehler-Deck — genau
       die Frage, die man nicht konnte, soll wiederkommen. */
export function urteilAus(
  typ: string,
  antwort: unknown,
  maschinenUrteil: unknown,
  aufgegeben = false,
): Buchung | null {
  if (EIGENES_URTEIL.has(typ)) {
    if (aufgegeben) return null;   // der Mensch urteilt noch, auch nach "Aufgeben"
    const selbst = istObjekt(antwort) ? antwort.selbst : undefined;   // N38 Q1: vorher behauptet
    if (selbst === undefined) return null;
    return { korrekt: selbst === true, keinFehlerDeck: selbst === null };
  }
  if (BESTAETIGUNG.has(typ)) return urteilNeu(maschinenUrteil, aufgegeben);
  if (aufgegeben) return { korrekt: false, keinFehlerDeck: false };
  const korrekt =
    maschinenUrteil === true ||
    (typeof maschinenUrteil === "object" &&
      maschinenUrteil !== null &&
      (maschinenUrteil as { korrekt?: boolean }).korrekt === true);
  return { korrekt, keinFehlerDeck: false };
}

/** G1 (16.12.2026, PLAN_IHK_TYPEN 2.7): das Maschinen-Urteil eines neuen Typs (`BESTAETIGUNG`) –
    der Anteil 0..1 aus `neutypen/vorschlag.ts` und ob der Lerner noch bestaetigen muss. */
export interface NeuUrteil {
  anteil: number;
  /** wahr, solange unsichere Elemente da sind und die Bestaetigung nicht `fertig` ist. */
  offen: boolean;
}

function istNeuUrteil(x: unknown): x is NeuUrteil {
  return istObjekt(x) && istEndlich(x.anteil) && typeof x.offen === "boolean";
}

/** Buchungsregel 2.7 fuer die neuen Typen.
    ⛔ Aufgeben = falsch UND Fehler-Deck (F9): es gibt keine Antwort zum Bestaetigen.
    ⛔ Offen (unsichere Elemente, nicht `fertig`) = noch nichts buchen – sonst landete eine halb bestaetigte Antwort
       sofort als falsch im Fehler-Deck (der Fehler vor G1: `grade()` ist fuer neue Typen `null`).
    Richtig nur bei vollem Anteil, sonst ab ½ kein Fehler-Deck (F2, wie die Mitte bei `freitext`).
    Ein fehlendes oder kaputtes Urteil bucht nicht – ein neuer Typ wird nie still als falsch gebucht. */
function urteilNeu(urteil: unknown, aufgegeben: boolean): Buchung | null {
  if (aufgegeben) return { korrekt: false, keinFehlerDeck: false };
  if (!istNeuUrteil(urteil) || urteil.offen) return null;
  /* `keinFehlerDeck` nur fuer die Mitte – richtig bucht wie bei `freitext` mit `false` (oben `selbst === null`). */
  const korrekt = urteil.anteil === 1;
  return { korrekt, keinFehlerDeck: !korrekt && urteil.anteil >= 0.5 };
}
