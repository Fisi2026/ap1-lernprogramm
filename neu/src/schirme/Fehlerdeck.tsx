/* Der Fehler-Deck-Schirm: was liegt an, und wann kommt es wieder?

   Wiedervorgelegt wird beim Ueben – dort kommt eine faellige aus dem Deck (A130 R1: bei mehr als 10 faelligen jede
      3. Frage, sonst jede 5.). Seit UE2 (22.12.2026) auch hier, ein Thema am Stueck: `themenRunde` nimmt dieselbe
      Auswahl wie Ueben (`deckKandidat`), gebucht wird ueber dieselbe Stelle – kein zweites Regelwerk.
   A130 (WP V6, R6): der Satz „nur ueber Ueben“ steht einmal oben. Nachpruefungen (R3) stehen NICHT in den
   Listen, nur als eigene kleine Zahl (E096 F2). */
import { useState } from "react";
import { Kennung } from "./Kennung";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";
import { cn } from "cn";
import { FRAGEN, frageMitId, nachPunkt, punktTitel } from "@/daten/laden";
import { Button } from "@/components/ui/button";
import { deckStand, wannWieder, raeumeVerwaiste } from "@/kern/fehlerdeck";
import { DECK_SCHWELLE } from "@/kern/ziehen";
import type { DeckEintrag } from "@/kern/fehlerdeck";
import type { StandHaken } from "@/huelle/useLernstand";
import { modulName } from "@/kern/markiert";
import { deckNachThema, themenRunde, type DeckThema, type RundenKarte } from "@/kern/uebungsrunde";
import { Rundenlauf } from "./Rundenlauf";

export function Fehlerdeck({ lernstand, oeffneFrage }: { lernstand: StandHaken; oeffneFrage?: (id: string) => void }) {
  const { stand } = lernstand;
  const [runde, setRunde] = useState<{ karten: RundenKarte[]; warten: number } | null>(null);
  const d = deckStand(stand, (id) => frageMitId(id), undefined, punktTitel);
  const mitPunkt = [d.faellig, d.ausserhalb, d.spaeter].some((l) => l.some((e) => e.punkt));
  const gesamt = d.faellig.length + d.ausserhalb.length + d.spaeter.length + d.spaeterFremd + d.verwaist.length;

  if (runde) {
    return <Rundenlauf lernstand={lernstand} karten={runde.karten} name="Wiederholung" weiterText="Nächste Wiederholung"
                       ausDeck merkeGezeigt beenden={() => setRunde(null)}
                       hinweis={runde.warten > 0 ? wartenText(runde.warten) : undefined}
                       fertigText={(r, n) => `Fertig – ${r} von ${n} richtig.`} />;
  }

  if (gesamt === 0) return <LeeresDeck nachpruefung={d.nachpruefung} />;

  return (
    <div className="grid min-h-0 auto-rows-max gap-5 overflow-auto p-6">
      <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
        Fällige Karten kommen beim Üben von selbst wieder — {UEBER_UEBEN} Hier kannst du ein Thema am Stück wiederholen.
      </p>
      <Nachpruefungen n={d.nachpruefung} />
      {mitPunkt && (
        /* E3, Plan Abschnitt 7: einmal oben, nicht je Zeile. */
        <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
          Wiederholt wird mit anderen Fragen zum selben Wissenspunkt.
        </p>
      )}
      {d.faellig.length > 0 && (
        <NachThema themen={deckNachThema(d).filter((t) => t.faellig.length > 0)} starte={(t) => {
          const karten = themenRunde({ stand, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: Date.now() }, t.key);
          if (karten.length === 0) return false;
          /* Eine Karte, die als Gegenstück einer anderen drankommt, wartet nicht. */
          const dran = new Set(karten.flatMap((k) => (k.fuer ? [k.id, k.fuer] : [k.id])));
          setRunde({ karten, warten: t.faellig.filter((e) => !dran.has(e.id)).length });
          return true;
        }} />
      )}
      <Abschnitt titel="Jetzt fällig" eintraege={d.faellig} raus={d.raus} betont
                 oeffne={oeffneFrage} leerText="Nichts fällig — alles liegt in der Zukunft." />
      {d.ausserhalb.length > 0 && (
        /* Teilfilter-Audit 07.12.2026: faellig, aber beim Ueben nicht ziehbar (anderer Pruefungsteil,
           „Kann ich schon“, Klausurvorbereitung M09). Nicht verschweigen, aber auch nicht als „jetzt faellig“
           zaehlen – sonst verspricht die Zahl Karten, die nie kommen. */
        <Abschnitt titel="Fällig, aber nicht in deiner Übungsauswahl" eintraege={d.ausserhalb} raus={d.raus}
                   oeffne={oeffneFrage} leerText=""
                   hinweis="Diese Karten kommen beim Üben nicht: anderer Prüfungsteil (Einstellungen), „Kann ich schon“ oder Klausurvorbereitung." />
      )}
      <Spaeter d={d} oeffne={oeffneFrage} />
      {d.verwaist.length > 0 && <Verwaist d={d} lernstand={lernstand} />}
    </div>
  );
}

/** Kennungen ohne Frage im Bestand (aus `Fehlerdeck` ausgelagert, Qualitaets-Ratsche 07.12.2026). */
/** WP V6: ein Satz, wie das Deck zurueckkommt (Quote aus `kern/ziehen.ts` `deckQuote`). */
const UEBER_UEBEN = `bei bis zu ${DECK_SCHWELLE} fälligen Karten jede fünfte Frage, bei mehr jede dritte.`;

function wartenText(n: number): string {
  return n === 1
    ? "Eine fällige Karte dieses Themas wartet noch: Die Fragen dazu waren eben erst dran."
    : `${n} fällige Karten dieses Themas warten noch: Die Fragen dazu waren eben erst dran.`;
}

function LeeresDeck({ nachpruefung }: { nachpruefung: ReturnType<typeof deckStand>["nachpruefung"] }) {
  return (
    <div className="grid place-items-center p-10">
      <Empty className="max-w-md">
        <EmptyHeader>
          <EmptyTitle>Das Fehler-Deck ist leer.</EmptyTitle>
          <EmptyDescription>
            Falsch beantwortete Fragen kommen hier hinein und beim Üben von selbst wieder —{" "}
            {UEBER_UEBEN}
          </EmptyDescription>
          <Nachpruefungen n={nachpruefung} />
        </EmptyHeader>
      </Empty>
    </div>
  );
}

/** Was erst spaeter faellig ist; was der Lerner beim Ueben nie zieht, steht nur als Zahl da. */
function Spaeter({ d, oeffne }: { d: ReturnType<typeof deckStand>; oeffne: ((id: string) => void) | undefined }) {
  return (
    <Abschnitt titel="Kommt später" eintraege={d.spaeter} raus={d.raus}
               oeffne={oeffne}
               leerText={d.spaeterFremd > 0 ? "Nichts Ziehbares liegt auf Wiedervorlage." : "Nichts liegt auf Wiedervorlage."}
               {...(d.spaeterFremd > 0 && {
                 hinweis: `${d.spaeterFremd} weitere ${d.spaeterFremd === 1 ? "Karte liegt" : "Karten liegen"} auf Wiedervorlage, ` +
                   "kommen beim Üben aber nicht: anderer Prüfungsteil (Einstellungen), „Kann ich schon“ oder Klausurvorbereitung.",
               })} />
  );
}

/** UE2: fällige Karten nach Thema, je Thema eine Runde. `starte` sagt `false`, wenn gerade nichts zu ziehen ist. */
function NachThema({ themen, starte }: { themen: DeckThema[]; starte: (t: DeckThema) => boolean }) {
  const [ohne, setOhne] = useState<string | null>(null);
  return (
    <Card className="gap-3 p-5" data-teil="nach-thema">
      <h2 className="text-[0.9375rem] font-semibold">Nach Thema wiederholen</h2>
      <ItemGroup className="gap-2">
        {themen.map((t) => (
          <Item key={t.key} asChild variant="outline" size="sm">
            <li>
              <ItemContent className="min-w-0">
                <ItemTitle className="w-full min-w-0"><span className="truncate">{t.thema}</span></ItemTitle>
                <span className="text-[0.8125rem] text-muted-foreground tabular-nums">
                  {modulName(t.modul)} · {t.faellig.length} fällig
                </span>
                {ohne === t.key && (
                  <output className="text-[0.8125rem]">
                    Gerade nicht möglich: Die Fragen dazu waren eben erst dran. Übe erst etwas anderes.
                  </output>
                )}
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="secondary" aria-label={`${t.thema} wiederholen`}
                        onClick={() => setOhne(starte(t) ? null : t.key)}>
                  Wiederholen
                </Button>
              </ItemActions>
            </li>
          </Item>
        ))}
      </ItemGroup>
    </Card>
  );
}

/** E096 F2: Nachpruefungen als eigene kleine Zahl – nicht in der Kopfzahl „Fehler-Deck fällig“. */
function Nachpruefungen({ n }: { n: { faellig: number; spaeter: number } }) {
  if (n.faellig + n.spaeter === 0) return null;
  return (
    <p className="text-[0.8125rem] leading-relaxed text-muted-foreground" data-testid="nachpruefungen">
      Nachprüfungen: {n.faellig} fällig, {n.spaeter} später — richtig beantwortete Fragen kommen nach
      einigen Wochen noch einmal, auf einem eigenen Platz beim Üben.
    </p>
  );
}

function Verwaist({ d, lernstand }: { d: ReturnType<typeof deckStand>; lernstand: StandHaken }) {
  return (
    /* ⛔ Nicht verschweigen: eine Kennung ohne Frage im Bestand. Die alte App
       raeumt so etwas in `sanitizeState` auf; bis das hier passiert, soll man
       es sehen statt es stillschweigend zu verlieren. */
    <Card className="gap-3 border-destructive/50 p-5">
      <h2 className="text-[0.9375rem] font-semibold text-destructive">
        Ohne Frage im Bestand ({d.verwaist.length})
      </h2>
      <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
        Zu diesen Kennungen gibt es keine Frage mehr — vermutlich aus dem Bestand entfernt.
        Sie werden beim Üben übersprungen.
      </p>
      <div className="flex flex-wrap gap-1.5 font-mono text-[0.8125rem]">
        {d.verwaist.map((e) => <Badge key={e.id} variant="outline">{e.id}</Badge>)}
      </div>
      {/* ⛔ Loeschen ist der einzige Schritt, der Lernstand vernichtet — er
          passiert auf Klick, nicht nebenbei beim Laden (anders als in der
          alten App, die das still in `sanitizeState` tut). */}
      <Button variant="secondary" size="sm" className="self-start"
              onClick={() => lernstand.aendere((s) => raeumeVerwaiste(s, (id) => frageMitId(id)))}>
        {d.verwaist.length === 1 ? "Diese Kennung entfernen" : `Diese ${d.verwaist.length} Kennungen entfernen`}
      </Button>
    </Card>
  );
}

function Abschnitt({
  titel, eintraege, raus, leerText, betont, oeffne, hinweis,
}: {
  hinweis?: string;
  oeffne?: ((id: string) => void) | undefined;
  titel: string;
  eintraege: DeckEintrag[];
  raus: number;
  leerText: string;
  betont?: boolean;
}) {
  return (
    <Card className="gap-3 p-5">
      <h2 className="text-[0.9375rem] font-semibold">
        {titel}{" "}
        <span className={cn("tabular-nums", betont && eintraege.length > 0 && "text-destructive")}>
          ({eintraege.length})
        </span>
      </h2>
      {hinweis && <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">{hinweis}</p>}
      {eintraege.length === 0 ? (
        <Empty className="border p-4">
          <EmptyHeader>
            <EmptyDescription>{leerText}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ItemGroup className="gap-2">
          {eintraege.map((e) => (
            <Item key={e.id} asChild variant="outline" size="sm">
              <li>
              <ItemContent className="min-w-0">
                <ItemTitle className="w-full min-w-0">
                  <Kennung id={e.id} oeffne={oeffne} className="text-[0.8125rem] text-muted-foreground" />
                  <span className="truncate">{e.punkt ? e.punkt.titel : e.frage?.thema}</span>
                </ItemTitle>
                {e.punkt && (
                  /* ⚠️ Bei einer Punkt-Karte zaehlt die Gutschrift, nicht der Streak: raus erst, wenn der Punkt sicher ist
                     (Gutschrift ≥ Ziel, Nutzer-Entscheid 08.12.2026). */
                  <span className="text-[0.8125rem] text-muted-foreground tabular-nums">
                    Gutschrift {zahl(e.punkt.gut)} von {e.punkt.ziel}
                  </span>
                )}
              </ItemContent>
              <ItemActions className="gap-4">
              {!e.punkt && (
              <span className="w-12 text-[0.8125rem] text-muted-foreground tabular-nums">
                {/* ⚠️ Der Streak ist die Zahl, die zaehlt: bei `raus` Treffern in
                    Folge verlaesst die Frage das Deck. */}
                {e.streak} / {raus}
              </span>
              )}
              <span className={cn("w-24 text-right text-[0.8125rem] tabular-nums",
                                  e.faellig ? "text-destructive" : "text-muted-foreground")}>
                {wannWieder(e.faelligAb)}
              </span>
              </ItemActions>
              </li>
            </Item>
          ))}
        </ItemGroup>
      )}
    </Card>
  );
}

/** Gutschrift kann halb sein (rand 0,5): „1,5“ statt „1.5“. */
function zahl(n: number): string {
  return n.toLocaleString("de-DE", { maximumFractionDigits: 1 });
}
