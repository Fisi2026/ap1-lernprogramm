/* ============================================================================
   DIE PRUEFUNGSSIMULATION (Bereich `sim`) — DER SCHIRM

   Drei Lagen, wie in der alten App: **Start** (Fragenzahl, Punktevorschau,
   Historie), **Lauf** (Uhr, Navigation, Frage) und **Auswertung**.

   ⛔ Gerechnet und gezogen wird in `kern/simulation.ts` — und damit in logik.js.
      Hier steht nur, was Oberflaeche ist.
   ⛔ WAEHREND DES LAUFS WIRD NICHTS BEWERTET UND NICHTS GEZEIGT: keine Loesung,
      keine Rueckseite, kein Urteil. Eine Pruefung, die nebenbei verraet, ob die
      Antwort stimmt, ist keine.
   ⚠️ DIE UHR LAEUFT NACH DER WANDUHR, nicht nach gezaehlten Ticks: ein
      gedrosselter Hintergrund-Tab wuerde die Pruefungszeit sonst verlaengern.
      Dieselbe Begruendung steht in app_sim.js (R3).
   ⚠️ Der Lauf lebt im Schirm; eine Kopie fuer Neuladen und Bereichswechsel haelt `kern/simmerker.ts` (nur dieser
      Tab, BR7). Nur was bleiben soll, geht in den Lernstand:
      die gewaehlte Fragenzahl, das Wiederholungs-Gedaechtnis, die Historie und
      die falsch beantworteten Fragen (Fehler-Deck).
   ============================================================================ */
import { createElement, useEffect, useEffectEvent, useMemo, useReducer, useRef, useState, type Dispatch, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight, Flag } from "lucide-react";
import { cn } from "cn";
import { istSchmal, useSchmal } from "@/huelle/useSchmal";
import type { Frage, SimKarte } from "@/daten/typen";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { bildMitId } from "@/daten/karten";
import { eingabeFuer, wirkTyp, FRAGETEXT_IST_EINGABE, ZEICHNUNG_IST_EINGABE } from "@/fragetypen/register";
import { Bildflaeche } from "@/fragetypen/Bildflaeche";
import { bildBeschriftung } from "@/kern/schalter";
import { instanziiere } from "@/kern/instanz";
import type { StandHaken } from "@/huelle/useLernstand";
import { istBestaetigt, type Lernstand } from "@/kern/stand";
import {
  AP1_AUFGABEN, aufgabeVon, punkteVerteilung, jeAufgabe, verbucheSimulation, leereSpuren, offeneFragen, selbstAnteil, selbstBewertet, wartet, platzImVerlauf,
} from "@/kern/simulation";
import { bestaetigbar, leereOffene, offenNeu, selbstFuerEingabe, type SelbstWert } from "@/kern/teilpunkte";
import {
  simSchritt, simStart, startAnzahl, bereiteLauf, restZeit, werteAus, type Lauf, type Auswertung, type SimAktion, type SimZustand,
} from "@/kern/simablauf";
import { satzLauf, startbareSaetze, type Satzpruefung } from "@/kern/uebungssatz";
import { liesLetzte, merkeLetzte } from "@/kern/letztepruefung";
import { zeitBilanz, type Zeitbilanz } from "@/kern/pruefungszeit";
import type { RundenKarte } from "@/kern/uebungsrunde";
import { Abgabe, VerwerfenFrage } from "./Abgabe";
import { nachAbgabe } from "./nachAbgabe";
import { Fallkarte } from "./Fallkarte";
import { Nacharbeit, Nacharbeitsrunde, type GeheZu } from "./Nacharbeit";
import { einmal } from "./einmal";
import { fokusAufTitel, fokussiere } from "./useFokus";
import { minutenText, uhrzeit } from "./uhrzeit";
import { datumText } from "@/lib/datumtext";
import { punkteText } from "@/lib/punktetext";
import { neuerMischer, type Mischer } from "@/kern/anzeige";
import { beantwortet, hatEtwasEingetragen, liesAbgelaufen, liesAuswertung, liesLauf, merkeAuswertung, merkeLauf, vergissLauf } from "@/kern/simmerker";
import { MischKontext } from "@/fragetypen/mischung";
import { VorlaeufigKontext } from "@/fragetypen/vorlaeufig";

const nirgends: GeheZu = () => {};

/** U5: Ohne eine einzige Antwort gibt es nichts auszuwerten. */
const auswertbar = (l: Lauf | null): boolean => l !== null && beantwortet(l) > 0;

const beantwortetIn = (a: Auswertung): boolean => a.fragen.some((_f, i) => hatEtwasEingetragen(a.antworten[i]));

/** Meldet den anderen Tabs, dass hier eine Pruefung laeuft. */
function useLaufmeldung(quelle: StandHaken["quelle"], laeuft: boolean) {
  useEffect(() => {
    quelle.setzeLauf("simulation", laeuft);
    return () => quelle.setzeLauf("simulation", false);
  }, [quelle, laeuft]);
}

/** Die Uhr. ⚠️ Haengt NUR am Beginn des Laufs. EA1: Am ganzen Lauf haengend begann der Takt bei jedem Tastendruck neu; wer ohne
    Pause tippte, sah die Zeit stehen und schrieb nach ihrem Ende weiter. */
function useUhr(lauf: Lauf | null, schritt: Dispatch<SimAktion>, abgeben: () => void) {
  const takt = useEffectEvent(() => {
    const jetzt = Date.now();
    schritt({ art: "tick", jetzt });
    if (lauf && restZeit(lauf, jetzt) <= 0) abgeben();
  });
  const beginn = lauf?.startTs;
  useEffect(() => {
    if (beginn === undefined) return undefined;
    const t = setInterval(() => takt(), 1000);
    return () => clearInterval(t);
  }, [beginn]);
}

/** BR7: Neuladen oder ein anderer Bereich warf die Pruefung ohne Rueckfrage weg. Hier haengt die Kopie (`simmerker.ts`) am Lauf. */
function useAngefangen(lauf: Lauf | null, schritt: Dispatch<SimAktion>, stand: Lernstand) {
  const [angefangen, setzeAngefangen] = useState(() => liesLauf(Date.now()));
  /* EP1-9: war die Zeit um, verschwand die Pruefung ohne ein Wort. */
  const [abgelaufen, setzeAbgelaufen] = useState(() => liesAbgelaufen(Date.now()));
  useEffect(() => { if (lauf) merkeLauf(lauf); }, [lauf]);
  const offen = (l: Lauf | null) => (l && platzImVerlauf(stand, l) < 0 ? l : null);
  const vergiss = () => { setzeAngefangen(null); setzeAbgelaufen(null); };
  function setzeFort() {
    const l = liesLauf(Date.now());   // neu lesen: Die Zeit kann inzwischen um sein
    vergiss();
    setzeAbgelaufen(liesAbgelaufen(Date.now()));
    if (!l) { fokusAufTitel(); return; }
    schritt({ art: "gestartet", lauf: l });
    schritt({ art: "tick", jetzt: Date.now() });   // sonst stuende bis zum ersten Tick die volle Zeit da
  }
  const verwirf = () => { vergissLauf(); vergiss(); };
  /** K3: nach der Auswertung noch einmal nachsehen – eine nicht gebuchte Pruefung liegt weiter da. */
  const siehNach = () => { setzeAngefangen(liesLauf(Date.now())); setzeAbgelaufen(liesAbgelaufen(Date.now())); };
  return { angefangen: offen(angefangen), abgelaufen: offen(abgelaufen), offen, setzeFort, vergiss, verwirf, siehNach };
}

/** FB1: merkt die Auswertung beim Zeigen und bietet sie auf dem Startschirm wieder an. U2: Sie steht im Lernstand und uebersteht das
    Neuladen; aus dem Speicher der Seite kommt dann nur noch die Reihenfolge der Optionen. */
function useLetzteAuswertung({ quelle, stand }: StandHaken, { lauf, fertig }: SimZustand, mischer: Mischer) {
  useEffect(() => { if (fertig) merkeAuswertung(quelle, { auswertung: fertig, mischer }); }, [fertig, mischer, quelle]);
  const { letztePruefung, simHistorie } = stand;
  const abgelegt = useMemo(() => liesLetzte({ letztePruefung, simHistorie }, bildMitId), [letztePruefung, simHistorie]);
  if (lauf || fertig) return null;
  const gemerkt = liesAuswertung(quelle, stand);
  return abgelegt ? { auswertung: abgelegt, mischer: gemerkt?.mischer ?? neuerMischer() } : gemerkt;
}

/** Die Abgabe im Lernstand; zurueck kommt die Auswertung mit ihrem Platz im Verlauf. Z6: Steht dieselbe Pruefung dort schon (kopierter Tab),
    wird nicht noch einmal gebucht, sondern die vorhandene Auswertung gezeigt. Die Kopie der laufenden Pruefung verschwindet erst, wenn das
    Ergebnis wirklich gespeichert ist. */
function verbucheAbgabe({ aendere, quelle }: StandHaken, a: Auswertung, lauf: Lauf): Auswertung {
  let deckSpur: Auswertung["deckSpur"];
  let verlauf: Lernstand["simHistorie"] | null = null;
  const buche = () => {
    aendere((s) => {
      deckSpur = undefined;
      verlauf = null;
      if (platzImVerlauf(s, lauf) >= 0) return s;
      const nach = verbucheSimulation(s, a.fragen, a.teil, a.erg, a.zeitSek, Date.now(), a.selbst, a.antworten, lauf.satz, lauf);
      deckSpur = leereSpuren(a.fragen, a.selbst, s, nach);
      verlauf = nach.simHistorie;
      return merkeLetzte(nach, { ...a, deckSpur });
    });
    return platzImVerlauf(quelle.zustand().stand, lauf);
  };
  let platz = buche();
  if (platz < 0) platz = buche();   // ein anderer Tab hatte inzwischen einen neueren Stand geschrieben: `aendere` hat ihn nur uebernommen
  const { stand, speicherFehler } = quelle.zustand();
  if (platz >= 0 && !speicherFehler) vergissLauf();
  if (platz >= 0 && stand.simHistorie !== verlauf) {   // der Eintrag stammt von einem anderen Tab
    const vorhanden = liesLetzte(stand, bildMitId);
    if (vorhanden?.platz === platz) return vorhanden;
    deckSpur = undefined;
  }
  /* Nicht gebucht: ein Platz, den es nicht gibt – sonst traefe eine Bewertung danach den letzten, fremden Eintrag. */
  return { ...a, ...(deckSpur && { deckSpur }), platz: platz < 0 ? stand.simHistorie.length : platz };
}

export function Simulation({ lernstand, pool, geheZu = nirgends }: {
  lernstand: StandHaken;
  geheZu?: GeheZu;
  /** ⚠️ Nur fuer Tests: ein gebauter Bestand. Ohne ihn zieht die Pruefung aus
      dem echten Pool — eine Bildfrage kaeme dort nur mit Glueck vor. */
  pool?: readonly Frage[];
}) {
  const { stand } = lernstand;
  /* N37 U5 (E60): der ABLAUF (Start → Lauf → Auswertung, Antworten, Sprung, Marke, Restzeit) ist ein
     reiner Reducer in `kern/simablauf.ts` (DOM-frei getestet). Hier bleiben nur Uhr und Lernstand. */
  const [ablauf, schritt] = useReducer(simSchritt, stand, simStart);
  const { lauf, fertig, anzahl, restSek } = ablauf;
  /* N31/E27: eine laufende Pruefung ist ein Grund fuer die Rueckfrage im anderen Tab. */
  useLaufmeldung(lernstand.quelle, lauf !== null);
  /* Die Punkteverteilung wird beim Betreten gewuerfelt und beim Start
     EINGEFROREN — Vorschau und Pruefung zeigen garantiert dieselben Werte. */
  const vorschau = useMemo(() => punkteVerteilung(), []);
  /* N47 A: EIN Mischer je Pruefung – die Eingabe wird je Blaettern neu eingehaengt
     (`key: lauf.idx`), die Reihenfolge der Optionen muss aber bleiben, auch in der Auswertung. */
  const [mischer, setzeMischer] = useState(() => neuerMischer());
  const { angefangen, abgelaufen, offen, setzeFort, vergiss, verwirf, siehNach } = useAngefangen(lauf, schritt, stand);
  const [rueckfrage, setzeRueckfrage] = useState<{ art: "start" | "weg"; tu: () => void } | null>(null);
  /* EP1-10: die Uhr hat abgegeben, nicht der Lerner. */
  const [zeitUm, setzeZeitUm] = useState(false);
  /* K3 (V1): Die Zeit lief in einem Tab ab, der gerade nicht schreiben darf. */
  const [ungebucht, setzeUngebucht] = useState(false);
  const [runde, setzeRunde] = useState<RundenKarte[] | null>(null);
  const letzte = useLetzteAuswertung(lernstand, ablauf, mischer);

  /* Die Abgabe ist eine gewoehnliche Funktion fuer den Knopf; die Uhr ruft sie ueber ein Effekt-Ereignis
     (`useUhr`, React 19.2) - es sieht immer den neuesten Lauf und ist keine Abhaengigkeit. */

  function starte() {
    const b = bereiteLauf(stand, anzahl, vorschau, pool ?? FRAGEN, FAELLE, Date.now());
    if (!b) return;
    lernstand.aendere((s) => ({ ...s, simAnzahl: b.n, simUsedIds: b.benutzt }));
    setzeMischer(neuerMischer());
    vergiss();
    schritt({ art: "gestartet", lauf: b.lauf });
  }

  /* PA1: eine feste Uebungspruefung. Weder die gewaehlte Fragenzahl noch das Gedaechtnis der gezogenen Pruefungen aendern sich. */
  function starteSatz(s: Satzpruefung) {
    setzeMischer(neuerMischer());
    vergiss();
    schritt({ art: "gestartet", lauf: satzLauf(s, Date.now()) });
  }

  function abgeben(l: Lauf | null, vonDerUhr: boolean) {
    if (!l) return;
    setzeZeitUm(vonDerUhr);
    const auswertung = verbucheAbgabe(lernstand, werteAus(l, restZeit(l, Date.now())), l);   // CR3: `restSek` ist nach einem Ruhezustand der Stand des letzten Ticks
    setzeUngebucht(platzImVerlauf(lernstand.quelle.zustand().stand, l) < 0);
    schritt({ art: "abgegeben", auswertung });
  }
  useUhr(lauf, schritt, () => abgeben(lauf, true));

  const { bewerteSelbst, bestaetige } = nachAbgabe(lernstand, fertig, schritt);

  /* EA1: Ein Start ueberschreibt die angefangene Pruefung endgueltig – vorher nachfragen. U5: auch eine abgelaufene, die sich noch auswerten laesst. */
  const frage = (start: () => void) => { if ((angefangen && liesLauf(Date.now())) || auswertbar(offen(liesAbgelaufen(Date.now())))) setzeRueckfrage({ art: "start", tu: start }); else start(); };

  if (fertig && runde) return <Nacharbeitsrunde lernstand={lernstand} karten={runde} beenden={() => setzeRunde(null)} />;
  if (fertig) {
    return (
      <MischKontext.Provider value={mischer}>
        <Auswertungsschirm a={fertig} zeitUm={zeitUm} ungebucht={ungebucht} ariaAltTexte={stand.ariaAltTexte} aufNeu={() => { siehNach(); schritt({ art: "neu" }); fokusAufTitel(); }} aufSelbst={bewerteSelbst} aufBestaetigt={bestaetige}
          nacharbeit={<Nacharbeit a={fertig} stand={stand} geheZu={geheZu} starteRunde={setzeRunde} />} />
      </MischKontext.Provider>
    );
  }
  if (lauf) {
    return (
      <MischKontext.Provider value={mischer}>
      <Laufschirm
        lauf={lauf}
        restSek={restSek}
        ariaAltTexte={stand.ariaAltTexte}
        aufAntwort={(i, a) => schritt({ art: "antwort", i, antwort: a })}
        aufSprung={(i) => schritt({ art: "sprung", i, jetzt: Date.now() })}
        aufMarke={() => schritt({ art: "marke" })}
        aufAbgabe={() => abgeben(lauf, false)}
      />
      </MischKontext.Provider>
    );
  }
  return (
    <>
    <Startschirm
      stand={stand} anzahl={anzahl} setAnzahl={(n) => schritt({ art: "anzahl", anzahl: n })}
      vorschau={vorschau} aufStart={() => frage(starte)} pool={pool ?? FRAGEN} aufSatz={(s) => frage(() => starteSatz(s))}
      angefangen={angefangen} aufWeiter={setzeFort} aufVerwerfen={() => setzeRueckfrage({ art: "weg", tu: verwirf })}
      abgelaufen={abgelaufen} aufGelesen={() => { verwirf(); fokusAufTitel(); }}
      aufAuswerten={() => { vergiss(); abgeben(abgelaufen, false); }}
      letzte={letzte?.auswertung ?? null}
      aufLetzte={() => { if (letzte) { setzeZeitUm(false); setzeUngebucht(false); setzeMischer(letzte.mischer); schritt({ art: "abgegeben", auswertung: letzte.auswertung }); } }}
    />
    {rueckfrage && <VerwerfenFrage art={rueckfrage.art} aufNein={() => setzeRueckfrage(null)} aufJa={() => { setzeRueckfrage(null); rueckfrage.tu(); }} />}
    </>
  );
}

/* ------------------------------------------------------------------ Start */
function Startschirm({
  stand, anzahl, setAnzahl, vorschau, aufStart, pool, aufSatz, angefangen, aufWeiter, aufVerwerfen, abgelaufen, aufGelesen, aufAuswerten, letzte, aufLetzte,
}: {
  stand: Lernstand;
  anzahl: number;
  setAnzahl: (n: number) => void;
  vorschau: number[];
  aufStart: () => void;
  pool: readonly Frage[];
  aufSatz: (s: Satzpruefung) => void;
  /** BR7: eine Pruefung aus diesem Tab, die noch laeuft. */
  angefangen: Lauf | null;
  aufWeiter: () => void;
  aufVerwerfen: () => void;
  /** EP1-9: eine angefangene Pruefung, deren Zeit inzwischen um ist. */
  abgelaufen: Lauf | null;
  aufGelesen: () => void;
  aufAuswerten: () => void;
  /** FB1, U2: die zuletzt abgegebene Pruefung. */
  letzte: Auswertung | null;
  aufLetzte: () => void;
}) {
  const historie = stand.simHistorie || [];
  const dauer = stand.simDauerMin > 0
    ? stand.simDauerMin + " Minuten"
    : "automatisch wie die echte AP1: 90 Minuten für 40 Fragen, anteilig";
  return (
    <div className="min-h-0 overflow-auto px-6 pt-4 pb-6">
      <div className="flex flex-col gap-4">
        {angefangen && (
          <Card className="gap-3 px-5 py-4">
            <p className="text-[0.9375rem] leading-relaxed">
              <b>Du hast eine Prüfung angefangen.</b> {beantwortet(angefangen)} von {angefangen.fragen.length} Fragen sind
              beantwortet. Die Uhr läuft weiter bis {new Date(angefangen.startTs + angefangen.dauerMin * 60_000)
                .toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={aufWeiter}>Weitermachen</Button>
              <Button variant="outline" onClick={aufVerwerfen}>Verwerfen</Button>
            </div>
          </Card>
        )}
        {abgelaufen && <Abgelaufen lauf={abgelaufen} aufAuswerten={aufAuswerten} aufVerwerfen={aufVerwerfen} aufGelesen={aufGelesen} />}
        {letzte && <LetztesErgebnis a={letzte} oeffne={aufLetzte} />}
        <Card className="px-5 py-4">
          <p className="max-w-[80ch] text-[0.9375rem] leading-relaxed">
            Vier Aufgaben, 100 Punkte, eine Zeit. Die Fragen kommen einzeln aus der Fragensammlung, dazu höchstens eine
            Fallaufgabe mit gemeinsamer Ausgangssituation — in der echten AP1 hat jede Aufgabe eine.
            Rechnen und Befehle sind dabei; offene Aufgaben („Erklären Sie …“) bewertest du nach der Abgabe selbst
            gegen die Musterlösung. Beim Ankreuzen hebt jede falsche Wahl eine
            richtige auf, in einer Kreuztabelle nur innerhalb der Zeile. Unter 0 Punkte fällt eine Frage nie. Leere Aufgaben zählen 0 Punkte. Zeit: <b>{dauer}</b>. Während des Laufs wird nichts bewertet und nichts verraten.
          </p>
          <div className="mt-4 flex flex-col gap-1.5">
            {AP1_AUFGABEN.map((a, bi) => (
              <div key={a.nr} className="text-[0.8125rem]">
                <b>{a.nr}. Aufgabe</b> ({vorschau[bi]} Punkte) — {a.titel}
              </div>
            ))}
          </div>
          {/* ⚠️ Die Verteilung ist gewuerfelt, nicht fest: die echte AP1 vergibt je
              Aufgabe 20 bis 30 Punkte. Das gehoert auf den Schirm, sonst wirkt eine
              andere Zahl beim naechsten Anlauf wie ein Fehler. */}
          <p className="mt-2 text-[0.75rem] text-muted-foreground">
            Die Punkte je Aufgabe schwanken von Prüfung zu Prüfung (20–30, Summe 100).
          </p>
        </Card>

        <Anzahlwahl anzahl={anzahl} setAnzahl={setAnzahl} aufStart={aufStart} />

        <Uebungspruefungen pool={pool} aufSatz={aufSatz} />

        {historie.length > 0 && <Historie historie={historie} />}
      </div>
    </div>
  );
}

function Anzahlwahl({ anzahl, setAnzahl, aufStart }: { anzahl: number; setAnzahl: (n: number) => void; aufStart: () => void }) {
  return (
    <Card className="flex flex-wrap items-center gap-3 px-5 py-4">
      {/* N25 P6b: `Field` waagerecht mit `FieldLabel` + `Input`. */}
      <Field orientation="horizontal" className="w-auto">
      <FieldLabel htmlFor="sim-anzahl" className="text-[0.8125rem] font-normal">Fragen insgesamt:</FieldLabel>
      <Input
        id="sim-anzahl"
        type="number"
        min={12}
        max={80}
        step={4}
        value={anzahl}
        onChange={(e) => setAnzahl(Number(e.target.value))}
        aria-label="Fragen insgesamt"
        className="h-9 w-24 px-3 text-[0.875rem] md:text-[0.875rem]"
      />
      </Field>
      <Button onClick={aufStart}>Prüfung starten</Button>
      {startAnzahl(anzahl) !== anzahl && (
        <output className="basis-full text-[0.8125rem] text-muted-foreground">
          Möglich sind 12 bis 80 Fragen. Die Prüfung startet mit etwa {startAnzahl(anzahl)} Fragen.
        </output>
      )}
    </Card>
  );
}

/** U5: die Zeit lief ab, waehrend die Pruefung nicht offen war. Mit Antworten laesst sie sich noch auswerten, ohne bleibt nur der Hinweis. */
function Abgelaufen({ lauf, aufAuswerten, aufVerwerfen, aufGelesen }: {
  lauf: Lauf; aufAuswerten: () => void; aufVerwerfen: () => void; aufGelesen: () => void;
}) {
  return (
    <Card className="gap-3 px-5 py-4" data-teil="abgelaufen">
      <p className="text-[0.9375rem] leading-relaxed">
        <b>Die Zeit deiner angefangenen Prüfung ist um.</b> Sie wurde nicht gewertet und steht nicht unter den früheren Durchgängen.
        {auswertbar(lauf) && ` Du hast ${beantwortet(lauf)} von ${lauf.fragen.length} Fragen beantwortet und kannst sie noch auswerten lassen. Leere Antworten zählen dann 0 Punkte.`}
      </p>
      {auswertbar(lauf) ? (
        <div className="flex flex-wrap gap-2">
          <Button onClick={aufAuswerten}>Trotzdem auswerten</Button>
          <Button variant="outline" onClick={aufVerwerfen}>Verwerfen</Button>
        </div>
      ) : <div><Button variant="outline" onClick={aufGelesen}>Hinweis schließen</Button></div>}
    </Card>
  );
}

function LetztesErgebnis({ a, oeffne }: { a: Auswertung; oeffne: () => void }) {
  const offen = offeneFragen(a.fragen, a.selbst, a.antworten).length;
  return (
    <Card className="gap-3 px-5 py-4" data-teil="letztes-ergebnis">
      <p className="text-[0.9375rem] leading-relaxed">
        <b>Deine letzte Prüfung:</b> {punkteText(a.erg.punkte)} von {punkteText(a.erg.gesamt)} Punkten{offen > 0 && ` (vorläufig, ${offen} ${offen === 1 ? "Aufgabe ist" : "Aufgaben sind"} noch nicht bewertet)`}.
        Die Auswertung bleibt hier und in der Statistik, bis du die nächste Prüfung abgibst.
      </p>
      <div><Button variant="secondary" onClick={oeffne}>Auswertung öffnen</Button></div>
    </Card>
  );
}

/** PA1: die festen Pruefungen aus `pool/sets/uebung_*.json`. */
function Uebungspruefungen({ pool, aufSatz }: { pool: readonly Frage[]; aufSatz: (s: Satzpruefung) => void }) {
  const saetze = useMemo(() => startbareSaetze(pool, FAELLE), [pool]);
  if (!saetze.length) return null;
  return (
    <Card className="gap-3 px-5 py-4">
      <b className="block text-xs font-medium tracking-wider text-muted-foreground uppercase">Übungsprüfungen</b>
      <p className="max-w-[80ch] text-[0.8125rem] leading-relaxed">
        Fertig zusammengestellte Prüfungen: immer dieselben Fragen, jede Aufgabe beginnt mit einer Ausgangssituation.
        Die Zeit beträgt immer 90 Minuten. Wer eine wiederholt, kennt die Fragen schon. In die geschätzten Punkte geht deshalb nur der erste Durchgang ein.
      </p>
      <ul className="flex flex-col gap-2">
        {saetze.map((s) => (
          <li key={s.name} className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Button variant="outline" onClick={() => aufSatz(s)}>{s.name} starten</Button>
            <span className="text-[0.8125rem] text-muted-foreground tabular-nums">{s.fragen.length} Fragen, 100 Punkte</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Historie({ historie: alle }: { historie: NonNullable<Lernstand["simHistorie"]> }) {
  /* S1: Ein vorlaeufiges Ergebnis geht erst nach der letzten Bewertung in den Verlauf. */
  const historie = alle.filter(istBestaetigt);
  const offen = alle.length - historie.length;
  return (
    <Card className="px-5 py-4">
      <b className="mb-3 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Frühere Durchgänge
      </b>
      {/* Ein Trend aus Balken — die letzten zwölf, ältester links. */}
      {historie.length > 0 && <div className="flex h-24 items-end gap-1.5" aria-label="Verlauf der Ergebnisse">
        {historie.slice(-12).map((e, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- Balken ohne Zustand; das Fenster der letzten 12 verschiebt sich, der Index genuegt
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[0.6875rem] tabular-nums text-muted-foreground">
              {Math.round(e.prozent)}
            </span>
            <div
              className="w-full rounded-t-[2px] bg-chart-1"
              style={{ height: Math.max(3, e.prozent * 0.7) }}
              title={datumText(e.datum) + ": " + punkteText(e.prozent) + " %"}
            />
          </div>
        ))}
      </div>}
      {historie.length > 0 && <p className="mt-3 text-[0.8125rem] text-muted-foreground">
        {historie.map((e) => datumText(e.datum) + ": " + punkteText(e.prozent) + " % (Note " + String(e.note) + ")")
          .slice(-5).reverse()
          .join(" · ")}
      </p>}
      {offen > 0 && (
        <p className="mt-3 text-[0.8125rem] text-muted-foreground first-of-type:mt-0">
          {offen === 1 ? "Eine Prüfung ist" : `${offen} Prüfungen sind`} nicht fertig bewertet und {offen === 1 ? "zählt" : "zählen"} deshalb
          weder hier noch bei den geschätzten Punkten.
        </p>
      )}
    </Card>
  );
}

/* -------------------------------------------------------------------- Lauf */
function Laufschirm({
  lauf, restSek, ariaAltTexte, aufAntwort, aufSprung, aufMarke, aufAbgabe,
}: {
  lauf: Lauf;
  restSek: number;
  /** N24: dieselbe Beschriftungsregel wie auf der Übungskarte. */
  ariaAltTexte: boolean;
  aufAntwort: (i: number, a: unknown) => void;
  aufSprung: (i: number) => void;
  aufMarke: () => void;
  aufAbgabe: () => void;
}) {
  const roh = lauf.fragen[lauf.idx]!; // idx bleibt in 0..fragen.length-1 (Navigation)
  /* ⛔ Die gestellte Frage, nicht die Pool-Frage — sonst stuenden Platzhalter da.
     Der Schluessel ist die Frage selbst, damit sie nicht unter der Eingabe neu
     wuerfelt, wenn man blaettert. */
  const frage = useMemo(() => instanziiere(roh), [roh]);
  const { rollbereich, frageRef } = useAnfangJeFrage(lauf.idx);

  return (
    <div ref={rollbereich} className="min-h-0 overflow-auto px-6 pt-4 pb-6">
      <div className="flex flex-col gap-4">
        <Laufkopf lauf={lauf} frage={frage} restSek={restSek} />

        <Navigation lauf={lauf} aufSprung={aufSprung} />

        <Fallkarte frage={frage} />

        {/* EA4-10, EA4-19: der neuen Frage den Fokus. Gerollt wird dabei nicht, das regelt `useAnfangJeFrage`. */}
        <section ref={frageRef} tabIndex={-1} aria-label={`Frage ${lauf.idx + 1} von ${lauf.fragen.length}`} className="rounded-xl">
          <Fragekarte
            lauf={lauf} frage={frage} ariaAltTexte={ariaAltTexte} aufAntwort={aufAntwort}
          />
        </section>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" disabled={lauf.idx === 0}
                  onClick={() => aufSprung(lauf.idx - 1)}>← Zurück</Button>
          <Button variant="outline" size="sm" onClick={aufMarke}>
            {lauf.markiert[lauf.idx] ? "Markierung entfernen" : "Später prüfen"}
          </Button>
          <Button variant="outline" size="sm" disabled={lauf.idx === lauf.fragen.length - 1}
                  onClick={einmal(() => aufSprung(lauf.idx + 1))}>Weiter →</Button>
          <Abgabe lauf={lauf} aufAbgabe={aufAbgabe} />
        </div>
      </div>
    </div>
  );
}

/** Das Bild zur Frage – im Lauf und in der Auswertung (EA4-3). */
function Fragebild({ frage, ariaAltTexte }: { frage: SimKarte; ariaAltTexte: boolean }) {
  if (!("svg" in frage) || typeof frage.svg !== "string" || ZEICHNUNG_IST_EINGABE.has(wirkTyp(frage))) return null;
  return <Bildflaeche svg={frage.svg} klasse="mb-4 max-w-[80ch]" beschriftung={bildBeschriftung(frage, ariaAltTexte)} />;
}

/** HA1: am Handy beginnt jede Frage oben. „Weiter“ steht unter der Antwort – ohne das Rollen stand man nach dem Blättern
    mitten in der nächsten Frage. Breit bleibt die Stelle, dort sieht man Übersicht und Frage zugleich. */
function useAnfangJeFrage(idx: number) {
  const rollbereich = useRef<HTMLDivElement>(null);
  const frageRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (istSchmal() && rollbereich.current) rollbereich.current.scrollTop = 0;
    rollbereich.current?.scrollIntoView?.({ block: "start" });   // EA4-1: ist der Platz zu niedrig, rollt `main` statt dieses Bereichs
    frageRef.current?.focus({ preventScroll: true });
  // oxlint-disable-next-line react/exhaustive-effect-dependencies -- `idx` ist der Ausloeser: gerollt wird je Frage
  }, [idx]);
  return { rollbereich, frageRef };
}

/** Uhr, Fragenzaehler und die laufende Aufgabe. */
function Laufkopf({ lauf, frage, restSek }: { lauf: Lauf; frage: SimKarte; restSek: number }) {
  const bi = aufgabeVon(frage);
  const aufgabe = AP1_AUFGABEN[bi]!; // aufgabeVon liefert 0..3
  const knapp = restSek < 300;
  return (
    <Card className="px-5 py-4">
      <div className="flex items-center justify-between gap-4">
        <span
          aria-label="Restzeit"
          className={cn("font-mono text-[1.25rem] tabular-nums",
            knapp ? "text-destructive" : "text-foreground")}
        >
          {uhrzeit(restSek)}
        </span>
        <span className="text-[0.8125rem] text-muted-foreground tabular-nums">
          Frage {lauf.idx + 1} / {lauf.fragen.length}
        </span>
      </div>
      <div className="mt-3 text-[0.75rem] font-medium tracking-wider text-muted-foreground uppercase">
        {aufgabe.nr}. Aufgabe · {lauf.punkte[bi]} Punkte
      </div>
      <div className="text-[0.9375rem] font-medium">{aufgabe.titel}</div>
    </Card>
  );
}

/** HA1: am Handy ist die Übersicht zugeklappt. Gemessen bei 390 px: 40 Knöpfe nahmen 417 px, jede Frage begann erst am
    unteren Bildrand. Breit bleibt sie offen wie bisher. */
function Navigation({ lauf, aufSprung }: { lauf: Lauf; aufSprung: (i: number) => void }) {
  const schmal = useSchmal();
  const [offen, setOffen] = useState(false);
  const schalter = useRef<HTMLButtonElement>(null);
  if (!schmal) return <Card className="px-5 py-4"><Fragenknoepfe lauf={lauf} aufSprung={aufSprung} /></Card>;
  const markiert = lauf.fragen.filter((_, i) => lauf.markiert[i]).length;
  return (
    <Card className="gap-0 px-5 py-1.5">
      <Collapsible open={offen} onOpenChange={setOffen} className="group/uebersicht">
        <CollapsibleTrigger ref={schalter} className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-sm text-left text-[0.8125rem] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
          <span className="min-w-0 flex-1">
            Alle Fragen
            <span className="text-muted-foreground"> · {beantwortet(lauf)} von {lauf.fragen.length} beantwortet{markiert > 0 && `, ${markiert} markiert`}</span>
          </span>
          <ChevronRight className="size-3.5 shrink-0 transition-transform group-data-[state=open]/uebersicht:rotate-90" aria-hidden />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 pb-2.5">
          <Fragenknoepfe lauf={lauf} aufSprung={(i) => { setOffen(false); schalter.current?.focus(); aufSprung(i); }} />
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}

/* Zeigt je Aufgabe, was beantwortet und was markiert ist. */
function Fragenknoepfe({ lauf, aufSprung }: { lauf: Lauf; aufSprung: (i: number) => void }) {
  return (
    <>
      {AP1_AUFGABEN.map((a, b) => {
        const idxs = lauf.fragen
          .map((f, i) => (aufgabeVon(f) === b ? i : -1))
          .filter((i) => i >= 0);
        if (!idxs.length) return null;
        return (
          <div key={a.nr} className="mb-3 last:mb-0">
            <div className="mb-1.5 text-[0.75rem] font-medium tracking-wider text-muted-foreground uppercase">
              {a.nr}. Aufgabe ({lauf.punkte[b]} P)
            </div>
            <div className="flex flex-wrap gap-1">
              {idxs.map((i) => (
                /* N25 P6b: shadcn `Button` outline/icon-sm. ⚠️ Die Zustandsfarben brauchen
                   `dark:`, weil outline im Dunkeln eigene Hintergrund- und Randfarben setzt. */
                <Button
                  key={i}
                  variant="outline"
                  size="icon-sm"
                  onClick={() => aufSprung(i)}
                  /* EF1: Farbe, Ring und Fahne auch als Wort. */
                  aria-label={"Frage " + (i + 1) + (hatEtwasEingetragen(lauf.antworten[i]) ? ", beantwortet" : "") + (lauf.markiert[i] ? ", später prüfen" : "")}
                  aria-current={i === lauf.idx ? "step" : undefined}
                  data-beantwortet={hatEtwasEingetragen(lauf.antworten[i]) ? "ja" : "nein"}
                  data-markiert={lauf.markiert[i] ? "ja" : "nein"}
                  title={lauf.markiert[i] ? "Später prüfen" : undefined}
                  className={cn(
                    "relative rounded-md text-[0.75rem] font-normal tabular-nums",
                    hatEtwasEingetragen(lauf.antworten[i]) && "bg-chart-1/20 dark:bg-chart-1/20",
                    lauf.markiert[i] && "border-chart-4 dark:border-chart-4",
                    i === lauf.idx && "ring-2 ring-ring",
                  )}
                >
                  {i + 1}
                  {/* FB1: der dunkle Rand allein war kaum zu sehen. */}
                  {lauf.markiert[i] && <Flag className="absolute -top-1.5 -right-1.5 size-3.5 fill-current text-foreground" aria-hidden />}
                </Button>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

function Fragekarte({
  lauf, frage, ariaAltTexte, aufAntwort,
}: {
  lauf: Lauf;
  frage: ReturnType<typeof instanziiere>;
  ariaAltTexte: boolean;
  aufAntwort: (i: number, a: unknown) => void;
}) {
  const Eingabe = eingabeFuer(frage);
  const bildtext = bildBeschriftung(frage, ariaAltTexte);
  return (
    <Card className="px-5 py-4">
      {/* CR3: beim Lückentext traegt die Eingabe den Fragetext – hier stand er sonst doppelt. */}
      {!FRAGETEXT_IST_EINGABE.has(wirkTyp(frage)) && (
        <p className="mb-4 max-w-[80ch] text-[1.0625rem] leading-relaxed whitespace-pre-wrap">{frage.frage}</p>
      )}
      {/* ⛔ N23: die Zeichnung fehlte hier GANZ — `bild` ist simAuto, also kommen
          Bildfragen in der Pruefung vor und liefen ohne ihr Bild (derselbe Fehler
          wie im Uebungsschirm vor N19). Tooltips gibt es hier bewusst nicht. */}
      <Fragebild frage={frage} ariaAltTexte={ariaAltTexte} />
      {Eingabe ? (
        /* ⛔ `gesperrt` ist IMMER falsch: in der Pruefung darf man bis zur
           Abgabe jede Antwort aendern. Und es wird nichts bewertet. */
        /* N32: createElement - `Eingabe` kommt stabil aus dem Register (oxlint static-components). */
        createElement(Eingabe, {
          key: lauf.idx,
          frage,
          antwort: lauf.antworten[lauf.idx],
          gesperrt: false,
          teilpunkte: true,
          bildtext,
          aufAntwort: (a: unknown) => aufAntwort(lauf.idx, a),
        })
      ) : (
        <div className="rounded-md border border-dashed p-4 text-[0.8125rem] text-muted-foreground">
          Für den Typ <span className="font-mono">{frage.typ}</span> gibt es noch keine Eingabe.
        </div>
      )}
    </Card>
  );
}

/* -------------------------------------------------------------- Auswertung */
/** Was unter dem Ergebnis steht: Zeit, was noch auf den Lerner wartet, Hinweis zum Bestehen. */
function Ergebnishinweise({ a }: { a: Auswertung }) {
  const wartend = offeneFragen(a.fragen, a.selbst, a.antworten);
  const offen = wartend.length;
  const zuBestaetigen = wartend.filter((i) => bestaetigbar(a.fragen[i])).length;
  const selbstOffen = offen - zuBestaetigen;
  const leere = a.fragen.filter((f, i) => a.selbst[i] === 0 && leereOffene(f, a.antworten[i])).length;
  return (
    <Card className="gap-1 px-5 py-4 text-[0.8125rem] text-muted-foreground">
      {/* EA4-14: ohne den Absatz machte die Karte aus Text, Zeit und Text drei Zeilen. */}
      <p>
        Benötigte Zeit: <b className="text-foreground">{uhrzeit(a.zeitSek)}</b> Minuten.
        Fragen mit weniger als der Hälfte der Punkte liegen jetzt im Fehler-Deck, Teilaufgaben einer Fallaufgabe nicht.
      </p>
      {selbstOffen > 0 && (
        <b className="mt-1 block text-foreground" data-teil="offene-hinweis">
          {selbstOffen} offene {selbstOffen === 1 ? "Aufgabe wartet" : "Aufgaben warten"} auf deine Selbstbewertung —
          Punkte und Note sind bis dahin vorläufig (offene Aufgaben zählen 0). Klappe die Frage unten auf.
        </b>
      )}
      {zuBestaetigen > 0 && (
        <b className="mt-1 block text-foreground" data-teil="bestaetigen-hinweis">
          {zuBestaetigen} {zuBestaetigen === 1 ? "Aufgabe wartet" : "Aufgaben warten"} auf deine Bestätigung —
          bis dahin zählen die erkannten Punkte vorläufig mit. Klappe die Frage unten auf.
        </b>
      )}
      {leere > 0 && (
        <p data-teil="leere-hinweis">
          {leere === 1 ? "Eine offene Aufgabe ist leer und zählt" : `${leere} offene Aufgaben sind leer und zählen`} 0 Punkte.
          Auf Papier gelöst? Dann klappe die Frage unten auf und bewerte dich selbst.
        </p>
      )}
      {offen > 0 && (
        <p>Das geht auch später: Die Auswertung bleibt in der Simulation und in der Statistik, bis du die nächste Prüfung abgibst. Ein vorläufiges Ergebnis geht weder in den Verlauf noch in deine geschätzten Punkte ein.</p>
      )}
      <p data-teil="bestehen">Teil 1 musst du nicht einzeln bestehen. Er zählt zu 20 % im Gesamtergebnis, und das muss mindestens ausreichend sein.</p>
    </Card>
  );
}

function Auswertungsschirm({ a, zeitUm, ungebucht, ariaAltTexte, aufNeu, aufSelbst, aufBestaetigt, nacharbeit }: {
  nacharbeit: ReactNode;
  a: Auswertung; zeitUm: boolean; ungebucht: boolean; ariaAltTexte: boolean; aufNeu: () => void; aufSelbst: (i: number, w: SelbstWert) => void;
  aufBestaetigt: (i: number, antwort: unknown) => void;
}) {
  const offen = offeneFragen(a.fragen, a.selbst, a.antworten).length;
  return (
    <div className="min-h-0 overflow-auto px-6 pt-4 pb-6">
      <div className="flex flex-col gap-4">
        {/* EA4-10: der Knopf „Jetzt abgeben“ ist weg, der Fokus geht aufs Ergebnis. */}
        <section ref={fokussiere} tabIndex={-1} aria-label="Ergebnis" className="flex flex-col gap-3">
        {zeitUm && <output className="text-[0.9375rem] font-medium">Die Zeit ist um. Deine Prüfung wurde automatisch abgegeben.</output>}
        {ungebucht && (
          <output className="text-[0.9375rem]">
            <b>Dieses Ergebnis steht nicht im Verlauf,</b> weil die App in einem anderen Tab offen ist.
            {beantwortetIn(a) && " Drücke „Hier weiterarbeiten“ und dann „Zurück zum Start“. Dort kannst du die Prüfung auswerten lassen und die Aufgaben ansehen."}
          </output>
        )}
        <Kennzahlen erg={a.erg} vorlaeufig={offen > 0} />
        </section>

        {!ungebucht && <Ergebnishinweise a={a} />}

        {!ungebucht && nacharbeit}

        <JeAufgabe a={a} />

        {/* Ungebucht gibt es nichts zu bewerten: Es ginge verloren, und die Frage kaeme trotzdem ins Fehler-Deck. */}
        {!ungebucht && <FragenUeberblick a={a} ariaAltTexte={ariaAltTexte} aufSelbst={aufSelbst} aufBestaetigt={aufBestaetigt} />}

        <div>
          <Button onClick={aufNeu}>Zurück zum Start</Button>
        </div>
      </div>
    </div>
  );
}

export function Kennzahlen({ erg, vorlaeufig }: { erg: Auswertung["erg"]; vorlaeufig: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Kennzahl gross={punkteText(erg.punkte) + " / " + punkteText(erg.gesamt)} klein={vorlaeufig ? "Punkte (vorläufig)" : "Punkte"} />
      <Kennzahl gross={punkteText(erg.prozent) + " %"} klein={vorlaeufig ? "Ergebnis (vorläufig)" : "Ergebnis"} />
      {/* Zugprobe P3-Rest2 (10.12.2026): solange Bewertungen fehlen, ist nur vorlaeufig gerechnet – Note und
          „bestanden“ koennen noch kippen (gemessen 11 von 300 Laeufen bei 70 % richtig). Also auch hier „vorläufig“. */}
      <Kennzahl gross={"Note " + erg.note.note} klein={vorlaeufig ? erg.note.text + " (vorläufig)" : erg.note.text} />
      <Kennzahl
        gross={erg.note.bestanden ? "Bestanden" : "Nicht bestanden"}
        klein={vorlaeufig ? "bestanden ab 50 % (vorläufig)" : "bestanden ab 50 %"}
        gut={erg.note.bestanden}
      />
    </div>
  );
}

export function JeAufgabe({ a }: { a: Auswertung }) {
  const je = jeAufgabe(a.fragen, a.teil, a.punkte);
  const zeit = zeitBilanz(a);
  return (
    <Card className="px-5 py-4">
      <b className="mb-3 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Ergebnis je Aufgabe
      </b>
      {je.map((e) => (
        <div key={e.aufgabe.nr} className="mb-3 last:mb-0">
          <div className="text-[0.875rem]">
            <b>{e.aufgabe.nr}. Aufgabe</b> — {e.aufgabe.titel}
          </div>
          <div className="text-[0.8125rem] text-muted-foreground tabular-nums">
            {e.richtig} von {e.gesamt} Fragen voll richtig · {punkteText(e.punkte)} / {punkteText(e.maxPunkte)} Punkte ({e.quote} %)
          </div>
          <Aufgabenzeit zeit={zeit?.je[e.aufgabe.nr]} />
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-chart-1" style={{ width: e.quote + "%" }} />
          </div>
        </div>
      ))}
      {zeit && <Zeitteil a={a} zeit={zeit} />}
    </Card>
  );
}

/** U3: gebrauchte Zeit und Richtwert einer Aufgabe; die Punkte stehen in der Zeile darueber. */
function Aufgabenzeit({ zeit }: { zeit: Zeitbilanz["je"][number] | undefined }) {
  if (!zeit) return null;
  return (
    <div className="text-[0.8125rem] text-muted-foreground tabular-nums">
      Zeit: {minutenText(zeit.sek / 60)}, Richtwert {minutenText(zeit.richtwertMin)}
    </div>
  );
}

/** U3: die Fragen, an denen man am laengsten sass, und wie gezaehlt wurde. */
function Zeitteil({ a, zeit }: { a: Auswertung; zeit: Zeitbilanz }) {
  return (
    <div className="border-t pt-3 text-[0.8125rem]" data-teil="zeit">
      {zeit.laengste.length > 0 && (
        <>
          <p id="sim-laengste">Fragen, die am längsten gedauert haben</p>
          <ol className="mt-1 mb-2 flex list-none flex-col gap-1 p-0 tabular-nums" aria-labelledby="sim-laengste">
            {zeit.laengste.map((z) => <li key={z.i}>Frage {z.i + 1} — {a.fragen[z.i]!.thema}: <b>{uhrzeit(z.sek)}</b> Minuten</li>)}
          </ol>
        </>
      )}
      <p className="max-w-[80ch] text-muted-foreground">
        Richtwert: {punkteText(zeit.minutenJePunkt)} Minuten je Punkt, also die Prüfungszeit geteilt durch alle Punkte.
        Gezählt ist, wie lange eine Frage offen war. Pausen zählen mit.
      </p>
    </div>
  );
}

export function FragenUeberblick({ a, ariaAltTexte, aufSelbst, aufBestaetigt }: {
  a: Auswertung; ariaAltTexte: boolean; aufSelbst: (i: number, w: SelbstWert) => void;
  aufBestaetigt: (i: number, antwort: unknown) => void;
}) {
  return (
    <Card className="px-5 py-4">
      <b className="mb-3 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Alle Fragen im Überblick
      </b>
      {/* N25 P6b: `<details>` je Frage → `Accordion type="multiple"`, alle zu wie vorher.
          ⚠️ Zugeklappt steht die Erklaerung NICHT im DOM (anders als `<details>`). */}
      <Accordion type="multiple" className="flex flex-col gap-2">
        {a.fragen.map((f, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- die Fragen einer Auswertung wechseln ihre Reihenfolge nie
          <AccordionItem key={f.id + "-" + i} value={f.id + "-" + i} className="rounded-lg border px-4">
            <AccordionTrigger className="py-2.5 text-[0.875rem] font-normal">
              <span>
              <Badge variant={(a.teil[i] ?? 0) >= 1 ? "secondary" : (a.teil[i] ?? 0) >= 0.5 ? "outline" : "destructive"}
                     className="mr-2 font-normal">
                {abzeichen(f, a.teil[i] ?? 0, wartet(f, i, a.selbst, a.antworten), hatEtwasEingetragen(a.antworten[i]))}
              </Badge>
              Frage {i + 1} — {f.thema}
              </span>
            </AccordionTrigger>
            <AccordionContent>
            <Fragestellung roh={f} ariaAltTexte={ariaAltTexte} />
            {/* ⚠️ KEINE "Deine Antwort / Richtig"-Zeile: die alte App baut sie
                fuer genau fuenf Typen aus typspezifischen Feldern zusammen und
                laesst sie bei allen anderen weg. Diese Zeile hier nachzubauen
                hiesse, die Antwortform ein zweites Mal zu beschreiben — sie
                steht schon in kern/antwortform.ts. Die Erklaerung sagt, worauf
                es ankommt, und die falschen Fragen kommen ueber das Fehler-Deck
                ohnehin wieder. */}
            <AuswertungsEingabe
              roh={f} antwort={a.antworten[i]} ariaAltTexte={ariaAltTexte}
              selbst={a.selbst[i]} aufSelbst={(w) => aufSelbst(i, w)} aufBestaetigt={(n) => aufBestaetigt(i, n)}
            />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}

/** EA4-3: die Frage, wie sie im Lauf stand – mit Ausgangssituation, Bild und den eingesetzten Zahlen. */
function Fragestellung({ roh, ariaAltTexte }: { roh: SimKarte; ariaAltTexte: boolean }) {
  const frage = useMemo(() => instanziiere(roh), [roh]);
  return (
    <div className="mt-2 flex flex-col gap-2">
      <Fallkarte frage={frage} />
      <p className="max-w-[80ch] text-[0.875rem] leading-relaxed whitespace-pre-wrap">{frage.frage}</p>
      <Fragebild frage={frage} ariaAltTexte={ariaAltTexte} />
      <p className="max-w-[80ch] text-[0.8125rem] leading-relaxed text-muted-foreground">
        {typeof frage.erklaerungKurz === "string" && frage.erklaerungKurz
          ? frage.erklaerungKurz
          : "Zu dieser Frage ist keine Erklärung hinterlegt."}
      </p>
    </div>
  );
}

/** N47 B: die gesperrte Eingabe mit der gegebenen Antwort – die Eingabe markiert selbst die
    richtige Option bzw. zeigt „Richtig wäre" (dieselbe Darstellung wie auf der Uebungskarte,
    keine zweite Beschreibung der Antwortform). Ohne Eingabe fuer den Typ: nichts. */
function AuswertungsEingabe({ roh, antwort, ariaAltTexte, selbst, aufSelbst, aufBestaetigt }: {
  roh: SimKarte; antwort: unknown; ariaAltTexte: boolean;
  selbst: SelbstWert | undefined; aufSelbst: (w: SelbstWert) => void; aufBestaetigt: (antwort: unknown) => void;
}) {
  const frage = useMemo(() => instanziiere(roh), [roh]);
  const Eingabe = eingabeFuer(frage);
  if (!Eingabe) return null;
  /* G2 (PLAN 2.4/3): neue Typen und Freitext mit Punkteliste zeigen gesperrt den Baustein `Bestaetigung` – Haken und
     Abschluss gehen als ganze Antwort zurueck; der Kern uebernimmt daraus nur `bestaetigt`/`fertig`. */
  const offen = selbstBewertet(roh, selbst);
  const bestaetigen = bestaetigbar(roh) && !offen;
  return (
    <div className="mt-3 max-w-[80ch]" data-teil="auswertung-eingabe">
      <VorlaeufigKontext.Provider value>
      {createElement(Eingabe, {
        frage,
        /* V4: die offene Aufgabe zeigt Musterloesung und die drei Knoepfe des Freitextfelds; was gewaehlt wird,
           ist die Selbstbewertung (Wusste ich = 1, Teilweise = ½, Wusste ich nicht = 0). */
        antwort: offen
          ? { ...(antwort && typeof antwort === "object" ? antwort : { text: "" }), selbst: selbstFuerEingabe(selbst) }
          : antwort,
        gesperrt: true, teilpunkte: true, nurAnzeige: !offen && !offenNeu(roh, antwort), bildtext: bildBeschriftung(frage, ariaAltTexte),
        aufAntwort: offen
          ? (neu: unknown) => { const w = selbstAnteil(neu); if (w !== undefined) aufSelbst(w); }
          : bestaetigen ? aufBestaetigt : () => {},
      })}
      </VorlaeufigKontext.Provider>
    </div>
  );
}

/** Das Abzeichen einer Frage in der Auswertung: ganz, teilweise, nicht oder (offen) noch zu bewerten bzw. zu bestaetigen. */
function abzeichen(f: SimKarte, teil: number, wartend: boolean, gegeben: boolean): string {
  if (wartend) return bestaetigbar(f) ? "offen – bestätigen" : "offen – bewerten";
  if (teil >= 1) return "richtig";
  if (teil > 0) return "teilweise (" + Math.round(teil * 100) + " %)";
  return gegeben ? "falsch" : "nicht beantwortet, 0 Punkte";
}

function Kennzahl({ gross, klein, gut }: { gross: string; klein: string; gut?: boolean }) {
  return (
    <Card className="px-4 py-3">
      <div className={cn("text-[1.25rem] font-medium",
        gut === true && "text-chart-1", gut === false && "text-destructive")}>
        {gross}
      </div>
      <div className="text-[0.75rem] text-muted-foreground">{klein}</div>
    </Card>
  );
}
