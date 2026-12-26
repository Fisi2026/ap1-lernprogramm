/* UE2 (22.12.2026): der Ablauf einer kurzen Runde mit fester Reihenfolge – aus `Markiert.tsx` gezogen und fuer drei
   Wege gemeinsam: Markierte üben, Fehler-Deck nach Thema, Kurzübung. Zusammengestellt wird in `kern/uebungsrunde.ts`.
   ⛔ `fuer` geht an `bucheMitPunkt`: sonst bekaeme die Karte im Fehler-Deck keine Gutschrift fuer ihr Gegenstueck.
   Die Runde lebt nur im Schirm: wer den Bereich wechselt, bricht sie ab; Gebuchtes bleibt. */
import { useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { fallTeilMitId, karteMitId } from "@/daten/karten";
import type { StandHaken } from "@/huelle/useLernstand";
import { bucheFallTeil } from "@/kern/fallueben";
import { neuerVersuch } from "@/kern/instanz";
import type { RundenKarte } from "@/kern/uebungsrunde";
import { bucheMitPunkt } from "./bucheMitPunkt";
import { Fallkarte } from "./Fallkarte";
import { Karteikarte } from "./Karteikarte";
import { fokusAufTitel, fokussiere } from "./useFokus";

export function Rundenlauf({ lernstand, karten, name, weiterText, fertigText, hinweis, ausDeck = false, merkeGezeigt = false, beenden }: {
  lernstand: StandHaken;
  /** Kennungen aus dem Pool, bei „Markierte üben“ auch Teile einer Fallaufgabe (N2). */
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
  /* N2: Ein Teil einer Fallaufgabe bringt seine Ausgangslage mit und bucht wie im Fall. Ohne „Kann ich schon“ und „Wie sicher bist
     du?“: Beides steuert die Ziehung, und die findet diese Kennungen nie. */
  const frage = karteMitId(karte.id)!;
  const imFall = fallTeilMitId(karte.id) !== undefined;
  return (
    <div className={cn("grid min-h-0 grid-cols-[minmax(0,1fr)] gap-3 px-6 pt-4 pb-6", imFall ? "auto-rows-max overflow-auto" : "grid-rows-[minmax(0,1fr)_auto]")}>
      <Fallkarte frage={frage} />
      <Karteikarte key={`${karte.id}-${lauf.pos}`} frage={frage} nummer={lauf.pos + 1} versuch={versuch} fokus
                   herkunft={ausDeck || karte.fuer ? "fehlerdeck" : undefined}
                   buche={imFall ? (_f, korrekt) => lernstand.aendere((s) => bucheFallTeil(s, karte.id, korrekt, Date.now())) : bucheMitPunkt(lernstand.buche, karte.fuer)} merk={lernstand} abruf={!imFall && lernstand.stand.abrufAn} sicherheit={!imFall && lernstand.stand.sicherheitAn}
                   aufErgebnis={(_f, korrekt) => {
                     if (merkeGezeigt) lernstand.zeige(karte.id);
                     setLauf((l) => ({ ...l, beantwortet: true, richtig: l.richtig + (korrekt ? 1 : 0) }));
                   }}
                   ueberspringen={imFall ? undefined : weiter} />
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
