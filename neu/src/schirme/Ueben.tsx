import { Fragment, useMemo, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { FRAGEN, bestandJeGebiet, frageMitId } from "@/daten/laden";
import { GEBIETE, GEBIET_KURZ } from "@/daten/typen";
import type { Frage } from "@/daten/typen";
import type { StandHaken } from "@/huelle/useLernstand";
import type { Lernstand } from "@/kern/stand";
import { uebenPasst, uebenBestand, leerWegenTeil } from "@/kern/auswahl";
import { zufallsaufgabe, verbucheZufall, ueberspringeZufall, type Zufallsaufgabe } from "@/kern/generator";
import {
  zieheFuerUeben, aktuellerEintrag, istLive, kannZurueck, amEnde, type UebenAktion, type UebenZustand,
} from "@/kern/uebenablauf";
import { serienKandidaten, starteSerie } from "@/kern/serie";
import { Karteikarte } from "./Karteikarte";
import { Zufallskarte } from "./Zufallskarte";
import { useZiehung, type Ziehlage } from "./useZiehung";

/* Der Karteikasten — und seit dem 14.09.2026 ZIEHT er, statt zu blaettern.

   ⛔ VORHER: `fragen[nummer]` mit Zurueck/Weiter durch das Fach. Das war ein
      Platzhalter und hat mit Lernen nichts zu tun: keine Wiederholung faelliger
      Fragen, keine Gewichtung, kein Deck. Jetzt entscheidet `kern/ziehen.ts`,
      welche Frage kommt — dieselbe Kaskade wie in der alten App.
   ⚠️ Die Reiter sind die AUSWAHL und werden im Lernstand gespeichert
      (`gebiete`), nicht bloss lokal gehalten. Sonst faellt die Wahl bei jedem
      Neuladen zurueck, und die Ziehung arbeitet auf einer anderen Menge als der,
      die der Lerner sieht.
   ⚠️ Eine Frage aus dem VERLAUF wird nicht noch einmal gebucht — genauso wie in
      der alten App (#52: "Live" ist die neueste, noch unbeantwortete Frage).
   N38 Q2 (30.09.2026): die Teile des Schirms (Warnungen, Fachreiter, Serienzeile, Fussleiste) sind
      Unterkomponenten; die Zufallskarte steht in `Zufallskarte.tsx`. */
/* Die Ziehregel des Ueben-Schirms; als Modulfunktion stabil fuer `useZiehung`. */
const zieheImUeben = (lage: Ziehlage) =>
  zieheFuerUeben(lage, (f) => uebenPasst(lage.stand, f), () => zufallsaufgabe(lage.stand));

const serieImUeben = (stand: Lernstand, f: Frage) => serienKandidaten(stand, FRAGEN, (id) => frageMitId(id), f);

/** ⛔ Der Lernstand kommt von OBEN (App.tsx). Ein eigener `useLernstand` hier
    waere eine zweite Fassung desselben Standes — Kopf und Schirm liefen
    auseinander, und wer im Kopf "12 heute" liest, saehe hier 13. */
export function Ueben({ lernstand }: { lernstand: StandHaken }) {
  const { stand } = lernstand;

  /** Der Bestand als Nachschlagewerk — einmal gebaut, nicht je Zug. Er entscheidet nur, WELCHE Reiter
      es gibt (ein Gebiet ohne jede Frage im Pool bekommt keinen); die ZAHL kommt aus `zahlen`. */
  const bestand = useMemo(() => bestandJeGebiet(), []);
  /* WiSo-Befund 07.12.2026: die Zahl zaehlt nur, was im Pruefungsteil der Einstellung gezogen werden kann. */
  const teil = stand.uebenAP;
  const gekonnt = stand.gekonnt;
  const zahlen = useMemo(() => uebenBestand({ uebenAP: teil, gekonnt }, FRAGEN), [teil, gekonnt]);
  /* Der Reiter „Wirtschaft (AP1)“ ist der Schwerpunkt `wirtschaftNur` (kern/auswahl.ts, in `kandidaten`
     UND-verknuepft); er geht den Gebieten vor, weil er mit leeren `gebiete` gesetzt wird. */
  const reiter = stand.wirtschaftNur ? WIRTSCHAFT : (stand.gebiete[0] ?? "alle");

  /* ⚠️ Der Teil gehoert zum Ausloeser: „Auf ‚Beide‘ umstellen“ muss neu ziehen. */
  const { ablauf, schritt, zieheNaechste, aufErgebnis } =
    useZiehung(lernstand, zieheImUeben, reiter + "|" + stand.uebenAP, serieImUeben);

  function wechsle(g: string) {
    /* ⚠️ Eine laufende Serie gehoert zum alten Fach — beim Wechsel ist sie hin (kern/uebenablauf.ts). */
    schritt({ art: "wechsle" });
    const wirtschaft = g === WIRTSCHAFT;
    const gebiet = wirtschaft || g === "alle" ? "" : g;
    lernstand.aendere((s) => ({ ...s, gebiete: gebiet ? [gebiet] : [], themen: [], wirtschaftNur: wirtschaft }));
    /* gezogen wird in `useZiehung`, sobald der Ausloeser sich geaendert hat */
  }

  function beideTeile() {
    schritt({ art: "wechsle" });
    lernstand.aendere((s) => ({ ...s, uebenAP: "beide" }));
  }

  const leerTeil = ablauf.leer ? leerWegenTeil(stand, FRAGEN) : null;

  return (
    /* ⛔ N25b: Ueben liefert GENAU EIN Grid-Item an `main`. Vorher waren Warnungen, Filterleiste
       und Kartenbereich drei Geschwister - `main` hat aber nur zwei Zeilen (auto, 1fr), also fiel
       der Kartenbereich in eine implizite auto-Zeile. Gemessen 22.09. bei 390 px: die gestapelte
       Karte verlangte 581 px, die Filterleiste wurde auf 0 px gequetscht und lief ueber die Karte
       (alt 71/364/364 -> neu 139/0/660). Hier steht die Verteilung jetzt ausdruecklich. */
    <Tabs value={reiter} onValueChange={wechsle}
          className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-0">
      <div>
        <Warnungen lernstand={lernstand} />
        <Fachreiter bestand={bestand} zahlen={zahlen} />
      </div>

      {/* N39 A4: die Karte ist das Tab-Panel der Reiter (aria-controls zeigt sonst ins Leere). */}
      <TabsContent value={reiter}
                   className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto_auto] px-6 pt-3.5 pb-6 text-base">
        <UebenKarte ablauf={ablauf} schritt={schritt} lernstand={lernstand} aufErgebnis={aufErgebnis}
                    naechste={zieheNaechste}
                    leerText={leerTeil ? <TeilHinweis reiter={reiter} anderer={leerTeil} aktuell={stand.uebenAP}
                                                       umstellen={beideTeile} /> : undefined} />

        <Serienzeile ablauf={ablauf} schritt={schritt} />
        <Fussleiste ablauf={ablauf} stand={stand} schritt={schritt} naechste={zieheNaechste} />
      </TabsContent>
    </Tabs>
  );
}

/** Die Karte des Ablaufs: Zufallsaufgabe, Karteikarte oder Hinweis. Gemeinsam fuer Ueben und
    Klausurvorbereitung (K2, PLAN_KLAUSUR2 §4: kein Nachbau) – der Ablauf kommt von aussen. */
export function UebenKarte({ ablauf, schritt, lernstand, aufErgebnis, naechste, leerText }: {
  ablauf: UebenZustand;
  schritt: (a: UebenAktion) => void;
  lernstand: StandHaken;
  aufErgebnis: (f: Frage, korrekt: boolean) => void;
  /** „Kann ich schon“ (25.11.2026): Üben und Klausurvorbereitung reichen es durch (Nutzer-Wunsch 25.11.,
      BUILD_LOG 275). Die Klausur-Ziehung laeuft ueber `ziehe` mit dem Lernstand und blendet gekonnte
      Fragen damit aus wie Üben (kern/ziehen.ts). Fehlt es, gibt es keinen Knopf. */
  naechste?: (() => void) | undefined;
  /** Eigener Text, wenn nichts zu ziehen ist (Klausurvorbereitung: alles übersprungen; Üben: der Teil-Hinweis). */
  leerText?: ReactNode | undefined;
}) {
  const { stand } = lernstand;
  const { idx, herkunft, leer, zufall } = ablauf;
  const eintrag = aktuellerEintrag(ablauf);
  const roh = eintrag ? frageMitId(eintrag.id) : undefined;
  /* ⛔ Nur die NEUESTE Karte ist "live" und wird gebucht. */
  const live = istLive(ablauf);
  return (
    zufall ? (
      <UebenZufall key={zufall.id + "-" + stand.uebenZaehler} aufgabe={zufall} lernstand={lernstand}
                   naechste={naechste} />
    ) : roh && eintrag ? (
      <Karteikarte
        key={`${eintrag.id}-${idx}`}
        frage={roh}
        nummer={idx + 1}
        herkunft={live ? herkunft : "verlauf"}
        buche={live ? lernstand.buche : undefined}
        merk={lernstand}
        abruf={stand.abrufAn}
        antwortAusVerlauf={live ? undefined : eintrag.antwort}
        aufAntwortGemerkt={live
          ? (a) => schritt({ art: "antwortGemerkt", antwort: a })
          : undefined}
        aufErgebnis={live ? aufErgebnis : undefined}
        ueberspringen={live ? naechste : undefined}
      />
    ) : (
      <Card className="grid place-items-center px-8 text-center text-sm text-muted-foreground">
        {leer
          ? (leerText ?? "Zu dieser Auswahl gibt es keine Frage. Wähle ein anderes Fach.")
          : "Wird gezogen …"}
      </Card>
    )
  );
}

/** Der Zufalls-Zweig der Karte: bucht die gewuerfelte Aufgabe bzw. ueberspringt ihre Art. */
function UebenZufall({ aufgabe, lernstand, naechste }: {
  aufgabe: Zufallsaufgabe;
  lernstand: StandHaken;
  naechste: (() => void) | undefined;
}) {
  return (
    <Zufallskarte
      aufgabe={aufgabe}
      nummer={lernstand.stand.uebenZaehler}
      merk={lernstand}
      buche={(richtig) => {
        /* ⛔ ZWEIMAL buchen, genau wie die alte App: die eigene
           GEN:-Zeile UND die normale Statistik — aber nie ins
           Fehler-Deck (gewuerfelte Werte kommen nie wieder). */
        lernstand.aendere((s) => verbucheZufall(s, aufgabe, richtig));
        lernstand.buche(aufgabe, richtig, { keinFehlerDeck: true });
      }}
      kannIchSchon={naechste ? () => {
        /* ⚠️ Gezogen wird mit dem Stand dieses Zeichnens (vor dem Ausblenden). Unschaedlich: nach einer
           Zufallsaufgabe kommt nie gleich die naechste (`lastTyp`, kern/ziehen.ts und kern/klausur.ts). */
        lernstand.aendere((s) => ueberspringeZufall(s, aufgabe, Date.now()));
        naechste();
      } : undefined}
    />
  );
}

/** Der Reiterwert des Schwerpunkts Wirtschaft (kein Gebiet: Gebiete heissen A1…B3). */
const WIRTSCHAFT = "wirtschaft";
const TEIL_NAME = { ap1: "Teil 1 (AP1)", ap2: "Teil 2 (AP2)" } as const;

/** WiSo-Befund 07.12.2026: ist die Auswahl leer, WEIL der Pruefungsteil sie ausschliesst, sagt die Karte
    das und bietet den Wechsel auf „Beide“ an – statt „Wähle ein anderes Fach“, das bei B3 + AP1 in die Irre
    fuehrte (die Fragen sind da, nur in Teil 2). */
function TeilHinweis({ reiter, anderer, aktuell, umstellen }: {
  reiter: string; anderer: "ap1" | "ap2"; aktuell: string; umstellen: () => void;
}) {
  const was = reiter === WIRTSCHAFT ? "Der Schwerpunkt Wirtschaft"
    : (Object.entries(GEBIET_KURZ).find(([k]) => k === reiter)?.[1] ?? "Diese Auswahl");
  return (
    <div className="grid justify-items-center gap-3">
      <p>
        {was} gehört zu {TEIL_NAME[anderer]}. Dein Prüfungsteil steht auf {aktuell === "ap2" ? "AP2" : "AP1"}.
      </p>
      <Button size="sm" variant="secondary" onClick={umstellen}>Auf „Beide“ umstellen</Button>
    </div>
  );
}

/** Speicher- und Lesefehler des Lernstands – oberhalb der Reiter. */
export function Warnungen({ lernstand }: { lernstand: StandHaken }) {
  return (
    <>
      {lernstand.speicherFehler && (
        <div className="mx-6 mt-4 rounded-md border border-destructive/50 px-4 py-2.5 text-[0.8125rem] text-destructive">
          Dein Fortschritt kann gerade <b>nicht gespeichert</b> werden (Speicher voll oder
          blockiert). Was du jetzt übst, geht beim Schließen verloren.
        </div>
      )}
      {lernstand.befund === "unlesbar" && (
        <div className="mx-6 mt-4 rounded-md border border-destructive/50 px-4 py-2.5 text-[0.8125rem] text-destructive">
          Der gespeicherte Lernstand war <b>nicht lesbar</b> — es wird mit einem leeren Stand
          weitergearbeitet.
        </div>
      )}
    </>
  );
}

/** Die Reiter der Fachgebiete – sie SIND die Auswahl (gespeichert in `gebiete`).
    Der `Tabs`-Rahmen steht in `Ueben`, damit die Karte das zugehoerige Panel ist (N39 A4). */
function Fachreiter({ bestand, zahlen }: {
  bestand: ReturnType<typeof bestandJeGebiet>;
  zahlen: ReturnType<typeof uebenBestand>;
}) {
  const faecher = GEBIETE.filter((g) => g.teil !== "M09" && bestand[g.id] > 0);
  /* ⚠️ Ein Reiter mit 0 Fragen im Teil bleibt SICHTBAR und waehlbar, nur gedaempft – ausgeblendet waere
     WiSo bei AP1 kommentarlos verschwunden; gewaehlt erklaert die Karte, warum nichts kommt. */
  const gedaempft = (n: number) => n === 0 && "opacity-60";
  return (
    <div className="@container px-6 pt-4">
        {/* ⛔ N25b, gemessen 22.09.: `h-auto` allein genuegt NICHT - die Liste traegt aus shadcn
            die Variante `group-data-horizontal/tabs:h-8`, die tw-merge nicht ersetzt. Die Leiste
            blieb 32 px hoch, waehrend ihre Kinder auf scrollHeight 131 umbrachen und SICHTBAR
            ueber die Karte liefen. Deshalb die Variante unter md ausdruecklich aufheben.
            ⚠️ Nutzer-Entscheid 22.09.: umbrechen (alle 9 Gebiete sichtbar), nicht rollen. */}
        <TabsList className="h-auto w-full gap-0.5 p-1 flex-wrap group-data-horizontal/tabs:h-auto">
          <TabsTrigger value="alle" className="min-w-0 flex-none px-3 text-[0.8125rem]">
            Alles
          </TabsTrigger>

          {faecher.map((g, i) => (
            <Fragment key={g.id}>
            {/* A67 (03.12.2026, gemessen bei 1280 px: Leiste 1176 px, eine Zeile braucht ~1308 px):
                passt nicht alles in eine Zeile, bricht die Leiste an der Teilgrenze A|B um –
                sonst stand „B3 WiSo“ allein in Zeile 2.
                Wirtschaft-Runde 07.12.2026, gemessen im Browser: mit dem Reiter „Wirtschaft (AP1)“ passt EINE Zeile
                erst ab 1472 px Innenbreite (vorher ~1308) – Schwelle 82rem -> 93rem (1488 px). */}
            {i > 0 && faecher[i - 1]!.teil !== g.teil && (
              <div aria-hidden="true" data-teil="reiterumbruch" className="h-0 basis-full @min-[93rem]:hidden" />
            )}
            <TabsTrigger
              value={g.id}
              title={g.name}
              className={cn(
                "min-w-0 flex-1 justify-start gap-2 whitespace-normal px-3 text-[0.8125rem] basis-[9.5rem]",
                i > 0 && faecher[i - 1]!.teil !== g.teil && "@min-[93rem]:ml-3",
                gedaempft(zahlen.gebiete[g.id] ?? 0),
              )}
            >
              <span className="font-mono text-[0.6875rem] tracking-wide text-muted-foreground">{g.id}</span>
              <span className="min-w-0 break-words text-left leading-tight">{GEBIET_KURZ[g.id]}</span>
              <span className="ml-auto font-mono text-[0.6875rem] tabular-nums text-muted-foreground">
                {zahlen.gebiete[g.id] ?? 0}
              </span>
            </TabsTrigger>
            </Fragment>
          ))}
          {/* Wirtschaft-Runde 07.12.2026, gemessen bei 1024 px: VOR A1 schob der Reiter „A5 Leistung“ allein in
              Zeile 2 (A67). Am Ende steht er in der kurzen B-Zeile; der Name sagt, dass er AP1-Stoff ist. */}
          <TabsTrigger value={WIRTSCHAFT} title="Wirtschaft (AP1): Kalkulation, Verträge, Markt, Organisation – quer über A1, A2, A5"
                       className={cn("min-w-0 flex-none gap-2 whitespace-normal px-3 text-[0.8125rem] @min-[93rem]:ml-3", gedaempft(zahlen.wirtschaft))}>
            <span>Wirtschaft (AP1)</span>
            <span className="font-mono text-[0.6875rem] tabular-nums text-muted-foreground">{zahlen.wirtschaft}</span>
          </TabsTrigger>
        </TabsList>
    </div>
  );
}

/** ⚠️ Das Angebot steht UNTER der Karte, nicht darin: die Karteikarte
    weiss nichts von Serien, und sie soll auch nichts davon wissen. */
export function Serienzeile({ ablauf, schritt }: { ablauf: UebenZustand; schritt: (a: UebenAktion) => void }) {
  const { angebot, serie } = ablauf;
  if (angebot) {
    return (
      <div className="pt-3">
        <Button variant="secondary" size="sm"
                onClick={() => schritt({ art: "serieStarten", ids: starteSerie(angebot.ids) })}>
          📚 Mehr zu diesem Thema üben ({angebot.frage.thema})
        </Button>
      </div>
    );
  }
  if (serie.length) {
    return (
      <div className="pt-3 text-[0.8125rem] text-muted-foreground">
        Themen-Serie läuft — noch {serie.length}{" "}
        {serie.length === 1 ? "Frage" : "Fragen"} zu diesem Thema.
      </div>
    );
  }
  return <div />;
}

/** Zurueck, Zaehler und der Weg vorwaerts. */
export function Fussleiste({ ablauf, stand, schritt, naechste }: {
  ablauf: UebenZustand;
  stand: Lernstand;
  schritt: (a: UebenAktion) => void;
  naechste: () => void;
}) {
  const imDeck = Object.keys(stand.fehlerDeck).length;
  return (
    <div className="flex items-center justify-between gap-4 pt-3.5 text-[0.8125rem] text-muted-foreground">
      {/* ⛔⛔ GEFUNDEN AM 17.09.2026 IM RAUCHTEST (N20a): war die ERSTE Karte einer
          Sitzung eine Zufallsaufgabe, gab es noch keine echte Frage im Verlauf –
          „Zurück“ war trotzdem frei, nahm die Aufgabe weg und liess „Wird gezogen …“
          ohne Ausweg stehen. Seit N7 so; kein Test ging diesen Weg. */}
      <Button variant="outline" size="sm" disabled={!kannZurueck(ablauf)}
              onClick={() => schritt({ art: "zurueck" })}>
        ← Zurück
      </Button>
      <div className="flex items-center gap-3">
        <span className="tabular-nums">
          {stand.uebenZaehler} geübt
          {imDeck > 0 && (
            <> · {imDeck} im Fehler-Deck</>
          )}
        </span>
      </div>
      {/* ⛔⛔ HIER GAB ES KEINEN WEG VORWAERTS: der Knopf hing an `live`, und
          bei einer Zufallsaufgabe ist `live` falsch (sie steht nicht im
          Verlauf). Wer eine Zufallsaufgabe vor sich hatte, kam nicht weiter.
          Gefunden am 14.09.2026 vom Einstellungs-Test, der einfach
          weiterklicken wollte.
          ►► Maszgeblich ist, ob man AM ENDE steht — und das ist man bei einer
             Zufallsaufgabe immer. */}
      {amEnde(ablauf) ? (
        <Button size="sm" onClick={naechste}>Nächste Frage →</Button>
      ) : (
        <Button variant="outline" size="sm"
                onClick={() => schritt({ art: "zurAktuellen" })}>
          Zur aktuellen →
        </Button>
      )}
    </div>
  );
}
