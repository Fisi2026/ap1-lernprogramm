/* LP2 (22.12.2026): geschaetzte Punkte, Staerken und Schwaechen, Antworten je Woche – fuer die Statistik.
   ⛔ Gerechnet wird in `kern/lernplan.ts`. Die Schaetzung steht nur als SPANNE da, nie als eine Zahl; reicht die
   Grundlage nicht, steht der Grund da. Alles gilt fuer die AP1. Der Pool kommt herein (OHNE_POOL in App.tsx). */
import { Card } from "@/components/ui/card";
import { cn } from "cn";
import {
  entwicklung, geschaetztePunkte, MIN_ABDECKUNG, staerken, wochen, type PlanThema, type Schaetzung,
} from "@/kern/lernplan";
import type { Lernstand } from "@/kern/stand";

const KLEIN = "text-[0.8125rem] leading-relaxed text-muted-foreground";
const TITEL = "text-[0.9375rem] font-semibold";
const UNTERTITEL = "mb-1 text-xs tracking-wider text-muted-foreground uppercase";
const HOECHSTENS = 5;
const prozent = (x: number) => Math.round(x * 100);

export function Punkteschaetzung({ stand, themen, jetzt }: { stand: Lernstand; themen: readonly PlanThema[]; jetzt: number }) {
  const s = geschaetztePunkte(stand, themen, jetzt);
  return (
    <Card className="gap-2 p-5" data-teil="schaetzung">
      <h2 className={TITEL}>Wo stehst du in der AP1? Grobe Schätzung</h2>
      {s.art === "punkte" ? (
        <>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{s.von} bis {s.bis} von 100 Punkten</p>
          <p className={KLEIN}>
            {grundlage(s.simulationen)} In etwa 8 von 10 Fällen soll das Ergebnis in dieser Spanne liegen.
            Das ist keine Zusage: Die echte Prüfung kann anders ausfallen.
          </p>
        </>
      ) : <p className={KLEIN}>{zuWenig(s)}</p>}
    </Card>
  );
}

function grundlage(simulationen: number): string {
  if (simulationen === 0) return "Berechnet aus deinen Antworten beim Üben. Eine Simulation macht die Schätzung genauer.";
  return `Berechnet aus deinen Antworten beim Üben und ${simulationen === 1 ? "deiner letzten Simulation" : `deinen letzten ${simulationen} Simulationen`}.`;
}

function zuWenig(s: Extract<Schaetzung, { art: "zu-wenig" }>): string {
  const gruende = [
    ...(s.antwortenFehlen > 0 ? [`noch ${s.antwortenFehlen} ${s.antwortenFehlen === 1 ? "Antwort" : "Antworten"} zu AP1-Themen`] : []),
    ...(s.abdeckung < MIN_ABDECKUNG
      ? [`mehr Themen mit mindestens drei Antworten (bisher ${Math.floor(s.abdeckung * 100)} % des Stoffs, nötig sind ${prozent(MIN_ABDECKUNG)} %)`] : []),
  ];
  return `Für eine Schätzung ${gruende.length === 1 && s.antwortenFehlen === 1 ? "fehlt" : "fehlen"} ${gruende.join(" und ")}.`;
}

export function Staerkenkarte({ themen }: { themen: readonly PlanThema[] }) {
  const s = staerken(themen);
  return (
    <Card className="gap-4 p-5" data-teil="staerken">
      <h2 className={TITEL}>Stärken und Schwächen in der AP1</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Themenliste titel="Stark (über 80 %)" themen={s.stark} leer="Noch kein Thema über 80 %." farbe="text-emerald-400" />
        <Themenliste titel="Schwach (unter 60 %)" themen={s.schwach} leer="Kein Thema unter 60 %." farbe="text-destructive" />
      </div>
      {s.duenn.length > 0 && (
        <p className={KLEIN}>
          {s.duenn.length === 1 ? "Zu einem Thema" : `Zu ${s.duenn.length} von ${themen.length} Themen`} gibt es noch kein Urteil:
          weniger als drei Antworten.
        </p>
      )}
    </Card>
  );
}

function Themenliste({ titel, themen, leer, farbe }: { titel: string; themen: readonly PlanThema[]; leer: string; farbe: string }) {
  return (
    <div className="min-w-0">
      <h3 className={UNTERTITEL}>{titel}</h3>
      {themen.length === 0 ? <p className={KLEIN}>{leer}</p> : (
        <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[0.875rem]" aria-label={titel}>
          {themen.slice(0, HOECHSTENS).map((t) => (
            <li key={t.key} className="flex items-baseline gap-2">
              <span className="min-w-0 flex-1">{t.thema} <span className="text-[0.75rem] text-muted-foreground">{t.modul}</span></span>
              <span className={cn("tabular-nums", farbe)}>{Math.round(t.quote ?? 0)} %</span>
            </li>
          ))}
        </ul>
      )}
      {themen.length > HOECHSTENS && <p className={cn(KLEIN, "mt-1")}>und {themen.length - HOECHSTENS} weitere</p>}
    </div>
  );
}

const tagMonat = (tag: string) => `${tag.slice(8, 10)}.${tag.slice(5, 7)}.`;

export function Wochenverlauf({ stand, themen, jetzt }: { stand: Lernstand; themen: readonly PlanThema[]; jetzt: number }) {
  const w = wochen(stand.dailyCounts, jetzt);
  const max = Math.max(1, ...w.map((x) => x.antworten));
  const e = entwicklung(stand, themen);
  return (
    <>
      <div>
        <h3 className={UNTERTITEL}>Antworten je Woche</h3>
        <ol className="m-0 grid list-none grid-cols-8 gap-1 p-0 text-center text-[0.6875rem] tabular-nums" aria-label="Antworten je Woche">
          {w.map((x) => (
            <li key={x.ab} title={`Woche ab ${tagMonat(x.ab)}: ${x.antworten} ${x.antworten === 1 ? "Antwort" : "Antworten"} an ${x.tage} ${x.tage === 1 ? "Tag" : "Tagen"}`}>
              <span className="flex h-12 items-end" aria-hidden>
                <span className={cn("w-full rounded-sm", x.antworten ? "bg-chart-1" : "bg-muted")}
                      style={{ height: `${x.antworten ? Math.max(8, Math.round((x.antworten / max) * 100)) : 4}%` }} />
              </span>
              <span className="block">{x.antworten}</span>
              <span className="block text-muted-foreground"><span className="sr-only">Woche ab </span>{tagMonat(x.ab)}</span>
            </li>
          ))}
        </ol>
      </div>
      {e && (
        <div>
          <h3 className={UNTERTITEL}>Wirst du besser?</h3>
          <p className="text-[0.875rem]">
            {!e.deutlich ? "Kein klarer Unterschied" : e.zuletzt > e.frueher ? "Ja" : "Zuletzt lief es schlechter"}: früher {e.frueher} % richtig, zuletzt {e.zuletzt} %.
          </p>
          <p className={KLEIN}>Verglichen werden je fünf ältere und die fünf neuesten Antworten in {e.themen} AP1-Themen.</p>
        </div>
      )}
    </>
  );
}
