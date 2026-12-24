/* ============================================================================
   DER RECHEN-GENERATOR ALS EIGENER SCHIRM (Bereich `gen`)

   Beim Ueben streut die Ziehung jede vierte Runde eine Zufallsaufgabe ein — die
   Art wuerfelt sie. Hier WAEHLT der Lerner: eine Art anklicken, rechnen,
   Loesungsweg lesen, naechste Aufgabe. Dieselben Generatoren (`kern/generatoren.ts`),
   dieselbe Pruefung mit `gradeLuecke`, dieselbe Karte.

   ⛔ GEBUCHT WIRD HIER ANDERS: nur die `GEN:`-Zeile und der Tageszaehler, kein
      Modul und kein Thema (`verbucheAufGeneratorschirm`, Herleitung dort). Wer
      sich die Art aussuchen darf, darf damit nicht seine Trefferquote faerben.
   ⚠️ `netzplan` fehlt in der Liste — genau wie in der alten App (`sGenerator`
      filtert ihn heraus): die Aufgabe braucht ein eigenes Zeichenwerk und
      hat den eigenen Bereich `netzplan` (`Netzplan.tsx`).
   ============================================================================ */
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { arten, artName, aufgabeDerArt, alleRichtig, verbucheAufGeneratorschirm } from "@/kern/generator";
import type { Zufallsaufgabe } from "@/kern/generator";
import type { StandHaken } from "@/huelle/useLernstand";
import { pick } from "@/kern/zufall";
import { istText, listeVon } from "@/kern/pruefe";
import { Rechenkarte } from "./Rechenkarte";

export function RechenGenerator({ lernstand, zurAuswahl, zuEinstellungen }: {
  lernstand: StandHaken;
  /** FB1: der Weg aus dem leeren Schirm. */
  zurAuswahl?: () => void;
  zuEinstellungen?: () => void;
}) {
  const moeglich = arten(lernstand.stand);
  const [aufgabe, setAufgabe] = useState<Zufallsaufgabe | null>(null);
  const [antwort, setAntwort] = useState<unknown>(undefined);
  const [geprueft, setGeprueft] = useState(false);

  function stelle(art: string) {
    const a = aufgabeDerArt(lernstand.stand, art);
    if (!a) return;
    setAufgabe(a);
    setAntwort(undefined);
    setGeprueft(false);
  }

  /* ⛔ HIER STAND EINE SPERRE `if (geprueft) return`, UND SIE IST RAUS — gemessen,
     nicht vermutet: die Sabotage, die sie entfernt, liess **null** Tests fallen.
     Kein Pfad erreicht sie, denn nach dem Pruefen ist der Pruefknopf weg und an
     seiner Stelle steht "Neue Aufgabe". **Was den zweiten Klick verhindert, ist
     der verschwundene Knopf** — und genau das ist gemessen (Sabotage: Knopf
     bleibt stehen -> Test faellt). Eine Sperre, die nichts sperrt, sieht nach
     Schutz aus und ist keiner.
     ⚠️ Anders als auf der Uebungskarte: dort trifft die Selbsteinschaetzung NACH
        dem Pruefen ein, dort sperrt `gebucht` also wirklich etwas. */
  function pruefe() {
    if (!aufgabe) return;
    setGeprueft(true);
    lernstand.aendere((s) => verbucheAufGeneratorschirm(s, aufgabe, alleRichtig(aufgabe, listeVon(antwort, istText) ?? [])));
  }

  return (
    <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-4 px-6 pt-4 pb-6">
      {/* ⚠️ Als benannte Gruppe: die Schiene links traegt Knoepfe mit denselben
          Namen (z. B. "Netzplan"). Ohne diesen Anker kann weder ein Test noch
          ein Vorleseprogramm sagen, welcher Knopf eine AUFGABENART ist. */}
      <fieldset aria-label="Aufgabenarten" className="min-w-0 flex flex-wrap items-center gap-2">
        {moeglich.map((a) => (
          <Button key={a} variant="outline" size="sm" className="h-auto min-h-7 max-w-full whitespace-normal" onClick={() => stelle(a)}>
            {artName(a)}
          </Button>
        ))}
        {moeglich.length > 1 && (
          <Button
            size="sm"
            onClick={() => { const art = pick(moeglich); if (art !== undefined) stelle(art); }}
          >
            Zufällig
          </Button>
        )}
      </fieldset>

      {!aufgabe ? (
        <Card className="grid place-items-center px-8 text-center text-sm text-muted-foreground">
          {moeglich.length
            ? "Wähle eine Aufgabenart — die Werte werden bei jedem Klick frisch gewürfelt."
            : (
              <div className="grid justify-items-center gap-3">
                <p>Zu deiner Auswahl (Prüfungsteil, Gebiete) passt keine Aufgabenart. Ändere den Prüfungsteil in den Einstellungen oder die Gebiete auf der Startseite.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {zurAuswahl && <Button size="sm" variant="secondary" onClick={zurAuswahl}>Gebiete ändern</Button>}
                  {zuEinstellungen && <Button size="sm" variant="outline" onClick={zuEinstellungen}>Prüfungsteil ändern</Button>}
                </div>
              </div>
            )}
        </Card>
      ) : (
        <Rechenkarte
          aufgabe={aufgabe} antwort={antwort} aufAntwort={setAntwort} geprueft={geprueft} pruefe={pruefe}
          kopf={<Aufgabenkopf aufgabe={aufgabe} />}
          marken={<Badge className="font-normal">{artName(aufgabe.generatorArt)}</Badge>}
          /* ⚠️ Dieselbe Zusage wie auf der Uebungskarte, und sie gilt hier
             noch staerker: was hier gerechnet wird, faerbt keine Statistik. */
          hinweis="Zählt für dein Tagesziel, aber nicht für die Trefferquote. Ins Fehler-Deck kommt die Aufgabe nie."
          nachPruefen={
            <div>
              <Button size="sm" onClick={() => stelle(aufgabe.generatorArt)}>
                Neue Aufgabe →
              </Button>
            </div>
          }
        />
      )}
    </div>
  );
}

/** Die Kopfzeile: anders als beim Üben ohne Stufe und Kartennummer. */
function Aufgabenkopf({ aufgabe }: { aufgabe: Zufallsaufgabe }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b px-5 py-3 text-[0.8125rem] text-muted-foreground">
      <div className="flex min-w-0 items-center gap-3">
        <span className="font-mono text-foreground">{aufgabe.id}</span>
        <span className="truncate">{aufgabe.thema}</span>
      </div>
      <Badge variant="secondary" className="font-normal">{aufgabe.modul}</Badge>
    </div>
  );
}
