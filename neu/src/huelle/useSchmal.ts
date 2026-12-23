/* A68 (18.12.2026, Nutzer-Entscheid „unter 768 px"): schmaler Bildschirm = Handy hoch und quer.
   Dort steht statt der Schiene links die untere Leiste, der Filter im Einstieg ist zugeklappt und die
   Statistik zeigt je Gebiet zwei Zeilen statt der Tabelle.
   ⚠️ Gemessen wird mit `matchMedia`, nicht mit Tailwind-Klassen allein: in jsdom wirken keine
      Klassen, und zwei `nav "Bereiche"` gleichzeitig im Baum brächen jeden Test, der die Schiene sucht.
      Ohne `matchMedia` (jsdom) gilt „breit" – die Tests sehen die Oberfläche wie bisher. */
import { useSyncExternalStore } from "react";

export const SCHMAL_ABFRAGE = "(max-width: 767.98px)";

function abfrage(): MediaQueryList | null {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(SCHMAL_ABFRAGE)
    : null;
}

function abonniere(melde: () => void): () => void {
  const mq = abfrage();
  if (!mq) return () => {};
  mq.addEventListener("change", melde);
  return () => mq.removeEventListener("change", melde);
}

export function istSchmal(): boolean {
  return abfrage()?.matches ?? false;
}

export function useSchmal(): boolean {
  return useSyncExternalStore(abonniere, istSchmal, () => false);
}
