/* ============================================================================
   E3 (08.12.2026): FEHLER-DECK NACH WISSENSPUNKT – die Buchungsregeln
   Neben `fdOnCorrect`/`fdOnWrong` aus `lernen.ts`, aber in eigener Datei: `lernen.ts` ist die
   Abschrift von `referenz/logik.js` und wird von `lernen.gleichheit.test.ts` mit fester
   Exportmenge gehalten. Diese Regeln haben dort kein Gegenstueck.
   Gehalten von `verbuchen.punkt.test.ts`.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { CONFIG, TAG_MS } from "./tabellen/konfig.ts";
import type { DeckEintrag as LernenEintrag } from "./lernen.ts";

/** Deck-Eintrag mit den A130-Feldern (`stand.ts` R4): `art` (fehlt = Fehler-Karte) und `seit` (erster Eintrag).
    `lernen.ts` (Abschrift von logik.js, Teil F/A) kennt beide nicht – hier werden sie gelesen und gesetzt. */
export type DeckEintrag = LernenEintrag & { art?: "fehler" | "pruefung"; seit?: number };
export type Deck = Record<string, DeckEintrag>;

/* ---------------- A130 R2/R3: Austritt erst nach 7 Tagen (WP V2, E096 F7/F12) ----------------
   pruefer 9.1: Erreicht eine Fehler-Karte ihr Austrittsziel (Punkt sicher bzw. `fdStreakWeg` Treffer) VOR
   `seit + 7 Tage`, wird sie zur NACHPRUEFUNG (`art: "pruefung"`, `due = seit + 7 Tage`) statt zu verschwinden.
   Fehlt `seit` (Karte von vor Fassung 4, F7), zaehlt der Abstand ab dem ersten Treffer nach der Umstellung
   (`merkeSeit`). Die Klausurvorbereitung (M09) ist ausgenommen (Aufrufer, `verbuchen.ts`). */
const AUSTRITT_ABSTAND_TAGE = 7;
/** ZI V4 (R3, angenommen Mitte von 2–4 Wochen, Sim-Bericht A130): Nachpruefung nach der ersten richtigen Antwort. */
export const NACHPRUEFUNG_TAGE = 21;

/** Setzt `seit` auf `now`, wenn es fehlt (F7: „ab Umstellung“). Gibt `seit` zurueck. */
export function merkeSeit(e: DeckEintrag, now: number): number {
  if (typeof e.seit !== "number" || !Number.isFinite(e.seit)) e.seit = now;
  return e.seit;
}

/** Austritt einer Fehler-Karte nach R2: vor `seit + 7 Tage` wird sie Nachpruefung, danach ist sie weg. */
export function fdAustritt(d: Deck, id: string, now: number): Deck {
  const e = d[id];
  if (!e) return d;
  const frist = merkeSeit(e, now) + AUSTRITT_ABSTAND_TAGE * TAG_MS;
  if (now >= frist) { delete d[id]; return d; }
  d[id] = { streak: 0, due: frist, art: "pruefung", seit: e.seit! };
  return d;
}

/** U4 (Nutzer-Entscheid 25.12.2026, Nr. 13): richtig, aber geraten – so viele Tage spaeter kommt die Frage noch einmal. */
export const GERATEN_TAGE = 3;

/** Richtig geraten ist kein Nachweis: Eine Fehler-Karte bekommt nichts gutgeschrieben und wartet mindestens drei Tage. */
export function fdFehlerKarteWartet(e: DeckEintrag, now: number): void {
  e.due = Math.max(e.due, now + GERATEN_TAGE * TAG_MS);
}

/** Dasselbe fuer die Frage selbst: eine Nachpruefung in drei Tagen, ausser es steht schon eine fruehere aus. */
export function fdGeraten(d: Deck, id: string, now: number): Deck {
  const e = d[id];
  const due = now + GERATEN_TAGE * TAG_MS;
  if (e && e.art !== "pruefung") fdFehlerKarteWartet(e, now);
  else if (!e || e.due <= now || e.due > due) d[id] = { streak: 0, due, art: "pruefung", seit: now };
  return d;
}

/** Legt eine Nachpruefung an (ZI V4): nur wenn die Frage noch KEINEN Deck-Eintrag hat. */
export function fdNachpruefungAnlegen(d: Deck, id: string, now: number): Deck {
  if (d[id]) return d;
  d[id] = { streak: 0, due: now + NACHPRUEFUNG_TAGE * TAG_MS, art: "pruefung", seit: now };
  return d;
}

/* ---------------- Fehler-Deck mit Wissenspunkt (E3, 08.12.2026) ----------------
   PLAN_E3_DECK_WISSENSPUNKTE §6, Nutzer-Entscheide 07./08.12.2026:
   - Eine faellige Karte K mit Punkt wird mit einer ANDEREN Frage desselben Punkts geprueft.
   - Richtig: Gutschrift = Typpunkte x Naehe (kern 1, rand 0,5), jede Frage nur einmal (`gez`).
     Rhythmus wie `fdOnCorrect` (3, dann 7 Tage). Sicher bei Gutschrift >= Ziel = max(2, Typpunkte(K))
     -> K verlaesst das Deck. NUR so (Entscheid „Austritt nur wenn Punkt sicher").
   - Falsch (auch „halb gewusst"): Gutschrift 0, `gez` leer, Tag 1 (M09 ueber `tage`).
   - Das Ziel wird nie gespeichert, sondern aus dem Original berechnet (eine Quelle).
   ⚠️ Mutiert `deck` wie `fdOnCorrect`/`fdOnWrong`. Fehlt `deck[karte]`, passiert nichts.
   A130 R2: „sicher“ fuehrt ueber `fdAustritt` (7-Tage-Abstand ab `seit`, sonst Nachpruefung). */
const NAEHE_FAKTOR = { kern: 1, rand: 0.5 } as const;
type Naehe = keyof typeof NAEHE_FAKTOR;
export function punktZiel(typpunkteOriginal: number): number {
  return Math.max(2, typpunkteOriginal);
}
/** Gemeinsame Argumente von `fdPunktRichtig` und `fdPunktNurGut`. `ohneFrist` = M09 (Klausurvorbereitung): sicher
    heisst sofort weg – keine 7-Tage-Frist (pruefer D2 Befund 3: die Klausur zieht keine Nachpruefungen, eine
    M09-Nachpruefung bliebe liegen). */
type PunktArgs = [
  deck: Deck | null | undefined, karte: string, frageId: string, typpunkte: number, naehe: Naehe,
  ziel: number, now: number, ohneFrist?: boolean,
];
function punktBuchen(
  mitRhythmus: boolean, deck: Deck | null | undefined, karte: string, frageId: string, typpunkte: number,
  naehe: Naehe, ziel: number, now: number, ohneFrist = false,
): Deck {
  const d = deck ?? {};
  const e = d[karte];
  if (!e) return d;
  if (!punktGutschrift(d, karte, e, frageId, typpunkte, naehe, ziel, now, ohneFrist) && mitRhythmus) rhythmusWeiter(e, now);
  return d;
}
/** Richtig auf die Karte selbst bzw. ihr Gegenstueck: Gutschrift, sonst Rhythmus wie `fdOnCorrect`. */
export function fdPunktRichtig(...a: PunktArgs): Deck {
  return punktBuchen(true, ...a);
}
/** A130 WP V5 (Nutzer-Entscheid 10.12.2026 „Nur gut/gez buchen“): Gutschrift auf eine ANDERE Fehler-Karte
    desselben Punkts – nur `gut`/`gez` (und `seit`, falls es fehlt); `streak`/`due` bleiben. Sicher -> Austritt
    wie `fdPunktRichtig` (`fdAustritt`, M09 sofort). */
export function fdPunktNurGut(...a: PunktArgs): Deck {
  return punktBuchen(false, ...a);
}
/** Bucht `gut`/`gez` (jede Frage nur einmal) und laesst die Karte bei gut >= Ziel austreten.
    Gibt `true` zurueck, wenn die Karte ausgetreten ist (weg oder Nachpruefung). */
function punktGutschrift(
  d: Deck, karte: string, e: DeckEintrag, frageId: string, typpunkte: number, naehe: Naehe,
  ziel: number, now: number, ohneFrist: boolean,
): boolean {
  const gez = e.gez ?? [];
  let gut = e.gut ?? 0;
  if (gez.indexOf(frageId) === -1) {
    gut += typpunkte * NAEHE_FAKTOR[naehe];
    e.gez = [...gez, frageId];
  }
  e.gut = gut;
  merkeSeit(e, now);
  if (gut < ziel) return false;
  /* A130 R2: sicher heisst Austritt – aber erst nach 7 Tagen, vorher Nachpruefung (`fdAustritt`). */
  if (ohneFrist) delete d[karte];
  else fdAustritt(d, karte, now);
  return true;
}
export function fdPunktFalsch(deck: Deck | null | undefined, karte: string, now: number, tage?: unknown): Deck {
  const d = deck ?? {};
  if (!d[karte]) return d;
  const t = (typeof tage === "number") ? tage : CONFIG.fdTageFehler;
  /* A130: `seit` bleibt (erster Eintrag); fehlt es, beginnt es jetzt. */
  const seit = merkeSeit(d[karte], now);
  d[karte] = { streak: 0, due: now + t * TAG_MS, gut: 0, gez: [], seit };
  return d;
}
/** Treffer auf das ORIGINAL einer Punkt-Karte (Pool, Tagesserie): Rhythmus weiter, aber kein Austritt
    ueber `fdStreakWeg` – austreten darf sie nur, wenn der Punkt sicher ist (Entscheid 08.12.2026). */
export function fdPunktOriginalRichtig(deck: Deck | null | undefined, id: string, now: number): Deck {
  const d = deck ?? {};
  const e = d[id];
  if (e) { merkeSeit(e, now); rhythmusWeiter(e, now); }
  return d;
}
/** Naechster Schritt im Wiederholungsrhythmus einer Deck-Karte (Serie +1, neue Faelligkeit). */
function rhythmusWeiter(e: DeckEintrag, now: number): void {
  e.streak = (e.streak || 0) + 1;
  e.due = now + (e.streak === 1 ? CONFIG.fdTageStreak1 : CONFIG.fdTageStreakRest) * TAG_MS;
}
