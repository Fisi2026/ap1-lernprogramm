/* ============================================================================
   KURSTEXT — zeichnet Kurs-Markdown (A67, Teil T3)

   ⛔ Geparst wird in `kern/kursmd.ts`; hier wird nur gezeichnet. Kein
      `dangerouslySetInnerHTML`: jeder Text geht durch React.
   Eingabe: `text` (Markdown eines Moduls) und optional `abschnitte` (z. B. ["3.1","3.3"]) —
   dann erscheinen nur diese `## X.Y`-Abschnitte, in der genannten Reihenfolge, jeder
   als `<section>` mit der Ueberschrift `id="kurs-X-Y"` (`tabIndex=-1`, fokussierbar fuer den Sprung).
   `onSprung(abschnitt)` bekommt Klicks auf Kurs-interne Links wie `#31-…` ("3.1").
   ============================================================================ */
import { Fragment, useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { abschnitte, kbloecke, type Fliess, type KBlock } from "@/kern/kursmd";

interface Props {
  text: string;
  abschnitte?: readonly string[];
  onSprung?: (abschnitt: string) => void;
}

type Sprung = ((a: string) => void) | undefined;

function Stueck({ t, onSprung }: { t: Fliess; onSprung: Sprung }) {
  if (t.art === "fett") return <b className="font-semibold text-foreground">{t.text}</b>;
  if (t.art === "kursiv") return <i>{t.text}</i>;
  if (t.art === "code") return <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.8125rem]">{t.text}</code>;
  if (t.art === "umbruch") return <br />;
  if (t.art === "link")
    return (
      <a href={t.abschnitt ? `#kurs=${t.abschnitt}` : t.href} className="text-primary underline underline-offset-2"
         onClick={(e) => {
           if (t.abschnitt && onSprung) { e.preventDefault(); onSprung(t.abschnitt); }
         }}>
        {t.text}
      </a>
    );
  return <span>{t.text}</span>;
}

function Text({ teile, onSprung }: { teile: Fliess[]; onSprung?: Sprung }) {
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return <>{teile.map((t, i) => <Stueck key={i} t={t} onSprung={onSprung} />)}</>;
  /* oxlint-enable react/no-array-index-key */
}

type Art<A extends KBlock["art"]> = Extract<KBlock, { art: A }>;

function Ueberschrift({ b, onSprung }: { b: Art<"ueberschrift">; onSprung: Sprung }) {
  const H = b.ebene <= 2 ? "h3" : b.ebene === 3 ? "h4" : "h5";
  return (
    <H id={b.id ?? undefined} tabIndex={b.id ? -1 : undefined} className="pt-1 font-semibold text-foreground">
      <Text teile={b.teile} onSprung={onSprung} />
    </H>
  );
}

function Zitat({ b, onSprung }: { b: Art<"zitat">; onSprung: Sprung }) {
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return (
    <blockquote className="border-l-2 border-primary/60 bg-primary/5 px-3 py-2 text-foreground">
      {b.zeilen.map((z, j) => (
        <Fragment key={j}>{j > 0 ? " " : null}<Text teile={z} onSprung={onSprung} /></Fragment>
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
        <li key={j} data-ebene={p.ebene} style={p.ebene ? { marginLeft: `${p.ebene * 1.25}rem` } : undefined}>
          <Text teile={p.teile} onSprung={onSprung} />
        </li>
      ))}
    </Punkte>
  );
  /* oxlint-enable react/no-array-index-key */
}

function Tabelle({ b, onSprung }: { b: Art<"tabelle">; onSprung: Sprung }) {
  /* oxlint-disable react/no-array-index-key -- fester Kurstext, nie umsortiert */
  return (
    <Table className="border-collapse text-[0.8125rem]">
      <TableHeader>
        <TableRow>
          {b.kopf.map((z, j) => (
            <TableHead key={j} className="h-auto px-2 py-1.5 font-semibold text-foreground">
              <Text teile={z} onSprung={onSprung} />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {b.zeilen.map((r, j) => (
          <TableRow key={j}>
            {r.map((z, k) => (
              <TableCell key={k} className="px-2 py-1.5 align-top">
                <Text teile={z} onSprung={onSprung} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
  /* oxlint-enable react/no-array-index-key */
}

function Aufklapper({ b, onSprung }: { b: Art<"details">; onSprung: Sprung }) {
  return (
    <details className="rounded-lg border bg-card px-3 py-2">
      <summary className="cursor-pointer font-medium text-foreground">
        <Text teile={b.titel} onSprung={onSprung} />
      </summary>
      <div className="mt-2 grid gap-2.5">
        <Bloecke liste={b.kinder} onSprung={onSprung} />
      </div>
    </details>
  );
}

function Block({ b, onSprung }: { b: KBlock; onSprung: Sprung }) {
  if (b.art === "ueberschrift") return <Ueberschrift b={b} onSprung={onSprung} />;
  if (b.art === "trenner") return <hr className="border-border" />;
  if (b.art === "zitat") return <Zitat b={b} onSprung={onSprung} />;
  if (b.art === "liste") return <Liste b={b} onSprung={onSprung} />;
  if (b.art === "tabelle") return <Tabelle b={b} onSprung={onSprung} />;
  if (b.art === "code")
    return (
      <pre className="overflow-x-auto rounded bg-muted p-3 font-mono text-[0.8125rem] text-foreground">
        <code>{b.text}</code>
      </pre>
    );
  if (b.art === "details") return <Aufklapper b={b} onSprung={onSprung} />;
  return <p><Text teile={b.teile} onSprung={onSprung} /></p>;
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
              <h2 id={a.id} tabIndex={-1} className="text-base font-semibold text-foreground">
                {a.nummer} {a.titel}
              </h2>
              <Bloecke liste={kbloecke(a.koerper)} onSprung={onSprung} />
            </section>
          ))
        : <Bloecke liste={bloecke ?? []} onSprung={onSprung} />}
    </div>
  );
}
