/* Der Statistik-Schirm: wie weit bin ich, je Pruefungsgebiet?

   ⛔ GERECHNET WIRD IN logik.js (`L.bereitschaft`), nicht hier. Die Gewichtung
      nach IHK-Relevanz, die Ampelgrenzen und der Ausschluss von M09 sind
      fachliche Entscheidungen und stehen dort — ein zweiter Rechenweg hier waere
      eine zweite Wahrheit.

   ⛔ KEINE ZAHL OHNE GRUNDLAGE. Ein Gebiet ohne beantwortete Frage taucht in
      `L.bereitschaft` gar nicht auf; es steht dann als "noch nichts" da und
      bekommt KEINEN Balken auf 0 %. Ein Balken auf 0 saehe aus wie ein Ergebnis. */
import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "cn";
import { GEBIETE, GEBIET_KURZ } from "@/daten/typen";
import { bereitschaftJeTeil, kennzahlen, type Bereitschaft } from "@/kern/kennzahlen";
import type { Frage } from "@/daten/typen";
import { teilDesGebiets } from "@/kern/wichtigkeit";
import type { Lernstand } from "@/kern/stand";

/** Die Ampel aus logik.js in eine Farbe uebersetzt — die Namen kommen von dort. */
const AMPELFARBE: Record<string, string> = {
  gruen: "text-chart-1",
  gelb: "text-chart-4",
  rot: "text-destructive",
};

const KOPF = "h-auto px-0 pb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase";

/* A27 (E084, Nutzer-Entscheid 30.11.2026): die Bereitschaft steht je Pruefungsteil – zwei Kacheln statt
   „gesamt“; eine Gebietszeile kommt aus dem Teil ihres Gebiets (A* aus AP1, B* aus AP2). ⛔ Der Schirm liest den
   Pool NICHT selbst (OHNE_POOL in App.tsx): die App reicht `fragen` herein, solange er nicht da ist leer – dann
   greift der Rueckfall in `bereitschaftsGewicht` (alte Relevanz im Teil des Gebiets). */
const KEINE: readonly Frage[] = [];
export function Statistik({ stand, fragen = KEINE }: { stand: Lernstand; fragen?: readonly Frage[] }) {
  const jeTeil = bereitschaftJeTeil(stand, fragen);
  /* Teilfilter-Audit 07.12.2026: „faellig“ = was Ueben ziehen kann; ohne Pool (fragen leer) keine Zahl. */
  const nachId = useMemo(() => (fragen.length ? new Map(fragen.map((f) => [f.id, f])) : null), [fragen]);
  const k = kennzahlen(stand, undefined, nachId ? (id) => nachId.get(id) : null);
  const nachCode = new Map([
    ...jeTeil.ap1.gebiete.filter((g) => teilDesGebiets(g.code) === "ap1"),
    ...jeTeil.ap2.gebiete.filter((g) => teilDesGebiets(g.code) === "ap2"),
  ].map((g) => [g.code, g]));

  return (
    /* Komplettpruefung 09.10.2026 (ND1, WCAG 2.1.1): der Bereich scrollt, enthaelt aber nichts Fokussierbares –
       ohne tabIndex kaeme die Tastatur nicht hinein (axe `scrollable-region-focusable`, 390 px). */
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollbarer Bereich muss per Tastatur erreichbar sein (axe scrollable-region-focusable)
    <section className="grid min-h-0 auto-rows-max gap-5 overflow-auto p-6" tabIndex={0} aria-label="Statistik">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4">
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

      <Card className="p-5">
        <h2 className="mb-4 text-[0.9375rem] font-semibold">Je Prüfungsgebiet</h2>
        <Gebietstabelle nachCode={nachCode} />
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Die Bereitschaft wird je Prüfungsteil und Feinthema nach Wichtigkeit gewichtet. Die
          Klausurvorbereitung (M09) zählt bewusst nicht mit. Gebiete ohne Antwort bleiben leer,
          statt als 0 % zu erscheinen.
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
  return (
    <Table className="table-fixed" rahmen={{ tabIndex: 0, role: "region", "aria-label": "Tabelle je Prüfungsgebiet" }}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={cn(KOPF, "w-12")}>Code</TableHead>
          <TableHead className={cn(KOPF, "w-[14rem]")}>Gebiet</TableHead>
          <TableHead className={KOPF}>Bereitschaft</TableHead>
          <TableHead className={cn(KOPF, "w-36 text-right")}>Quote · Antworten</TableHead>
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
              <Progress value={g.score ?? 0} className="h-2" />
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

function BereitschaftKachel({ titel, b }: { titel: string; b: Bereitschaft }) {
  return (
    <Kachel titel={titel}
            wert={b.gesamt.score === null ? "—" : `${b.gesamt.score} %`}
            farbe={b.gesamt.score === null ? undefined : AMPELFARBE[b.gesamt.ampel]}
            fuss={b.gesamt.antworten > 0
              ? `${b.gesamt.antworten} Antworten in ${b.gesamt.themen} Themen`
              : "noch keine Antwort"} />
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
