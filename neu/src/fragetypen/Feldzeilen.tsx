/* G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): DIE FELDERTABELLE als eigene Komponente – `Felder.tsx` und ab T7 `GanttEingabe.tsx`
   zeichnen damit. Jedes Feld heisst „Spalte, Zeile n“ (Vertrag mit testhilfe/neutypen/felder.stichprobe.ts).
   `mehrfach` und `adresse` baut Paket T2; bis dahin stehen sie als Textfeld da. */
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { istText, istZahl } from "@/kern/pruefe";
import { feldName, istFeld, type Feld, type Zelle } from "./feldzelle";

export function Feldzeilen({ spalten, zeilen, stand, aufWert, gesperrt }: {
  spalten: readonly string[];
  zeilen: ReadonlyArray<readonly Zelle[]>;
  stand: Readonly<Record<string, unknown>>;
  /** `undefined` = das Feld ist wieder leer. */
  aufWert: (id: string, wert: string | number | undefined) => void;
  gesperrt: boolean;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {spalten.map((s, i) => (
            // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
            <TableHead key={i} scope="col" className="px-2 pb-2 text-left text-xs font-medium text-muted-foreground">{s}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {zeilen.map((zeile, r) => (
          // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
          <TableRow key={r}>
            {zeile.map((z, c) => (
              // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
              <TableCell key={c} className="p-1 align-top whitespace-normal">
                {istFeld(z)
                  ? <EinFeld feld={z} name={feldName(spalten, r, c)} wert={stand[z.id]} gesperrt={gesperrt} aufWert={(w) => aufWert(z.id, w)} />
                  : <span className="block px-2 py-1.5 text-[0.8125rem]">{z.fest}</span>}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function EinFeld({ feld, name, wert, gesperrt, aufWert }: {
  feld: Feld;
  name: string;
  wert: unknown;
  gesperrt: boolean;
  aufWert: (wert: string | number | undefined) => void;
}) {
  if (feld.art === "auswahl") {
    return (
      <NativeSelect aria-label={name} disabled={gesperrt} value={istZahl(wert) ? wert : ""} className="w-full min-w-32"
                    onChange={(e) => aufWert(e.target.value === "" ? undefined : Number(e.target.value))}>
        <NativeSelectOption value="">— bitte wählen —</NativeSelectOption>
        {feld.optionen.map((o, i) => <NativeSelectOption key={o} value={i}>{o}</NativeSelectOption>)}
      </NativeSelect>
    );
  }
  const text = istText(wert) ? wert : "";
  const melde = (t: string) => aufWert(t === "" ? undefined : t);
  if (feld.art === "text") {
    return <Textarea aria-label={name} disabled={gesperrt} value={text} rows={2} onChange={(e) => melde(e.target.value)}
                     className="min-h-14 min-w-40 px-2 text-[0.8125rem] disabled:opacity-80" />;
  }
  const einheit = feld.art === "zahl" ? feld.einheit : undefined;
  return (
    <span className="flex items-center gap-1.5">
      <Input type="text" inputMode={feld.art === "zahl" ? "decimal" : "text"} autoComplete="off" spellCheck={false} aria-label={name}
             disabled={gesperrt} value={text} onChange={(e) => melde(e.target.value)}
             className="h-8 min-w-[5.5rem] px-2 font-mono text-[0.8125rem] disabled:opacity-80" />
      {einheit && <span className="text-[0.8125rem] text-muted-foreground">{einheit}</span>}
    </span>
  );
}
