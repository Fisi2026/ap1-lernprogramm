/* E1 „Geführter Einstieg“ (Nutzer-Entscheide 07.12.2026, docs/plaene/PLAN_UEBEN_EINSTIEG.md):
   die neue Startseite und der Klick auf „Üben“. Schritt 1 Prüfungsteil, Schritt 2 Gebiete und/oder Themen
   (Mehrfachwahl, Suchfeld), dann „Start“. ⛔ Gerechnet wird in `kern/einstieg.ts` und `kern/auswahl.ts`;
   hier wird nur gezeichnet. Der Entwurf lebt lokal und geht erst mit „Start“ in den Stand. */
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";
import { cn } from "cn";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { GEBIETE } from "@/daten/typen";
import type { StandHaken } from "@/huelle/useLernstand";
import { useSchmal } from "@/huelle/useSchmal";
import { useTageswechsel } from "@/huelle/useTageswechsel";
import { uebenBestand, uebenUndAuswahl } from "@/kern/auswahl";
import { istGekonnt } from "@/kern/gekonnt";
import { alsNaechstes, naechstesTeile } from "@/kern/startseite";
import {
  auswahlAus, auswahlInStand, auswahlKurz, auswahlLeer, gebieteImTeil, themenJeGebiet, umschalten, vorschlaege,
  type Auswahl, type Vorschlag,
} from "@/kern/einstieg";
import type { Teil } from "@/kern/wichtigkeit";
import { baueKurzuebung, type RundenKarte } from "@/kern/uebungsrunde";
import { Lernplan } from "./Lernplan";
import { Rundenlauf } from "./Rundenlauf";

const TEILE: Array<{ wert: Teil; name: string }> = [
  { wert: "ap1", name: "AP1" }, { wert: "ap2", name: "AP2" }, { wert: "beide", name: "Beide" },
];

const WAHL = "h-auto min-h-9 justify-start gap-2 whitespace-normal text-left";

function Zahl({ n }: { n: number }) {
  return <span className="ml-auto font-mono text-[0.6875rem] tabular-nums text-muted-foreground">{n}</span>;
}

/* Rohe-Elemente-Wächter und oxlint (prefer-tag-over-role): Gruppen als `fieldset` ohne Rahmen. */
const GRUPPE = "m-0 min-w-0 border-0 p-0";

type Setze = (a: Auswahl) => void;
type ZahlFn = (art: Vorschlag["art"], key: string) => number;
type Bestand = ReturnType<typeof uebenBestand>;

type Runde = { art: "kurz" | "plan"; karten: RundenKarte[] };

/** Zeitpunkt des letzten Betretens oder Rundenendes (Date.now() im Rendern ist unrein – oxlint react/purity). */
function usePlanZeit(jetzt: () => number) {
  const [planZeit, setPlanZeit] = useState(jetzt);
  /* EP1-21: Auch ohne Verlassen des Tabs – nach Mitternacht zeigte der Kopf den neuen Tag, die Karten den alten. */
  const tag = useTageswechsel();
  const [planTag, setPlanTag] = useState(tag);
  if (planTag !== tag) { setPlanTag(tag); setPlanZeit(jetzt()); }
  /* Die App bleibt am Handy ueber Nacht offen: beim Zurueckkommen gilt der neue Tag. */
  useEffect(() => {
    const neu = () => { if (document.visibilityState === "visible") setPlanZeit(jetzt()); };
    document.addEventListener("visibilitychange", neu);
    return () => document.removeEventListener("visibilitychange", neu);
  }, [jetzt]);
  return [planZeit, setPlanZeit] as const;
}

export function Einstieg({ lernstand, starte, zurSimulation, zuFaellen, jetzt = Date.now }: {
  lernstand: StandHaken; starte: () => void; zurSimulation: () => void; zuFaellen?: () => void; jetzt?: () => number;
}) {
  const { stand, aendere } = lernstand;
  const [a, setA] = useState<Auswahl>(() => auswahlAus(stand));
  const [runde, setRunde] = useState<Runde | null>(null);
  const [planZeit, setPlanZeit] = usePlanZeit(jetzt);
  const gekonnt = stand.gekonnt;
  const bestand = useMemo(() => uebenBestand({ uebenAP: a.teil, gekonnt }, FRAGEN), [a.teil, gekonnt]);
  const zahl: ZahlFn = (art, key) =>
    art === "gebiet" ? bestand.gebiete[key] ?? 0 : art === "thema" ? bestand.themen[key] ?? 0 : bestand.wirtschaft;
  /* Die Zahl der Auswahl: genau, was Üben ziehen kann (Teil ∧ Auswahl, ohne „Kann ich schon“). */
  const imStand = { uebenAP: a.teil, gebiete: a.gebiete, themen: a.themen, wirtschaftNur: a.wirtschaft };
  const summe = FRAGEN.filter((f) => uebenUndAuswahl(imStand, f) && !istGekonnt(stand, f.id)).length;

  function los(neu: Auswahl) {
    aendere((s) => auswahlInStand(s, neu));
    starte();
  }

  const naechstes = useMemo(
    () => alsNaechstes({ ...stand, uebenAP: a.teil }, FRAGEN, planZeit), [stand, a.teil, planZeit]);

  if (runde) {
    const name = runde.art === "kurz" ? "Kurzübung" : "Lernplan";
    return <Rundenlauf lernstand={lernstand} karten={runde.karten} name={`${name}: Frage`} weiterText="Nächste Frage" merkeGezeigt
                       beenden={() => { setPlanZeit(jetzt()); setRunde(null); }}
                       fertigText={(r, n) => `${runde.art === "kurz" ? "Kurzübung" : "Schritt"} fertig – ${r} von ${n} richtig.`} />;
  }

  return (
    <div className="grid min-h-0 auto-rows-max gap-5 overflow-auto p-6 pb-28" data-teil="einstieg">
      <Naechstes n={naechstes} a={a} los={los} />
      <Kurzuebung moeglich={bestand.gesamt > 0} los={() => setRunde({ art: "kurz", karten: baueKurzuebung({
        stand: { ...stand, uebenAP: a.teil }, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: jetzt(),
      }).karten })} />
      <Lernplan stand={stand} nurAp2={a.teil === "ap2"} jetzt={planZeit} zurSimulation={zurSimulation}
                starte={(karten) => setRunde({ art: "plan", karten })} />
      {zuFaellen && a.teil !== "ap2" && <Fallhinweis los={zuFaellen} />}
      <Teilwahl a={a} setA={setA} />

      <Card className="gap-4 p-5">
        <h2 className="text-[0.9375rem] font-semibold">2. Was willst du heute lernen?</h2>
        <Filter a={a} setA={setA} zahl={zahl} bestand={bestand} summe={summe} />
      </Card>

      <Startleiste a={a} summe={summe} gesamt={bestand.gesamt} los={los} />
    </div>
  );
}

function Teilwahl({ a, setA }: { a: Auswahl; setA: Setze }) {
  return (
    <Card className="gap-3 p-5">
      <h2 className="text-[0.9375rem] font-semibold">1. Welcher Prüfungsteil?</h2>
      <fieldset aria-label="Prüfungsteil" className={cn(GRUPPE, "flex flex-wrap gap-2")}>
        {TEILE.map((t) => (
          <Button key={t.wert} type="button" size="sm" aria-pressed={a.teil === t.wert}
                  variant={a.teil === t.wert ? "default" : "outline"}
                  onClick={() => setA({ ...a, teil: t.wert })}>{t.name}</Button>
        ))}
      </fieldset>
    </Card>
  );
}

/** A68 (Nutzer-Entscheid 18.12.2026): am Handy (unter 768 px) ist der Filter zu, eine Zeile sagt, was gewählt ist.
    Gemessen vorher bei 390 px und „Beide": die Karte 963 px hoch, sichtbar 677 px. Am PC bleibt er offen wie bisher. */
function Filter({ a, setA, zahl, bestand, summe }: { a: Auswahl; setA: Setze; zahl: ZahlFn; bestand: Bestand; summe: number }) {
  const schmal = useSchmal();
  const [offen, setOffen] = useState(false);
  const inhalt = (
    <>
      <p className="text-[0.8125rem] text-muted-foreground">
        Gebiete und/oder Themen wählen – mehrere gehen. Die Zahl sagt, wie viele Fragen im gewählten Teil kommen können.
      </p>
      <Suche a={a} setA={setA} zahl={zahl} />
      <GebietWahl a={a} setA={setA} bestand={bestand} />
      <ThemenWahl a={a} setA={setA} bestand={bestand} />
    </>
  );
  if (!schmal) return inhalt;
  return (
    <Collapsible open={offen} onOpenChange={setOffen} className="group/filter grid gap-4">
      <CollapsibleTrigger data-teil="filter-schalter"
        className="flex w-full cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-left text-[0.8125rem] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
        <span className="min-w-0 flex-1">
          <span className="text-muted-foreground">Gewählt: </span>{auswahlKurz(a)}
          <span className="text-muted-foreground"> · {summe} {summe === 1 ? "Frage" : "Fragen"}</span>
        </span>
        <span className="shrink-0 text-muted-foreground">{offen ? "zuklappen" : "ändern"}</span>
        <ChevronRight className="size-3.5 shrink-0 transition-transform group-data-[state=open]/filter:rotate-90" aria-hidden />
      </CollapsibleTrigger>
      <CollapsibleContent className="grid gap-4">{inhalt}</CollapsibleContent>
    </Collapsible>
  );
}

/** „Als Nächstes“ (A130 LS V3): eine Zeile, ein Knopf – das Gebiet, das jetzt dran ist. */
function Naechstes({ n, a, los }: { n: ReturnType<typeof alsNaechstes>; a: Auswahl; los: (a: Auswahl) => void }) {
  const teile = naechstesTeile(n);
  if (teile.length === 0 && !n.gebiet) return null;
  return (
    <Card className="flex-row flex-wrap items-center gap-3 p-4" data-teil="naechstes">
      <p className="min-w-0 flex-1 basis-64 text-[0.875rem]"><strong>Als Nächstes:</strong> {teile.join(" · ")}</p>
      {n.gebiet && (
        <Button type="button" size="sm" data-teil="naechstes-los"
                onClick={() => los({ ...a, gebiete: [n.gebiet!.code], themen: [], wirtschaft: false })}>
          Jetzt üben: {n.gebiet.code}
        </Button>
      )}
    </Card>
  );
}

/** UE2 (22.12.2026): fünf Minuten nach den Richtzeiten je Fragetyp, quer durch den gewählten Prüfungsteil. */
function Kurzuebung({ moeglich, los }: { moeglich: boolean; los: () => void }) {
  return (
    <Card className="flex-row flex-wrap items-center gap-3 p-4" data-teil="kurzuebung">
      <p className="min-w-0 flex-1 basis-64 text-[0.875rem]"><strong>Wenig Zeit?</strong> Ein paar kurze Fragen quer durch den Prüfungsteil.</p>
      <Button type="button" size="sm" variant="outline" disabled={!moeglich} onClick={los}>Kurzübung (5 Minuten)</Button>
    </Card>
  );
}

/** U1: Fallaufgaben gab es vorher nur in der Prüfungssimulation. Nur AP1, darum fehlt die Zeile bei AP2. */
function Fallhinweis({ los }: { los: () => void }) {
  return (
    <Card className="flex-row flex-wrap items-center gap-3 p-4" data-teil="faelle">
      <p className="min-w-0 flex-1 basis-64 text-[0.875rem]"><strong>Wie in der Prüfung:</strong> Eine Ausgangslage, mehrere Teile dazu.</p>
      <Button type="button" size="sm" variant="outline" onClick={los}>Fallaufgabe üben</Button>
    </Card>
  );
}

/** Suchfeld mit Vorschlägen aus Gebieten und Themen des Teils (`kern/einstieg.ts` `vorschlaege`). */
function Suche({ a, setA, zahl }: { a: Auswahl; setA: Setze; zahl: ZahlFn }) {
  const [suche, setSuche] = useState("");
  const treffer = vorschlaege(suche, a.teil, zahl);
  return (
    <div className="relative max-w-xl">
      <Input type="search" aria-label="Gebiet oder Thema suchen" placeholder="Gebiet oder Thema suchen …"
             value={suche} onChange={(e) => setSuche(e.target.value)} />
      {treffer.length > 0 && (
        <ul aria-label="Vorschläge" className="mt-1 flex flex-col rounded-md border bg-popover p-1 shadow-sm">
          {treffer.map((v) => (
            <li key={v.art + v.key}>
              <Button type="button" variant="ghost" size="sm" className={cn(WAHL, "w-full")}
                      onClick={() => { setA(umschalten(a, v.art, v.key)); setSuche(""); }}>
                <span>{v.name}</span>
                <span className="text-[0.6875rem] text-muted-foreground">{v.zusatz}</span>
                <Zahl n={zahl(v.art, v.key)} />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GebietWahl({ a, setA, bestand }: { a: Auswahl; setA: Setze; bestand: Bestand }) {
  return (
    <fieldset aria-label="Gebiete" className={cn(GRUPPE, "grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-2")}>
      {gebieteImTeil(a.teil).map((g) => {
        const an = a.gebiete.includes(g.id);
        return (
          <Button key={g.id} type="button" size="sm" aria-pressed={an} variant={an ? "default" : "outline"}
                  className={WAHL} onClick={() => setA(umschalten(a, "gebiet", g.id))} data-gebiet={g.id}>
            <span className="font-mono text-[0.6875rem]">{g.id}</span>
            <span>{g.name}</span>
            <Zahl n={bestand.gebiete[g.id] ?? 0} />
          </Button>
        );
      })}
      {a.teil !== "ap2" && (
        <Button type="button" size="sm" aria-pressed={a.wirtschaft} variant={a.wirtschaft ? "default" : "outline"}
                className={WAHL} onClick={() => setA(umschalten(a, "wirtschaft", "wirtschaft"))} data-gebiet="wirtschaft"
                title="Kalkulation, Verträge, Markt, Organisation – quer über A1, A2, A5">
          <span>Wirtschaft (AP1)</span>
          <Zahl n={bestand.wirtschaft} />
        </Button>
      )}
    </fieldset>
  );
}

/** Je Gebiet ein aufklappbarer Block mit seinen Themen; gewählte Themen stehen darunter als Chips. Dort stehen auch gewählte
    Gebiete, die der Teil oben nicht anbietet (CR3): sie begrenzen die Ziehung weiter und müssen abwählbar bleiben. */
function ThemenWahl({ a, setA, bestand }: { a: Auswahl; setA: Setze; bestand: Bestand }) {
  const themen = useMemo(() => themenJeGebiet(), []);
  const themaName = (key: string) => key.slice(key.indexOf("|") + 1);
  const angeboten = new Set<string>(gebieteImTeil(a.teil).map((g) => g.id));
  const chips: Array<{ art: Vorschlag["art"]; key: string; name: string }> = [
    ...a.gebiete.filter((id) => !angeboten.has(id))
      .map((id) => ({ art: "gebiet" as const, key: id, name: `${id} ${GEBIETE.find((g) => g.id === id)?.name ?? ""}`.trim() })),
    ...(a.wirtschaft && a.teil === "ap2" ? [{ art: "wirtschaft" as const, key: "wirtschaft", name: "Wirtschaft (AP1)" }] : []),
    ...a.themen.map((k) => ({ art: "thema" as const, key: k, name: themaName(k) })),
  ];
  return (
    <>
      <div className="flex flex-col gap-1">
        {gebieteImTeil(a.teil).map((g) => (
          /* `Collapsible` statt `<details>` (Rohe-Elemente-Wächter); zugeklappt steht der Inhalt nicht im DOM. */
          <Collapsible key={g.id} className="group/thema text-[0.8125rem]">
            <CollapsibleTrigger className="inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-sm text-left text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
              <ChevronRight className="size-3.5 transition-transform group-data-[state=open]/thema:rotate-90" aria-hidden />
              Themen in {g.id} {g.name}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-1.5">
              {(themen[g.id] ?? []).filter((t) => (bestand.themen[t.key] ?? 0) > 0).map((t) => {
                const an = a.themen.includes(t.key);
                return (
                  <Button key={t.key} type="button" size="sm" aria-pressed={an} variant={an ? "secondary" : "ghost"}
                          className={WAHL} onClick={() => setA(umschalten(a, "thema", t.key))}>
                    <span>{t.thema}</span>
                    <span className="text-[0.6875rem] text-muted-foreground">{t.modul}</span>
                    <Zahl n={bestand.themen[t.key] ?? 0} />
                  </Button>
                );
              })}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
      {chips.length > 0 && (
        <fieldset aria-label={chips.length > a.themen.length ? "Gewählte Gebiete und Themen" : "Gewählte Themen"} className={cn(GRUPPE, "flex flex-wrap gap-1.5")}>
          {chips.map((c) => (
            <Button key={c.art + c.key} type="button" size="sm" variant="secondary" aria-label={`${c.name} abwählen`}
                    onClick={() => setA(umschalten(a, c.art, c.key))}>
              {c.name} ✕
            </Button>
          ))}
        </fieldset>
      )}
    </>
  );
}

function Startleiste({ a, summe, gesamt, los }: { a: Auswahl; summe: number; gesamt: number; los: (a: Auswahl) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" disabled={summe === 0} onClick={() => los(a)} data-teil="start">
        Start{auswahlLeer(a) ? " – alles im Teil" : ""} ({summe} {summe === 1 ? "Frage" : "Fragen"})
      </Button>
      <Button type="button" variant="outline" disabled={gesamt === 0}
              onClick={() => los({ ...a, gebiete: [], themen: [], wirtschaft: false })}>
        Alles im Teil ({gesamt})
      </Button>
      {summe === 0 && !auswahlLeer(a) && (
        <span className="text-[0.8125rem] text-muted-foreground">Zu dieser Auswahl gibt es im Teil keine Frage.</span>
      )}
    </div>
  );
}
