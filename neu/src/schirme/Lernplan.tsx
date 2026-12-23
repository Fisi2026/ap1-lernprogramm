/* LP2 (22.12.2026): „Dein Plan für heute“ auf der Startseite. ⛔ Gerechnet wird in `kern/lernplan.ts`, die Runden stellt
   `kern/uebungsrunde.ts` zusammen; hier wird nur gezeichnet. Der Plan gilt immer fuer die AP1, auch wenn AP2 gewaehlt
   ist (nur dort gibt es ein Gewicht je Thema) – das steht dann da. Er rechnet nach jeder Antwort neu. */
import { useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { useSchmal } from "@/huelle/useSchmal";
import { planKarten, planThemen, tagesvorschlag, tempo, type Schritt, type Tagesvorschlag, type Tempo } from "@/kern/lernplan";
import type { Lernstand } from "@/kern/stand";
import { planRunde, themenRunde, type RundenKarte } from "@/kern/uebungsrunde";

/** So viele Schritte stehen ohne Aufklappen da. */
const SICHTBAR = 3;
const fragen = (n: number) => `${n} ${n === 1 ? "Frage" : "Fragen"}`;

export function Lernplan({ stand, nurAp2, jetzt, starte, zurSimulation }: {
  stand: Lernstand;
  nurAp2: boolean;
  jetzt: number;
  starte: (karten: RundenKarte[]) => void;
  zurSimulation: () => void;
}) {
  const ap1 = useMemo<Lernstand>(() => ({ ...stand, uebenAP: "ap1" }), [stand]);
  const { plan, takt, nichtsMehr } = useMemo(() => {
    const themen = planThemen(ap1, FRAGEN);
    const karten = planKarten(ap1, frageMitId, jetzt, nachPunkt);
    const v = tagesvorschlag(ap1, themen, karten, jetzt);
    /* Alles auf „Kann ich schon“: dann gibt es nichts zu ziehen, nur die Simulation bleibt. */
    const ohneFragen = !themen.some((t) => t.ziehbar);
    return {
      plan: ohneFragen ? { ...v, schritte: v.schritte.filter((s) => s.art === "simulation") } : v,
      takt: tempo(ap1, themen, karten, jetzt), nichtsMehr: ohneFragen,
    };
  }, [ap1, jetzt]);
  const [leer, setLeer] = useState(false);

  function los(s: Schritt) {
    if (s.art === "simulation") { zurSimulation(); return; }
    const k = { stand: ap1, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: jetzt };
    const karten = s.art === "wiederholen" ? themenRunde(k, null, s.n) : planRunde(k, s.art === "thema" ? s.thema.key : null, s.n);
    if (karten.length) starte(karten); else setLeer(true);
  }

  return (
    <Card className="gap-3 p-4" data-teil="lernplan">
      <Klappe zeile={kurzzeile(plan)}>
        {nurAp2 && <p className="text-[0.8125rem] text-muted-foreground">Der Plan gilt nur für die AP1, auch wenn du gerade AP2 gewählt hast.</p>}
        <Schritte schritte={plan.schritte} los={los} />
        {/* Immer im Baum: eine Live-Region, die erst mit ihrem Text entsteht, wird oft nicht angesagt. */}
        <output className="text-[0.8125rem] empty:hidden">{leer ? "Dazu ist gerade keine Frage frei. Nimm einen anderen Schritt, später geht es wieder." : ""}</output>
        <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">{fusszeile(plan, takt, stand.tagesziel, nichtsMehr)}</p>
      </Klappe>
    </Card>
  );
}

/** Am Handy zu wie der Filter (A68), damit der Weg zu „Start“ kurz bleibt; am PC offen. */
function Klappe({ zeile, children }: { zeile: string; children: ReactNode }) {
  const schmal = useSchmal();
  const [offen, setOffen] = useState(false);
  const titel = <><strong>Dein Plan für heute (AP1):</strong> {zeile}</>;
  if (!schmal) return <><h2 className="text-[0.875rem] font-normal">{titel}</h2>{children}</>;
  return (
    <Collapsible open={offen} onOpenChange={setOffen} className="group/plan grid gap-3">
      <h2 className="text-[0.875rem] font-normal">
        <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-2 rounded-sm text-left focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
          <span className="min-w-0 flex-1">{titel}</span>
          <ChevronRight className="size-3.5 shrink-0 transition-transform group-data-[state=open]/plan:rotate-90" aria-hidden />
        </CollapsibleTrigger>
      </h2>
      <CollapsibleContent className="grid gap-3">{children}</CollapsibleContent>
    </Collapsible>
  );
}

function kurzzeile(p: Tagesvorschlag): string {
  if (p.phase === "pruefungstag") return "Heute ist die Prüfung. Viel Erfolg!";
  if (p.phase === "vorbei") return "Der eingestellte Prüfungstermin ist vorbei.";
  return p.rest === 0 ? "Tagesziel erreicht." : `noch ${fragen(p.rest)} bis zum Tagesziel`;
}

function fusszeile(p: Tagesvorschlag, t: Tempo | null, tagesziel: number, nichtsMehr: boolean): string {
  if (p.phase === "pruefungstag") return "Heute gibt es keinen Lernplan mehr.";
  if (p.phase === "vorbei") return "In den Einstellungen kannst du einen neuen Termin eintragen, dann gibt es wieder einen Plan.";
  if (nichtsMehr) return "Alle AP1-Fragen stehen auf „Kann ich schon“. Es kommt keine mehr, bis du welche davon zurückholst.";
  if (!t) return "Mit einem Prüfungstermin in den Einstellungen sagt dir der Plan auch, ob dein Tempo reicht.";
  const tage = p.tage === 1 ? "Morgen ist die Prüfung." : `Noch ${p.tage} Tage bis zur Prüfung.`;
  if (t.proTag === 0) return `${tage} Jedes Thema, zu dem noch Fragen kommen, hat genug Antworten, und das Fehler-Deck ist leer.`;
  const offen = t.themenOffen === 0 ? "Jedes Thema, zu dem noch Fragen kommen, hat genug Antworten."
    : `${t.themenOffen === 1 ? "Ein Thema hat" : `${t.themenOffen} Themen haben`} noch weniger als drei Antworten.`;
  const bedarf = `${t.themenOffen === 0 ? "Für das Fehler-Deck" : "Dafür und für das Fehler-Deck"} brauchst du etwa ${fragen(t.proTag)} am Tag`;
  return `${tage} ${offen} ${bedarf}: ${t.reicht ? `Dein Tagesziel von ${tagesziel} reicht.`
    : `Dein Tagesziel von ${tagesziel} reicht dafür nicht. Du kannst es in den Einstellungen erhöhen.`}`;
}

function Schritte({ schritte, los }: { schritte: readonly Schritt[]; los: (s: Schritt) => void }) {
  const [alle, setAlle] = useState(false);
  if (!schritte.length) return null;
  const mehr = schritte.length - SICHTBAR;
  return (
    <>
      <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-label="Schritte für heute">
        {(alle ? schritte : schritte.slice(0, SICHTBAR)).map((s) => {
          const { was, warum, knopf } = beschreibe(s);
          return (
            <li key={s.art === "thema" ? s.thema.key : s.art} className="flex items-center gap-3 rounded-md border px-3 py-2">
              <span className="min-w-0 flex-1 text-[0.875rem]">
                {was}<span className="block text-[0.8125rem] text-muted-foreground">{warum}</span>
              </span>
              <Button type="button" size="sm" variant="outline" aria-label={`${knopf}: ${was}`} onClick={() => los(s)}>{knopf}</Button>
            </li>
          );
        })}
      </ol>
      {mehr > 0 && (
        <Button type="button" size="sm" variant="ghost" className="justify-self-start self-start" aria-expanded={alle} onClick={() => setAlle(!alle)}>
          {alle ? "Weniger zeigen" : mehr === 1 ? "Noch einen Schritt zeigen" : `Noch ${mehr} Schritte zeigen`}
        </Button>
      )}
    </>
  );
}

function beschreibe(s: Schritt): { was: string; warum: string; knopf: string } {
  if (s.art === "wiederholen") return { was: `${fragen(s.n)} aus dem Fehler-Deck`, warum: "Diese Karten sind heute fällig.", knopf: "Üben" };
  if (s.art === "thema") {
    return {
      was: `${fragen(s.n)} zu ${s.thema.thema} (${s.thema.modul})`,
      warum: s.grund === "schwach" ? `Hier lagst du zuletzt bei ${Math.round(s.thema.quote ?? 0)} %.`
        : s.thema.antworten === 0 ? "Noch nie geübt." : `Erst ${s.thema.antworten} ${s.thema.antworten === 1 ? "Antwort" : "Antworten"}.`,
      knopf: "Üben",
    };
  }
  if (s.art === "gemischt") return { was: `${fragen(s.n)} quer durch den Stoff`, warum: "Damit nichts einrostet.", knopf: "Üben" };
  return { was: "Eine Prüfungssimulation", warum: "Zusätzlich zum Tagesziel. Plane die ganze Prüfungszeit am Stück ein.", knopf: "Öffnen" };
}
