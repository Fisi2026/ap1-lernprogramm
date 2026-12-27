/* U2: die Statistik samt letzter Prüfung. Der Schirm `Statistik` liest den Pool nicht (OHNE_POOL in App.tsx) und zeichnet sofort;
   die letzte Prüfung und ihre Übungsrunde brauchen ihn und kommen von hier hinein, sobald er da ist. */
import { Suspense, useState } from "react";
import { FRAGEN } from "@/daten/laden";
import { LetztePruefung, Nacharbeitsrunde } from "@/huelle/faulschirme";
import type { StandHaken } from "@/huelle/useLernstand";
import type { RundenKarte } from "@/kern/uebungsrunde";
import type { GeheZu } from "./Nacharbeit";
import { Statistik } from "./Statistik";

export function Statistikbereich({ lernstand, poolDa, geheZu }: { lernstand: StandHaken; poolDa: boolean; geheZu: GeheZu }) {
  const [runde, setRunde] = useState<RundenKarte[] | null>(null);
  if (runde) return <Nacharbeitsrunde lernstand={lernstand} karten={runde} beenden={() => setRunde(null)} />;
  return (
    <Statistik stand={lernstand.stand} fragen={poolDa ? FRAGEN : []}
               letzte={poolDa && lernstand.stand.letztePruefung
                 ? <Suspense fallback={null}><LetztePruefung lernstand={lernstand} geheZu={geheZu} starteRunde={setRunde} /></Suspense> : null} />
  );
}
