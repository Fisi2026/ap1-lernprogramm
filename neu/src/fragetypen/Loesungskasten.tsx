/* Der gerahmte Kasten, der nach dem Pruefen die Loesung unter der Eingabe zeigt: kleine Ueberschrift, darunter der Inhalt. */
import type { ReactNode } from "react";

/** `teil` steht als `data-teil` am Kasten (Vertrag mit den Tests). */
export function Loesungskasten({ titel, teil, children }: { titel: string; teil?: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-input px-4 py-3 text-[0.8125rem]" data-teil={teil}>
      <b className="mb-1 block text-xs font-medium tracking-wider text-muted-foreground uppercase">{titel}</b>
      {children}
    </div>
  );
}
