/* U2 (Nutzer-Entscheid 25.12.2026, Nr. 13): „Hier hast du die meisten Punkte verloren“ – unter dem Ergebnis der Simulation und in
   der Statistik. Gerechnet wird in `kern/letztepruefung.ts`, die Runde stellt `planRunde` zusammen wie beim Lernplan. */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import type { StandHaken } from "@/huelle/useLernstand";
import { verluste, type Verlust } from "@/kern/letztepruefung";
import type { Auswertung } from "@/kern/simablauf";
import { offeneFragen } from "@/kern/simulation";
import { planRunde, type RundenKarte } from "@/kern/uebungsrunde";
import { punkteText } from "@/lib/punktetext";
import { Rundenlauf } from "./Rundenlauf";

export type GeheZu = (b: "kurz" | "faelle", frageId?: string | null, ziel?: string) => void;

/** So viele Fragen bringt „Üben“. */
const RUNDE = 5;

/** Die Simulation ist eine AP1, darum auch die Runde (wie `Lernplan.tsx`). */
const zieheRunde = (stand: StandHaken["stand"], key: string) =>
  planRunde({ stand: { ...stand, uebenAP: "ap1" }, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: Date.now() }, key, RUNDE);

export function Nacharbeit({ a, stand, geheZu, starteRunde }: {
  a: Auswertung; stand: StandHaken["stand"]; geheZu: GeheZu; starteRunde: (karten: RundenKarte[]) => void;
}) {
  const [leer, setLeer] = useState<string | null>(null);
  const liste = verluste(a);
  const offen = offeneFragen(a.fragen, a.selbst, a.antworten).length;
  if (!liste.length) return null;

  function uebe(v: Verlust) {
    if (v.fallId) { geheZu("faelle", null, v.fallId); return; }
    const karten = zieheRunde(stand, v.key);
    if (karten.length) starteRunde(karten); else setLeer(v.key);
  }

  return (
    <Card className="gap-3 px-5 py-4" data-teil="nacharbeit">
      <h2 className="text-[0.9375rem] font-semibold">Hier hast du die meisten Punkte verloren</h2>
      {offen > 0 && (
        <p className="text-[0.8125rem] text-muted-foreground">Aufgaben, die du noch nicht bewertet hast, sind hier nicht mitgezählt.</p>
      )}
      <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-label="Themen mit den meisten verlorenen Punkten">
        {liste.map((v) => (
          <li key={v.key} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border px-3 py-2">
            <span className="min-w-0 flex-1 basis-56 text-[0.875rem]">
              {v.fall ? `Fallaufgabe: ${v.titel}` : v.titel}
              <span className="block text-[0.8125rem] text-muted-foreground tabular-nums">
                {punkteText(v.punkte)} {v.punkte === 1 ? "Punkt" : "Punkte"} verloren
              </span>
              {/* Immer im Baum, sonst wird der Text oft nicht angesagt. */}
              <output className="block text-[0.8125rem] empty:hidden">
                {leer === v.key ? "Dazu ist gerade keine Frage frei. Vielleicht stehen alle auf „Kann ich schon“." : ""}
              </output>
            </span>
            <span className="flex gap-2">
              <Button type="button" size="sm" variant="secondary" aria-label={`Üben: ${v.titel}`} onClick={() => uebe(v)}>Üben</Button>
              {v.kurz && (
                <Button type="button" size="sm" variant="outline" aria-label={`Kurzseite: ${v.titel}`}
                        onClick={() => geheZu("kurz", null, v.kurz ?? undefined)}>Kurzseite</Button>
              )}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

/** Die Runde zu einem Thema; danach geht es dahin zurueck, wo der Kasten steht. */
export function Nacharbeitsrunde({ lernstand, karten, beenden }: { lernstand: StandHaken; karten: readonly RundenKarte[]; beenden: () => void }) {
  return (
    <Rundenlauf lernstand={lernstand} karten={karten} name="Nacharbeit" weiterText="Nächste Frage" merkeGezeigt
                beenden={beenden} fertigText={(r, n) => `Fertig: ${r} von ${n} richtig.`} />
  );
}
