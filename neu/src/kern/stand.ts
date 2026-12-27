/* ============================================================================
   DER LERNSTAND DES NEUBAUS (N31, E17 + E25-E28 in docs/plaene/PLAN_NEUBAU.md)

   ⛔⛔ DAS IST DER EINZIGE TEIL DES PROGRAMMS, DEN MAN NICHT NEU BAUEN KANN.
      Fragen, Bewertung, Oberflaeche - alles liesse sich wiederherstellen. Was
      der Lerner in Monaten geuebt hat, nicht.

   ►► SEIT N31 EIN EIGENER SCHLUESSEL (`fisi_ap1_stand`) MIT EIGENER VERSION.
      Bis N30 teilte der Neubau `ap1v2_state` mit der alten App. Seit E17 ist die
      alte App nur noch Referenz und ihr Lernstand ohne Wert: `ap1v2_state` wird
      NICHT mehr gelesen - und NICHT geloescht (die alte App laeuft bis N29 weiter).

   ►► DREI SICHERUNGEN BEIM LADEN:
      1. `migriere` - eine KETTE (v1->v2->...), je Schritt eine Funktion und ein Test.
      2. `pruefe`  - jedes Feld gegen seinen Typ. Ein kaputtes Feld wird zur Vorgabe,
         ein unbekanntes wird verworfen - beides als REPARATUR gemeldet (E25/E28),
         nie als Absturz.
      3. Unlesbarer Text (und ein Stand aus einer NEUEREN Fassung) wird VOR dem
         Weiterarbeiten nach `fisi_ap1_stand_defekt` gesichert (E26). Klappt die
         Sicherung nicht, wird nicht geschrieben - sonst waere der erste Klick
         der endgueltige Verlust.
   ============================================================================ */
import { unerreichbar } from "./da.ts";
import { istEndlich, istObjekt, istText } from "./pruefe.ts";

/** Der Schluessel des Neubaus. ⛔ Nicht `ap1v2_state` (E17). */
export const LS_SCHLUESSEL = "fisi_ap1_stand";
/** Hierhin wandert, was nicht gelesen werden konnte (E26). Eine LISTE, nie ueberschrieben. */
export const DEFEKT_SCHLUESSEL = "fisi_ap1_stand_defekt";
/** Der Schluessel der alten App - nur genannt, damit ein Test beweisen kann, dass er unberuehrt bleibt. */
export const ALT_SCHLUESSEL = "ap1v2_state";

/** Die Fassung des Schemas. Jede Erhoehung braucht einen Schritt in MIGRATIONEN. */
export const STAND_VERSION = 6;

const VORGABE = {
  tagesziel: 20,
  simAnzahl: 40,
  /** A130 F4 (E096, 09.12.2026): AP1-Termin, vom Nutzer bestaetigt. Format wie `<input type=date>`. */
  pruefungsdatum: "2027-02-24",
  /** A130 F3 (E096): Vorgabe fuer ALLE Staende, auch bestehende mit „beide“ (Schritt 3 -> 4). */
  uebenAP: "ap1",
} as const;

/** Ein Zaehler je Modul, Feinthema (`T:<modul>:<thema>`) oder Generator (`GEN:<art>`). */
interface StatEintrag { richtig: number; gesamt: number }
/** Ein Eintrag im Fehler-Deck: Treffer in Folge und naechste Faelligkeit (ms).
    E3 (08.12.2026): `gut` = Gutschrift des Wissenspunkts, `gez` = schon gutgeschriebene Frage-IDs.
    Beide optional, keine neue STAND_VERSION: fehlen heisst 0 bzw. leer (gleich in `kern/lernen.ts`). */
interface DeckEintrag {
  streak: number; due: number; gut?: number; gez?: string[];
  /** A130 R3/R4: Kartentyp. Fehlt = "fehler" (alle Karten vor Fassung 4). "pruefung" = Nachpruefung,
      laeuft ueber den eigenen Platz, nicht ueber den Fehler-Platz. Optional, keine Migration. */
  art?: "fehler" | "pruefung";
  /** A130 R4/F7/F12: Zeitpunkt (ms) des ERSTEN Eintrags – Grundlage des 7-Tage-Abstands. Fehlt = unbekannt,
      zaehlt ab der Umstellung. Optional, keine Migration. */
  seit?: number;
}
/** Ein Durchgang der Pruefungssimulation. Geschrieben wird er vollstaendig (`verbucheSimulation`:
    datum, prozent, note, punkte, gesamt, zeitSek); GERECHNET wird mit `prozent` und `datum` (Lernplan) – der Rest wird
    nur angezeigt und bleibt deshalb ungeprueft (`unknown`), statt einen Durchgang wegen einer
    Anzeigezeile zu verwerfen. */
interface SimEintrag {
  prozent: number;
  datum?: unknown;
  note?: unknown;
  punkte?: unknown;
  gesamt?: unknown;
  zeitSek?: unknown;
  /** S1: Es fehlen noch Bewertungen des Lerners. Der Eintrag zaehlt weder im Verlauf noch in der Schaetzung (`istBestaetigt`). */
  vorlaeufig?: unknown;
  /** S4: der Name der festen Uebungspruefung (`uebungssatz.ts`). Fehlt bei gezogenen Pruefungen und bei Eintraegen bis v2.15.0. */
  satz?: unknown;
  /** K2: wann die Pruefung begann. Daran erkennt ein kopierter Tab, dass sie schon gebucht ist. Fehlt bei Eintraegen bis v2.15.0. */
  startTs?: unknown;
}

/** S4 (Nutzer-Entscheid 25.12.2026 Nr. 11): Wer dieselbe Uebungspruefung noch einmal schreibt, kennt die Fragen. In die Schaetzung geht nur
    der erste Durchgang, auch wenn er leer oder nicht fertig bewertet ist: Die Loesungen standen danach da. */
export const ersteDurchgaenge = <E extends { satz?: unknown }>(historie: readonly E[]): E[] =>
  historie.filter((e, i) => typeof e.satz !== "string" || historie.findIndex((x) => x.satz === e.satz) === i);

/** S1 (Nutzer-Entscheid 25.12.2026): In Verlauf und Schaetzung geht nur ein fertig bewertetes Ergebnis. Eintraege von frueher tragen
    kein Feld und zaehlen weiter. */
export const istBestaetigt = (e: { vorlaeufig?: unknown }): boolean => e.vorlaeufig !== true;

/** Der Lernstand. ⛔ KEIN Index `[weiteres: string]`: unbekannte Felder werden
    beim Laden verworfen und gemeldet (E25) - der Typ sagt, was es gibt. */
export interface Lernstand {
  /* --- was der Lerner erarbeitet hat: der unersetzliche Teil --- */
  seen: Record<string, unknown>;
  lastShown: string[];
  antworten: Array<{ richtig: boolean }>;
  seenUnterricht: Record<string, unknown>;
  fehlerDeck: Record<string, DeckEintrag>;
  notizen: Record<string, unknown>;
  statistik: Record<string, StatEintrag>;
  dailyCounts: Record<string, number>;
  simHistorie: SimEintrag[];
  themaLevel: Record<string, number>;
  themaTrack: Record<string, boolean[]>;
  /** A130 R4 (LS V2): je Thema (`<modul>|<thema>`) die letzten 10 Antworten, 1 = richtig, 0 = falsch,
      aelteste zuerst. Anders als `themaTrack` wird die Liste nie geleert. Seit Fassung 4. */
  themaVerlauf: Record<string, Array<0 | 1>>;
  /** A130 R4 (ZI V4, F9): Frage-ID -> ms der ERSTEN richtigen Antwort. Einmal je Frage – Grundlage der
      21-Tage-Nachpruefung (nur mc/mehrfach/mtf). Seit Fassung 4. */
  geprueft: Record<string, number>;
  /** A130 R4 (ZI V8): Generator-Art -> Treffer in Folge (`GEN:<art>` hat nur richtig/gesamt). Seit Fassung 4. */
  genSerie: Record<string, number>;
  /** U1: Teil einer Fallaufgabe (`FALL-03-t1`) -> letztes Ergebnis beim Üben, 1 = richtig. Seit Fassung 6. */
  fallTeile: Record<string, 0 | 1>;
  /** U2: die zuletzt abgegebene Pruefung samt Fragen und Antworten, zum Nacharbeiten. Genau eine; gelesen und geprueft in
      `kern/letztepruefung.ts`. `null` = keine. Seit Fassung 6. */
  letztePruefung: Record<string, unknown> | null;
  markiert: Record<string, unknown>;
  meldungen: Record<string, unknown>;
  /** „Kann ich schon“ (Nutzer-Wunsch 25.11.2026, kern/gekonnt.ts): Pool-Kennung -> Zeitpunkt in ms.
      Solche Fragen zieht weder Üben noch Tagesserie noch das Fehler-Deck. Seit Fassung 2. */
  gekonnt: Record<string, unknown>;
  uebenZaehler: number;
  level: number;

  /* --- Einstellungen und Sitzungsreste --- */
  levelModus: string;
  module: string[];
  tagesziel: number;
  pruefungsdatum: string;
  theme: string | null;
  simAnzahl: number;
  simUsedIds: string[];
  serieDone: string;
  lastTyp: string;
  inklAP2: boolean;
  uebenAP: string;
  gebiete: string[];
  themen: string[];
  wirtschaftNur: boolean;
  abrufAn: boolean;
  simDauerMin: number;
  relevanzGewichtung: boolean;
  ariaAltTexte: boolean;
  typHilfeAus: Record<string, unknown>;
  glossarTip: boolean;
  markierenAn: boolean;
  /** Runde 426 Weg B: im Regelfall nur Pruefformen ziehen (`auswahl.ts` `nurPruefform`). Seit Fassung 5. */
  pruefungsform: boolean;
  /** U4: „Wie sicher bist du?“ beim Üben (Versuch, Vorgabe aus). Seit Fassung 6. */
  sicherheitAn: boolean;
  panelOffen: Record<string, unknown>;
  /** E1-Timer (Nutzer-Entscheid 07.12.2026 „In den Lernstand“): ms des letzten „Start“ im Einstieg, 0 = nie.
      Neu geladen auf `#ueben` binnen 2 h übt es weiter (`kern/einstieg.ts` `weiterUeben`). Seit Fassung 3. */
  auswahlZeit: number;

  /* --- Verwaltung --- */
  version: number;
  /** Zaehlt jedes Schreiben hoch - die zweite Sicherung gegen einen zweiten Tab (E27 Punkt 5). */
  rev: number;
}

export function leererStand(): Lernstand {
  return {
    seen: {}, lastShown: [], antworten: [],
    seenUnterricht: {},
    fehlerDeck: {}, notizen: {}, statistik: {}, dailyCounts: {},
    simHistorie: [],
    themaLevel: {}, themaTrack: {}, themaVerlauf: {}, geprueft: {}, genSerie: {}, fallTeile: {}, letztePruefung: null,
    markiert: {}, meldungen: {}, gekonnt: {},
    uebenZaehler: 0, level: 1,
    levelModus: "auto",
    module: [],
    tagesziel: VORGABE.tagesziel,
    pruefungsdatum: VORGABE.pruefungsdatum, theme: null,
    simAnzahl: VORGABE.simAnzahl, simUsedIds: [],
    serieDone: "", lastTyp: "",
    inklAP2: false, uebenAP: VORGABE.uebenAP,
    gebiete: [], themen: [],
    wirtschaftNur: false, abrufAn: true,
    simDauerMin: 90,
    relevanzGewichtung: true, ariaAltTexte: false,
    typHilfeAus: {}, glossarTip: true, markierenAn: false, pruefungsform: false, sicherheitAn: false,
    panelOffen: {},
    auswahlZeit: 0,
    version: STAND_VERSION,
    rev: 0,
  };
}

/** Die Art je Feld - die Grundlage von `pruefe`. */
type Art = "objekt" | "objektOderNull" | "liste" | "zahl" | "ganz" | "text" | "textOderNull" | "janein";

export const SCHEMA: Record<keyof Lernstand, Art> = {
  seen: "objekt", lastShown: "liste", antworten: "liste", seenUnterricht: "objekt",
  fehlerDeck: "objekt", notizen: "objekt", statistik: "objekt", dailyCounts: "objekt",
  simHistorie: "liste", themaLevel: "objekt", themaTrack: "objekt", themaVerlauf: "objekt", geprueft: "objekt",
  genSerie: "objekt", fallTeile: "objekt", letztePruefung: "objektOderNull", markiert: "objekt",
  meldungen: "objekt", gekonnt: "objekt", uebenZaehler: "zahl", level: "zahl",
  levelModus: "text", module: "liste", tagesziel: "zahl", pruefungsdatum: "text",
  theme: "textOderNull", simAnzahl: "zahl", simUsedIds: "liste", serieDone: "text",
  lastTyp: "text", inklAP2: "janein", uebenAP: "text", gebiete: "liste", themen: "liste",
  wirtschaftNur: "janein", abrufAn: "janein", simDauerMin: "zahl",
  relevanzGewichtung: "janein", ariaAltTexte: "janein", typHilfeAus: "objekt",
  glossarTip: "janein", markierenAn: "janein", pruefungsform: "janein", sicherheitAn: "janein", panelOffen: "objekt",
  auswahlZeit: "zahl",
  version: "ganz", rev: "ganz",
};

/** N38 Q1: `passt("ganz", v)` als Typwaechter – spart `v as number` danach. */
function istGanz(v: unknown): v is number { return passt("ganz", v); }
function passt(art: Art, v: unknown): boolean {
  switch (art) {
    case "objekt": return istObjekt(v);
    case "objektOderNull": return v === null || istObjekt(v);
    case "liste": return Array.isArray(v);
    case "zahl": return istEndlich(v);
    case "ganz": return typeof v === "number" && Number.isInteger(v) && v >= 0;
    case "text": return istText(v);
    case "textOderNull": return v === null || istText(v);
    case "janein": return typeof v === "boolean";
    default: return unerreichbar(art, "passt");
  }
}

/* --------------------------------------------------------------- Inhalt */
/* Seit dem Nutzer-Entscheid E62 (27.09.2026) prueft `pruefe` bei den Feldern in `INHALT` auch den INHALT: jeder
   Eintrag einer Liste bzw. jeder Wert eines Objekts muss die Form haben, in der die App ihn SCHREIBT
   (gemessen an allen Schreibstellen: verbuchen, merkeGezeigt, verbucheZufall/-Gantt/-Netzplan,
   verbucheSimulation, fdOnWrong/fdOnCorrect, adaptivBuchen, Ueben/Simulation).
   ⛔ Verworfen wird nur der EINZELNE kaputte Eintrag, nie das ganze Feld – und jede Verwerfung ist
      eine Reparatur: `lade` sichert dann den Rohtext (E26) und die Einstellungen zeigen sie (E28).
   ⚠️ Geprueft wird nur, womit die App RECHNET – nicht jede Nebenbedingung, die sie beim Schreiben
      einhaelt: `richtig <= gesamt` wird NICHT verlangt, und bei `simHistorie` nur `prozent` (der Rest
      ist Anzeige). Eine Regel, die echte Lerndaten wegen einer Nebensache verwirft, waere ein Verlust
      ohne Gewinn. */
type Inhaltsregel = (v: unknown) => boolean;
const istZaehler = (v: unknown): v is number => istEndlich(v) && v >= 0;

export const INHALT: Partial<Record<keyof Lernstand, Inhaltsregel>> = {
  lastShown: istText,
  simUsedIds: istText,
  gebiete: istText,
  themen: istText,
  module: istText,
  antworten: (v) => istObjekt(v) && typeof v.richtig === "boolean",
  statistik: (v) => istObjekt(v) && istZaehler(v.richtig) && istZaehler(v.gesamt),
  dailyCounts: istZaehler,
  themaLevel: istEndlich,
  themaTrack: (v) => Array.isArray(v) && v.every((b) => typeof b === "boolean"),
  fehlerDeck: (v) => istObjekt(v) && istEndlich(v.streak) && istEndlich(v.due) &&
    (v.gut === undefined || istEndlich(v.gut)) &&
    (v.gez === undefined || (Array.isArray(v.gez) && v.gez.every(istText))) &&
    (v.art === undefined || v.art === "fehler" || v.art === "pruefung") &&
    (v.seit === undefined || istEndlich(v.seit)),
  themaVerlauf: (v) => Array.isArray(v) && v.every((b) => b === 0 || b === 1),
  geprueft: istEndlich,
  genSerie: istZaehler,
  fallTeile: (v) => v === 0 || v === 1,
  simHistorie: (v) => istObjekt(v) && istEndlich(v.prozent),
  gekonnt: istEndlich,
};

/** Behaelt nur die Eintraege, die ihre Regel erfuellen; liefert den Wert und die Zahl der verworfenen.
    Eine Liste bleibt eine Liste (Reihenfolge erhalten), ein Objekt ein Objekt (Schluessel erhalten). */
export function siebe(v: unknown, regel: Inhaltsregel): { wert: unknown; verworfen: number } {
  if (Array.isArray(v)) {
    const gut = v.filter((e) => regel(e));
    return { wert: gut, verworfen: v.length - gut.length };
  }
  if (istObjekt(v)) {
    const gut: Record<string, unknown> = {};
    let verworfen = 0;
    for (const [k, e] of Object.entries(v)) {
      if (regel(e)) gut[k] = e;
      else verworfen++;
    }
    return { wert: gut, verworfen };
  }
  return { wert: v, verworfen: 0 };
}

/* ---------------------------------------------------------------- Kette */

/** Ein Schritt: hebt einen Stand von Fassung n auf n+1. Er bekommt eine Kopie. */
export type Migration = (s: Record<string, unknown>) => Record<string, unknown>;

/** Die Kette, Schluessel = Ausgangsfassung.
    1 -> 2 (25.11.2026): das Feld `gekonnt` („Kann ich schon“). Ohne diesen Schritt meldete `pruefe`
    bei JEDEM bisherigen Stand „Feld gekonnt fehlte“ als Reparatur und legte eine Sicherung an.
    2 -> 3 (07.12.2026): das Feld `auswahlZeit` (E1-Timer), aus demselben Grund.
    3 -> 4 (A130, E096 F3/F4/F8): `themaVerlauf`, `geprueft`, `genSerie`; `uebenAP` wird fuer ALLE auf "ap1"
    gesetzt (auch ein bewusst gewaehltes „beide“ oder „ap2“ – Nutzer-Entscheid F3); `pruefungsdatum` wird nur
    belegt, wenn es leer ist (ein selbst gesetztes Datum bleibt). Deck-Eintraege bleiben unveraendert.
    4 -> 5 (Runde 426 Weg B): das Feld `pruefungsform` (Schalter „Prüfungsform“), Vorgabe aus.
    5 -> 6 (U1, 25.12.2026): die Felder `fallTeile` (Fallaufgaben einzeln üben) und `letztePruefung` (U2, Prüfung nacharbeiten), dazu der Schalter
    `sicherheitAn` (U4), Vorgabe aus. */
export const MIGRATIONEN: Record<number, Migration> = {
  1: (s) => ({ ...s, gekonnt: istObjekt(s.gekonnt) ? s.gekonnt : {} }),
  2: (s) => ({ ...s, auswahlZeit: istEndlich(s.auswahlZeit) ? s.auswahlZeit : 0 }),
  3: (s) => ({
    ...s,
    themaVerlauf: istObjekt(s.themaVerlauf) ? s.themaVerlauf : {},
    geprueft: istObjekt(s.geprueft) ? s.geprueft : {},
    genSerie: istObjekt(s.genSerie) ? s.genSerie : {},
    uebenAP: VORGABE.uebenAP,
    pruefungsdatum: typeof s.pruefungsdatum === "string" && s.pruefungsdatum !== "" ? s.pruefungsdatum : VORGABE.pruefungsdatum,
  }),
  4: (s) => ({ ...s, pruefungsform: typeof s.pruefungsform === "boolean" ? s.pruefungsform : false }),
  5: (s) => ({ ...s, fallTeile: istObjekt(s.fallTeile) ? s.fallTeile : {}, letztePruefung: istObjekt(s.letztePruefung) ? s.letztePruefung : null,
    sicherheitAn: s.sicherheitAn === true }),
};

export interface Wanderung {
  stand: Record<string, unknown>;
  /** die Ausgangsfassungen der gelaufenen Schritte, in Reihenfolge */
  schritte: number[];
  /** gesetzt, wenn ein Schritt fehlt - dann ist NICHT weitergewandert worden */
  fehlt?: number;
}

/** Wandert Schritt fuer Schritt bis `ziel`. ⛔ Fehlt ein Schritt, bricht es ab und
    sagt welcher - ein uebersprungener Schritt waere ein still falsch gedeuteter Stand. */
export function migriere(
  s: Record<string, unknown>,
  kette: Record<number, Migration> = MIGRATIONEN,
  ziel: number = STAND_VERSION,
): Wanderung {
  let v = istGanz(s.version) && s.version >= 1 ? s.version : 1;
  let akt = s;
  const schritte: number[] = [];
  while (v < ziel) {
    const schritt = kette[v];
    if (!schritt) return { stand: akt, schritte, fehlt: v };
    akt = schritt({ ...akt });
    schritte.push(v);
    v += 1;
    akt.version = v;
  }
  return { stand: akt, schritte };
}

/* -------------------------------------------------------------- Pruefung */

export interface Pruefung {
  stand: Lernstand;
  /** je Reparatur ein Satz fuer die Einstellungen (E28) */
  reparaturen: string[];
}

function artVon(v: unknown): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return "Liste";
  return typeof v;
}

/** Legt jedes bekannte Feld gegen seine Art. Wirft nie. */
export function pruefe(roh: Record<string, unknown>): Pruefung {
  const stand = leererStand();
  /* N38 Q1: BEGRUENDET STEHEN GELASSEN (auch Z. `felder`): hier wird schemagetrieben kopiert –
     die Pruefung IST `passt(SCHEMA[feld], v)` darunter; die Umwandlung macht nur das Schreiben
     ueber den Feldnamen moeglich. */
  const ziel = stand as unknown as Record<string, unknown>;
  const reparaturen: string[] = [];
  const felder = Object.keys(SCHEMA) as (keyof Lernstand)[];
  const fehlend: string[] = [];
  for (const feld of felder) {
    if (feld === "version") continue;
    if (!Object.prototype.hasOwnProperty.call(roh, feld)) { fehlend.push(feld); continue; }
    const v = roh[feld];
    if (!passt(SCHEMA[feld], v)) {
      reparaturen.push(`Feld „${feld}“ war ${artVon(v)} statt ${SCHEMA[feld]} – Vorgabe gesetzt`);
      continue;
    }
    const regel = INHALT[feld];
    if (!regel) { ziel[feld] = v; continue; }
    const { wert, verworfen } = siebe(v, regel);
    ziel[feld] = wert;
    if (verworfen === 1) reparaturen.push(`Feld „${feld}“: 1 Eintrag in unbekannter Form – verworfen`);
    else if (verworfen > 1) reparaturen.push(`Feld „${feld}“: ${verworfen} Einträge in unbekannter Form – verworfen`);
  }
  /* Fehlende Felder als EINE Meldung - ein Teilstand ergaebe sonst Dutzende Zeilen. */
  if (fehlend.length === 1) reparaturen.push(`Feld „${fehlend[0]}“ fehlte – Vorgabe gesetzt`);
  else if (fehlend.length > 1) reparaturen.push(`${fehlend.length} Felder fehlten – Vorgabe gesetzt: ${fehlend.join(", ")}`);
  for (const feld of Object.keys(roh)) {
    if (!Object.prototype.hasOwnProperty.call(SCHEMA, feld)) {
      reparaturen.push(`Unbekanntes Feld „${feld}“ verworfen`);
    }
  }
  stand.version = STAND_VERSION;
  return { stand, reparaturen };
}

/* ------------------------------------------------------------- Sicherung */

export interface Sicherung { zeit: string; grund: string; roh: string }
/* N38 Q1: vorher galt jede Liste als Sicherungsliste (`p as Sicherung[]`). */
const istSicherung = (v: unknown): v is Sicherung =>
  istObjekt(v) && istText(v.zeit) && istText(v.grund) && istText(v.roh);

/** Haengt den Rohtext an die Liste unter DEFEKT_SCHLUESSEL (E26). Nie ueberschrieben;
    derselbe Text zweimal hintereinander wird nur einmal abgelegt. */
export function sichere(speicher: Storage, roh: string, grund: string, jetzt: number): boolean {
  try {
    const vorher = speicher.getItem(DEFEKT_SCHLUESSEL);
    let liste: Sicherung[] = [];
    if (vorher) {
      try {
        const p = JSON.parse(vorher) as unknown;
        /* passt ein Eintrag nicht, wird der ganze Rohtext EINE Sicherung – nichts geht verloren */
        liste = Array.isArray(p) && p.every(istSicherung) ? p : [{ zeit: "", grund: "unbekannt", roh: vorher }];
      } catch {
        liste = [{ zeit: "", grund: "unbekannt", roh: vorher }];
      }
    }
    if (liste.length > 0 && liste[liste.length - 1]?.roh === roh) return true;
    liste.push({ zeit: new Date(jetzt).toISOString(), grund, roh });
    speicher.setItem(DEFEKT_SCHLUESSEL, JSON.stringify(liste));
    return true;
  } catch {
    return false;
  }
}

/** Die abgelegten Sicherungen - fuer die Einstellungen. Wirft nie. */
export function sicherungen(speicher: Storage | undefined = sichererSpeicher()): Sicherung[] {
  try {
    const p = speicher ? (JSON.parse(speicher.getItem(DEFEKT_SCHLUESSEL) ?? "[]") as unknown) : [];
    return Array.isArray(p) ? p.filter(istSicherung) : [];   // nur Anzeige: Unlesbares faellt weg
  } catch {
    return [];
  }
}

/** Loescht EINE Sicherung – nur auf Klick (Lehre N10), nie von selbst. `false`, wenn es nicht ging. */
export function loescheSicherung(weg: Sicherung, speicher: Storage | undefined = sichererSpeicher()): boolean {
  if (!speicher) return false;
  try {
    const p = JSON.parse(speicher.getItem(DEFEKT_SCHLUESSEL) ?? "[]") as unknown;
    if (!Array.isArray(p)) return false;
    const i = p.findIndex((e) => istSicherung(e) && e.zeit === weg.zeit && e.grund === weg.grund && e.roh === weg.roh);
    if (i < 0) return false;
    const rest = p.filter((_, n) => n !== i);
    if (rest.length === 0) speicher.removeItem(DEFEKT_SCHLUESSEL);
    else speicher.setItem(DEFEKT_SCHLUESSEL, JSON.stringify(rest));
    return true;
  } catch {
    return false;
  }
}

/* ----------------------------------------------------------------- Laden */

/** Was beim Laden herauskam. ⛔ Ein still verschluckter Lesefehler sieht aus wie ein neuer Lerner. */
export type Ladebefund = "gelesen" | "leer" | "unlesbar";

export interface Ladeergebnis {
  stand: Lernstand;
  befund: Ladebefund;
  /** was `pruefe` repariert hat (und warum gesichert wurde) */
  reparaturen: string[];
  /** Ausgangsfassungen der gelaufenen Kettenschritte */
  gewandert: number[];
  /** A130 F3: was die Wanderung am bestehenden Stand UMGESTELLT hat (Saetze fuer die einmalige Anzeige).
      ⛔ Keine Reparatur: loest keine Sicherung aus. */
  umgestellt: string[];
  /** true, wenn der Rohtext nach DEFEKT_SCHLUESSEL gesichert wurde */
  gesichert: boolean;
  /** ⛔ false: der verlustreiche Rohtext konnte NICHT gesichert werden (oder der
      Speicher ist nicht lesbar) - dann darf nichts geschrieben werden (E26). */
  schreibenErlaubt: boolean;
}

function ergebnis(stand: Lernstand, befund: Ladebefund, rest: Partial<Ladeergebnis> = {}): Ladeergebnis {
  return { stand, befund, reparaturen: [], gewandert: [], umgestellt: [], gesichert: false, schreibenErlaubt: true, ...rest };
}

/** Wanderung 3 (A130): was sich fuer den Lerner sichtbar umgestellt hat – aus dem Stand VOR der Wanderung. */
function umstellHinweise(s: { uebenAP?: unknown; pruefungsdatum?: unknown }): string[] {
  const hinweise: string[] = [];
  const teil = s.uebenAP === "beide" ? "Beide" : s.uebenAP === "ap2" ? "Nur AP2" : null;
  if (teil) hinweise.push(`Der Prüfungsteil steht jetzt auf „Nur AP1“ (vorher „${teil}“). Du kannst ihn in den Einstellungen wieder ändern.`);
  if (typeof s.pruefungsdatum !== "string" || s.pruefungsdatum === "") hinweise.push("Das Prüfungsdatum ist auf den 24.02.2027 gestellt.");
  return hinweise;
}

/** Liest den Lernstand. Wirft nie. ⛔ Liest `ap1v2_state` nicht (E17). */
export function lade(speicher: Storage | undefined = sichererSpeicher(), jetzt: number = Date.now()): Ladeergebnis {
  return ladeMit(speicher, jetzt, sichere);
}
/** Nur ansehen, ohne Sicherung anzulegen (Zuschauer-Tab, `lernstandort.ts`); `schreibenErlaubt` ist bei Verlust false. */
export const seheNach = (speicher: Storage | undefined, jetzt: number): Ladeergebnis => ladeMit(speicher, jetzt, () => false);

function ladeMit(speicher: Storage | undefined, jetzt: number, sicherung: typeof sichere): Ladeergebnis {
  if (!speicher) return ergebnis(leererStand(), "unlesbar", { schreibenErlaubt: false });
  let roh: string | null;
  try {
    roh = speicher.getItem(LS_SCHLUESSEL);
  } catch {
    return ergebnis(leererStand(), "unlesbar", { schreibenErlaubt: false });
  }
  if (roh === null || roh === "") return ergebnis(leererStand(), "leer");

  let gelesen: unknown;
  try {
    gelesen = JSON.parse(roh);
  } catch {
    gelesen = undefined;
  }
  if (!istObjekt(gelesen)) {
    const ok = sicherung(speicher, roh, "unlesbar", jetzt);
    return ergebnis(leererStand(), "unlesbar", { gesichert: ok, schreibenErlaubt: ok });
  }

  const s = gelesen;
  const reparaturen: string[] = [];
  let quelle = s;
  let gewandert: number[] = [];
  const umgestellt: string[] = [];
  if (istGanz(s.version) && s.version > STAND_VERSION) {
    /* Ein Stand aus einer NEUEREN Fassung (z. B. ein alter Cache nach einem Update).
       Zurueckwandern gibt es nicht - also sichern und lesen, was bekannt ist. */
    reparaturen.push(`Stand aus einer neueren Fassung (v${s.version}) – nur bekannte Felder gelesen`);
  } else {
    const w = migriere(s);
    if (w.schritte.includes(3)) umgestellt.push(...umstellHinweise(s));
    if (w.fehlt !== undefined) {
      reparaturen.push(`Wanderung ab v${w.fehlt} fehlt – nur bekannte Felder gelesen`);
    }
    quelle = w.stand;
    gewandert = w.schritte;
  }
  const p = pruefe(quelle);
  reparaturen.push(...p.reparaturen);
  if (reparaturen.length === 0) return ergebnis(p.stand, "gelesen", { gewandert, umgestellt });
  const ok = sicherung(speicher, roh, "repariert", jetzt);
  return ergebnis(p.stand, "gelesen", { reparaturen, gewandert, umgestellt, gesichert: ok, schreibenErlaubt: ok });
}

/* -------------------------------------------------------------- Schreiben */

/** Schreibt den Lernstand VOLLSTAENDIG. ⛔ `false`, wenn es nicht geklappt hat -
    die Oberflaeche zeigt dann ihren Banner. `rev` zaehlt der Aufrufer (lernstandort.ts). */
export function speichere(
  stand: Lernstand,
  speicher: Storage | undefined = sichererSpeicher(),
): boolean {
  if (!speicher) return false;
  try {
    speicher.setItem(LS_SCHLUESSEL, JSON.stringify(stand));
    return true;
  } catch {
    return false;
  }
}

/** localStorage gibt es nicht ueberall (Test ohne Browser, private Fenster,
    blockierte Seitendaten). Schon der Zugriff darauf kann werfen. */
export function sichererSpeicher(): Storage | undefined {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage;
  } catch {
    return undefined;
  }
}
