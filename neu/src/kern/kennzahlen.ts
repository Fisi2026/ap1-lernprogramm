/* ============================================================================
   DIE ZAHLEN IM KOPF — ALLE GEMESSEN, KEINE ERFUNDEN

   ⛔⛔ ANLASS 14.09.2026: Der Kopf der neuen Oberflaeche zeigte seit dem Entwurf
      **vier frei erfundene Zahlen**: "12/20 heute", "71 % Trefferquote", "8
      Fehler-Deck faellig", "412 Tage bis AP1". Sie standen gut da und waren
      nichts als Fuellung. Dieselbe Sorte Fehler wie die drei erfundenen Faecher
      vom 11.09. — und im Kopf steht sie an der sichtbarsten Stelle ueberhaupt.
   ►► Jede Zahl hier kommt aus dem Lernstand oder aus logik.js. Was sich nicht
      messen laesst, wird NICHT gezeigt: `null` heisst "noch nichts da", und die
      Oberflaeche laesst den Platz dann leer, statt eine Null zu erfinden.
   ============================================================================ */
import type { Lernstand } from "./stand";
import { dayKey } from "./lernen.ts";
import { bereitschaftAbdeckung } from "./bereitschaft.ts";
import { bereitschaftsGewicht, type MitWichtigkeit } from "./wichtigkeit.ts";
import type { Frage } from "@/daten/typen";
import { faelligImUeben, istFehlerKarte } from "./fehlerdeck";
import { THEMA_RELEVANZ } from "./tabellen/gebiete.ts";

/** Dieselben acht Module wie `anzahlBeantwortet` — M09 zaehlt nicht mit. */
const MODULE = ["M01", "M02", "M03", "M04", "M05", "M06", "M07", "M08"];

export interface Kennzahlen {
  /** Heute beantwortet, und das Tagesziel. */
  heute: number;
  tagesziel: number;
  /** Trefferquote in Prozent ueber alle Module — null, solange nichts beantwortet ist. */
  quote: number | null;
  /** Wie viele Fragen im Fehler-Deck JETZT faellig sind UND beim Ueben gezogen werden koennen
      (`faelligImUeben`: Pruefungsteil, M09, „Kann ich schon“). `null` = ohne Pool nicht messbar. */
  faellig: number | null;
  /** Wie viele ueberhaupt im Fehler-Deck liegen. */
  imDeck: number;
  /** Tage bis zur Pruefung — null, wenn kein Datum gesetzt ist. */
  tageBisPruefung: number | null;
  /** Beantwortete Fragen insgesamt. */
  beantwortet: number;
}

/** `nachId`: der Pool (`null`, solange er nicht geladen ist – dann gibt es keine faellige Zahl, weil erst er
    sagt, ob eine Karte zum Pruefungsteil passt; Teilfilter-Audit 07.12.2026). */
export function kennzahlen(
  stand: Lernstand, jetzt: number = Date.now(), nachId: ((id: string) => Frage | undefined) | null = null,
): Kennzahlen {
  const st = stand.statistik;
  let richtig = 0;
  let gesamt = 0;
  for (const m of MODULE) {
    const e = st[m];
    if (!e) continue;
    richtig += e.richtig ?? 0;
    gesamt += e.gesamt ?? 0;
  }

  const tag = dayKey(jetzt);
  const tage = stand.dailyCounts;
  const deck = stand.fehlerDeck;

  return {
    heute: tage[tag] ?? 0,
    tagesziel: stand.tagesziel || 0,
    quote: gesamt > 0 ? Math.round((richtig / gesamt) * 100) : null,
    faellig: nachId ? faelligImUeben(stand, nachId, jetzt).length : null,
    /* A130 Teil D (R2/R3, Plan 9.1): `imDeck` zaehlt nur Fehler-Karten, keine Nachpruef-Karten (E096 F2). */
    imDeck: Object.values(deck).filter((e) => istFehlerKarte(e)).length,
    tageBisPruefung: tageBis(stand.pruefungsdatum, jetzt),
    beantwortet: gesamt,
  };
}

/** Tage bis zu einem Datum im Format JJJJ-MM-TT. `null`, wenn keins gesetzt ist.
    ⛔ Kein Rueckfall auf einen erfundenen Termin: ohne Datum gibt es keine Zahl. */
export function tageBis(datum: string | undefined, jetzt: number): number | null {
  if (typeof datum !== "string" || datum.trim() === "") return null;
  const ziel = Date.parse(datum + "T00:00:00");
  if (!Number.isFinite(ziel)) return null;
  const heute = new Date(jetzt);
  const heuteMitternacht = Date.UTC(heute.getFullYear(), heute.getMonth(), heute.getDate());
  /* ⚠️ `+ 0` gegen die negative Null: Math.round(-0.2) ist -0, und -0 ist nicht 0.
     Der Test hat es gefunden — am Pruefungstag selbst haette dort "-0 Tage" gestanden. */
  return Math.round((ziel - heuteMitternacht) / 86400000) + 0;
}

/* ------------------------------------------------------------- Bereitschaft */

interface GebietsStand {
  code: string;
  score: number | null;
  ampel: string;
  themen: number;
  /** Alle Themen, die im Teil zaehlen (A130 G: Nenner von „x von 85 Themen geuebt“). */
  themenGesamt: number;
  antworten: number;
}

export interface Bereitschaft {
  gebiete: GebietsStand[];
  gesamt: GebietsStand;
}

/** Die Bereitschaft je Gebiet — gerechnet in `kern/bereitschaft.ts` (A130 G: mit Abdeckung und Zeitfenster), nicht hier.
    ⚠️ M09 zaehlt nie mit (Nutzer-Entscheid 20.07.2026). Ohne `gewicht`: die alte Themen-Relevanz. */
export function bereitschaft(stand: Lernstand, gewicht?: ((modul: string, thema: string) => number) | null): Bereitschaft {
  const roh = bereitschaftAbdeckung(stand, gewicht ?? ((_m, t) => THEMA_RELEVANZ[t] || 2));
  return {
    gebiete: Object.entries(roh.gebiete)
      .map(([code, e]) => Object.assign({ code }, e))
      .sort((a, b) => a.code.localeCompare(b.code)),
    gesamt: { code: "gesamt", ...roh.gesamt },
  };
}

/** A27 (E084, Nutzer-Entscheid 30.11.2026): die Bereitschaft getrennt je Pruefungsteil. Gewicht eines Themas =
    Mittel der Fragen-Wichtigkeit im Teil (`wichtigkeit.ts`); unbewertete Themen zaehlen mit ihrer alten Relevanz
    nur im Teil ihres Gebiets. `fragen` leer (Pool noch nicht geladen) -> genau dieser Rueckfall fuer alle Themen. */
export function bereitschaftJeTeil(stand: Lernstand, fragen: readonly MitWichtigkeit[]): { ap1: Bereitschaft; ap2: Bereitschaft } {
  return {
    ap1: bereitschaft(stand, bereitschaftsGewicht(fragen, "ap1")),
    ap2: bereitschaft(stand, bereitschaftsGewicht(fragen, "ap2")),
  };
}
