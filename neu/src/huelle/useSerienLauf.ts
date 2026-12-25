/* A76 P3: der Lauf der Tagesserie, aus App.tsx gezogen. */
import { useCallback, useEffect, useRef, useState } from "react";
import { betreteneSerie, merkeSerie, neuerLauf, type SerienLauf } from "@/schirme/serienlauf";
import { poolStatus } from "@/daten/laden";
import type { Bereich } from "@/kern/route";
import type { StandHaken } from "./useLernstand";

/* N21: der Lauf der Tagesserie lebt in der App, damit ein Bereichswechsel ihn nicht verwirft.
   Gezogen wird beim Betreten — im Klick bzw. beim Adresswechsel, nicht in einem
   Effekt; eine abgeschlossene oder leere Serie wird dabei durch eine neue ersetzt. */
export function useSerienLauf(bereich: Bereich, lernstand: StandHaken, poolDa: boolean) {
  const [serienLauf, setSerienLauf] = useState<SerienLauf | null>(
    () => (bereich === "serie" && poolDa ? betreteneSerie(lernstand.stand) : null),
  );
  /* N38 P1: kommt der Pool, waehrend die Tagesserie offen ist, wird sie JETZT gezogen – im Zeichnen
     aus dem vorigen Zustand abgeleitet (React: „Informationen aus vorigen Renderings"), kein Effekt. */
  const [warDa, setWarDa] = useState(poolDa);
  if (warDa !== poolDa) {
    setWarDa(poolDa);
    if (poolDa && bereich === "serie" && !serienLauf) setSerienLauf(betreteneSerie(lernstand.stand));
  }
  /* EP1-13: erst ab der ersten Serie – beim Laden liegt die Kopie noch ungelesen da. */
  useEffect(() => { if (serienLauf) merkeSerie(serienLauf); }, [serienLauf]);
  /* N31/E27: eine offene Tagesserie ist ein Grund fuer die Rueckfrage im anderen Tab. */
  const serieOffen = !!serienLauf && !serienLauf.fertig && serienLauf.ids.length > 0;
  const quelle = lernstand.quelle;
  useEffect(() => { quelle.setzeLauf("serie", serieOffen); }, [quelle, serieOffen]);
  /* Der Adress-Lauscher lebt länger als ein Zeichnen — er liest den Stand hierüber. */
  const standRef = useRef(lernstand.stand);
  useEffect(() => { standRef.current = lernstand.stand; }, [lernstand.stand]);

  const zieheBeimBetreten = useCallback((ziel: Bereich) => {
    /* N38 P1: ohne Pool wird nicht gezogen – das holt der Pool-Wechsel oben nach. */
    if (ziel === "serie" && poolStatus() === "da") {
      setSerienLauf((l) => (!l ? betreteneSerie(standRef.current) : l.fertig || l.ids.length === 0 ? neuerLauf(standRef.current) : l));
    }
  }, []);

  return { serienLauf, setSerienLauf, zieheBeimBetreten };
}
