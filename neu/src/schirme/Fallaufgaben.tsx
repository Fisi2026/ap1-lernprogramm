/* U1 (Nutzer-Entscheid 25.12.2026, Nr. 13): Fallaufgaben einzeln üben – Liste der Fälle, dann die Ausgangslage und darunter
   ein Teil nach dem anderen. Gerechnet und gebucht wird in `kern/fallueben.ts`; die Karte ist dieselbe wie beim Üben.
   N2 (26.12.2026): Stern, Notiz und Melden hängen an der Kennung des Teils (`FALL-03-t1`), aufgelöst in `daten/karten.ts`. */
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FAELLE, type Fall } from "@/daten/faelle";
import { alsFrage } from "@/daten/karten";
import type { SimKarte } from "@/daten/typen";
import type { StandHaken } from "@/huelle/useLernstand";
import { bucheFallTeil, fallFortschritt, fallKarten, fortschrittText, offeneTeile } from "@/kern/fallueben";
import { modulName } from "@/kern/markiert";
import { Karteikarte } from "./Karteikarte";
import { fokusAufTitel, fokussiere } from "./useFokus";

/** `ziel` (Adresse `#faelle=FALL-03`, N2): dieser Fall ist gleich offen, mit allen Teilen – in der Prüfung gingen vielleicht andere
    daneben als beim Üben. Einen neuen `ziel` bringt der Aufrufer mit neuem `key`. */
export function Fallaufgaben({ lernstand, ziel = null, zurListe }: { lernstand: StandHaken; ziel?: string | null; zurListe?: () => void }) {
  const [lauf, setLauf] = useState<{ fall: Fall; karten: SimKarte[]; runde: number } | null>(() => {
    const fall = FAELLE.find((f) => f.id === ziel);
    return fall ? { fall, karten: fallKarten(fall), runde: 0 } : null;
  });
  if (!lauf) return <Fallliste lernstand={lernstand} unbekannt={ziel !== null} starte={(fall, karten) => setLauf({ fall, karten, runde: 0 })} />;
  return (
    <Falllauf key={lauf.runde} lernstand={lernstand} fall={lauf.fall} karten={lauf.karten} fokus={ziel !== null}
              wiederhole={() => setLauf({ ...lauf, karten: offeneTeile(lernstand.stand, lauf.fall), runde: lauf.runde + 1 })}
              zurListe={() => { if (ziel !== null && zurListe) zurListe(); else { setLauf(null); fokusAufTitel(); } }} />
  );
}

function Fallliste({ lernstand: { stand }, unbekannt, starte }: { lernstand: StandHaken; unbekannt: boolean; starte: (fall: Fall, karten: SimKarte[]) => void }) {
  return (
    <div className="grid min-h-0 auto-rows-max gap-4 overflow-auto p-6 pb-28" data-teil="fallliste">
      {unbekannt && <output ref={fokussiere} tabIndex={-1} className="text-[0.9375rem]">Diese Fallaufgabe gibt es nicht (mehr).</output>}
      <p className="max-w-[70ch] text-[0.8125rem] text-muted-foreground">
        Jeder Fall hat eine Ausgangslage und mehrere Teile, wie in der Prüfung. Die Antworten zählen für dein Tagesziel, nicht für Bereitschaft und Fehler-Deck.
      </p>
      <ul aria-label="Fallaufgaben" className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-3">
        {FAELLE.map((fall) => {
          const f = fallFortschritt(stand, fall);
          const teilweise = f.beantwortet > 0 && f.richtig < f.gesamt;
          return (
            <li key={fall.id}>
              <Card className="h-full gap-2 p-4">
                <h2 className="text-[0.9375rem] font-medium">{fall.titel}</h2>
                <p className="text-[0.8125rem] text-muted-foreground">{modulName(fall.modul)} · {fall.thema}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                  <span className="mr-auto text-[0.8125rem] tabular-nums">{fortschrittText(f)}</span>
                  {teilweise && (
                    <Button type="button" size="sm" variant="outline" aria-label={`Von vorn: ${fall.titel}`}
                            onClick={() => starte(fall, fallKarten(fall))}>Von vorn</Button>
                  )}
                  <Button type="button" size="sm" aria-label={`${teilweise ? "Offene Teile üben" : "Üben"}: ${fall.titel}`}
                          onClick={() => starte(fall, offeneTeile(stand, fall))}>
                    {teilweise ? "Offene Teile üben" : "Üben"}
                  </Button>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Falllauf({ lernstand, fall, karten, fokus, wiederhole, zurListe }: {
  lernstand: StandHaken; fall: Fall; karten: readonly SimKarte[]; fokus: boolean; wiederhole: () => void; zurListe: () => void;
}) {
  const [lauf, setLauf] = useState({ pos: 0, beantwortet: false, richtig: 0 });
  const karte = karten[lauf.pos];
  if (karte === undefined) {
    return (
      <div className="grid place-items-center p-10 text-center">
        <div className="flex flex-col items-center gap-3">
          <output ref={fokussiere} tabIndex={-1} className="text-[0.9375rem]">Fall fertig: {lauf.richtig} von {karten.length} richtig.</output>
          <div className="flex flex-wrap justify-center gap-2">
            {lauf.richtig < karten.length && <Button onClick={wiederhole}>Falsche Teile wiederholen</Button>}
            <Button variant="secondary" onClick={zurListe}>Zu den Fällen</Button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] auto-rows-max gap-3 overflow-auto px-6 pt-4 pb-6" data-teil="falllauf">
      <Card className="gap-1 border-l-4 border-l-chart-4 px-5 py-4">
        <h2 {...(fokus && { ref: fokussiere, tabIndex: -1 })} className="text-[0.9375rem] font-medium">{fall.titel}</h2>
        <p className="max-w-[80ch] text-[0.8125rem] leading-relaxed whitespace-pre-line text-muted-foreground">{fall.szenario}</p>
      </Card>
      <Karteikarte key={karte.id} frage={alsFrage(karte)} nummer={lauf.pos + 1} fokus={lauf.pos > 0} merk={lernstand}
                   buche={(_f, korrekt) => lernstand.aendere((s) => bucheFallTeil(s, karte.id, korrekt, Date.now()))}
                   aufErgebnis={(_f, korrekt) => setLauf((l) => ({ ...l, beantwortet: true, richtig: l.richtig + (korrekt ? 1 : 0) }))} />
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-muted-foreground">
        <span className="tabular-nums">Teil {lauf.pos + 1} von {karten.length}</span>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={zurListe}>Zu den Fällen</Button>
          <Button disabled={!lauf.beantwortet} onClick={() => setLauf((l) => ({ ...l, pos: l.pos + 1, beantwortet: false }))}>
            {lauf.pos + 1 < karten.length ? "Nächster Teil" : "Ergebnis"}
          </Button>
        </div>
      </div>
    </div>
  );
}
