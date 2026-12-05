/* A76 P3: die Merkmalzeile der Fragenseite (Typ, Modul, Herkunft, Vorlesen), aus Karteikarte.tsx gezogen. */
import { Badge } from "@/components/ui/badge";
import type { Frage } from "@/daten/typen";
import type { Herkunft } from "@/kern/ziehen";
import { Vorlesen } from "./Vorlesen";

export function Merkmalzeile({ frage, herkunft }: {
  frage: Frage;
  herkunft?: Herkunft | "verlauf" | undefined;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-1.5">
      <Badge variant="secondary" className="font-normal">{frage.typ}</Badge>
      <Badge variant="secondary" className="font-normal">{frage.modul}</Badge>
      {frage.typ === "mehrfach" && (
        <Badge variant="secondary" className="font-normal">mehrere richtig</Badge>
      )}
      {/* ⚠️ Woher die Frage kommt, gehoert auf den Schirm: "wiederholt" erklaert,
          warum eine Frage wieder da ist, "aus dem Verlauf" erklaert, warum
          sie nicht noch einmal zaehlt. Die alte App zeigt dasselbe
          (hinweisFD, hinweisSerie). */}
      {herkunft === "fehlerdeck" && (
        <Badge className="font-normal">Wiederholung (Fehler-Deck)</Badge>
      )}
      {herkunft === "serie" && (
        <Badge className="font-normal">mehr zu diesem Thema</Badge>
      )}
      {herkunft === "verlauf" && (
        <Badge variant="outline" className="font-normal">
          aus dem Verlauf — zählt nicht noch einmal
        </Badge>
      )}
      {/* Meldung 13: rechts in der Merkmalzeile, verborgen ohne deutsche Stimme. */}
      <Vorlesen fragetext={typeof frage.frage === "string" ? frage.frage : ""} />
    </div>
  );
}
