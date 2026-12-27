/* Die Karteikarte — eine gestellte Frage mit Eingabe, Pruefen und Rueckseite.
   N32 (23.09.2026): aus Ueben.tsx herausgezogen (die Datei hatte 722 Zeilen). Inhalt unveraendert;
   benutzt von Ueben, Tagesserie, Einzelfrage und ueber `Rundenlauf` von Markiert, Fehler-Deck, Kurzuebung und Lernplan.
   N38 Q2 (30.09.2026): der ABLAUF (wann gebucht wird, genau einmal) steht als reiner Reducer in
   `kern/kartenablauf.ts` (DOM-frei getestet); die Teile der Karte sind Unterkomponenten. Die
   Gruende der Regeln stehen dort, die Fehler, die sie beheben, hier am Zeichnen. */
import { createElement, useEffect, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "cn";
import type { Frage } from "@/daten/typen";
import {
  eingabeFuer, wirkTyp, URTEIL_IN_EINGABE, ZEICHNUNG_IST_EINGABE, FRAGETEXT_IST_EINGABE, VOLLE_BREITE,
} from "@/fragetypen/register";
import { Bildflaeche } from "@/fragetypen/Bildflaeche";
import { Fragetext } from "./Fragetext";
import { Rueckseite } from "./Rueckseite";
import { Melden } from "./Melden";
import { Notiz } from "./Notiz";
import { Tipp } from "./Tipp";
import { Merkmalzeile } from "./Merkmalzeile";
import { useKartenbuchung } from "./useKartenbuchung";
import type { MerkHaken } from "./Melden";
import { useFrageFokus, useUrteilFokus } from "./useFokus";
import { Kartenkopf } from "./Kartenkopf";
import { KannIchSchon } from "./KannIchSchon";
import { Sicherheit } from "./Sicherheit";
import { fragtSicherheit, sicherheitsText, type Sicherheitswahl } from "./sicherheitswahl";
import { Star } from "lucide-react";
import { istSchmal } from "@/huelle/useSchmal";
import { istMarkiert, schalteMarkierung } from "@/kern/markiert";
import { istGekonnt, holeZurueck, setzeGekonnt } from "@/kern/gekonnt";
import { hatGeantwortet } from "@/fragetypen/vertrag";
import { grade as bewerte, istAutomatischBewertbar } from "@/kern/bewertung";
import { instanziiere } from "@/kern/instanz";
import { abrufGilt, bildBeschriftung } from "@/kern/schalter";
import { typHilfeFuer, hilfeTyp, blendeHilfeAus } from "@/kern/typhilfe";
import { beurteilerFuer, kartenBewerterTyp, mitAufgegeben, type kartenStart, type KartenAktion } from "@/kern/kartenablauf";
import { bestaetigbar, istOffen } from "@/kern/teilpunkte";
import { BESTAETIGUNG } from "@/kern/typdaten";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import type { Herkunft } from "@/kern/ziehen";
import type { HerkunftHinweis } from "@/kern/herkunfthinweis";
import { RechnerKlappe } from "./Rechner";
import { RECHNER_TYPEN } from "@/kern/rechnertasten";

interface KarteProps {
  frage: Frage;
  nummer: number;
  /* Woher die Frage kommt — "verlauf" heisst: schon beantwortet, wird NICHT
     noch einmal gebucht (alte App #52). */
  herkunft?: Herkunft | "verlauf" | undefined;
  /** A130 R6: warum eine Deck-Ziehung kommt (nur live, `kern/herkunfthinweis.ts`). */
  hinweis?: HerkunftHinweis | undefined;
  /** fehlt bei einer Frage aus dem Verlauf: dann wird nichts gebucht. */
  buche?: ((frage: Frage, korrekt: boolean, opt?: { keinFehlerDeck?: boolean; geraten?: boolean }) => void) | undefined;
  /** Die Antwort aus dem Verlauf; an einer noch offenen Karte die bisherige Eingabe. */
  antwortAusVerlauf?: unknown;
  /** CR3: die Nummer der Ziehung (`neuerVersuch`), sie legt die Zahlen veraenderlicher Fragen fest. */
  versuch?: number | undefined;
  /** Meldet jede Eingabe nach oben, damit der Verlauf sie behaelt. */
  aufAntwortGemerkt?: ((antwort: unknown) => void) | undefined;
  /** Z2 Nr. 7: die Wahl „Sicher“ oder „Geraten“ geht den gleichen Weg wie die Eingabe. */
  wahlAusVerlauf?: Sicherheitswahl | undefined;
  aufWahlGemerkt?: ((wahl: Sicherheitswahl) => void) | undefined;
  /** CR3: „geprueft“ geht nach oben und kommt zurueck – wer vor der Selbsteinschaetzung blaettert, findet die Karte so wieder. */
  aufGeprueft?: (() => void) | undefined;
  schonGeprueft?: boolean | undefined;
  /** Meldet das Ergebnis nach oben — genau einmal je Karte, gleichzeitig mit
      dem Verbuchen. Daran haengt das Serien-Angebot (#60). */
  aufErgebnis?: ((frage: Frage, korrekt: boolean) => void) | undefined;
  /** Lernstand für Stern und Melden (N20a). Fehlt er, gibt es beides nicht. */
  merk?: MerkHaken | undefined;
  /** N24: die Abruf-Übung (#98, `abrufAn`). ⛔ Nur die Übungswege reichen sie
      durch, die Einzelfrage nicht (E15). */
  abruf?: boolean;
  /** U4: „Wie sicher bist du?“ (`sicherheitAn`), nur auf den Übungswegen wie `abruf`. */
  sicherheit?: boolean;
  /** „Kann ich schon“ (25.11.2026, kern/gekonnt.ts): zur naechsten Frage. ⛔ Nur die Uebungswege
      reichen es durch, die Einzelfrage nicht. Fehlt es, gibt es keinen der beiden Knoepfe. */
  ueberspringen?: (() => void) | undefined;
  /** EA4-19: ein Klick hat diese Karte geholt – ihre Frage nimmt den Fokus. */
  fokus?: boolean | undefined;
  /** EA4-4: Karte aus dem Verlauf mit einer Eingabe, die nie gebucht wurde. */
  zaehltNicht?: boolean | undefined;
}

/** ⚠️ Ausdruecklich exportiert, damit `ueben.jsdom.test.tsx` eine EINZELNE Karte
    mit einer bestimmten Frage fahren kann. Ueber den ganzen Schirm kaeme man nur
    an die Frage, die im Bestand gerade vorn liegt — und der Fall, der gefaehrlich
    ist (zweimal auf eine Selbsteinschaetzung klicken), braucht `freitext`. */
export function Karteikarte({
  frage: roh, nummer, herkunft, hinweis, buche, antwortAusVerlauf, aufAntwortGemerkt, aufErgebnis, merk, abruf = false, sicherheit = false,
  aufGeprueft, schonGeprueft, wahlAusVerlauf, aufWahlGemerkt,
  ueberspringen, versuch, fokus = false, zaehltNicht = false,
}: KarteProps) {
  /* ⛔⛔ EINE KARTE AUS DEM VERLAUF IST BEREITS BEANTWORTET, UND SIE MUSS AUCH SO
     AUSSEHEN. Gefunden am 14.09.2026 vom Schirm-Test: sie wurde als frische Karte
     neu aufgebaut (eigenes `key`), zeigte wieder "Lösung prüfen" und "Aufgeben" —
     und ein Klick darauf verpuffte still, weil `buche` dort fehlt. Eine Bedienung,
     die nichts tut, ist schlimmer als keine.
     ⚠️ SEIT 15.09.2026 traegt sie auch die damals GEGEBENE Antwort wieder — der
        Verlauf haelt sie mit (`VerlaufEintrag`). Vorher stand hier nur die
        Loesung, und gerade bei `freitext` fehlte damit das, worauf es ankommt. */
  const ausVerlauf = herkunft === "verlauf";
  /* ⛔ DIE GESTELLTE FRAGE, NICHT DIE POOL-FRAGE. Einige Fragen tragen `variablen`
     oder `varianten` — ihr Text traegt Platzhalter, ihre Schritte Formeln.
     Ohne diese Zeile stuende woertlich "{dauerA}" auf der Karte und keine
     Eingabe koennte richtig sein. Fuer alle anderen ist es ein Durchreicher.
     ⚠️ useMemo, nicht bei jedem Zeichnen: sonst wuerfelt die Frage unter der
        laufenden Eingabe neue Zahlen. Der Schluessel ist die Frage selbst —
        die Karte bekommt in Ueben() ohnehin ein frisches `key` je Frage. */
  const frage = useMemo(() => instanziiere(roh, versuch), [roh, versuch]);
  const [wahl, setzeWahl] = useSicherheitswahl(fragtSicherheit(frage, sicherheit), wahlAusVerlauf, aufWahlGemerkt);
  const { zustand, tu: schalte, kannIchSchon } = useKartenbuchung({
    geraten: wahl === "geraten", frage, poolId: roh.id, ausVerlauf, antwortAusVerlauf, schonGeprueft, aufGeprueft, buche, aufAntwortGemerkt, aufErgebnis, merk, ueberspringen,
  });
  const { antwort, geprueft, aufgedeckt } = zustand;
  const tu = (a: KartenAktion) => {
    if (a.art === "aufgeben" && !ausVerlauf) merkeAufgeben(frage, antwort, aufAntwortGemerkt);
    schalte(a);
  };

  const { automatisch, richtig, aufklappen } = urteilZu(frage, zustand);
  const verdeckt = !ausVerlauf && !aufgedeckt && abrufGilt(frage, abruf);
  const bildtext = bildBeschriftung(frage, !!merk?.stand.ariaAltTexte);
  /* Meldung 23 (A117): breite Tabellen ueber die volle Kartenbreite - Frage oben, Eingabe darunter,
     beides rollt gemeinsam (wie die schmale Ansicht unter md). */
  const breit = VOLLE_BREITE.has(wirkTyp(frage));
  /* HA1: einmal je Karte bestimmt. Beim Drehen des Handys wanderte der Fuss sonst an eine andere Stelle im Baum und verlor
     den angefangenen Meldetext und den Fokus (Gegenpruefung 23.12.2026). */
  const [fussUnten] = useState(istSchmal);
  const frageRef = useFrageFokus(fokus);
  const fuss = <Kartenfuss frage={frage} poolId={roh.id} merk={merk} geprueft={geprueft} aufklappen={aufklappen} />;
  const [fussFrage, fussAntwort] = fussUnten ? [null, fuss] : [fuss, null];

  return (
    <Card className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden py-0">
      <Kartenkopf kennung={frage.id} thema={frage.thema} schwierigkeit={frage.schwierigkeit} nummer={nummer}>
        {merk && <Stern id={roh.id} merk={merk} />}
      </Kartenkopf>

      <div className={cn("grid min-h-0 grid-cols-1",
                         breit ? "overflow-auto" : "max-md:overflow-auto md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]")}>
        <Fragenseite frage={frage} herkunft={herkunft} hinweis={hinweis} merk={merk}
                     bildtext={bildtext}
                     breit={breit}
                     fuss={fussFrage} fokusRef={frageRef} />

        <div className={cn("flex flex-col gap-4 p-6", breit && "max-lg:px-4", !breit && "md:min-h-0 md:overflow-auto")}>
          <TypHilfeFalls frage={frage} merk={merk} />
          {!geprueft && <Tipp frage={frage} />}
          <Antwortbereich frage={frage} poolId={roh.id} zustand={zustand} verdeckt={verdeckt} bildtext={bildtext}
                          ausVerlauf={ausVerlauf} antwortAusVerlauf={antwortAusVerlauf} automatisch={automatisch}
                          richtig={richtig} merk={merk} tu={tu}
                          kannIchSchon={kannIchSchon} zaehltNicht={zaehltNicht}
                          wahl={wahl} setzeWahl={setzeWahl} />
          {fussAntwort}
        </div>
      </div>
    </Card>
  );
}

/** G1 (PLAN_IHK_TYPEN 2.7): der Verlauf behaelt bei neuen Typen auch „aufgegeben“ – sonst zeigte die Karte aus dem
    Verlauf wieder Haekchen und „6 von 6“, obwohl falsch gebucht ist. */
function merkeAufgeben(frage: Frage, antwort: unknown, aufAntwortGemerkt: ((antwort: unknown) => void) | undefined) {
  if (BESTAETIGUNG.has(frage.typ)) aufAntwortGemerkt?.(mitAufgegeben(antwort));
}

/** U4, Z2 Nr. 7: die Wahl „Sicher“ oder „Geraten“, aus dem Verlauf uebernommen und dorthin gemeldet.
    K3 (V1): Nach dem Ausschalten in den Einstellungen (`fragt` = false) zaehlte die gemerkte Wahl weiter, ohne dass man sie sah. */
function useSicherheitswahl(fragt: boolean, anfang: Sicherheitswahl | undefined, melde: ((wahl: Sicherheitswahl) => void) | undefined) {
  const [wahl, setWahl] = useState<Sicherheitswahl>(anfang ?? "");
  return fragt ? [wahl, (w: Sicherheitswahl) => { setWahl(w); melde?.(w); }] as const : ["", undefined] as const;
}

/** Was die Karte nach dem Pruefen weiss: urteilt die Maschine, ist es richtig, klappt die Erklaerung auf? */
function urteilZu(frage: Frage, zustand: ReturnType<typeof kartenStart>) {
  const { antwort, geprueft } = zustand;
  const automatisch = istAutomatischBewertbar(kartenBewerterTyp(frage));
  /* `grade` liefert seit N34 T2 nur bool oder null (kein Teilpunkte-Objekt) – T6b, 27.09.2026. */
  const richtig = geprueft && automatisch && bewerte(frage, antwort) === true;
  return { automatisch, richtig, aufklappen: geprueft && sollAufklappen(frage, zustand, automatisch && !richtig) };
}

/** Klappt die Erklaerung nach dem Pruefen auf? G1: neue Typen haben kein `grade()` – dort, sobald falsch oder nur teilweise
    gebucht ist (2.7), ebenso bei offenen Fragen (EP1-19); alte Typen, wenn die Maschine „falsch“ sagt. */
function sollAufklappen(frage: Frage, { antwort, aufgegeben }: ReturnType<typeof kartenStart>, maschineFalsch: boolean): boolean {
  if (!URTEIL_IN_EINGABE.has(frage.typ)) return maschineFalsch;
  /* Bei offenen Fragen urteilt auch nach „Aufgeben“ der Mensch (`zuBuchen`). */
  const buchung = beurteilerFuer(frage)(antwort, aufgegeben && BESTAETIGUNG.has(frage.typ));
  return buchung !== null && !buchung.korrekt;
}

/** N24b: die Typ-Hilfe. Ohne Lernstand kein Haken zum Abschalten – dann auch keine Hilfe. */
function TypHilfeFalls({ frage, merk }: { frage: Frage; merk?: MerkHaken | undefined }) {
  const hilfe = merk ? typHilfeFuer(frage, merk.stand) : null;
  return hilfe && merk ? <Typhilfe frage={frage} hilfe={hilfe} merk={merk} /> : null;
}

interface AntwortProps {
  frage: Frage;
  /** Die Pool-Kennung (nicht die der instanziierten Frage). */
  poolId: string;
  zustand: ReturnType<typeof kartenStart>;
  ausVerlauf: boolean;
  antwortAusVerlauf: unknown;
  automatisch: boolean;
  richtig: boolean;
  bildtext: string;
  merk?: MerkHaken | undefined;
  tu: (a: KartenAktion) => void;
  /** Nur gesetzt, wenn die Karte ueberspringbar ist. */
  kannIchSchon?: (() => void) | undefined;
  zaehltNicht: boolean;
  /** U4: die Wahl „Sicher“ oder „Geraten“; ohne `setzeWahl` wird nicht gefragt. */
  wahl: Sicherheitswahl;
  setzeWahl: ((w: Sicherheitswahl) => void) | undefined;
}

/** Die rechte Seite: Abruf-Uebung, Eingabe mit Pruefen bzw. Urteil, oder „noch nicht gebaut“. */
function Antwortbereich(props: AntwortProps & { verdeckt: boolean }) {
  const { frage, zustand: { antwort, geprueft }, verdeckt, bildtext, merk, tu, kannIchSchon } = props;
  const Eingabe = eingabeFuer(frage);
  const kasten = useUrteilFokus(geprueft, verdeckt);
  if (!Eingabe) return <OhneEingabe typ={frage.typ} />;
  if (verdeckt) return <Abruf aufdecken={() => tu({ art: "aufdecken" })} kannIchSchon={kannIchSchon} />;
  return (
    <>
      <div ref={kasten} tabIndex={-1} data-teil="antwort" className="flex min-w-0 flex-col gap-4">
      {/* N32: createElement, weil `Eingabe` aus dem Register kommt (stabil je Typ) -
          als JSX-Variable hielt oxlint sie fuer eine im Zeichnen gebaute Komponente. */}
      {createElement(Eingabe, { frage, antwort, gesperrt: geprueft, aufgegeben: props.zustand.aufgegeben,
                                nurAnzeige: props.ausVerlauf || (props.zustand.gebucht && istOffen(frage) && !bestaetigbar(frage)),
                                aufAntwort: (a: unknown) => tu({ art: "antwort", antwort: a }), bildtext })}
      {geprueft ? <NachDemPruefen {...props} /> : <Pruefleiste {...props} />}
      </div>
      {/* N26 T4: der Rechner unter den Eingabefeldern bei den Rechen-Typen; K3-E65 / P7 (Meldung 15):
          auch bei jeder anderen Frage mit `rechner: true` (z. B. RAID-Kapazitaet als Lueckentext). */}
      {(RECHNER_TYPEN.has(wirkTyp(frage)) || frage.rechner === true) && <RechnerKlappe merk={merk} />}
    </>
  );
}

/** Typen mit eigenem Urteil zeigen es in ihrer Eingabe — die Karte setzt dort nichts darueber. */
function NachDemPruefen({ frage, poolId, zustand, ausVerlauf, antwortAusVerlauf, automatisch, richtig, merk, kannIchSchon, zaehltNicht, wahl }: AntwortProps) {
  /* G1: nach „Aufgeben“ ohne Eingabe merkt der Verlauf `{ aufgegeben: true }` – das ist weiter „nichts eingetragen“. */
  const leer = antwortAusVerlauf === undefined || (zustand.aufgegeben && leseAntwort(antwortAusVerlauf).werte === undefined);
  if (ausVerlauf) return <VerlaufHinweis leer={leer} zaehltNicht={zaehltNicht} />;
  return (
    <>
      {URTEIL_IN_EINGABE.has(frage.typ) ? null : <Urteilszeile automatisch={automatisch} richtig={richtig} zusatz={zustand.aufgegeben ? null : sicherheitsText(wahl, richtig)} />}
      {kannIchSchon && merk && <NichtMehrZeigen id={poolId} merk={merk} />}
    </>
  );
}

function Pruefleiste({ frage, zustand: { antwort }, tu, kannIchSchon, wahl, setzeWahl }: AntwortProps) {
  return (
    <>
    {setzeWahl && <Sicherheit wahl={wahl} setze={setzeWahl} />}
    <div className="flex flex-wrap items-center gap-2">
      <Button disabled={!hatGeantwortet(antwort)} onClick={() => tu({ art: "pruefen" })}>
        {URTEIL_IN_EINGABE.has(frage.typ) ? "Antwort prüfen" : "Lösung prüfen"}
      </Button>
      <Button variant="secondary" onClick={() => tu({ art: "aufgeben" })}>
        Aufgeben
      </Button>
      {kannIchSchon && <KannIchSchon onClick={kannIchSchon} />}
    </div>
    </>
  );
}

/** Der Stern: markiert die POOL-Kennung (nicht die instanziierte Frage). */
function Stern({ id, merk }: { id: string; merk: MerkHaken }) {
  const an = istMarkiert(merk.stand, id);
  return (
    /* ⚠️ Entscheid 17.09.2026: im Neubau IMMER sichtbar (alte App: Schalter
       `markierenAn`, Standard aus). Markiert wird die Pool-Kennung. */
    <Button type="button" variant="ghost" size="icon-sm"
            onClick={() => merk.aendere((s) => schalteMarkierung(s, id))}
            aria-pressed={an}
            aria-label={an ? "Markierung entfernen" : "Zum gezielten Wiederholen markieren"}
            title="Zum gezielten Wiederholen markieren">
      <Star className={cn("size-4", an && "fill-current text-foreground")}
            strokeWidth={1.75} aria-hidden />
    </Button>
  );
}

/** Nach der Antwort: nur ausblenden bzw. zurückholen – gebucht ist schon (25.11.2026). */
function NichtMehrZeigen({ id, merk }: { id: string; merk: MerkHaken }) {
  const an = istGekonnt(merk.stand, id);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="sm" aria-pressed={an}
              onClick={() => merk.aendere((s) => (an ? holeZurueck(s, id) : setzeGekonnt(s, id, Date.now())))}>
        {an ? "Wird nicht mehr gezeigt – zurückholen" : "Nicht mehr zeigen"}
      </Button>
    </div>
  );
}

/** Die linke Seite: Merkmale, Fragetext, Bild und (breit) der Kartenfuss. */
function Fragenseite({ frage, herkunft, hinweis, merk, bildtext, fuss, fokusRef, breit = false }: {
  frage: Frage;
  herkunft?: Herkunft | "verlauf" | undefined;
  hinweis?: HerkunftHinweis | undefined;
  merk?: MerkHaken | undefined;
  bildtext: string;
  fuss: ReactNode;
  fokusRef: Ref<HTMLParagraphElement>;
  /** Meldung 23: volle Kartenbreite - dann bleibt die Fragenseite oben (Rand unten), wie unter md. */
  breit?: boolean;
}) {
  return (
    <div className={breit
      ? "grid grid-cols-1 grid-rows-[auto_auto_auto_auto] border-b p-6"
      : "grid grid-cols-1 md:min-h-0 grid-rows-[auto_auto_auto_auto] border-b p-6 md:grid-rows-[auto_auto_minmax(min-content,1fr)_auto] md:overflow-auto md:border-r md:border-b-0"}>
      <Merkmalzeile frage={frage} herkunft={herkunft} hinweis={hinweis} />
      {FRAGETEXT_IST_EINGABE.has(wirkTyp(frage)) ? (
        <p ref={fokusRef} tabIndex={-1} className="scroll-mt-4 max-w-[62ch] text-[0.8125rem] text-muted-foreground">
          Der Fragetext steht im Antwortfeld — die Lücken sind Teil des Satzes.
        </p>
      ) : (
        <Fragetext frage={frage} tooltips={!!merk?.stand.glossarTip} fokusRef={fokusRef}
                   className="max-w-[62ch] text-[1.0625rem] leading-relaxed" />
      )}
      {/* ⛔ Das Bild gehoert zur Frage. Siehe Bildflaeche.tsx zum Grund
          fuer die helle Flaeche. */}
      {"svg" in frage && typeof frage.svg === "string" && !ZEICHNUNG_IST_EINGABE.has(wirkTyp(frage)) ? (
        <Bildflaeche svg={frage.svg} klasse="mt-4 max-w-[62ch]" beschriftung={bildtext} />
      ) : (
        <div />
      )}
      {fuss}
    </div>
  );
}

/** Rueckseite, eigene Notiz und Melden. HA1: am Handy (unter 768 px) steht das UNTER den Antworten – dazwischen schob es sie
    um 131 px aus dem Bild, bevor es etwas zu zeigen hatte. Breit steht es weiter unter der Frage. */
function Kartenfuss({ frage, poolId, merk, geprueft, aufklappen }: {
  frage: Frage; poolId: string; merk?: MerkHaken | undefined; geprueft: boolean; aufklappen: boolean;
}) {
  return (
    <div>
      <Rueckseite frage={frage} geprueft={geprueft} aufklappen={aufklappen} />
      {merk && <Notiz key={poolId} id={poolId} merk={merk} />}
      {merk && <Melden id={poolId} merk={merk} />}
    </div>
  );
}

/** N24b: „So geht's" (alte App #67, renderTypHilfe) – über der Eingabe,
    der Haken wirkt sofort und gilt für den ganzen Typ. */
function Typhilfe({ frage, hilfe, merk }: { frage: Frage; hilfe: string; merk: MerkHaken }) {
  return (
    /* N25 P4: als shadcn `Alert`, aber mit role="note" statt "alert"
       (Nutzer-Entscheid 21.09.2026): sonst unterbricht der Screenreader
       bei JEDER Karte mit dieser Hilfe. Nur das Urteil ist ein alert. */
    <Alert role="note" data-teil="typ-hilfe"
           className="border-chart-4/50 bg-chart-4/5 px-4 py-3 text-[0.8125rem] leading-relaxed">
      <AlertTitle>{"So geht's:"}</AlertTitle>
      <AlertDescription className="text-[0.8125rem] text-foreground">
        <p>{hilfe}</p>
        <div className="mt-2 flex items-center gap-2">
          <Checkbox id={`hilfe-aus-${frage.id}`}
                    onCheckedChange={(c) => { if (c === true) merk.aendere((s) => blendeHilfeAus(s, hilfeTyp(frage))); }} />
          {/* Zugprobe P4 (10.12.2026): text-muted-foreground auf bg-chart-4/5 = Kontrast 4,36 hell (Soll 4,5).
              foreground/70 = 7,35 hell, 8,71 dunkel (OKLab-Rechnung aus den Tokens in index.css). */}
          <Label htmlFor={`hilfe-aus-${frage.id}`} className="cursor-pointer font-normal text-foreground/70">
            Diese Bedienhilfe nicht mehr zeigen
          </Label>
        </div>
      </AlertDescription>
    </Alert>
  );
}

/** N24: die Abruf-Uebung. Erst selbst ueberlegen, dann die Optionen
    aufdecken — Texte wie die alte App (TEXTE.hinweis.abrufUeberlegen,
    TEXTE.aktion.ichHabsUeberlegt). Pruefen und Aufgeben liegen mit
    hinter dem Knopf: ohne Optionen gibt es nichts zu pruefen. */
function Abruf({ aufdecken, kannIchSchon }: { aufdecken: () => void; kannIchSchon?: (() => void) | undefined }) {
  return (
    <div data-teil="abruf" className="flex flex-col items-start gap-3">
      <Alert role="note" className="px-4 py-3">
        <AlertTitle>Abruf-Übung</AlertTitle>
        <AlertDescription className="text-[0.8125rem]">
          Überlege die Antwort zuerst selbst – dann Optionen aufdecken.
        </AlertDescription>
      </Alert>
      <div className="flex flex-wrap items-center gap-2">
        <Button className="h-auto max-w-full py-2 whitespace-normal" onClick={aufdecken}>{"Ich hab's überlegt – Optionen zeigen"}</Button>
        {kannIchSchon && <KannIchSchon onClick={kannIchSchon} />}
      </div>
    </div>
  );
}

function VerlaufHinweis({ leer, zaehltNicht }: { leer: boolean; zaehltNicht: boolean }) {
  return (
    <div className="rounded-md border border-dashed px-4 py-3 text-[0.8125rem] text-muted-foreground">
      {leer
        ? "Diese Frage hast du schon gesehen, aber nichts eingetragen."
        : zaehltNicht
        ? "Diese Antwort zählt nicht: Du hast sie nicht geprüft oder nicht zu Ende bewertet. Oben steht, was du eingetragen hattest."
        : "Diese Frage hast du schon beantwortet — oben steht, was du eingetragen hattest."}
    </div>
  );
}

function OhneEingabe({ typ }: { typ: string }) {
  return (
    <Alert role="note" className="border-dashed px-4 py-3">
      <AlertTitle>Eingabe noch nicht gebaut</AlertTitle>
      <AlertDescription className="text-[0.8125rem] leading-relaxed">
        <p>
          Die Eingabe für den Typ{" "}
          <span className="font-mono text-foreground">{typ}</span> ist noch nicht
          gebaut. Bewertet wird er weiterhin von{" "}
          <span className="font-mono text-foreground">kern/bewertung.ts</span> — es fehlt nur die
          Eingabe.
        </p>
      </AlertDescription>
    </Alert>
  );
}

function Urteilszeile({ automatisch, richtig, zusatz }: { automatisch: boolean; richtig: boolean; zusatz: string | null }) {
  /* FB1: Bei langen Eingaben schob die Loesung das Urteil aus dem Bild. `nearest` rollt nur, wenn es nicht zu sehen ist. */
  const zeile = useRef<HTMLDivElement>(null);
  useEffect(() => { zeile.current?.scrollIntoView?.({ block: "nearest" }); }, []);
  if (!automatisch) {
    /* ⛔ freitext und erklaeren haben in TYP keinen Bewerter. Hier so zu tun,
       als sei etwas gewertet worden, waere gelogen. */
    return (
      <Alert className="border-dashed px-4 py-3">
        <AlertDescription className="text-[0.8125rem]">
          Diese Antwort bewertet die App nicht. Vergleiche sie selbst mit der Rückseite.
        </AlertDescription>
      </Alert>
    );
  }
  /* N25 P4: shadcn `Alert` – das Urteil ist die EINE Stelle der Karte mit
     role="alert" (Nutzer-Entscheid 21.09.2026): es wird nach dem Pruefen vorgelesen. */
  return (
    <Alert ref={zeile} tabIndex={-1} data-teil="urteil" variant={richtig ? "default" : "destructive"}
           className={cn("px-4 py-3", richtig ? "border-chart-1/40" : "border-destructive/50")}>
      <AlertTitle className="text-[0.9375rem]">{richtig ? "Richtig." : "Nicht richtig."}</AlertTitle>
      {zusatz && <AlertDescription className="text-[0.8125rem] text-foreground">{zusatz}</AlertDescription>}
    </Alert>
  );
}
