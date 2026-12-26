/* Die beiden Typen, bei denen gerechnet wird:

     rechenassistent -> Array je Schritt          (Text; numerisch mit Toleranz geprueft)
     kalkulation     -> {"zeile,spalte": Text}    (nur die Loesungszellen)

   ⛔ `rechenassistent` SETZT EINE INSTANZIIERTE FRAGE VORAUS. Im Bestand tragen die
      Schritte Formeln (`s1+dauerB`) und der Fragetext Platzhalter (`{dauerA}`);
      Werte entstehen erst in `instanziiere` (kern/instanz.ts). Bekommt diese
      Eingabe eine rohe Pool-Frage, sagt sie das laut, statt Formeln hinzuschreiben.

   ⚠️ `gradeRechenassistent` prueft numerisch MIT Toleranz (`toleranzFuer`), nicht
      als Zeichenkette: "1.234,50", "1234.5" und "1234,50" sind dieselbe Antwort.
      Deshalb steht unter dem Feld keine Schreibweisen-Vorschrift.
   ⚠️ `gradeKalkulation` ueberspringt feste Zellen (die mit `v`). Nur Zellen mit
      `loesung` werden geprueft — und nur die bekommen hier ein Feld. */
import { useId, type ChangeEvent } from "react";
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";
import { Field, FieldDescription } from "@/components/ui/field";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Loesungskasten } from "./Loesungskasten";
import { FolgeMarke } from "./FalschMarke";
import { Kopfzeile, Zellenfeld } from "./Tabellenteile";
import type { EingabeProps } from "./vertrag";
import { kalkulationsZelle } from "@/kern/bewertung";
import { schrittTreffer, tabellenTreffer } from "@/kern/folgewerte";
import { istObjekt, istText, istZahl, listeAus, listeVon, optional, tabelleVon } from "@/kern/pruefe";

/* N25 P3: Field + Input bzw. InputGroup mit der Einheit als Addon (rechenassistent),
   Table + Input (kalkulation). Die Namen je Feld sind Vertrag (testhilfe/eingabe.treiber.ts). */
const FELD = "h-8 min-w-[5.5rem] px-2 font-mono text-[0.8125rem] disabled:opacity-80";

const KOPF =
  "px-2 pb-2 text-left text-xs font-medium tracking-wider text-muted-foreground uppercase whitespace-normal align-bottom";

interface Schritt {
  text: string;
  einheit?: string;
  formel?: string;
  wert?: number;
  loesung?: string[];
}
/* N38 Q1: Schritte und Zellen werden geprueft statt behauptet. Schritte tragen
   text/einheit/formel/loesung/dezimalen; `wert` setzt erst `instanziiere` (Zahl). */
const istSchritt = (x: unknown): x is Schritt =>
  istObjekt(x) && istText(x.text) && optional(istText)(x.einheit) && optional(istText)(x.formel)
  && optional(istZahl)(x.wert) && optional(listeAus(istText))(x.loesung);

/* ------------------------------------------------------------ rechenassistent */
export function Rechenassistent({ frage, antwort, aufAntwort, gesperrt, teilpunkte }: EingabeProps<"rechenassistent">) {
  const schritte = listeVon(frage.schritte, istSchritt) ?? [];
  const stand: string[] = listeVon(antwort, istText) ?? schritte.map(() => "");

  /* Eine Frage mit Formeln, aber ohne Werte, ist nicht gestellt worden — sie ist
     roh durchgereicht. Das ist ein Fehler im Aufbau, kein Zustand fuer den Lerner. */
  const rohDurchgereicht = schritte.some((s) => s.formel && typeof s.wert !== "number");

  function setze(i: number, wert: string) {
    aufAntwort(schritte.map((_, k) => (k === i ? wert : (stand[k] ?? ""))));
  }

  if (rohDurchgereicht) {
    return (
      <div className="rounded-md border border-destructive/50 px-4 py-3 text-[0.8125rem] leading-relaxed text-destructive">
        Diese Aufgabe wurde nicht gestellt, sondern roh durchgereicht: ihre Schritte tragen
        Formeln statt Werte. Sie muss durch <span className="font-mono">instanziiere</span>{" "}
        (kern/instanz.ts), bevor sie gezeichnet werden darf.
      </div>
    );
  }

  const folge = gesperrt && teilpunkte ? schrittTreffer(frage, stand).folge : undefined;

  return (
    <div className="flex flex-col gap-4">
      <FieldDescription>Rechne Schritt für Schritt. Nachkommastellen mit Komma schreiben, z. B. 2,22.</FieldDescription>

      {schritte.map((s, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
        <SchrittFeld key={i} s={s} nr={i + 1} wert={stand[i] ?? ""} gesperrt={gesperrt} folge={folge?.has(String(i)) === true}
                     aufWert={(wert) => setze(i, wert)} />
      ))}
    </div>
  );
}

function SchrittText({ s, nr }: { s: Schritt; nr: number }) {
  return (
    <div className="flex gap-2 text-[0.875rem] leading-snug">
      <span aria-hidden className="flex-none font-mono text-muted-foreground tabular-nums">
        {nr}.
      </span>
      <span>
        {s.text}
        {s.einheit && (
          <span className="text-muted-foreground"> ({s.einheit})</span>
        )}
      </span>
    </div>
  );
}

function SchrittFeld({
  s, nr, wert, gesperrt, folge, aufWert,
}: {
  s: Schritt;
  nr: number;
  wert: string;
  gesperrt: boolean;
  /** N1: aus einem eigenen falschen Wert richtig weitergerechnet. */
  folge: boolean;
  aufWert: (wert: string) => void;
}) {
  const markeId = useId();
  const eingabe = {
    type: "text", inputMode: "decimal", autoComplete: "off", spellCheck: false,
    disabled: gesperrt, value: wert,
    onChange: (e: ChangeEvent<HTMLInputElement>) => aufWert(e.target.value),
    "aria-label": `Schritt ${nr}: ${s.text}${s.einheit ? ` (${s.einheit})` : ""}`,
    "aria-describedby": folge ? markeId : undefined,
  } as const;
  return (
    <Field className="gap-1.5">
      <SchrittText s={s} nr={nr} />
      <div className="flex items-center gap-2 pl-6">
        {s.einheit ? (
          <InputGroup className="h-8 max-w-56 has-disabled:opacity-80">
            <InputGroupInput {...eingabe} className="disabled:opacity-100 px-2 font-mono text-[0.8125rem]" />
            <InputGroupAddon align="inline-end" aria-hidden>
              <InputGroupText className="text-[0.8125rem] group-has-disabled/input-group:text-foreground">{s.einheit}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        ) : (
          <Input {...eingabe} className={cn(FELD, "max-w-56")} />
        )}
        {gesperrt && (
          <span className="font-mono text-[0.8125rem] text-muted-foreground">
            richtig: {s.loesung?.[0] ?? String(s.wert ?? "")}
          </span>
        )}
      </div>
      {folge && <FolgeMarke id={markeId} className="pl-6" />}
    </Field>
  );
}

/* ---------------------------------------------------------------- kalkulation */
interface Zelle {
  v?: string;
  loesung?: string[];
}
const istZelle = (x: unknown): x is Zelle =>
  istObjekt(x) && optional(istText)(x.v) && optional(listeAus(istText))(x.loesung);

/** Der Schluessel, den kalkulationsZelle liest: "zeile,spalte". */
function zellenSchluessel(r: number, c: number): string {
  return r + "," + c;
}

export function Kalkulation({ frage, antwort, aufAntwort, gesperrt, teilpunkte }: EingabeProps<"kalkulation">) {
  const kopf = listeVon(frage.kopf, istText) ?? [];
  const zeilen = listeVon(frage.zeilen, listeAus(istZelle)) ?? [];
  const stand = tabelleVon(antwort, istText);
  const basis = useId();
  /* EA4-17: je Zelle dieselbe Regel wie die Bewertung. */
  const falsch = (r: number, c: number) =>
    gesperrt && !kalkulationsZelle({ kopf, zeilen, frage: frage.frage }, r, c, stand[zellenSchluessel(r, c)]);
  const folge = gesperrt && teilpunkte ? tabellenTreffer(frage, (r, c) => stand[zellenSchluessel(r, c)]).folge : undefined;
  /* EP1-25: viele Spalten (Netzplan-Tabelle M01-503) → schmalere Felder, sonst rollt die Tabelle auch am PC. */
  const breite = kopf.length > 5 ? "min-w-14" : "min-w-[5.5rem]";

  function setze(r: number, c: number, wert: string) {
    aufAntwort({ ...stand, [zellenSchluessel(r, c)]: wert });
  }

  return (
    <div className="flex flex-col gap-3">
      <FieldDescription>Füll die leeren Zellen aus. Die vorgegebenen Werte bleiben stehen.</FieldDescription>

      <Table>
        <Kopfzeile spalten={kopf} klasse={KOPF} />
        <TableBody>
            {zeilen.map((row, r) => (
              // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
              <TableRow key={r}>
                {row.map((zelle, c) => (
                  // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
                  <TableCell key={c} className="p-1">
                    {Array.isArray(zelle.loesung) ? (
                      <Zellenfeld name={`${kopf[c] ?? `Spalte ${c + 1}`}, Zelle ${r + 1}`} inputMode="decimal"
                                  markeId={`${basis}-${r}-${c}`} falsch={falsch(r, c)} folge={folge?.has(zellenSchluessel(r, c)) === true} gesperrt={gesperrt}
                                  wert={stand[zellenSchluessel(r, c)] ?? ""} setze={(wert) => setze(r, c, wert)}
                                  klasse={cn(FELD, breite)} />
                    ) : (
                      <span className="block px-2 font-mono text-[0.8125rem] whitespace-normal text-muted-foreground">
                        {zelle.v}
                      </span>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {gesperrt && (
        <Loesungskasten titel="Richtige Werte">
          <span className="font-mono text-foreground">
            {zeilen
              .flatMap((row, r) =>
                row.flatMap((zelle, c) =>
                  Array.isArray(zelle.loesung)
                    ? [`${kopf[c]} ${r + 1}: ${zelle.loesung[0]}`]
                    : [],
                ),
              )
              .join("  ·  ")}
          </span>
        </Loesungskasten>
      )}
    </div>
  );
}
