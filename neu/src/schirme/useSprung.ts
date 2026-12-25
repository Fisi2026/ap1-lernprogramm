import { useEffect } from "react";

/** Holt eine Ueberschrift ins Bild und gibt ihr den Fokus; ohne weiches Scrollen bei `prefers-reduced-motion`. */
export function springeZu(id: string): HTMLElement | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const ruhig = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView?.({ behavior: ruhig ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
  return el;
}

/** Sprung nach dem Zeichnen, dazu ein Ring fuer 2,5 s. Genutzt von `Kurs` und `Kurzseiten`. */
export function useSprung(zid: string | null, da: boolean): void {
  useEffect(() => {
    if (!zid || !da) return undefined;
    const el = springeZu(zid);
    if (!el) return undefined;
    const ring = ["ring-2", "ring-primary", "rounded", "outline-none"];
    el.classList.add(...ring);
    const t = window.setTimeout(() => el.classList.remove(...ring), 2500);
    return () => { window.clearTimeout(t); el.classList.remove(...ring); };
  }, [zid, da]);
}
