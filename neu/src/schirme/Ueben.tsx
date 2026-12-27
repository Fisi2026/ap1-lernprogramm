import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { bucheMitPunkt } from "./bucheMitPunkt";
import { GEBIET_KURZ } from "@/daten/typen";
import type { Frage } from "@/daten/typen";
import type { StandHaken } from "@/huelle/useLernstand";
import { neuerVersuch } from "@/kern/instanz";
import type { Lernstand } from "@/kern/stand";
import { istFehlerKarte } from "@/kern/fehlerdeck";
import { uebenUndAuswahl, leerWegenTeil } from "@/kern/auswahl";
import { zufallsaufgabe, verbucheZufall, ueberspringeZufall, type Zufallsaufgabe } from "@/kern/generator";
import {
  zieheFuerUeben, aktuellerEintrag, hatEtwasEingetragen, istLive, kannZurueck, wartetAufBewertung, wartetAufPruefung, amEnde, type UebenAktion, type UebenZustand,
  type VerlaufEintrag,
} from "@/kern/uebenablauf";
import { serienKandidaten, starteSerie } from "@/kern/serie";
import { aehnlicheAufgabe } from "@/kern/uebungsrunde";
import { nachDemZiehen } from "@/kern/ziehen";
import { Karteikarte } from "./Karteikarte";
import { Zufallskarte } from "./Zufallskarte";
import { einmal } from "./einmal";
import { fokussiere } from "./useFokus";
import { useZiehung, type Ziehlage } from "./useZiehung";

/* Der Karteikasten — und seit dem 14.09.2026 ZIEHT er, statt zu blaettern.

   ⛔ VORHER: `fragen[nummer]` mit Zurueck/Weiter durch das Fach. Das war ein
      Platzhalter und hat mit Lernen nichts zu tun: keine Wiederholung faelliger
      Fragen, keine Gewichtung, kein Deck. Jetzt entscheidet `kern/ziehen.ts`,
      welche Frage kommt — dieselbe Kaskade wie in der alten App.
   ⚠️ Die Auswahl trifft der Einstieg (`Einstieg.tsx`, E1); sie wird im Lernstand gespeichert
      (`gebiete`, `themen`), nicht bloss lokal gehalten. Sonst faellt die Wahl bei jedem
      Neuladen zurueck, und die Ziehung arbeitet auf einer anderen Menge als der,
      die der Lerner sieht.
   ⚠️ Eine Frage aus dem VERLAUF wird nicht noch einmal gebucht — genauso wie in
      der alten App (#52: "Live" ist die neueste, noch unbeantwortete Frage; `istLive`).
   N38 Q2 (30.09.2026): die Teile des Schirms (Serienzeile, Fussleiste) sind
      Unterkomponenten; die Zufallskarte steht in `Zufallskarte.tsx`. */
/* Die Ziehregel des Ueben-Schirms; als Modulfunktion stabil fuer `useZiehung`. */
/* E3 (08.12.2026, PLAN_E3 §4): NUR Üben zieht das Fehler-Deck nach Wissenspunkt (`punktDeck`). Die Gegenstuecke
   pruefen dieselbe Auswahl `uebenUndAuswahl` wie die Karte selbst. */
const zieheImUeben = (lage: Ziehlage) =>
  zieheFuerUeben({ ...lage, punktDeck: true, nachPunkt }, (f) => uebenUndAuswahl(lage.stand, f), () => zufallsaufgabe(lage.stand));

const serieImUeben = (stand: Lernstand, f: Frage) => serienKandidaten(stand, FRAGEN, (id) => frageMitId(id), f);

/** ⛔ Der Lernstand kommt von OBEN (App.tsx). Ein eigener `useLernstand` hier
    waere eine zweite Fassung desselben Standes — Kopf und Schirm liefen
    auseinander, und wer im Kopf "12 heute" liest, saehe hier 13. */
export function Ueben({ lernstand, aendereAuswahl }: { lernstand: StandHaken; aendereAuswahl: () => void }) {
  const { stand } = lernstand;
  /* E1 (07.12.2026): die Auswahl kommt aus dem Einstieg (`Einstieg.tsx`), die Reiterleiste entfaellt.
     ⚠️ Die ganze Auswahl gehoert zum Ausloeser: eine geaenderte Wahl muss neu ziehen. */
  const ausloeser = [stand.uebenAP, stand.gebiete.join(","), stand.themen.join(","), stand.wirtschaftNur].join("|");
  const { ablauf, schritt, zieheNaechste, aufErgebnis } =
    useZiehung(lernstand, zieheImUeben, ausloeser, serieImUeben);

  const aehnlich = useAehnliche(lernstand, ablauf, schritt);

  function beideTeile() {
    schritt({ art: "wechsle" });
    lernstand.aendere((s) => ({ ...s, uebenAP: "beide" }));
  }

  const leerTeil = ablauf.leer ? leerWegenTeil(stand, FRAGEN) : null;
  const leerHinweis = leerTeil ? <TeilHinweis anderer={leerTeil} aktuell={stand.uebenAP} umstellen={beideTeile} /> : undefined;

  return (
    /* ⛔ N25b: Ueben liefert GENAU EIN Grid-Item an `main` (Kopfzeile auto, Karte 1fr). */
    <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-0">
      <div>
        <div className="flex flex-wrap items-center gap-3 px-6 pt-4 text-[0.8125rem] text-muted-foreground">
          <Button type="button" size="sm" variant="outline" onClick={aendereAuswahl}>Auswahl ändern</Button>
          <span data-teil="auswahl">{auswahlText(stand)}</span>
        </div>
      </div>

      <div className="grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto_auto] px-6 pt-3.5 pb-6 text-base">
        <UebenKarte ablauf={ablauf} schritt={schritt} lernstand={lernstand}
                    aufErgebnis={(f, korrekt) => { aufErgebnis(f, korrekt); aehnlich.merke(); }}
                    naechste={zieheNaechste} leerText={leerHinweis} />

        <Unterleiste ablauf={ablauf} stand={stand} schritt={schritt} naechste={zieheNaechste}
                     zusatz={aehnlich.stelle && (
                       <Button variant="secondary" size="sm" onClick={aehnlich.stelle}>Ähnliche Aufgabe</Button>
                     )} />
      </div>
    </div>
  );
}

/** UE2 (22.12.2026): nach der Antwort eine andere Frage zum selben Wissenspunkt anbieten (`aehnlicheAufgabe`).
    `stelle` fehlt, wenn es keine gibt oder eine andere Karte zu sehen ist. */
function useAehnliche(lernstand: StandHaken, ablauf: UebenZustand, schritt: (a: UebenAktion) => void) {
  /* Die Stelle im Verlauf gehört dazu: dieselbe Frage kann später noch einmal kommen. */
  const [angebot, setAngebot] = useState<{ id: string; idx: number; neu: string } | null>(null);
  const passt = angebot !== null && istLive(ablauf) && ablauf.idx === angebot.idx && aktuellerEintrag(ablauf)?.id === angebot.id;
  function merke() {
    const id = aktuellerEintrag(ablauf)?.id;
    const roh = id === undefined ? undefined : frageMitId(id);
    const neu = roh ? aehnlicheAufgabe({
      stand: lernstand.stand, alle: FRAGEN, nachId: frageMitId, heute: Date.now(),
      /* Was in der laufenden Themen-Serie noch kommt, käme sonst zweimal. */
      nachPunkt: (p) => nachPunkt(p).filter((x) => !ablauf.serie.includes(x.id)),
    }, roh) : null;
    setAngebot(neu && id !== undefined ? { id, idx: ablauf.idx, neu } : null);
  }
  function stelle() {
    const f = angebot ? frageMitId(angebot.neu) : undefined;
    if (!f) return;
    /* Gebucht und vermerkt wie ein Zug der Themen-Serie, die ebenfalls „mehr zu diesem Thema“ stellt. */
    lernstand.aendere((s) => nachDemZiehen(s, { id: f.id, herkunft: "serie", deckNeu: false, seen: s.seen }, f));
    schritt({ art: "gezogen", ergebnis: { art: "pool", id: f.id, herkunft: "serie", thema: f.thema }, serieVerbraucht: false, versuch: neuerVersuch() });
  }
  return { merke, stelle: passt ? stelle : undefined };
}

/** Eine Zeile: was gerade gezogen wird (Teil und Auswahl). */
/* Typ-Weitung ohne `as` (as-Ratsche): die Kurznamen nach beliebiger Kennung nachschlagen. */
const KURZ: Readonly<Record<string, string>> = GEBIET_KURZ;

function auswahlText(stand: Lernstand): string {
  const teil = stand.uebenAP === "ap1" ? "AP1" : stand.uebenAP === "ap2" ? "AP2" : "AP1 + AP2";
  const teile = [
    ...stand.gebiete.map((g) => KURZ[g] ?? g),
    ...(stand.wirtschaftNur ? ["Wirtschaft (AP1)"] : []),
    ...stand.themen.map((t) => t.slice(t.indexOf("|") + 1)),
  ];
  return `${teil} · ${teile.length ? teile.join(", ") : "alles im Teil"}`;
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
  const { idx, leer, zufall } = ablauf;
  const eintrag = aktuellerEintrag(ablauf);
  const roh = eintrag ? frageMitId(eintrag.id) : undefined;
  const fokus = useGewechselt(zufall ? zufall.id : eintrag && !leer ? `${idx}:${eintrag.id}` : null);
  if (zufall) {
    return (
      <UebenZufall key={zufall.id + "-" + lernstand.stand.uebenZaehler} aufgabe={zufall} lernstand={lernstand}
                   naechste={naechste} fokus={fokus} vorher={ablauf.zufallEingabe}
                   aufEingabe={(eingabe) => schritt({ art: "zufallGemerkt", eingabe })} />
    );
  }
  if (roh && eintrag && !leer) {
    return (
      <UebenFrage key={`${eintrag.id}-${idx}`} frage={roh} eintrag={eintrag} ablauf={ablauf} schritt={schritt}
                  lernstand={lernstand} aufErgebnis={aufErgebnis} naechste={naechste} fokus={fokus} />
    );
  }
  return (
    <Card className="grid place-items-center px-8 text-center text-sm text-muted-foreground">
      {leer
        ? (leerText ?? "Zu dieser Auswahl gibt es keine Frage. Ändere die Auswahl.")
        : "Wird gezogen …"}
    </Card>
  );
}

/** Der Fragen-Zweig der Karte: eine Pool-Frage, live oder aus dem Verlauf. */
function UebenFrage({ frage, eintrag, ablauf, schritt, lernstand, aufErgebnis, naechste, fokus }:
  Omit<Parameters<typeof UebenKarte>[0], "leerText"> & { frage: Frage; eintrag: VerlaufEintrag; fokus: boolean }) {
  /* ⛔ Nur die NEUESTE Karte ist "live" und wird gebucht. */
  const live = istLive(ablauf);
  return (
    <Karteikarte
      frage={frage}
      nummer={ablauf.idx + 1}
      herkunft={live ? ablauf.herkunft : "verlauf"}
      hinweis={live ? ablauf.hinweis : undefined}
      /* E3 (PLAN_E3 §5): ein Gegenstueck bucht auf seine Deck-Karte (`fuer`). */
      buche={live ? bucheMitPunkt(lernstand.buche, eintrag.fuer) : undefined}
      merk={lernstand}
      abruf={lernstand.stand.abrufAn} sicherheit={lernstand.stand.sicherheitAn}
      /* CR3: auch an der live-Karte – wer zurueckblaettert und wiederkommt, findet seine Eingabe vor. */
      antwortAusVerlauf={eintrag.antwort}
      wahlAusVerlauf={eintrag.wahl}
      aufWahlGemerkt={live ? (wahl) => schritt({ art: "wahlGemerkt", wahl }) : undefined}
      versuch={eintrag.versuch}
      schonGeprueft={eintrag.geprueft}
      aufGeprueft={live ? () => schritt({ art: "geprueft" }) : undefined}
      aufAntwortGemerkt={live
        ? (a) => schritt({ art: "antwortGemerkt", antwort: a })
        : undefined}
      aufErgebnis={live ? aufErgebnis : undefined}
      ueberspringen={live ? naechste : undefined}
      fokus={fokus}
      zaehltNicht={!eintrag.bewertet && hatEtwasEingetragen(eintrag.antwort)}
    />
  );
}

/** EA4-19: Steht hier schon eine andere Karte als die erste? Die erste laesst den Fokus, wo er ist (N46-19: nicht beim Laden). */
function useGewechselt(stelle: string | null): boolean {
  const [lage, setLage] = useState({ stelle, wechsel: false });
  if (stelle !== null && lage.stelle !== stelle) setLage({ stelle, wechsel: lage.stelle !== null });
  return lage.wechsel;
}

/** Der Zufalls-Zweig der Karte: bucht die gewuerfelte Aufgabe bzw. ueberspringt ihre Art. */
function UebenZufall({ aufgabe, lernstand, naechste, fokus, vorher, aufEingabe }: Pick<Parameters<typeof Zufallskarte>[0], "fokus" | "vorher" | "aufEingabe"> & {
  aufgabe: Zufallsaufgabe;
  lernstand: StandHaken;
  naechste: (() => void) | undefined;
}) {
  return (
    <Zufallskarte
      aufgabe={aufgabe}
      fokus={fokus} vorher={vorher} aufEingabe={aufEingabe}
      merk={lernstand}
      buche={(richtig) => {
        /* ⛔ ZWEIMAL buchen, genau wie die alte App: die eigene
           GEN:-Zeile UND die normale Statistik — aber nie ins
           Fehler-Deck (gewuerfelte Werte kommen nie wieder). */
        lernstand.aendere((s) => verbucheZufall(s, aufgabe, richtig));
        lernstand.buche(aufgabe, richtig, { keinFehlerDeck: true });
      }}
      kannIchSchon={naechste ? () => {
        lernstand.aendere((s) => ueberspringeZufall(s, aufgabe, Date.now()));
        naechste();
      } : undefined}
    />
  );
}

const TEIL_NAME = { ap1: "Teil 1 (AP1)", ap2: "Teil 2 (AP2)" } as const;

/** WiSo-Befund 07.12.2026: ist die Auswahl leer, WEIL der Pruefungsteil sie ausschliesst, sagt die Karte
    das und bietet den Wechsel auf „Beide“ an. */
function TeilHinweis({ anderer, aktuell, umstellen }: { anderer: "ap1" | "ap2"; aktuell: string; umstellen: () => void }) {
  return (
    <div className="grid justify-items-center gap-3">
      <p>
        Diese Auswahl gehört zu {TEIL_NAME[anderer]}. Dein Prüfungsteil steht auf {aktuell === "ap2" ? "AP2" : "AP1"}.
      </p>
      <Button size="sm" variant="secondary" onClick={umstellen}>Auf „Beide“ umstellen</Button>
    </div>
  );
}

/** ⚠️ Das Angebot steht UNTER der Karte, nicht darin: die Karteikarte
    weiss nichts von Serien, und sie soll auch nichts davon wissen. */
export function Serienzeile({ ablauf, schritt, zusatz }: {
  ablauf: UebenZustand; schritt: (a: UebenAktion) => void; zusatz?: ReactNode | undefined;
}) {
  const { angebot, serie } = ablauf;
  if (angebot) {
    return (
      <div className="flex flex-wrap gap-2 pt-3">
        <Button variant="secondary" size="sm" className="h-auto min-h-8 shrink whitespace-normal"
                onClick={() => schritt({ art: "serieStarten", ids: starteSerie(angebot.ids) })}>
          📚 Mehr zu diesem Thema üben ({angebot.frage.thema})
        </Button>
        {zusatz}
      </div>
    );
  }
  if (serie.length) {
    return (
      <div className="flex flex-wrap items-center gap-2 pt-3 text-[0.8125rem] text-muted-foreground">
        <span>
          Themen-Serie läuft — noch {serie.length}{" "}
          {serie.length === 1 ? "Frage" : "Fragen"} zu diesem Thema.
        </span>
        {zusatz}
      </div>
    );
  }
  return zusatz ? <div className="pt-3">{zusatz}</div> : <div />;
}

/** Serienzeile und Fussleiste – gemeinsam fuer Ueben und Klausurvorbereitung (jscpd-Ratsche: kein Doppel). */
export function Unterleiste(p: { ablauf: UebenZustand; stand: Lernstand; schritt: (a: UebenAktion) => void; naechste: () => void; zusatz?: ReactNode | undefined }) {
  return (
    <>
      <Serienzeile ablauf={p.ablauf} schritt={p.schritt} zusatz={p.zusatz} />
      <Fussleiste ablauf={p.ablauf} stand={p.stand} schritt={p.schritt} naechste={p.naechste} />
    </>
  );
}

function springeZuTeil(teil: "bewertung" | "antwort") {
  const el = document.querySelector<HTMLElement>(`[data-teil="${teil}"]`);
  el?.scrollIntoView?.({ block: "start" });
  el?.focus({ preventScroll: true });
}

/** FB1: Eine geschriebene Antwort zaehlt erst nach der Bewertung. Wer vorher weiterklickt, wird einmal gefragt – vorher ging sie
    still verloren. Gemerkt ist die Stelle im Verlauf, damit die naechste Karte wieder fragt. */
function useRueckfrage(ablauf: UebenZustand) {
  const [gefragt, setGefragt] = useState("");
  /* EA4-4: ebenso eine eingetragene, aber nicht geprüfte Antwort. */
  const ungeprueft = wartetAufPruefung(ablauf);
  const wartet = ungeprueft || wartetAufBewertung(ablauf);
  const stelle = `${ungeprueft ? "P" : "B"}:${ablauf.zufall?.id ?? `${ablauf.idx}:${aktuellerEintrag(ablauf)?.id ?? ""}`}`;
  const offen = wartet && gefragt === stelle;
  /* Erledigt (geprüft, geleert, weiter): Die Rückfrage darf nicht beim nächsten Tippen von selbst wiederkommen und den Fokus ziehen. */
  if (gefragt !== "" && !offen) setGefragt("");
  return { ungeprueft, wartet, offen, frage: () => setGefragt(stelle), schliesse: () => setGefragt("") };
}

/** Zurueck, Zaehler und der Weg vorwaerts. */
export function Fussleiste({ ablauf, stand, schritt, naechste }: {
  ablauf: UebenZustand;
  stand: Lernstand;
  schritt: (a: UebenAktion) => void;
  naechste: () => void;
}) {
  /* A130 (E096 F2): nur Fehler-Karten zaehlen, Nachpruefungen nicht. */
  const imDeck = Object.values(stand.fehlerDeck).filter((e) => istFehlerKarte(e)).length;
  const { ungeprueft, wartet, offen, frage, schliesse } = useRueckfrage(ablauf);
  if (offen) {
    return (
      <div role="alert" className="flex flex-wrap items-center justify-end gap-2 pt-3.5 text-[0.8125rem]">
        <span className="min-w-0 grow basis-60">Diese Antwort ist noch nicht {ungeprueft ? "geprüft" : "bewertet"} und zählt so nicht.</span>
        {/* EA4-5: Rechts, wo eben „Nächste Frage“ stand, steht der ungefährliche Weg und hat den Fokus. */}
        <Button size="sm" variant="outline" onClick={einmal(() => { schliesse(); naechste(); })}>Trotzdem weiter</Button>
        <Button ref={fokussiere} size="sm" onClick={() => { schliesse(); springeZuTeil(ungeprueft ? "antwort" : "bewertung"); }}>
          {ungeprueft ? "Zur Antwort" : "Zur Bewertung"}
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-3.5 text-[0.8125rem] text-muted-foreground">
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
          {/* EA4-7: Der Zähler steigt beim Ziehen, nicht beim Beantworten – „geübt“ stimmte nicht. */}
          {stand.uebenZaehler} gezogen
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
        <Button size="sm" onClick={einmal(wartet ? frage : naechste)}>Nächste Frage →</Button>
      ) : (
        <Button variant="outline" size="sm"
                onClick={() => schritt({ art: "zurAktuellen" })}>
          Zur aktuellen →
        </Button>
      )}
    </div>
  );
}
