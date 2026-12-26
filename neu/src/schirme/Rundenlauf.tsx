/* UE2 (22.12.2026): der Ablauf einer kurzen Runde mit fester Reihenfolge – aus `Markiert.tsx` gezogen und fuer drei
   Wege gemeinsam: Markierte üben, Fehler-Deck nach Thema, Kurzübung. Zusammengestellt wird in `kern/uebungsrunde.ts`.
   ⛔ `fuer` geht an `bucheMitPunkt`: sonst bekaeme die Karte im Fehler-Deck keine Gutschrift fuer ihr Gegenstueck.
   Die Runde lebt nur im Schirm: wer den Bereich wechselt, bricht sie ab; Gebuchtes bleibt. */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { frageMitId } from "@/daten/laden";
import type { StandHaken } from "@/huelle/useLernstand";
import { neuerVersuch } from "@/kern/instanz";
import type { RundenKarte } from "@/kern/uebungsrunde";
import { bucheMitPunkt } from "./bucheMitPunkt";
import { Karteikarte } from "./Karteikarte";
import { fokusAufTitel, fokussiere } from "./useFokus";

export function Rundenlauf({ lernstand, karten, name, weiterText, fertigText, hinweis, ausDeck = false, merkeGezeigt = false, beenden }: {
  lernstand: StandHaken;
  /** Nur Kennungen aus dem Pool. */
  karten: readonly RundenKarte[];
  /** „Markierte Frage“ in „Markierte Frage 1 von 5“. */
  name: string;
  weiterText: string;
  fertigText: (richtig: number, von: number) => string;
  hinweis?: string | undefined;
  /** Jede Karte ist eine Wiederholung aus dem Fehler-Deck (sonst nur die mit `fuer`). */
  ausDeck?: boolean;
  /** Beantwortete Fragen als zuletzt gezeigt vermerken, damit die naechste Runde andere bringt. */
  merkeGezeigt?: boolean;
  beenden: () => void;
}) {
  const [lauf, setLauf] = useState({ pos: 0, beantwortet: false, richtig: 0 });
  const [versuch] = useState(neuerVersuch);
  const karte = karten[lauf.pos];
  /* EA4-10: Die Knöpfe der Runde verschwinden mit ihr. */
  const zurUebersicht = () => { beenden(); fokusAufTitel(); };
  if (karte === undefined) {
    return (
      <div className="grid place-items-center p-10 text-center">
        <div className="flex flex-col items-center gap-3">
          <output ref={fokussiere} tabIndex={-1} className="text-[0.9375rem]">{fertigText(lauf.richtig, karten.length)}</output>
          <Button variant="secondary" onClick={zurUebersicht}>Zur Übersicht</Button>
        </div>
      </div>
    );
  }
  const weiter = () => setLauf((l) => ({ ...l, pos: l.pos + 1, beantwortet: false }));
  return (
    <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] gap-3 px-6 pt-4 pb-6">
      <Karteikarte key={`${karte.id}-${lauf.pos}`} frage={frageMitId(karte.id)!} nummer={lauf.pos + 1} versuch={versuch} fokus
                   herkunft={ausDeck || karte.fuer ? "fehlerdeck" : undefined}
                   buche={bucheMitPunkt(lernstand.buche, karte.fuer)} merk={lernstand} abruf={lernstand.stand.abrufAn} sicherheit={lernstand.stand.sicherheitAn}
                   aufErgebnis={(_f, korrekt) => {
                     if (merkeGezeigt) lernstand.zeige(karte.id);
                     setLauf((l) => ({ ...l, beantwortet: true, richtig: l.richtig + (korrekt ? 1 : 0) }));
                   }}
                   ueberspringen={weiter} />
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-muted-foreground">
        <span className="tabular-nums">{name} {lauf.pos + 1} von {karten.length}</span>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={zurUebersicht}>Runde beenden</Button>
          <Button disabled={!lauf.beantwortet} onClick={weiter}>{weiterText}</Button>
        </div>
        {hinweis && <p className="w-full">{hinweis}</p>}
      </div>
    </div>
  );
}
