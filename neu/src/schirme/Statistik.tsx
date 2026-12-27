/* Der Statistik-Schirm: wie weit bin ich, je Pruefungsgebiet?

   ⛔ GERECHNET WIRD IN `kern/bereitschaft.ts`, nicht hier. Die Gewichtung
      nach IHK-Relevanz, die Ampelgrenzen und der Ausschluss von M09 sind
      fachliche Entscheidungen und stehen dort — ein zweiter Rechenweg hier waere
      eine zweite Wahrheit.

   ⛔ KEINE ZAHL OHNE GRUNDLAGE. Ein Gebiet ohne beantwortete Frage taucht in
      `bereitschaft` gar nicht auf; es steht dann als "noch nichts" da und
      bekommt KEINEN Balken auf 0 %. Ein Balken auf 0 saehe aus wie ein Ergebnis. */
import { useJetzt } from "@/huelle/useTageswechsel";
import { useMemo, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "cn";
import { useSchmal } from "@/huelle/useSchmal";
import { GEBIETE, GEBIET_KURZ } from "@/daten/typen";
import { bereitschaftJeTeil, kennzahlen, type Bereitschaft } from "@/kern/kennzahlen";
import type { Frage } from "@/daten/typen";
import { aktivitaet, simVerlauf } from "@/kern/bereitschaft";
import { teilDesGebiets } from "@/kern/wichtigkeit";
import { planThemen, type PlanThema } from "@/kern/lernplan";
import type { Lernstand } from "@/kern/stand";
import { Punkteschaetzung, Staerkenkarte, Wochenverlauf } from "./Fortschritt";

/** Die Ampel aus `kern/bereitschaft.ts` in eine Farbe uebersetzt — die Namen kommen von dort. */
/* Proben 18.12.2026 (Nutzer-Entscheid „echte Ampelfarben"): vorher gruen = chart-1 (hellgrau) und gelb = chart-4
   (oklch 0.371, auf der Karte 1,7 : 1 – wirkte ausgegraut). Kontrast je Farbe auf `--card` im Browser gemessen (BUILD_LOG 435). */
const AMPELFARBE: Record<string, string> = {
  gruen: "text-emerald-400",
  gelb: "text-amber-400",
  rot: "text-destructive",
};

const KOPF = "h-auto px-0 pb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase";

/* A27 (E084, Nutzer-Entscheid 30.11.2026): die Bereitschaft steht je Pruefungsteil – zwei Kacheln statt
   „gesamt“; eine Gebietszeile kommt aus dem Teil ihres Gebiets (A* aus AP1, B* aus AP2). ⛔ Der Schirm liest den
   Pool NICHT selbst (OHNE_POOL in App.tsx): die App reicht `fragen` herein, solange er nicht da ist leer – dann
   greift der Rueckfall in `bereitschaftsGewicht` (alte Relevanz im Teil des Gebiets). */
const KEINE: readonly Frage[] = [];
export function Statistik({ stand, fragen = KEINE, letzte = null }: {
  stand: Lernstand; fragen?: readonly Frage[];
  /** U2: die letzte Prüfung zum Nacharbeiten (`Statistikbereich.tsx`). */
  letzte?: ReactNode;
}) {
  const jeTeil = bereitschaftJeTeil(stand, fragen);
  /* Teilfilter-Audit 07.12.2026: „faellig“ = was Ueben ziehen kann; ohne Pool (fragen leer) keine Zahl. */
  const nachId = useMemo(() => (fragen.length ? new Map(fragen.map((f) => [f.id, f])) : null), [fragen]);
  const k = kennzahlen(stand, undefined, nachId ? (id) => nachId.get(id) : null);
  /* LP2: ohne Pool kein Themengewicht, dann fehlen Schaetzung, Staerken und Wochenverlauf, bis er da ist. */
  const themen = useMemo(() => (fragen.length ? planThemen(stand, fragen) : null), [stand, fragen]);
  const jetzt = useJetzt();   // Zeitpunkt beim Oeffnen (Date.now() im Rendern ist unrein – oxlint react/purity, wie Einstellungen)
  const nachCode = new Map([
    ...jeTeil.ap1.gebiete.filter((g) => teilDesGebiets(g.code) === "ap1"),
    ...jeTeil.ap2.gebiete.filter((g) => teilDesGebiets(g.code) === "ap2"),
  ].map((g) => [g.code, g]));

  return (
    /* Komplettpruefung 09.10.2026 (ND1, WCAG 2.1.1): der Bereich scrollt, enthaelt aber nichts Fokussierbares –
       ohne tabIndex kaeme die Tastatur nicht hinein (axe `scrollable-region-focusable`, 390 px). */
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollbarer Bereich muss per Tastatur erreichbar sein (axe scrollable-region-focusable)
    <section className="grid min-h-0 auto-rows-max gap-5 overflow-auto p-6" tabIndex={0} aria-label="Statistik">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:gap-4">
        <BereitschaftKachel titel="Bereitschaft AP1" b={jeTeil.ap1} />
        <BereitschaftKachel titel="Bereitschaft AP2" b={jeTeil.ap2} />
        <Kachel titel="Heute" wert={`${k.heute} / ${k.tagesziel}`}
                fuss={k.heute >= k.tagesziel && k.tagesziel > 0 ? "Tagesziel erreicht" : "Tagesziel"} />
        <Kachel titel="Fehler-Deck" wert={String(k.imDeck)}
                farbe={k.faellig ? "text-destructive" : undefined}
                fuss={k.faellig === null ? "" : k.faellig > 0 ? `${k.faellig} jetzt fällig` : "nichts fällig"} />
        <Kachel titel="Beantwortet" wert={String(k.beantwortet)}
                fuss={k.quote === null ? "noch keine Quote" : `${k.quote} % richtig`} />
      </div>

      {letzte}
      {themen && <Punkteschaetzung stand={stand} themen={themen} jetzt={jetzt} />}
      {themen && <Staerkenkarte themen={themen} />}
      <Verlauf stand={stand} themen={themen} jetzt={jetzt} />

      <Card className="p-5">
        <h2 className="mb-4 text-[0.9375rem] font-semibold">Je Prüfungsgebiet</h2>
        <Gebietstabelle nachCode={nachCode} />
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          So entsteht die Bereitschaft: Jedes Thema des Prüfungsteils zählt mit, wichtige stärker. Es gelten
          deine letzten zehn Antworten je Thema. Ein Thema, das du noch nicht geübt hast, zählt 0 %, eines mit
          weniger als drei Antworten nur anteilig. Deshalb steigt der Wert auch durch richtige Antworten in neuen Themen.
          Gebiete ganz ohne Antwort bleiben leer. Die Klausurvorbereitung (M09) zählt nicht mit.
        </p>
      </Card>
    </section>
  );
}

/* N25 P6b: die Gebietsliste ist eine `Table` (Nutzer-Entscheid 21.09.) – vier Spalten mit
   Kopf, damit ein Screenreader Wert und Gebiet zusammen vorliest. Die Texte der Zellen
   ("noch nichts geübt", "… % · n") sind Vertrag (statistik.jsdom). */
/* N46-20: bei 390 px rollt die Tabelle waagerecht – dann muss die Tastatur hineinkommen. */
function Gebietstabelle({ nachCode }: { nachCode: Map<string, Bereitschaft["gebiete"][number]> }) {
  const faecher = GEBIETE.filter((g) => g.teil !== "M09");
  /* A68 (Nutzer-Entscheid 18.12.2026): unter 768 px zwei Zeilen je Gebiet statt der Tabelle.
     Gemessen vorher bei 390 px: Tabelle 416 px breit in 246 px Platz – Bereitschaft und Quote erst nach Wischen. */
  if (useSchmal()) return <GebietListe faecher={faecher} nachCode={nachCode} />;
  return (
    <Table className="table-fixed" rahmen={{ tabIndex: 0, role: "region", "aria-label": "Tabelle je Prüfungsgebiet" }}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={cn(KOPF, "w-12")}>Code</TableHead>
          <TableHead className={cn(KOPF, "w-[14rem]")}>Gebiet</TableHead>
          <TableHead className={KOPF}>Bereitschaft</TableHead>
          {/* EP1-12: hier steht die Bereitschaft (mit Abdeckung), nicht der Anteil richtiger Antworten – „Quote“ war falsch. */}
          <TableHead className={cn(KOPF, "w-36 text-right")}>Wert · Antworten</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
      {faecher.map((f) => {
        const g = nachCode.get(f.id);
        return (
          <TableRow key={f.id} className="border-0 hover:bg-transparent">
            <TableCell className="px-0 py-1.5 font-mono text-[0.8125rem] text-muted-foreground">{f.id}</TableCell>
            <TableCell className="truncate py-1.5 pr-4 pl-0 text-[0.875rem]" title={f.name}>{GEBIET_KURZ[f.id]}</TableCell>
            <TableCell className="py-1.5 pr-4 pl-0">
            {g ? (
              <Progress value={g.score ?? 0} className="h-2" aria-label={`Bereitschaft ${GEBIET_KURZ[f.id]}`} />
            ) : (
              /* ⛔ Kein Balken auf 0 — das saehe aus wie ein Ergebnis. */
              <span className="text-[0.8125rem] text-muted-foreground">noch nichts geübt</span>
            )}
            </TableCell>
            <TableCell className={cn("px-0 py-1.5 text-right text-[0.875rem] tabular-nums",
                                g ? AMPELFARBE[g.ampel] : "text-muted-foreground")}>
              {g ? `${g.score} % · ${g.antworten}` : "—"}
            </TableCell>
          </TableRow>
        );
      })}
      </TableBody>
    </Table>
  );
}

function GebietListe({ faecher, nachCode }: {
  faecher: typeof GEBIETE[number][]; nachCode: Map<string, Bereitschaft["gebiete"][number]>;
}) {
  return (
    <ul aria-label="Je Prüfungsgebiet" className="m-0 flex list-none flex-col gap-3 p-0">
      {faecher.map((f) => {
        const g = nachCode.get(f.id);
        return (
          <li key={f.id} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1" data-gebiet={f.id}>
            <span className="font-mono text-[0.8125rem] text-muted-foreground">{f.id}</span>
            <span className="truncate text-[0.875rem]" title={f.name}>{GEBIET_KURZ[f.id]}</span>
            <span className={cn("text-right text-[0.875rem] tabular-nums", g ? AMPELFARBE[g.ampel] : "text-muted-foreground")}>
              {g ? `${g.score} % · ${g.antworten}` : "—"}
            </span>
            <span className="col-start-2 col-end-4">
              {g ? <Progress value={g.score ?? 0} className="h-2" aria-label={`Bereitschaft ${GEBIET_KURZ[f.id]}`} />
                 : <span className="text-[0.8125rem] text-muted-foreground">noch nichts geübt</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function BereitschaftKachel({ titel, b }: { titel: string; b: Bereitschaft }) {
  return (
    <Kachel titel={titel}
            wert={b.gesamt.score === null ? "—" : `${b.gesamt.score} %`}
            farbe={b.gesamt.score === null ? undefined : AMPELFARBE[b.gesamt.ampel]}
            fuss={b.gesamt.antworten > 0
              ? `${b.gesamt.themen} von ${b.gesamt.themenGesamt} Themen geübt`
              : "noch keine Antwort"} />
  );
}

/* LS V6: Simulationsverlauf (letzte Noten) und Aktivität der letzten 14 Tage. Ohne Daten steht „noch keine“ da,
   kein erfundener Balken. */
function Verlauf({ stand, themen, jetzt }: { stand: Lernstand; themen: readonly PlanThema[] | null; jetzt: number }) {
  const sims = simVerlauf(stand.simHistorie);
  const tage = aktivitaet(stand.dailyCounts, jetzt);
  const max = Math.max(1, ...tage.map((t) => t.n));
  return (
    <Card className="gap-4 p-5">
      <h2 className="text-[0.9375rem] font-semibold">Verlauf</h2>
      <div>
        <h3 className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Letzte Simulationen</h3>
        {sims.length ? (
          <ol className="flex flex-wrap gap-3 text-[0.875rem] tabular-nums" aria-label="Letzte Simulationen">
            {sims.map((e, i) => (
              // oxlint-disable-next-line react/no-array-index-key -- Stelle im Verlauf ist die Identitaet; zwei Simulationen koennen gleiche Werte haben
              <li key={i}>{e.prozent} %{e.note ? ` · Note ${e.note}` : ""}</li>
            ))}
          </ol>
        ) : <p className="text-[0.8125rem] text-muted-foreground">{stand.simHistorie.length ? "noch keine fertig bewertete Simulation" : "noch keine Simulation"}</p>}
      </div>
      <div>
        <h3 className="mb-1 text-xs tracking-wider text-muted-foreground uppercase">Aktivität, 14 Tage</h3>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 14 gezeichnete Balken als Kinder; <img> darf keine Kinder haben */}
        <div className="flex h-12 items-end gap-1" role="img"
             aria-label={`Antworten pro Tag, letzte 14 Tage: ${tage.map((t) => t.n).join(", ")}`}>
          {tage.map((t) => (
            <div key={t.tag} title={`${t.tag}: ${t.n}`} data-tag={t.tag}
                 className={cn("w-full rounded-sm", t.n ? "bg-chart-1" : "bg-muted")}
                 style={{ height: `${t.n ? Math.max(8, Math.round((t.n / max) * 100)) : 4}%` }} />
          ))}
        </div>
      </div>
      {themen && <Wochenverlauf stand={stand} themen={themen} jetzt={jetzt} />}
    </Card>
  );
}

function Kachel({ titel, wert, fuss, farbe }: {
  titel: string; wert: string; fuss: string; farbe?: string | undefined;
}) {
  return (
    <Card className="gap-1 p-4">
      <span className="text-xs tracking-wider text-muted-foreground uppercase">{titel}</span>
      <b className={cn("text-2xl font-semibold tracking-tight tabular-nums", farbe)}>{wert}</b>
      <span className="text-xs text-muted-foreground">{fuss}</span>
    </Card>
  );
}
