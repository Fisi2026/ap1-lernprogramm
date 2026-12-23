/* A68 (18.12.2026, Nutzer-Entscheid „unter 768 px"): schmaler Bildschirm = Handy hoch und quer.
   Dort steht statt der Schiene links die untere Leiste, der Filter im Einstieg ist zugeklappt und die
   Statistik zeigt je Gebiet zwei Zeilen statt der Tabelle.
   ⚠️ Gemessen wird mit `matchMedia`, nicht mit Tailwind-Klassen allein: in jsdom wirken keine
      Klassen, und zwei `nav "Bereiche"` gleichzeitig im Baum brächen jeden Test, der die Schiene sucht.
      Ohne `matchMedia` (jsdom) gilt „breit" – die Tests sehen die Oberfläche wie bisher. */
import { useSyncExternalStore } from "react";

export const SCHMAL_ABFRAGE = "(max-width: 767.98px)";

/** A3 (23.12.2026): Handy quer – breit genug für die Schiene, aber sehr niedrig; dort ist der Kopf kompakt. */
export const FLACH_ABFRAGE = "(max-height: 500px)";

function abfrage(frage: string): MediaQueryList | null {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(frage)
    : null;
}

const abonniere = (frage: string) => (melde: () => void): (() => void) => {
  const mq = abfrage(frage);
  if (!mq) return () => {};
  mq.addEventListener("change", melde);
  return () => mq.removeEventListener("change", melde);
};
const aboSchmal = abonniere(SCHMAL_ABFRAGE);
const aboFlach = abonniere(FLACH_ABFRAGE);

export function istSchmal(): boolean {
  return abfrage(SCHMAL_ABFRAGE)?.matches ?? false;
}

export function useSchmal(): boolean {
  return useSyncExternalStore(aboSchmal, istSchmal, () => false);
}

export function useFlach(): boolean {
  return useSyncExternalStore(aboFlach, () => abfrage(FLACH_ABFRAGE)?.matches ?? false, () => false);
}
