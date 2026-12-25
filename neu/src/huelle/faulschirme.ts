/* ============================================================================
   SCHIRME, DIE ERST BEIM BETRETEN GELADEN WERDEN (N38 P3, E63)

   ►► Gemessen 28.09.2026: beim Start waren 121 von 209 KB JS ungenutzt; das
      Auswerten des Einstiegs kostete 35–46 ms (4× CPU-Drossel). Diese
      Schirme braucht die Startseite nicht – sie kommen als eigene Chunks.
   ⚠️ Offline bleibt alles da: der Service Worker legt JEDE Bau-Datei in den
      Vorab-Cache (`sw/plugin.ts`), die Chunks eingeschlossen.
   ⚠️ Bis ein Chunk da ist, zeigt der Bereich „Wird geladen …" (`<Suspense>` in
      `App.tsx`). Scheitert das Laden, faengt es die Bereichsgrenze.
   ⛔ `ladeFauleSchirme()` laedt alle vorab – der Pruefstand ruft es, damit die
      Tests weiter synchron zeichnen (wie `ladePool()`). Ist ein Schirm geladen,
      zeichnet `faul()` ihn DIREKT, ohne Suspense-Runde.
   ============================================================================ */
import { faul, ladeAlle } from "./faul";

export const Simulation = faul(() => import("@/schirme/Simulation").then((m) => m.Simulation));
/* U2: die letzte Pruefung in der Statistik, mit den Bausteinen der Simulation. */
export const LetztePruefung = faul(() => import("@/schirme/LetztePruefung").then((m) => m.LetztePruefung));
export const Nacharbeitsrunde = faul(() => import("@/schirme/Nacharbeit").then((m) => m.Nacharbeitsrunde));
export const Fallaufgaben = faul(() => import("@/schirme/Fallaufgaben").then((m) => m.Fallaufgaben));
export const Gantt = faul(() => import("@/schirme/Gantt").then((m) => m.Gantt));
export const Netzplan = faul(() => import("@/schirme/Netzplan").then((m) => m.Netzplan));
export const RechenGenerator = faul(() => import("@/schirme/RechenGenerator").then((m) => m.RechenGenerator));
export const Einstellungen = faul(() => import("@/schirme/Einstellungen").then((m) => m.Einstellungen));
export const Meldungsliste = faul(() => import("@/schirme/Meldungsliste").then((m) => m.Meldungsliste));
export const Spickzettel = faul(() => import("@/schirme/Spickzettel").then((m) => m.Spickzettel));
/* A67: der Kurs-Chunk traegt `tabellen/kurs.ts` (0,5 MB) – nur hier, nie im Start-Buendel. */
export const Kurs = faul(() => import("@/schirme/Kurs").then((m) => m.Kurs));
/* KS5: traegt `kurz/kurz_*.md` (0,16 MB). */
export const Kurzseiten = faul(() => import("@/schirme/Kurzseiten").then((m) => m.Kurzseiten));
export const Glossar = faul(() => import("@/schirme/Glossar").then((m) => m.Glossar));

/* SN1: liest den Kurs und die Kurzseiten mit. */
export const Suche = faul(() => import("@/schirme/Suche").then((m) => m.Suche));

/* 16.12.2026: mit den Bewertern der sieben neuen Fragetypen lag der Einstieg ueber 190 KB gzip (E31). */
export const Fehlerdeck = faul(() => import("@/schirme/Fehlerdeck").then((m) => m.Fehlerdeck));

/** Laedt alle faulen Schirme (Pruefstand). */
export function ladeFauleSchirme(): Promise<unknown[]> {
  return ladeAlle();
}
