/* ⛔⛔ ANLASS 14.09.2026: Hier standen VIER ERFUNDENE ZAHLEN im Kopf —
   "12/20 heute", "71 % Trefferquote", "8 Fehler-Deck faellig", "412 Tage bis
   AP1". Sie sahen gut aus und waren Fuellung aus dem Entwurf. Dieselbe Sorte
   Fehler wie die drei erfundenen Faecher vom 11.09., nur an der sichtbarsten
   Stelle des Programms.
   ►► Jede Zahl kommt jetzt aus dem Lernstand (`kern/kennzahlen.ts`). Was sich
      nicht messen laesst — ohne Pruefungstermin gibt es keine Tage, ohne
      beantwortete Frage keine Trefferquote — wird WEGGELASSEN, nicht genullt.

   ⚠️ Der Lernstand liegt deshalb jetzt HIER und wird hinuntergereicht. Ein
      zweiter `useLernstand` im Kopf waere eine zweite Fassung desselben Standes,
      und die beiden liefen auseinander. */
import { Suspense, useCallback, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { Schiene } from "@/huelle/Schiene";
import { UntereLeiste } from "@/huelle/UntereLeiste";
import { useSchmal } from "@/huelle/useSchmal";
import { useTageswechsel } from "@/huelle/useTageswechsel";
import { lies, type Bereich, type Route } from "@/kern/route";
import { Einstieg } from "@/schirme/Einstieg";
import { merkeAuswahlZeit, weiterUeben } from "@/kern/einstieg";
import { Einzelfrage } from "@/schirme/Einzelfrage";
import { Kopf } from "@/huelle/Kopf";
import { Speicherwarnung } from "@/huelle/Speicherwarnung";
import { Ueben } from "@/schirme/Ueben";
import { Statistikbereich } from "@/schirme/Statistikbereich";
import { Markiert } from "@/schirme/Markiert";
import { browserAblage, netz, schlange, sendeAusstehende } from "@/kern/meldeversand";
import { Tagesserie } from "@/schirme/Tagesserie";
/* N38 P3: diese erst beim Betreten (`huelle/faulschirme.ts`). */
import { Einstellungen, Meldungsliste, Spickzettel, RechenGenerator, Glossar, Gantt, Netzplan, Simulation, Kurs, Kurzseiten, Fehlerdeck, Suche, Fallaufgaben } from "@/huelle/faulschirme";
import { Klausurvorbereitung } from "@/schirme/Klausurvorbereitung";
import type { SerienLauf } from "@/schirme/serienlauf";
import { useLernstand } from "@/huelle/useLernstand";
import { Zuschauer } from "@/huelle/Zuschauer";
import { Updatehinweis } from "@/huelle/Updatehinweis";
import { Umstellungshinweis } from "@/huelle/Umstellungshinweis";
import { Bereichsgrenze } from "@/huelle/Bereichsgrenze";
import { PoolWartet, SchirmLaedt } from "@/huelle/Ladehuelle";
import { usePoolNachschub, usePoolStatus } from "@/huelle/usePool";
import { useRoute } from "@/huelle/useRoute";
import { useSerienLauf } from "@/huelle/useSerienLauf";
import { frageMitId, nochmalPool } from "@/daten/laden";
import { kennzahlen } from "@/kern/kennzahlen";
import type { Messwert } from "@/huelle/Kopf";

const TITEL: Partial<Record<Bereich, { titel: string; untertitel: string }>> = {
  start: { titel: "Start", untertitel: "Was willst du heute lernen?" },
  frage: { titel: "Einzelne Frage", untertitel: "Zum Nachschlagen — zählt nicht für die Statistik" },
  ueben: { titel: "Üben", untertitel: "Karteikasten — die App wählt die nächste Frage aus" },
  serie: { titel: "Tagesserie", untertitel: "Fünf Fragen aus einem Gebiet" },
  stat: { titel: "Statistik", untertitel: "Bereitschaft je Prüfungsgebiet" },
  einst: { titel: "Einstellungen", untertitel: "Prüfung, Üben, Anzeige und Hilfe" },
  fd: { titel: "Fehler-Deck", untertitel: "Was ansteht — hier nach Thema üben oder nebenbei im Karteikasten" },
  markiert: { titel: "Markierte Fragen", untertitel: "Per ★ gemerkt — gezielt wiederholen" },
  faelle: { titel: "Fallaufgaben", untertitel: "Eine Ausgangslage, mehrere Teile, sofort erklärt" },
  meldungen: { titel: "Meldungen aller Lerner", untertitel: "Geschützt — nur mit Schlüssel" },
  suche: { titel: "Suche", untertitel: "Glossar, Kurs, Kurzseiten, Spickzettel und Fragen auf einmal" },
  spickzettel: { titel: "Spickzettel", untertitel: "Die wichtigsten Fakten, Formeln und Merksätze" },
  kurz: { titel: "Kurzseiten", untertitel: "Das Wichtigste je Modul, Formelsammlung und Prüfungstag" },
  kurs: { titel: "Kurs", untertitel: "Der Lehrtext zu den acht Modulen" },
  gen: { titel: "Rechen-Generator", untertitel: "Aufgabenart wählen — Werte frisch gewürfelt" },
  glossar: { titel: "Glossar", untertitel: "Begriffslexikon und Abkürzungen" },
  gantt: { titel: "Gantt-Training", untertitel: "Balkenplan ausfüllen — früheste Termine" },
  netzplan: { titel: "Netzplan-Training", untertitel: "FAZ, FEZ, SAZ, SEZ und Gesamtpuffer" },
  sim: { titel: "Prüfungssimulation", untertitel: "Vier Aufgaben, 100 Punkte, auf Zeit" },
  unterricht: { titel: "Klausurvorbereitung", untertitel: "Nächste Klausur — Fragen aus der Sammlung, nach Themen" },
};

/** Was ein Schirm von der Huelle bekommt. */
interface SchirmKontext {
  lernstand: ReturnType<typeof useLernstand>;
  poolDa: boolean;
  route: Route;
  geheZu: (b: Bereich, frageId?: string | null, ziel?: string) => void;
  serienLauf: SerienLauf | null;
  setSerienLauf: Dispatch<SetStateAction<SerienLauf | null>>;
  /** E1: ob Üben schon läuft (sonst zeigt `ueben` den Einstieg) und der Weg vom Einstieg ins Üben. */
  uebenLaeuft: boolean;
  starteUeben: () => void;
  zumEinstieg: () => void;
}

/* Audit 26.09.2026 (AUD-C7): EINE Tabelle statt einer Kette aus 17 Bedingungen. `Record<Bereich, …>`
   zwingt den Typpruefer, JEDEN Bereich aus `kern/route.ts` zu nennen – ein neuer Bereich ohne Schirm
   ist ein Typfehler, kein stiller „noch nicht gebaut"-Kasten mehr. */
const SCHIRME: Record<Bereich, (k: SchirmKontext) => ReactNode> = {
  /* E1 (Nutzer-Entscheid 07.12.2026): die Startseite IST der Einstieg; „Üben“ zeigt ihn, bis „Start“ gedrückt ist. */
  start: ({ lernstand, starteUeben, geheZu }) => <Einstieg lernstand={lernstand} starte={starteUeben} zurSimulation={() => geheZu("sim")} zuFaellen={() => geheZu("faelle")} />,
  faelle: ({ lernstand, route, geheZu }) => (
    <Fallaufgaben key={route.ziel ?? ""} lernstand={lernstand} ziel={route.ziel ?? null} zurListe={() => geheZu("faelle")} />
  ),
  frage: ({ lernstand, route, geheZu }) => (
    <Einzelfrage key={route.frageId ?? ""} id={route.frageId} lernstand={lernstand} geheZu={geheZu} />
  ),
  ueben: ({ lernstand, uebenLaeuft, starteUeben, zumEinstieg, geheZu }) => uebenLaeuft
    ? <Ueben lernstand={lernstand} aendereAuswahl={zumEinstieg} />
    : <Einstieg lernstand={lernstand} starte={starteUeben} zurSimulation={() => geheZu("sim")} zuFaellen={() => geheZu("faelle")} />,
  stat: (k) => <Statistikbereich {...k} />,
  einst: ({ lernstand, geheZu }) => <Einstellungen lernstand={lernstand} oeffneMeldungen={() => geheZu("meldungen")} />,
  fd: ({ lernstand, geheZu }) => <Fehlerdeck lernstand={lernstand} oeffneFrage={(id) => geheZu("frage", id)} />,
  meldungen: ({ geheZu }) => <Meldungsliste oeffneFrage={(id) => geheZu("frage", id)} />,
  markiert: ({ lernstand, geheZu }) => <Markiert lernstand={lernstand} oeffneFrage={(id) => geheZu("frage", id)} />,
  spickzettel: ({ route }) => <Spickzettel key={route.ziel ?? ""} ziel={route.ziel ?? null} />,
  suche: ({ lernstand, geheZu }) => <Suche lernstand={lernstand} geheZu={geheZu} />,
  kurz: ({ route, geheZu }) => <Kurzseiten ziel={route.ziel ?? null} geheZu={geheZu} />,
  kurs: ({ route, geheZu }) => <Kurs ziel={route.ziel ?? null} geheZu={geheZu} />,
  gen: ({ lernstand, geheZu }) => <RechenGenerator lernstand={lernstand} zurAuswahl={() => geheZu("start")} zuEinstellungen={() => geheZu("einst")} />,
  glossar: ({ lernstand }) => <Glossar lernstand={lernstand} />,
  gantt: ({ lernstand }) => <Gantt lernstand={lernstand} />,
  netzplan: ({ lernstand }) => <Netzplan lernstand={lernstand} />,
  /* Der Lauf wird beim Betreten gezogen (`wechsle`) – ohne Lauf gibt es nichts zu zeigen. */
  serie: ({ lernstand, serienLauf, setSerienLauf, geheZu }) => serienLauf ? (
    <Tagesserie lernstand={lernstand} lauf={serienLauf} setzeLauf={setSerienLauf} zumUeben={() => geheZu("ueben")} />
  ) : null,
  sim: ({ lernstand, geheZu }) => <Simulation lernstand={lernstand} geheZu={geheZu} />,
  unterricht: ({ lernstand }) => <Klausurvorbereitung lernstand={lernstand} />,
};

/* N38 P1 (E63): diese Bereiche lesen den Pool NICHT (gemessen: kein Import von `daten/laden` im
   Schirm) und zeichnen deshalb sofort. Die Startseite ist seit E1 (07.12.2026) der Einstieg;
   er zaehlt Fragen und wartet deshalb wie Ueben auf den Pool. ⛔ Wer einem dieser Schirme den Pool gibt, nimmt ihn hier heraus –
   `app.pool.jsdom.test.tsx` prueft die Liste gegen die Importe. */
export const OHNE_POOL: ReadonlySet<Bereich> = new Set<Bereich>(["stat", "gen", "gantt", "netzplan", "spickzettel", "kurz", "kurs"]);

/* N20b: liegengebliebene Meldungen beim Start und bei wiederhergestellter
   Verbindung nachschicken. ⚠️ Fehler bleiben still – die Meldung wartet weiter. */
function useMeldeNachschub() {
  /* EP1-14: Danach neu zeichnen – die offene Karte zeigte sonst weiter „wartet auf Verbindung“. */
  const [, zeichneNeu] = useState(0);
  useEffect(() => {
    const nach = () => {
      if (schlange(browserAblage()).length === 0) return;
      void sendeAusstehende(browserAblage(), netz, __APP_VERSION__).catch(() => 0).finally(() => zeichneNeu((n) => n + 1));
    };
    nach();
    window.addEventListener("online", nach);
    return () => window.removeEventListener("online", nach);
  }, []);
}

/* N46-18 (WCAG 2.4.2): der Tab-Titel nennt den Bereich.
   N46-19 (WCAG 2.4.3): beim Bereichswechsel geht der Fokus auf die h1 – nicht beim ersten Laden. */
function useTitelUndFokus(bereich: string, titel: string, ohneFokus: boolean) {
  const titelRef = useRef<HTMLHeadingElement>(null);
  const vorher = useRef({ bereich, ohneFokus });
  useEffect(() => { document.title = `${titel} – AP1-Lernprogramm`; }, [titel]);
  useEffect(() => {
    const alt = vorher.current;
    vorher.current = { bereich, ohneFokus };
    /* A67, SN1, N2: `faelle`, `kurs`, `kurz` und `spickzettel` mit Ziel fokussieren den Abschnitt selbst.
       KE1: Fällt das Ziel weg („Alle Module“), verschwindet der gedrückte Knopf – dann auch auf die h1. */
    if (!ohneFokus && (alt.bereich !== bereich || alt.ohneFokus)) titelRef.current?.focus();
  }, [bereich, ohneFokus]);
  return titelRef;
}

/* Nur, was gemessen ist. `null` heisst: es gibt die Zahl noch nicht. */
function messwerteAus(k: ReturnType<typeof kennzahlen>): Messwert[] {
  return [
    { wert: `${k.heute}/${k.tagesziel}`, bezeichnung: "heute" },
    ...(k.quote === null
      ? []
      : [{ wert: `${k.quote} %`, bezeichnung: `Trefferquote (${k.beantwortet})` }]),
    ...(k.tageBisPruefung === null || k.tageBisPruefung < 0   // EA4-8: „-4 Tage bis zur Prüfung“ nach dem Termin
      ? []
      : [{ wert: String(k.tageBisPruefung), bezeichnung: "Tage bis zur Prüfung" }]),
  ];
}

/* E1: „Üben“ (Leiste, Kachel, Adresse) öffnet den Einstieg; erst „Start“ lässt Üben laufen.
   ⚠️ Neu geladen auf `#ueben`: innerhalb von 2 h nach dem letzten „Start“ geht es mit der gespeicherten
   Auswahl weiter, danach kommt der Einstieg (Nutzer-Entscheid 07.12.2026, `kern/einstieg.ts` `weiterUeben`).
   Jeder Weg HIN zu Üben (Leiste, Kachel) zeigt den Einstieg. */
function useUebenLauf(
  route: Route,
  lernstand: ReturnType<typeof useLernstand>,
  geheZuRoute: (b: Bereich, frageId?: string | null, ziel?: string) => void,
) {
  const [uebenLaeuft, setUebenLaeuft] = useState(() => route.bereich === "ueben" && weiterUeben(lernstand.stand.auswahlZeit, Date.now()));
  const geheZu = useCallback((b: Bereich, frageId: string | null = null, ziel?: string) => {
    if (b === "ueben" || b === "start") setUebenLaeuft(false);
    geheZuRoute(b, frageId, ziel);
  }, [geheZuRoute]);
  const { aendere } = lernstand;
  const starteUeben = useCallback(() => { aendere((s) => merkeAuswahlZeit(s, Date.now())); setUebenLaeuft(true); geheZuRoute("ueben"); }, [aendere, geheZuRoute]);
  const zumEinstieg = useCallback(() => setUebenLaeuft(false), []);
  return { uebenLaeuft, geheZu, starteUeben, zumEinstieg };
}

/* EA4-1: Reicht die Hoehe nicht (`niedrig`, index.css), rollt `main` als Ganzes und jeder Schirm bekommt seine volle Hoehe. */
const RAHMEN = {
  schmal: "grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] overflow-hidden",
  breit: "grid h-dvh grid-cols-[3.5rem_minmax(0,1fr)] overflow-hidden",
};
const BEHAELTER = "[container:app/size]";
const HAUPT = "grid min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] niedrig:grid-rows-[auto_minmax(min-content,1fr)] niedrig:overflow-y-auto";

/** EA4-20: Mit der Schiene stehen 16 Knoepfe vor dem Inhalt. Ein Knopf statt eines Links: die Adresse (`#…`) waehlt den Bereich. */
function Sprungknopf({ springe }: { springe: () => void }) {
  return (
    <Button type="button" onClick={springe}
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:h-8 focus:px-2.5">
      Zum Inhalt springen
    </Button>
  );
}

/** Was ueber allen Bereichen liegen kann. */
function Hinweise({ lernstand }: { lernstand: ReturnType<typeof useLernstand> }) {
  return (
    <>
      <Zuschauer lernstand={lernstand} />
      {/* N33: nie waehrend einer Simulation oder Tagesserie dieses Tabs. */}
      <Updatehinweis lauf={lernstand.lauf} />
      {/* A130 F3: einmalig, wenn die Wanderung auf Fassung 4 etwas umgestellt hat. */}
      <Umstellungshinweis saetze={lernstand.umgestellt} lauf={lernstand.lauf} />
    </>
  );
}

export default function App() {
  const lernstand = useLernstand();
  const pool = usePoolStatus();
  const poolDa = pool === "da";
  /* N22: die Adresse ist die Quelle (`#ueben`, `#frage=M03-907`, ohne Hash die
     Startseite) — Format der alten App, Regeln in `kern/route.ts`. */
  const [route, setRoute] = useState<Route>(() => lies(window.location.hash));
  const bereich = route.bereich;
  const { serienLauf, setSerienLauf, zieheBeimBetreten } = useSerienLauf(bereich, lernstand, poolDa);
  const geheZuRoute = useRoute(setRoute, zieheBeimBetreten);
  const { uebenLaeuft, geheZu, starteUeben, zumEinstieg } = useUebenLauf(route, lernstand, geheZuRoute);

  useMeldeNachschub();
  usePoolNachschub();
  useTageswechsel();
  /* Teilfilter-Audit 07.12.2026: die faellige Zahl im Kopf zaehlt, was Ueben ziehen kann – erst mit Pool. */
  const k = kennzahlen(lernstand.stand, undefined, poolDa ? frageMitId : null);

  const kopf = TITEL[bereich] ?? { titel: bereich, untertitel: "" };
  /* EA4-19: „Start“ und „Auswahl ändern“ bleiben im Bereich Üben, der gedrückte Knopf ist danach weg. */
  const titelRef = useTitelUndFokus(bereich === "ueben" && uebenLaeuft ? "ueben-laeuft" : bereich, kopf.titel, !!route.ziel);
  /* A68: unter 768 px die untere Leiste statt der Schiene (Nutzer-Entscheid 18.12.2026). */
  const schmal = useSchmal();

  return (
    <TooltipProvider delayDuration={300}>
      {/* N31/E27: ein Zuschauer-Tab zeigt nur an - alles darunter ist dann `inert`. */}
      <div className={cn(BEHAELTER, schmal ? RAHMEN.schmal : RAHMEN.breit)}
           inert={lernstand.rolle === "zuschauer"}>
        {!schmal && <Sprungknopf springe={() => titelRef.current?.focus()} />}
        {!schmal && <Schiene aktiv={bereich} aufBereich={geheZu} />}
        <main className={HAUPT}>
          {/* ⛔ N25b: Kopf und Warnung sind EIN Grid-Item – ein drittes Kind in `main` fiele in eine implizite Zeile. */}
          <div className="min-w-0">
            <Kopf
              titelRef={titelRef}
              titel={kopf.titel}
              untertitel={kopf.untertitel}
              {...(k.faellig !== null ? { faelligeKarten: k.faellig } : {})}
              messwerte={messwerteAus(k)}
            />
            <Speicherwarnung lernstand={lernstand} />
          </div>
          {/* N32/E29: wirft ein Schirm, faellt nur dieser Bereich (key: frische Grenze je Bereich). */}
          <Bereichsgrenze key={bereich} bereich={bereich} zurStart={() => geheZu("start")} laeuft={lernstand.lauf !== null}>
          <Suspense fallback={<SchirmLaedt />}>
          {poolDa || OHNE_POOL.has(bereich)
            ? SCHIRME[bereich]({ lernstand, poolDa, route, geheZu, serienLauf, setSerienLauf, uebenLaeuft, starteUeben, zumEinstieg })
            : <PoolWartet status={pool === "fehler" ? "fehler" : "laedt"} nochmal={nochmalPool} />}
          </Suspense>
          </Bereichsgrenze>
        </main>
        {schmal && <UntereLeiste aktiv={bereich} aufBereich={geheZu} />}
      </div>
      <Hinweise lernstand={lernstand} />
    </TooltipProvider>
  );
}
