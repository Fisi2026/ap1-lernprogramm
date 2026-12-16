/* Eingaben, die erst geladen werden, wenn eine Frage sie braucht (16.12.2026, Stufe 2 von PLAN_IHK_TYPEN).
   Gemessen: die vier Typen der Stufe 2 hoben das Start-Buendel ueber die Grenze von 190 KB gzip (E31); die drei der Stufe 1 laden ebenso. Wie `huelle/faulschirme.ts`:
   offline bleibt alles da, der Service Worker legt jede Bau-Datei in den Vorab-Cache.
   ⚠️ Die Suspense-Grenze sitzt HIER, damit beim Laden nur die Eingabe wartet und nicht die ganze Karte.
   ⛔ Welche Fassung gezeichnet wird, steht ab dem ersten Zeichnen fest (`useState`): ein Wechsel mittendrin haengte die Eingabe
      neu ein, und der Fokus waere beim ersten Tastendruck weg. */
import { createElement, lazy, Suspense, useState, type ComponentType, type ReactElement } from "react";

export function faulEingabe<P extends object>(laden: () => Promise<ComponentType<P>>): (props: P) => ReactElement {
  let fertig: ComponentType<P> | null = null;
  const Faul = lazy(() => laden().then((k) => ({ default: (fertig = k) })));
  return function FauleEingabe(props: P): ReactElement {
    const [K] = useState<ComponentType<P> | typeof Faul>(() => fertig ?? Faul);
    return createElement(Suspense, { fallback: "Wird geladen …" }, createElement(K, props));
  };
}
