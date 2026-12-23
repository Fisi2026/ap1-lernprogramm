/* Was liegt im Fehler-Deck, und wann kommt es wieder?

   ⛔ DIE REGELN STEHEN IN `kern/lernen.ts` (seit N34 T3, vorher logik.js), NICHT HIER: `fdDue` sagt, was faellig ist;
      `fdOnWrong`/`fdOnCorrect` setzen `streak` und `due` (1 Tag beim Fehler,
      dann 3, dann 7; bei `fdStreakWeg` Treffern in Folge faellt die Frage raus).
      Diese Datei ordnet nur, was dort schon entschieden ist.

   ⚠️ Eine Kennung im Deck, zu der es keine Frage (mehr) gibt, wird NICHT
      verschwiegen: die alte App raeumt so etwas in `sanitizeState` auf, hier
      raeumt erst ein Klick auf (`raeumeVerwaiste`), damit man es sieht statt es zu verlieren. */
import { CONFIG } from "./tabellen/konfig.ts";
import type { Lernstand } from "./stand";
import { jsonKopie } from "./kopie.ts";
import { istEndlich } from "./pruefe.ts";
import type { Frage } from "@/daten/typen";
import { fdDue } from "./lernen.ts";
import { uebenPasst } from "./auswahl";
import { istGekonnt } from "./gekonnt.ts";
import { punktZiel as zielAusTyppunkten } from "./deckpunkt.ts";
import { typpunkte } from "./verbuchen.ts";

type Karte = Lernstand["fehlerDeck"][string];

/** A130 (pruefer 9.1, R3): EINE Stelle, die sagt, ob ein Deck-Eintrag eine FEHLER-Karte ist. Ein Eintrag ohne
    `art` ist eine Fehler-Karte (alle Karten vor Fassung 4). Nachpruefungen (`art: "pruefung"`) zaehlen nicht
    als Fehler: nicht in der Kopfzahl (F2), nicht auf dem Fehler-Platz, nicht als „offen“ (Klausur, Gegenstuecke).
    ⛔ Pflicht-Aufrufstellen ausserhalb von Teil D: `kennzahlen.ts` `imDeck` (G), `schirme/Ueben.tsx` Fussleiste (H). */
export function istFehlerKarte(e: Karte | null | undefined): boolean {
  return !!e && (e.art === undefined || e.art === "fehler");
}

/** A130 R3: Nachpruefung (21 Tage nach der ersten richtigen Antwort, ZI V4; 7-Tage-Bestaetigung, WP V2). */
export function istPruefKarte(e: Karte | null | undefined): boolean {
  return !!e && e.art === "pruefung";
}

/** Die faelligen Fehler-Karten (ohne Nachpruefungen) – `fdDue` aus `lernen.ts`, auf Fehler-Karten beschraenkt. */
function faelligeFehler(deck: Lernstand["fehlerDeck"], jetzt: number): string[] {
  return fdDue(deck, jetzt).filter((id) => istFehlerKarte(deck[id]));
}

/** Der Wissenspunkt einer Frage (E3, Plan `PLAN_E3_DECK_WISSENSPUNKTE.md` Abschnitt 1): zur Laufzeit aus der Frage gelesen,
    nie im Deck-Eintrag gespeichert. */
function punktVon(f: Frage | undefined): { id: string } | undefined {
  return f?.wissenspunkt ? { id: f.wissenspunkt.id } : undefined;
}

/** Ziel einer Punkt-Karte = max(2, Typpunkte des Originals) (Nutzer-Entscheid 07.12.2026, Plan Abschnitt 6).
    Wird nie gespeichert, sondern hier wie beim Verbuchen aus dem Original berechnet. */
export function punktZiel(f: Frage): number {
  return zielAusTyppunkten(typpunkte(f.typ));
}

/** Die faelligen Karten, die Ueben WIRKLICH ziehen kann: es gibt die Frage, sie passt zum Pruefungsteil
    (`uebenPasst`, M09 nie) und ist nicht „Kann ich schon“ – dieselben Bedingungen wie `faelligeAusDeck`
    (`ziehen.ts`), nur ohne die Sperre der letzten zehn (die verschiebt eine Karte, nimmt sie nicht weg).
    ⛔ Teilfilter-Audit 07.12.2026: jede Zahl „faellig“ (Kopf, Startseite, Statistik, Fehler-Deck-Schirm)
       kommt von hier. Vorher zaehlte sie `fdDue` roh – bei AP1 standen faellige AP2-Karten im Badge und
       wurden nie gezogen. */
/* A130: nur FEHLER-Karten (`istFehlerKarte`) – Nachpruefungen stehen nicht in der Zahl „faellig“ (E096 F2). */
export function faelligImUeben(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
  jetzt: number,
): string[] {
  return faelligeFehler(stand.fehlerDeck ?? {}, jetzt).filter((id) => {
    const f = nachId(id);
    return !!f && uebenPasst(stand, f) && !istGekonnt(stand, id);
  });
}

export interface DeckEintrag {
  id: string;
  /** null, wenn es die Frage im Bestand nicht (mehr) gibt. */
  frage: Frage | null;
  /** Treffer in Folge — bei CONFIG.fdStreakWeg faellt die Frage aus dem Deck. */
  streak: number;
  /** Zeitpunkt der naechsten Faelligkeit, in Millisekunden. */
  faelligAb: number;
  faellig: boolean;
  /** Nur bei Fragen mit Wissenspunkt (E3): Titel des Punkts, Gutschrift bisher, Ziel bis „sicher“. */
  punkt?: { id: string; titel: string; gut: number; ziel: number };
}

export interface DeckStand {
  /** Faellig UND beim Ueben ziehbar (`faelligImUeben`). */
  faellig: DeckEintrag[];
  /** Faellig, aber beim Ueben nicht ziehbar: anderer Pruefungsteil, „Kann ich schon“ oder M09. */
  ausserhalb: DeckEintrag[];
  /** Noch nicht faellig UND beim Ueben ziehbar (Teil passt, nicht „Kann ich schon“). */
  spaeter: DeckEintrag[];
  /** Noch nicht faellig, aber im gewaehlten Teil nicht ziehbar: nicht gelistet, nur gezaehlt (Deck wirkt nicht leer). */
  spaeterFremd: number;
  /** Kennungen im Deck, zu denen es keine Frage mehr gibt. */
  verwaist: DeckEintrag[];
  /** Ab wie vielen Treffern in Folge eine Frage das Deck verlaesst. */
  raus: number;
  /** A130 R3 / E096 F2: Nachpruefungen – eigene kleine Zahl, nicht in den Listen oben. `faellig` = beim Ueben
      ziehbar und faellig, `spaeter` = alle anderen. */
  nachpruefung: { faellig: number; spaeter: number };
}

export function deckStand(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
  jetzt: number = Date.now(),
  /** Titel eines Wissenspunkts (`punktTitel` aus `daten/laden.ts`, Teil A); fehlt er, steht die Kennung des Punkts da. */
  punktTitel: (id: string) => string | undefined = () => undefined,
): DeckStand {
  const ganzesDeck = stand.fehlerDeck ?? {};
  /* A130: die Listen fuehren nur Fehler-Karten; Nachpruefungen werden unten nur gezaehlt (F2). Verwaiste
     Kennungen zeigt der Schirm aber unabhaengig von der Art – sonst blieben verwaiste Nachpruefungen still. */
  const deck = Object.fromEntries(Object.entries(ganzesDeck).filter(([, e]) => istFehlerKarte(e)));
  const faelligeIds = new Set(fdDue(deck, jetzt));
  const ziehbar = new Set(faelligImUeben(stand, nachId, jetzt));
  /* Dieselben Bedingungen wie `faelligImUeben`, nur ohne Faelligkeit. */
  const ziehtUeben = (id: string) => {
    const f = nachId(id);
    return !!f && uebenPasst(stand, f) && !istGekonnt(stand, id);
  };

  const alle: DeckEintrag[] = Object.entries(deck).map(([id, e]) => {
    const frage = nachId(id) ?? null;
    const p = punktVon(frage ?? undefined);
    const eintrag: DeckEintrag = { id, frage, streak: e.streak ?? 0, faelligAb: e.due ?? 0, faellig: faelligeIds.has(id) };
    /* `gut` ist optional im Eintrag (Plan Abschnitt 3): fehlt es, ist die Gutschrift 0. */
    if (p && frage) {
      const gut = istEndlich(e.gut) ? e.gut : 0;
      eintrag.punkt = { id: p.id, titel: punktTitel(p.id) ?? p.id, gut, ziel: punktZiel(frage) };
    }
    return eintrag;
  });

  /* Faelliges zuerst, und innerhalb dessen das laengst Ueberfaellige — das ist
     die Reihenfolge, in der man es abarbeiten wuerde. */
  const nachZeit = (a: DeckEintrag, b: DeckEintrag) => a.faelligAb - b.faelligAb;

  return {
    faellig: alle.filter((e) => e.faellig && ziehbar.has(e.id)).sort(nachZeit),
    ausserhalb: alle.filter((e) => e.faellig && e.frage && !ziehbar.has(e.id)).sort(nachZeit),
    spaeter: alle.filter((e) => !e.faellig && e.frage && ziehtUeben(e.id)).sort(nachZeit),
    spaeterFremd: alle.filter((e) => !e.faellig && e.frage && !ziehtUeben(e.id)).length,
    verwaist: [
      ...alle.filter((e) => !e.frage),
      ...Object.entries(ganzesDeck).filter(([id, e]) => istPruefKarte(e) && !nachId(id))
        .map(([id, e]): DeckEintrag => ({ id, frage: null, streak: e.streak ?? 0, faelligAb: e.due ?? 0, faellig: e.due <= jetzt })),
    ].sort(nachZeit),
    raus: CONFIG.fdStreakWeg,
    nachpruefung: zaehleNachpruefungen(stand, nachId, jetzt),
  };
}

function zaehleNachpruefungen(
  stand: Lernstand, nachId: (id: string) => Frage | undefined, jetzt: number,
): { faellig: number; spaeter: number } {
  let faellig = 0, spaeter = 0;
  for (const [id, e] of Object.entries(stand.fehlerDeck ?? {})) {
    if (!istPruefKarte(e)) continue;
    const f = nachId(id);
    /* pruefer D2 Befund 5: eine Nachpruefung einer gekonnten Frage („Nicht mehr zeigen“) wird nie gezogen –
       sie zaehlt nicht mit, sonst wuechse „spaeter“ ohne Ende. */
    if (!f || istGekonnt(stand, id)) continue;
    if (e.due <= jetzt && uebenPasst(stand, f)) faellig++;
    else spaeter++;
  }
  return { faellig, spaeter };
}

/** Kalendertage von `von` bis `bis` nach Ortszeit (23 Uhr bis 10 Uhr = 1), auch über die Zeitumstellung. */
export function kalenderTage(von: number, bis: number): number {
  const tagNr = (ts: number) => { const d = new Date(ts); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000; };
  return tagNr(bis) - tagNr(von);
}

/** "jetzt", "heute, 14:30" (FB1: am Morgen stand dort nur „heute“, faellig war nichts), "morgen", "in 3 Tagen" — in Kalendertagen, nicht in 24-Stunden-Schritten (CR2, 23.12.2026). */
export function wannWieder(faelligAb: number, jetzt: number = Date.now()): string {
  if (faelligAb <= jetzt) return "jetzt";
  const tage = kalenderTage(jetzt, faelligAb);
  if (tage === 0) return `heute, ${new Date(faelligAb).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}`;
  if (tage === 1) return "morgen";
  return `in ${tage} Tagen`;
}

/** Entfernt Kennungen aus dem Fehler-Deck, zu denen es keine Frage mehr gibt.

    ⛔⛔ DIE ALTE APP TUT DAS STILL BEIM LADEN (`sanitizeState`, "R5 State-Hygiene").
       Hier ausdruecklich NICHT: Loeschen ist der einzige Schritt, der Lernstand
       vernichtet, und er soll nicht nebenbei passieren, waehrend jemand die App
       oeffnet. Der Schirm zeigt, was verwaist ist; weg ist es erst, wenn jemand
       darauf geklickt hat.
    ⚠️ Angefasst wird NUR das Fehler-Deck. `markiert` und `seenUnterricht` raeumt
       die alte App mit auf; `markiert` raeumt hier der Schirm `Markiert.tsx` auf Klick. */
export function raeumeVerwaiste(
  stand: Lernstand,
  nachId: (id: string) => Frage | undefined,
): Lernstand {
  const s = jsonKopie(stand);
  const deck = s.fehlerDeck;
  for (const id of Object.keys(deck)) if (!nachId(id)) delete deck[id];
  return s;
}
