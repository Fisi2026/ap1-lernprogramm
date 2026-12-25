/* A5 (23.12.2026, WCAG 2.2 SC 2.1.1): ein Kasten, der seitlich rollt, muss per Tastatur erreichbar sein. Solange Felder
   darin stehen, geht das ueber sie; nach dem Pruefen sind sie gesperrt, und der Rest der Tabelle blieb unerreichbar.
   Rollt der Kasten nicht, bekommt er nichts – sonst waere jede Tabelle ein leerer Halt. Wo die Browser-Umgebung keine
   Groessen kennt (jsdom ohne ResizeObserver), rollt nichts. */
import { useEffect, useRef, useState, type RefObject } from "react";

interface Rollattribute { tabIndex?: 0; role?: "group"; "aria-label"?: string }

export function useRollbar<T extends HTMLElement>(name: string): { ref: RefObject<T | null>; attribute: Rollattribute } {
  const ref = useRef<T>(null);
  const [rollt, setRollt] = useState(false);
  useEffect(() => {
    const kasten = ref.current;
    if (!kasten || typeof ResizeObserver === "undefined") return undefined;
    const beobachter = new ResizeObserver(() => setRollt(kasten.scrollWidth > kasten.clientWidth + 1));
    beobachter.observe(kasten);
    for (const kind of kasten.children) beobachter.observe(kind);
    return () => beobachter.disconnect();
  }, []);
  return { ref, attribute: rollt ? { tabIndex: 0, role: "group", "aria-label": name } : {} };
}
