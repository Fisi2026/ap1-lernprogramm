/* Der Lader hinter `faulschirme.ts` (dort steht, warum). Eigene Datei seit BR9 (23.12.2026): Seit UE2 zeigt das
   Fehler-Deck Karteikarten, und deren Verweis laedt `KursAbschnitte` nach. Kaeme das aus `faulschirme.ts`, importierten
   sich beide im Kreis. Darum steht `KursAbschnitte` hier. */
import { createElement, lazy, useState, type ComponentType, type ReactElement } from "react";

const laeufe: (() => Promise<unknown>)[] = [];

export function faul<P extends object>(laden: () => Promise<ComponentType<P>>): (props: P) => ReactElement {
  let fertig: ComponentType<P> | null = null;
  const hole = (): Promise<ComponentType<P>> => laden().then((k) => (fertig = k));
  laeufe.push(hole);
  const Faul = lazy(() => hole().then((k) => ({ default: k })));
  return function Geladen(props: P): ReactElement {
    /* EP1-1: Die Fassung steht ab dem ersten Zeichnen fest, wie in `fragetypen/fauleingabe.ts`. Der Wechsel auf `fertig` beim
       zweiten Zeichnen haengte den Schirm neu ein, und Eingabe und Auswertung waren weg. */
    const [K] = useState<ComponentType<P> | typeof Faul>(() => fertig ?? Faul);
    return createElement(K, props);
  };
}

export const KursAbschnitte = faul(() => import("@/schirme/KursAbschnitte").then((m) => m.KursAbschnitte));

/** Laedt alles, was ueber `faul` angemeldet ist. */
export const ladeAlle = (): Promise<unknown[]> => Promise.all(laeufe.map((l) => l()));
