/* Drei Typen, die sich eine Bauweise teilen — jeder liefert genau das, was
   `kern/bewertung.ts` erwartet (belegt in kern/antwortform.ts):

     fehlersuche  -> zeileIndex        (eine Zahl)
     mtf          -> [true, false, …]  (ein Feld von Wahrheitswerten)
     szenario2    -> {s1, s2}          (zwei Indizes, beide muessen stimmen)

   Sie stehen zusammen, weil sie dieselbe Frage stellen: "welches von diesen hier?"
   Getrennte Dateien waeren drei Kopien derselben Liste.

   N25 P3: fehlersuche und szenario2 als Wahlkarten (RadioGroup, Karte aus
   Auswahl.tsx), mtf als ToggleGroup je Aussage. Die Rollen und Namen sind
   Vertrag (testhilfe/eingabe.treiber.ts): `radio` je Zeile, `radio` „Aussage i: wahr|falsch“,
   `radiogroup` „Schritt 1|2“. */
import { useId } from "react";
import { cn } from "cn";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";
import { Karte } from "./Auswahl";
import { inReihenfolge, urteilFuer } from "@/kern/anzeige";
import { useMischer } from "./mischung";
import type { EingabeProps } from "./vertrag";
import { istWahrheit, listeVon, oderNull } from "@/kern/pruefe";

/* ---------------------------------------------------------------- fehlersuche */
export function Fehlersuche({ frage, antwort, aufAntwort, gesperrt }: EingabeProps<"fehlersuche">) {
  const basis = useId();
  const zeilen = Array.isArray(frage.zeilen) ? frage.zeilen : [];
  const gewaehlt = typeof antwort === "number" ? antwort : null;

  return (
    <div className="flex flex-col gap-2">
      <FieldDescription>Welche Zeile enthält den Fehler?</FieldDescription>
      <RadioGroup aria-label="Zeilen" disabled={gesperrt} className="gap-1.5"
                  value={gewaehlt === null ? "" : String(gewaehlt)}
                  onValueChange={(w) => aufAntwort(Number(w))}>
        {zeilen.map((z, i) => {
          const id = `${basis}-${i}`;
          return (
            // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
            <Karte key={i} id={id} i={i} text={z} marke={i + 1}
                   textKlasse="font-mono text-[0.875rem]"
                   /* N48 P1 (10.10.): nach dem Pruefen die fehlerhafte Zeile markieren. */
                   urteil={urteilFuer(gesperrt, i === frage.fehlerZeile, gewaehlt === i)}
                   knopf={<RadioGroupItem id={id} value={String(i)} aria-labelledby={id + "-t"} />} />
          );
        })}
      </RadioGroup>
    </div>
  );
}

/* ----------------------------------------------------------------------- mtf */
export function Mtf({ frage, antwort, aufAntwort, gesperrt, teilpunkte }: EingabeProps<"mtf">) {
  const aussagen = (Array.isArray(frage.aussagen) ? frage.aussagen : []) as Array<{ text: string; wahr?: boolean }>;
  const stand: Array<boolean | null> = listeVon(antwort, oderNull(istWahrheit)) ?? aussagen.map(() => null);

  const basis = useId();
  function setze(i: number, wert: boolean | null) {
    aufAntwort(aussagen.map((_, k) => (k === i ? wert : (stand[k] ?? null))));
  }
  /* Zugprobe P1-02 (10.12.2026): die Aussagen standen in Pool-Reihenfolge (wahr an Stelle 1: 17 von 18, an Stelle 5:
     0 von 7). Gemischt wird nur die Anzeige; die Antwort bleibt ein Feld in Ursprungs-Reihenfolge (gradeMtf).
     ⚠️ „Aussage k“ zaehlt die ANZEIGE-Stelle (k), gesetzt wird der Ursprungs-Index (i). */
  const anzeige = inReihenfolge(aussagen, useMischer().reihenfolge(frage.id + ":aussagen", aussagen.length));

  return (
    <div className="flex flex-col gap-2">
      <FieldDescription>Wahr oder falsch? {teilpunkte ? "Jede richtige Antwort zählt plus, jede falsche minus, nie unter 0 Punkte." + (gesperrt ? "" : " Ein zweiter Klick nimmt die Wahl zurück.") : "Nur alles richtig zählt."}</FieldDescription>
      {anzeige.map(({ wert: a, index: i }, k) => {
        /* N1: offen kostet nichts, falsch einen Punkt – in der Auswertung sahen beide gleich aus. */
        const ausgelassen = teilpunkte === true && typeof stand[i] !== "boolean";
        const falsch = stand[i] !== a.wahr && !ausgelassen;
        return (
        <div key={i} data-urteil={gesperrt ? (ausgelassen ? "offen" : falsch ? "falsch" : "richtig") : undefined}
             className={cn("flex flex-wrap items-start gap-x-3 gap-y-2 rounded-lg border px-4 py-3",
                           gesperrt && falsch && "border-destructive")}>
          {/* N25b: Text mindestens 12rem, sonst rutschen die Knoepfe in die naechste Zeile. */}
          <span id={`${basis}-${i}`} className="min-w-0 grow basis-48 text-[0.9375rem] leading-snug">{a.text}</span>
          {/* Ein zweiter Klick auf die gewählte Seite liefert "". Beim Üben bleibt die Wahl stehen, wie vor P3. In der Simulation leert er
              sie (N1, Nutzer-Entscheid 26.12.2026): falsch kostet dort einen Punkt, offen nicht. */}
          <ToggleGroup type="single" variant="outline" size="sm" disabled={gesperrt}
                       aria-label={`Aussage ${k + 1}`} aria-describedby={`${basis}-${i}`} className="flex-none"
                       value={stand[i] === true ? "wahr" : stand[i] === false ? "falsch" : ""}
                       onValueChange={(w) => { if (w || teilpunkte) setze(i, w ? w === "wahr" : null); }}>
            {(["wahr", "falsch"] as const).map((w) => (
              <ToggleGroupItem key={w} value={w} aria-label={`Aussage ${k + 1}: ${w}`}
                               className="data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
                {w}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {/* N48 P1 (10.10.): nach dem Pruefen steht je Aussage, was richtig ist – als Wort. */}
          {gesperrt && typeof a.wahr === "boolean" && (
            <span className={cn("basis-full text-xs font-medium", falsch ? "text-destructive" : "text-foreground")}>
              {ausgelassen && "nicht beantwortet, "}richtig: {a.wahr ? "wahr" : "falsch"}
            </span>
          )}
        </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- szenario2 */
interface Schritt {
  frage: string;
  optionen: string[];
  loesungIndex: number;
}

export function Szenario2({ frage, antwort, aufAntwort, gesperrt, teilpunkte }: EingabeProps<"szenario2">) {
  const basis = useId();
  const s1 = frage.schritt1 as Schritt | undefined;
  const s2 = frage.schritt2 as Schritt | undefined;
  const stand = (antwort && typeof antwort === "object" ? antwort : {}) as { s1?: number; s2?: number };
  /* N47 A: je Schritt gemischt (gemessen 10.10.: in allen 38 Schritten war Index 0 richtig). */
  const mischer = useMischer();
  /* S7 (Nutzer-Entscheid 25.12.2026, Nr. 6): Schritt 2 verriet oft die Loesung von Schritt 1, darum steht er erst nach
     der Wahl da. Nach dem Pruefen oder Aufgeben immer, ebenso bei einem alten Stand mit Wahl nur in Schritt 2. */
  const zeige2 = gesperrt || typeof stand.s1 === "number" || typeof stand.s2 === "number";

  function block(nr: "s1" | "s2", schritt: Schritt | undefined, titel: string) {
    if (!schritt) return null;
    const w = stand[nr];
    return (
      <FieldSet disabled={gesperrt} className="gap-2">
        <FieldLegend variant="label" className="text-muted-foreground">
          {titel}: {schritt.frage}
        </FieldLegend>
        <RadioGroup aria-label={titel} disabled={gesperrt} className="gap-1.5"
                    value={typeof w === "number" ? String(w) : ""}
                    onValueChange={(v) => aufAntwort({ ...stand, [nr]: Number(v) })}>
          {inReihenfolge(schritt.optionen, mischer.reihenfolge(`${frage.id}:${nr}`, schritt.optionen.length)).map(({ wert: o, index: i }, k) => {
            const id = `${basis}-${nr}-${i}`;
            return (
              <Karte key={i} id={id} i={k} text={o}
                     urteil={urteilFuer(gesperrt, i === schritt.loesungIndex, w === i)}
                     knopf={<RadioGroupItem id={id} value={String(i)} aria-labelledby={id + "-t"} />} />
            );
          })}
        </RadioGroup>
      </FieldSet>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {block("s1", s1, "Schritt 1")}
      {/* Ein Element mit wechselndem Text, damit das Vorleseprogramm das Erscheinen ansagt. */}
      {s2 && !gesperrt && (
        <output className={zeige2 ? "sr-only" : "block text-sm text-muted-foreground"}>
          {zeige2 ? "Schritt 2 ist eingeblendet." : "Schritt 2 erscheint, sobald du in Schritt 1 gewählt hast."}
        </output>
      )}
      {zeige2 && block("s2", s2, "Schritt 2")}
      {/* ⚠️ gradeSzenario2 wertet nur als richtig, wenn BEIDE Schritte stimmen.
          Das gehoert auf den Schirm, sonst raet man beim zweiten Schritt. */}
      <FieldDescription>{teilpunkte ? "Jeder richtige Schritt gibt Teilpunkte." : "Beide Schritte müssen stimmen."}</FieldDescription>
    </div>
  );
}
