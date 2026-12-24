/* ============================================================================
   KURSTEXT — zeichnet Kurs-Markdown (A67, Teil T3)

   ⛔ Geparst wird in `kern/kursmd.ts`; hier und in `Fliesstext.tsx` wird nur gezeichnet.
   Eingabe: `text` (Markdown eines Moduls) und optional `abschnitte` (z. B. ["3.1","3.3"]) —
   dann erscheinen nur diese `## X.Y`-Abschnitte, in der genannten Reihenfolge, jeder
   als `<section>` mit der Ueberschrift `id="kurs-X-Y"` (`tabIndex=-1`, fokussierbar fuer den Sprung).
   `onSprung(abschnitt)` bekommt Klicks auf Kurs-interne Links wie `#31-…` ("3.1").
   ============================================================================ */
import { Fragment, useMemo } from "react";
import { abschnitte, kbloecke, type KBlock } from "@/kern/kursmd";
import { Fliesstext, Texttabelle, type Sprung } from "./Fliesstext";
import { useRollbar } from "@/lib/useRollbar";

interface Props {
  text: string;
  abschnitte?: readonly string[];
  onSprung?: (abschnitt: string) => void;
}

type Art<A extends KBlock["art"]> = Extract<KBlock, { art: A }>;

function Ueberschrift({ b, onSprung }: { b: Art<"ueberschrift">; onSprung: Sprung }) {
  /* EP1-23: Die Seite traegt die h1, der Abschnitt die h2 – mit h4 fuer `###` fehlte dazwischen eine Stufe. */
  const H = b.ebene <= 2 ? "h2" : b.ebene === 3 ? "h3" : "h4";
  return (
    <H id={b.id ?? undefined} tabIndex={b.id ? -1 : undefined} className="pt-1 font-semibold text-foreground">
      <Fliesstext teile={b.teile} onSprung={onSprung} />
    </H>
  );
}

function Zitat({ b, onSprung }: { b: Art<"zitat">; onSprung: Sprung }) {
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return (
    <blockquote className="border-l-2 border-primary/60 bg-primary/5 px-3 py-2 text-foreground">
      {b.zeilen.map((z, j) => (
        <Fragment key={j}>{j > 0 ? " " : null}<Fliesstext teile={z} onSprung={onSprung} /></Fragment>
      ))}
    </blockquote>
  );
  /* oxlint-enable react/no-array-index-key */
}

function Liste({ b, onSprung }: { b: Art<"liste">; onSprung: Sprung }) {
  const Punkte = b.geordnet ? "ol" : "ul";
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return (
    <Punkte start={b.geordnet ? b.start : undefined} className={b.geordnet ? "ml-5 list-decimal space-y-1" : "ml-5 list-disc space-y-1"}>
      {b.punkte.map((p, j) => (
        <li key={j} data-ebene={p.ebene} style={p.ebene ? { marginLeft: `${p.ebene * 1.25}rem` } : undefined}
            /* FB1: Striche unter einer Nummer zaehlten mit („1. 2. 3. 4. 5.“ statt „1. • • • 2.“). */
            {...(p.nummer === null ? { className: "list-disc" } : p.nummer === undefined ? {} : { className: "list-decimal", value: p.nummer })}>
          <Fliesstext teile={p.teile} onSprung={onSprung} />
        </li>
      ))}
    </Punkte>
  );
  /* oxlint-enable react/no-array-index-key */
}

function Aufklapper({ b, onSprung }: { b: Art<"details">; onSprung: Sprung }) {
  return (
    <details className="rounded-lg border bg-card px-3 py-2">
      <summary className="cursor-pointer py-0.5 font-medium text-foreground">
        <Fliesstext teile={b.titel} onSprung={onSprung} />
      </summary>
      <div className="mt-2 grid gap-2.5">
        <Bloecke liste={b.kinder} onSprung={onSprung} />
      </div>
    </details>
  );
}

function Codeblock({ text }: { text: string }) {
  const { ref, attribute } = useRollbar<HTMLPreElement>("Beispiel, seitlich rollbar");
  return (
    <pre ref={ref} {...attribute} className="overflow-x-auto rounded bg-muted p-3 font-mono text-[0.8125rem] text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset">
      <code>{text}</code>
    </pre>
  );
}

function Block({ b, onSprung }: { b: KBlock; onSprung: Sprung }) {
  if (b.art === "ueberschrift") return <Ueberschrift b={b} onSprung={onSprung} />;
  if (b.art === "trenner") return <hr className="border-border" />;
  if (b.art === "zitat") return <Zitat b={b} onSprung={onSprung} />;
  if (b.art === "liste") return <Liste b={b} onSprung={onSprung} />;
  if (b.art === "tabelle") return <Texttabelle kopf={b.kopf} zeilen={b.zeilen} onSprung={onSprung} />;
  if (b.art === "code")
    return <Codeblock text={b.text} />;
  if (b.art === "details") return <Aufklapper b={b} onSprung={onSprung} />;
  return <p><Fliesstext teile={b.teile} onSprung={onSprung} /></p>;
}

function Bloecke({ liste, onSprung }: { liste: KBlock[]; onSprung?: Sprung }) {
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return <>{liste.map((b, i) => <Block key={i} b={b} onSprung={onSprung} />)}</>;
  /* oxlint-enable react/no-array-index-key */
}

export function Kurstext({ text, abschnitte: auswahl, onSprung }: Props) {
  const teile = useMemo(() => {
    if (!auswahl) return null;
    const alle = abschnitte(text);
    return auswahl.flatMap((n) => alle.filter((a) => a.nummer === n));
  }, [text, auswahl]);
  const bloecke = useMemo(() => (teile ? null : kbloecke(text)), [text, teile]);

  return (
    <div className="grid gap-2.5 text-[0.875rem] leading-relaxed text-muted-foreground">
      {teile
        ? teile.map((a) => (
            <section key={a.id} aria-labelledby={a.id} className="grid gap-2.5">
              <h2 id={a.id} tabIndex={-1} className="scroll-mt-3 text-base font-semibold text-foreground">
                {a.nummer} {a.titel}
              </h2>
              <Bloecke liste={kbloecke(a.koerper)} onSprung={onSprung} />
            </section>
          ))
        : <Bloecke liste={bloecke ?? []} onSprung={onSprung} />}
    </div>
  );
}
