/* Kennungen im Lernstand, zu denen es keine Frage mehr gibt: zeigen und auf Klick entfernen, nie still beim Laden
   (Lehre N10). Fuer Markierungen und Fehler-Deck. */
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function VerwaisteKennungen({ ids, entferne, children }: {
  ids: readonly string[];
  /** Entfernt alle gezeigten Kennungen aus dem Lernstand. */
  entferne: () => void;
  /** Erklaerung unter der Ueberschrift. */
  children?: ReactNode;
}) {
  return (
    <Card className="gap-3 border-destructive/50 p-5">
      <h2 className="text-[0.9375rem] font-semibold text-destructive">Ohne Frage im Bestand ({ids.length})</h2>
      {children}
      <div className="flex flex-wrap gap-1.5 font-mono text-[0.8125rem]">
        {ids.map((id) => <Badge key={id} variant="outline">{id}</Badge>)}
      </div>
      <Button variant="secondary" size="sm" className="self-start" onClick={entferne}>
        {ids.length === 1 ? "Diese Kennung entfernen" : `Diese ${ids.length} Kennungen entfernen`}
      </Button>
    </Card>
  );
}
