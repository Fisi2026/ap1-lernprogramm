/* Der Schirm „Markierte Fragen ★" — Etappe N20a.

   Vorbild `sMarkiert` (app_seiten.js): Übersicht mit „Entfernen" und
   „Markierte üben" — zufällige Reihenfolge, jede Frage einmal, gebucht wie beim
   normalen Üben, weiter erst nach der Antwort (alte App #54).
   ⚠️ Anders als die alte App: Kennungen ohne Frage im Bestand werden GEZEIGT und
      auf Klick entfernt, nicht still übergangen (Lehre N10).
   25.11.2026 (Nutzer-Entscheid): darunter „Übersprungen“ – die per „Kann ich schon“ ausgeblendeten
   Fragen (kern/gekonnt.ts), je Frage und alle auf einmal zurückholbar. */
import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";
import { frageMitId } from "@/daten/laden";
import { istMarkiert, markierteIds, verwaisteMarkierungen, entferneMarkierung, modulName } from "@/kern/markiert";
import { teilAus } from "@/kern/wichtigkeit";
import { notizFuer, notizIds, setzeNotiz } from "@/kern/notiz";

const TEIL_NAME = { ap1: "AP1", ap2: "AP2", beide: "AP1 + AP2" } as const;
import { gekonnteIds, gekonnteArten, genSchluessel, verwaisteGekonnte, holeZurueck, holeAlleZurueck } from "@/kern/gekonnt";
import { artName } from "@/kern/generator";
import type { StandHaken } from "@/huelle/useLernstand";
import { Rundenlauf } from "./Rundenlauf";
import { Kennung } from "./Kennung";
import { shuffle } from "@/kern/zufall";

const nachId = (id: string) => frageMitId(id);
const mische = shuffle as (a: string[]) => string[];

function Uebersicht({ ids, aendere, oeffneFrage }: {
  ids: string[]; aendere: StandHaken["aendere"]; oeffneFrage?: ((id: string) => void) | undefined;
}) {
  return (
    <Card className="gap-2 p-5">
      <h2 className="text-[0.9375rem] font-semibold">Übersicht</h2>
      {/* Item-Liste (N25 P5): ItemGroup traegt `list`, jedes Item `listitem`. */}
      <ItemGroup className="gap-2" data-teil="markiert-liste">
        {ids.map((id) => {
          const f = frageMitId(id)!; // markierteIds laesst nur Fragen aus dem Pool durch
          return (
            <Item key={id} asChild variant="outline" size="sm">
              <li>
              <ItemContent className="min-w-0">
                <ItemTitle className="w-full min-w-0">
                  <Kennung id={id} oeffne={oeffneFrage} className="text-[0.8125rem] text-muted-foreground" />
                  <span className="truncate">{modulName(f.modul)} · {f.thema}</span>
                </ItemTitle>
                <ItemDescription className="truncate">{(f.frage ?? "").slice(0, 80)}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="secondary" aria-label={`Markierung ${id} entfernen`}
                        onClick={() => aendere((s) => entferneMarkierung(s, id))}>
                  Entfernen
                </Button>
              </ItemActions>
              </li>
            </Item>
          );
        })}
      </ItemGroup>
    </Card>
  );
}

export function Markiert({ lernstand, oeffneFrage }: { lernstand: StandHaken; oeffneFrage?: (id: string) => void }) {
  const { stand, aendere } = lernstand;
  const ids = markierteIds(stand, nachId);
  const verwaist = verwaisteMarkierungen(stand, nachId);
  /* CR3: „Noch nichts markiert.“ stimmte nicht, wenn die Markierungen im anderen Teil liegen. */
  const andere = Object.keys(stand.markiert ?? {}).filter((id) => istMarkiert(stand, id) && nachId(id)).length - ids.length;
  /* Die Übungsrunde: feste Reihenfolge beim Start, danach unabhängig davon,
     ob in der Runde Markierungen entfernt werden. */
  const [runde, setRunde] = useState<string[] | null>(null);

  if (runde) {
    return <Rundenlauf lernstand={lernstand} karten={runde.map((id) => ({ id }))} name="Markierte Frage"
                       weiterText="Nächste markierte Frage" beenden={() => setRunde(null)}
                       fertigText={() => "Fertig – alle markierten Fragen dieser Runde sind durch."} />;
  }

  return (
    <div className="grid min-h-0 auto-rows-max content-start gap-5 overflow-auto p-6">
      <Card className="gap-3 p-5">
        <div className="text-[0.9375rem] font-semibold">Markierte Fragen ★</div>
        <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
          Deine per ★ markierten Fragen zum gezielten Wiederholen – unabhängig vom Fehler-Deck.
        </p>
        <p className="text-[0.8125rem]">
          Markiert (im eingestellten Prüfungsteil {TEIL_NAME[teilAus(stand.uebenAP)]}): <b className="tabular-nums">{ids.length}</b>
        </p>
        {andere > 0 && (
          <p className="text-[0.8125rem] text-muted-foreground" data-teil="markiert-andere">
            {andere === 1 ? "Eine weitere markierte Frage gehört" : `${andere} weitere markierte Fragen gehören`} zum anderen
            Prüfungsteil. Du siehst sie, wenn du den Prüfungsteil in den Einstellungen umstellst.
          </p>
        )}
        {ids.length === 0 ? (
          <Empty className="border p-6">
            <EmptyHeader>
              <EmptyTitle>{andere > 0 ? "In diesem Prüfungsteil ist nichts markiert." : "Noch nichts markiert."}</EmptyTitle>
              <EmptyDescription>Der ★ steht oben rechts auf jeder Karteikarte.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Button className="self-start"
                  onClick={() => setRunde(mische(ids.slice()))}>
            Markierte üben ({ids.length})
          </Button>
        )}
      </Card>

      {ids.length > 0 && <Uebersicht ids={ids} aendere={aendere} oeffneFrage={oeffneFrage} />}

      <Notizen lernstand={lernstand} oeffneFrage={oeffneFrage} />

      <Uebersprungen lernstand={lernstand} oeffneFrage={oeffneFrage} />

      {verwaist.length > 0 && <Verwaist verwaist={verwaist} aendere={aendere} />}
    </div>
  );
}

/** Markierungen ohne Frage im Bestand: zeigen, auf Klick entfernen. */
function Verwaist({ verwaist, aendere }: { verwaist: string[]; aendere: StandHaken["aendere"] }) {
  return (
    <Card className="gap-3 border-destructive/50 p-5">
      <h2 className="text-[0.9375rem] font-semibold text-destructive">Ohne Frage im Bestand ({verwaist.length})</h2>
      <div className="flex flex-wrap gap-1.5 font-mono text-[0.8125rem]">
        {verwaist.map((id) => <Badge key={id} variant="outline">{id}</Badge>)}
      </div>
      <Button variant="secondary" size="sm" className="self-start"
              onClick={() => aendere((s) => verwaist.reduce((acc, id) => entferneMarkierung(acc, id), s))}>
        {verwaist.length === 1 ? "Diese Kennung entfernen" : `Diese ${verwaist.length} Kennungen entfernen`}
      </Button>
    </Card>
  );
}

/** SN1: alle Fragen mit eigener Notiz, unabhängig vom Prüfungsteil. Ohne Notiz bleibt der Abschnitt weg. */
function Notizen({ lernstand, oeffneFrage }: { lernstand: StandHaken; oeffneFrage?: ((id: string) => void) | undefined }) {
  const { stand, aendere } = lernstand;
  const ids = notizIds(stand);
  if (ids.length === 0) return null;
  return (
    <Card className="gap-3 p-5" data-teil="notizen">
      <h2 className="text-[0.9375rem] font-semibold">Eigene Notizen ({ids.length})</h2>
      <ItemGroup className="gap-2">
        {ids.map((id) => {
          const f = frageMitId(id);
          return (
            <Item key={id} asChild variant="outline" size="sm">
              <li>
                <ItemContent className="min-w-0">
                  <ItemTitle className="w-full min-w-0">
                    <Kennung id={id} oeffne={f ? oeffneFrage : undefined} className="text-[0.8125rem] text-muted-foreground" />
                    <span className="truncate">{f ? `${modulName(f.modul)} · ${f.thema}` : "Ohne Frage im Bestand"}</span>
                  </ItemTitle>
                  <p className="text-[0.8125rem] leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]">{notizFuer(stand, id)}</p>
                </ItemContent>
                {/* Nur ohne Frage: sonst löscht man die Notiz an der Karte selbst. */}
                {!f && (
                  <ItemActions>
                    <Button size="sm" variant="secondary" aria-label={`Notiz zu ${id} löschen`}
                            onClick={() => aendere((s) => setzeNotiz(s, id, ""))}>
                      Löschen
                    </Button>
                  </ItemActions>
                )}
              </li>
            </Item>
          );
        })}
      </ItemGroup>
    </Card>
  );
}

/** Eine Zeile unter „Übersprungen“ – für eine Rechenart (`art`) wie für eine einzelne Frage. */
function UebersprungenZeile({ art, titel, beschreibung, label, zurueck }: {
  art?: string; titel: ReactNode; beschreibung: string; label: string; zurueck: () => void;
}) {
  return (
    <Item asChild variant="outline" size="sm">
      <li data-art={art}>
      <ItemContent className="min-w-0">
        <ItemTitle className="w-full min-w-0">{titel}</ItemTitle>
        <ItemDescription className="truncate">{beschreibung}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="secondary" aria-label={label} onClick={zurueck}>
          Zurückholen
        </Button>
      </ItemActions>
      </li>
    </Item>
  );
}

/** Erst die ausgeblendeten Rechenarten, dann die einzelnen Fragen. */
function UebersprungenListe({ ids, artenAus, aendere, oeffneFrage }: {
  ids: string[]; artenAus: ReturnType<typeof gekonnteArten>;
  aendere: StandHaken["aendere"]; oeffneFrage?: ((id: string) => void) | undefined;
}) {
  return (
    <ItemGroup className="gap-2" data-teil="uebersprungen-liste">
      {artenAus.map((art) => (
        <UebersprungenZeile key={"art-" + art} art={art}
          titel={<span className="truncate">Rechenaufgabe: {artName(art)}</span>}
          beschreibung="Mit Zufallswerten – die ganze Art ist ausgeblendet."
          label={`Rechenaufgabe ${artName(art)} zurückholen`}
          zurueck={() => aendere((s) => holeZurueck(s, genSchluessel(art)))} />
      ))}
      {ids.map((id) => {
        const f = frageMitId(id)!; // gekonnteIds laesst nur Fragen aus dem Pool durch
        return (
          <UebersprungenZeile key={id}
            titel={<>
              <Kennung id={id} oeffne={oeffneFrage} className="text-[0.8125rem] text-muted-foreground" />
              <span className="truncate">{modulName(f.modul)} · {f.thema}</span>
            </>}
            beschreibung={(f.frage ?? "").slice(0, 80)}
            label={`${id} zurückholen`}
            zurueck={() => aendere((s) => holeZurueck(s, id))} />
        );
      })}
    </ItemGroup>
  );
}

/** Die per „Kann ich schon“ ausgeblendeten Fragen (25.11.2026). */
function Uebersprungen({ lernstand, oeffneFrage }: { lernstand: StandHaken; oeffneFrage?: ((id: string) => void) | undefined }) {
  const { stand, aendere } = lernstand;
  const ids = gekonnteIds(stand, nachId);
  const ohne = verwaisteGekonnte(stand, nachId);
  const artenAus = gekonnteArten(stand);
  const n = ids.length + artenAus.length + ohne.length;
  return (
    <Card className="gap-3 p-5" data-teil="uebersprungen">
      <h2 className="text-[0.9375rem] font-semibold">Übersprungen ({n})</h2>
      <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
        Per „Kann ich schon“ ausgeblendet: diese Fragen kommen beim Üben, in der Tagesserie und aus dem
        Fehler-Deck nicht mehr. Ausgeblendete Arten von Rechenaufgaben kommen in Üben und
        Klausurvorbereitung nicht mehr. Die Prüfungssimulation stellt alles weiter.
      </p>
      {n === 0 ? (
        <p className="text-[0.8125rem]">Noch nichts übersprungen.</p>
      ) : (
        <>
          <Button variant="secondary" size="sm" className="self-start"
                  onClick={() => aendere((s) => holeAlleZurueck(s))}>
            {n === 1 ? "Zurückholen" : `Alle ${n} zurückholen`}
          </Button>
          <UebersprungenListe ids={ids} artenAus={artenAus} aendere={aendere} oeffneFrage={oeffneFrage} />
          {ohne.length > 0 && (
            <p className="text-[0.8125rem] text-muted-foreground">
              Ohne Frage im Bestand: <span className="font-mono">{ohne.join(", ")}</span> – „Alle zurückholen“ entfernt sie.
            </p>
          )}
        </>
      )}
    </Card>
  );
}
