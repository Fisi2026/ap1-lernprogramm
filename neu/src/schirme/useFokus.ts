/* EA4 (24.12.2026, WCAG 2.4.3): Wohin der Fokus geht, wenn der gedrueckte Knopf verschwindet. Vorher fiel er auf die Seite:
   Tastatur und Vorleseprogramm begannen wieder ganz oben. Gerollt wird nur so weit, dass das Ziel zu sehen ist. */
import { useEffect, useRef, type RefObject } from "react";

function richte(ziel: HTMLElement | null | undefined): void {
  if (!ziel) return;
  ziel.focus({ preventScroll: true });
  ziel.scrollIntoView?.({ block: "nearest" });
}

/** Als `ref`: das Element nimmt den Fokus, sobald es erscheint. */
export const fokussiere = (e: HTMLElement | null): void => { e?.focus(); };

/** EA4-19: die neue Frage nimmt den Fokus, sobald sie erscheint – `an` nur, wenn ein Klick sie geholt hat, nie beim Laden. */
export function useFrageFokus(an: boolean): RefObject<HTMLParagraphElement | null> {
  const ref = useRef<HTMLParagraphElement>(null);
  const beimErscheinen = useRef(an);
  useEffect(() => { if (beimErscheinen.current) richte(ref.current); }, []);
  return ref;
}

/** EA4-9, EP1-7: Nach „Pruefen“ und „Aufgeben“ geht der Fokus aufs Urteil im Kasten, EP1-20: nach dem Aufdecken auf den Kasten.
    Ohne eigenes Urteil (Selbsteinschaetzung) auf den Kasten – die Musterloesung will zuerst gelesen werden. */
export function useUrteilFokus(geprueft: boolean, verdeckt = false): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  const vorher = useRef({ geprueft, verdeckt });
  useEffect(() => {
    const alt = vorher.current;
    vorher.current = { geprueft, verdeckt };
    if (geprueft && !alt.geprueft) {
      richte(ref.current?.querySelector<HTMLElement>('[data-teil="urteil"], section[data-teil="bewertung"]') ?? ref.current);
    } else if (alt.verdeckt && !verdeckt) {
      richte(ref.current);
    }
  }, [geprueft, verdeckt]);
  return ref;
}

/** Zurueck auf eine Uebersicht im selben Bereich: wie beim Bereichswechsel auf die Hauptueberschrift (N46-19). */
export function fokusAufTitel(): void {
  document.querySelector<HTMLElement>("h1")?.focus();
}
