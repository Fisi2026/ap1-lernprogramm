/* Fliesstext und Tabelle aus Kurs-Markdown, gezeichnet fuer Kurs, Kurzseiten (`Kurstext.tsx`) und Spickzettel.
   Gelesen wird in `kern/kursmd.ts` und `kern/spickzettel.ts`. ⛔ Kein `dangerouslySetInnerHTML`: jeder Text geht durch React. */
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { spaltenbreiten, type Fliess } from "@/kern/kursmd";

/** Bekommt Klicks auf Kurs-interne Links wie `#31-…` als "3.1". */
export type Sprung = ((abschnitt: string) => void) | undefined;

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

/* oxlint-disable react/no-array-index-key -- fester Text, nie umsortiert */
export function Fliesstext({ teile, onSprung }: { teile: Fliess[]; onSprung?: Sprung }) {
  return <>{teile.map((t, i) => <Stueck key={i} t={t} onSprung={onSprung} />)}</>;
}

/** A3 (23.12.2026, Fund KS5): Zellen brechen um. Vorher stand jede in einer Zeile, bis 1.767 px breit bei 350 px Platz.
    Den eigenen Rollbereich bringt `Table` mit: Eine breite Tabelle darf die Seite nicht schieben. */
export function Texttabelle({ kopf, zeilen, onSprung }: { kopf: Fliess[][]; zeilen: Fliess[][][]; onSprung?: Sprung }) {
  const breiten = spaltenbreiten(kopf, zeilen);
  return (
    <Table className="border-collapse text-[0.8125rem]">
      <TableHeader>
        <TableRow>
          {kopf.map((z, j) => (
            <TableHead key={j} style={{ minWidth: `calc(min(${breiten[j]}, 25vw) + 1rem)` }} className="h-auto px-2 py-1.5 align-bottom font-semibold whitespace-normal text-foreground">
              <Fliesstext teile={z} onSprung={onSprung} />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {zeilen.map((r, j) => (
          <TableRow key={j}>
            {r.map((z, k) => (
              <TableCell key={k} className="px-2 py-1.5 align-top whitespace-normal">
                <Fliesstext teile={z} onSprung={onSprung} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
/* oxlint-enable react/no-array-index-key */
