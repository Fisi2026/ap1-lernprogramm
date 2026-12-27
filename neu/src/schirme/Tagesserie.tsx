/* Der Schirm „Tagesserie" (`serie`) — Etappe N21.

   Vorbild `sSerie` (app_pages2.js): fünf Fragen aus dem schwächsten Gebiet,
   gebucht wie beim normalen Üben, weiter erst nach der Antwort; am Ende
   „x von 5 richtig" und `serieDone` auf heute.
   ⛔ Der Lauf liegt in App.tsx, nicht hier: wer mitten in der Serie den Bereich
      wechselt, kommt an dieselbe Stelle zurück (alte App: `serieAktiv`). Eine
      abgeschlossene Serie wird beim nächsten Betreten neu gezogen.
   ⛔ Gebiet und Auswahl stehen ab dem Start fest — die alte App rechnete nach
      jeder Antwort neu (gemessen, Kopf von kern/tagesserie.ts). */
import { useState, type Dispatch, type SetStateAction } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { frageMitId } from "@/daten/laden";
import { bucheMitPunkt } from "./bucheMitPunkt";
import type { StandHaken } from "@/huelle/useLernstand";
import { markiereSerieErledigt, serieHeuteErledigt } from "@/kern/tagesserie";
import { Karteikarte } from "./Karteikarte";
import { fokussiere } from "./useFokus";
import { neuerLauf, type SerienLauf } from "./serienlauf";
import { gebietName as gebietNameVon } from "@/kern/lernen";

export type { SerienLauf } from "./serienlauf";


const JETZT_STANDARD = () => Date.now();

export function Tagesserie({
  lernstand, lauf, setzeLauf, zumUeben, jetzt = JETZT_STANDARD,
}: {
  lernstand: StandHaken;
  lauf: SerienLauf;
  setzeLauf: Dispatch<SetStateAction<SerienLauf | null>>;
  zumUeben: () => void;
  jetzt?: () => number;
}) {
  /* CR3: beim Betreten schon beantwortet? Dann steht die Karte wie im Verlauf da – sonst war sie nach einem Bereichswechsel
     wieder offen und zaehlte doppelt („6 von 5 richtig“). */
  const [schon] = useState(() => (lauf.beantwortet ? { ids: lauf.ids, pos: lauf.pos } : null));
  const gebucht = schon !== null && schon.ids === lauf.ids && schon.pos === lauf.pos;
  /* EA4-19: Fokus auf die Frage, sobald eine andere als beim Betreten dasteht. */
  const [anfang] = useState(lauf);
  const fokus = anfang.ids !== lauf.ids || anfang.pos !== lauf.pos;
  const gebietName = gebietNameVon(lauf.gebiet);
  const n = lauf.ids.length;

  if (n === 0) return <SerieLeer gebietName={gebietName} />;

  if (lauf.fertig) {
    return <SerieErgebnis gebietName={gebietName} richtig={lauf.richtig} n={n}
                          nochmal={() => setzeLauf(neuerLauf(lernstand.stand))} zumUeben={zumUeben} />;
  }

  const id = lauf.ids[lauf.pos];
  const letzte = lauf.pos + 1 >= n;
  const heuteSchon = serieHeuteErledigt(lernstand.stand, jetzt());

  function weiter() {
    if (letzte) {
      lernstand.aendere((s) => markiereSerieErledigt(s, jetzt()));
      setzeLauf((l) => (l ? { ...l, fertig: true } : l));
    } else {
      setzeLauf((l) => (l ? { ...l, pos: l.pos + 1, beantwortet: false, geprueft: false, antwort: undefined, wahl: "" } : l));
    }
  }

  return (
    <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-6 pt-4 pb-6">
      <SerieKopf gebietName={gebietName} heuteSchon={heuteSchon} />
      <Karteikarte key={`${id}-${lauf.pos}`} frage={frageMitId(id!)!} /* die Serie zieht nur aus FRAGEN */ nummer={lauf.pos + 1}
                   versuch={lauf.versuch} fokus={fokus}
                   herkunft={gebucht ? "verlauf" : undefined} antwortAusVerlauf={lauf.antwort}
                   schonGeprueft={lauf.geprueft} aufGeprueft={() => setzeLauf((l) => (l ? { ...l, geprueft: true } : l))}
                   aufAntwortGemerkt={(antwort) => setzeLauf((l) => (l ? { ...l, antwort } : l))}
                   wahlAusVerlauf={lauf.wahl} aufWahlGemerkt={(wahl) => setzeLauf((l) => (l ? { ...l, wahl } : l))}
                   buche={gebucht ? undefined : bucheMitPunkt(lernstand.buche)} merk={lernstand} abruf={lernstand.stand.abrufAn} sicherheit={lernstand.stand.sicherheitAn} ueberspringen={weiter}
                   /* Einmal je Karte: die Sperre dafür sitzt in der Karteikarte (`gebucht`).
                      Eine zweite hier war unerreichbar — die Sabotage blieb grün. */
                   aufErgebnis={(_f, korrekt) => setzeLauf((l) => (l
                     ? { ...l, beantwortet: true, richtig: l.richtig + (korrekt ? 1 : 0) }
                     : l))} />
      <SerieFuss lauf={lauf} letzte={letzte} weiter={weiter} />
    </div>
  );
}

function SerieFuss({ lauf, letzte, weiter }: { lauf: SerienLauf; letzte: boolean; weiter: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-muted-foreground">
      <span className="tabular-nums">Frage {lauf.pos + 1} von {lauf.ids.length} · bisher {lauf.richtig} richtig</span>
      <Button disabled={!lauf.beantwortet} onClick={weiter}>
        {letzte ? "Serie abschließen" : "Nächste Frage"}
      </Button>
    </div>
  );
}

function SerieKopf({ gebietName, heuteSchon }: { gebietName: string; heuteSchon: boolean }) {
  return (
    <div data-teil="serie-kopf">
      <div className="text-[0.75rem] uppercase tracking-wide text-muted-foreground">
        5er-Serie · Gebiet der Serie
      </div>
      <h2 className="text-[0.9375rem] font-semibold">{gebietName}</h2>
      <p className="text-[0.8125rem] text-muted-foreground">
        Am Anfang kommt das Gebiet dran, das du am wenigsten geübt hast, später dein schwächstes.
        {heuteSchon ? " Heute schon erledigt." : ""}
      </p>
    </div>
  );
}

function SerieLeer({ gebietName }: { gebietName: string }) {
  return (
    <div className="grid content-start p-6">
      <Card className="gap-2 p-5">
        <h2 className="text-[0.9375rem] font-semibold">{gebietName}</h2>
        <p className="text-[0.8125rem] text-muted-foreground">Zu diesem Gebiet gibt es gerade keine Fragen.</p>
      </Card>
    </div>
  );
}

function SerieErgebnis({ gebietName, richtig, n, nochmal, zumUeben }: {
  gebietName: string;
  richtig: number;
  n: number;
  nochmal: () => void;
  zumUeben: () => void;
}) {
  return (
    <div className="grid content-start gap-5 p-6">
      <Card className="gap-3 p-5" data-teil="serie-ergebnis">
        <h2 ref={fokussiere} tabIndex={-1} className="text-[0.9375rem] font-semibold">Serie abgeschlossen</h2>
        <p className="text-[1.05rem]">
          <b className="tabular-nums">{richtig} von {n}</b> richtig im Gebiet {gebietName}.
        </p>
        <p className="text-[0.8125rem] text-muted-foreground">
          {richtig >= Math.min(4, n)   /* EF1: ein Gebiet mit drei Fragen – „3 von 3“ hieß „Dranbleiben“ */
            ? "Stark – dieses Gebiet holt auf."
            : "Dranbleiben – genau dafür ist die Serie da."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={nochmal}>Noch eine Serie</Button>
          <Button variant="secondary" onClick={zumUeben}>Zum Üben</Button>
        </div>
      </Card>
    </div>
  );
}
