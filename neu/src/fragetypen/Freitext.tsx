/* freitext und erklaeren — die beiden Typen, die TYP NICHT bewertet.

   ⛔ Der Ablauf ist bewusst derselbe wie in der alten App (app_loeser.js R_TYP.freitext):
      1. schreiben
      2. AUTOMATISCHE EINSCHAETZUNG — ausdruecklich als Naeherung beschriftet
      3. Musterloesung
      4. SELBSTEINSCHAETZUNG mit drei Knoepfen; die Automatik schlaegt einen vor,
         entscheiden tut der Mensch.
   ⚠️ Die Mitte ("teilweise") bucht die Frage NICHT ins Fehler-Deck — so war es schon
      in der alten App, und daran haengt der Lernrhythmus. */
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { einschaetzen } from "@/kern/freitext";
import type { Stufe, AutoBefund, TeilpunkteBefund } from "@/kern/freitext";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import type { EingabeProps } from "./vertrag";
import { istObjekt, istText } from "@/kern/pruefe";

/** Was die Oberflaeche einsammelt: der geschriebene Text und — nach dem Pruefen —
    die Selbsteinschaetzung. `null` in der Mitte heisst "teilweise". */
interface FreitextAntwort {
  text: string;
  selbst?: boolean | null;
}

const STUFE_TEXT: Record<Stufe, string> = {
  richtig: "wahrscheinlich richtig",
  teilweise: "teilweise richtig",
  "unvollständig": "eher unvollständig",
  unklar: "nicht sicher bewertbar",
  leer: "keine Antwort erkannt",
};

/* Farbe nur dort, wo sie etwas bedeutet. Der shadcn-Neutral-Satz kennt nur
   --destructive als Farbe; "richtig" bleibt bewusst neutral-hell statt gruen,
   weil der Satz kein success-Token hat, das nicht erfunden waere. */
const STUFE_RAHMEN: Record<Stufe, string> = {
  richtig: "border-chart-1/40",
  teilweise: "border-input",
  "unvollständig": "border-destructive/50",
  unklar: "border-input",
  leer: "border-destructive/50",
};

function istTeilpunkte(b: AutoBefund | TeilpunkteBefund): b is TeilpunkteBefund {
  return "pflichtGesamt" in b;
}

/* N38 Q1: vorher `(antwort ?? { text: "" }) as FreitextAntwort` – jetzt aus den gepruefteten Feldern. */
function standAus(antwort: unknown): FreitextAntwort {
  const roh: Record<string, unknown> = istObjekt(antwort) ? antwort : {};
  const text = istText(roh.text) ? roh.text : "";
  const selbst = roh.selbst === true || roh.selbst === false || roh.selbst === null ? roh.selbst : undefined;
  return selbst === undefined ? { text } : { text, selbst };
}

function kernText(befund: AutoBefund | TeilpunkteBefund): string {
  if (!istTeilpunkte(befund)) {
    return `${befund.treffer} von ${befund.anzahl} Kernpunkten erkannt (${befund.prozent} %)`;
  }
  const kuer = befund.kuerGesamt
    ? ` (+ ${befund.kuerTreffer} von ${befund.kuerGesamt} Zusatzpunkten)`
    : "";
  /* A130 FT V7: keine Prozentzahl – „3 von 3 Kernpunkten (60 %) → richtig" las sich widerspruechlich (Regel FB-R2a) */
  return `${befund.pflichtTreffer} von ${befund.pflichtGesamt} Kernpunkten getroffen` + kuer;
}

/* Vorschlag wie in der alten App: richtig -> "wusste ich", teilweise -> Mitte,
   leer/unvollstaendig -> "wusste ich nicht", unklar -> kein Vorschlag.
   Die Zahl ist die Stelle in KNOEPFE, -1 = keiner. */
const VORSCHLAG: Record<Stufe, number> = {
  richtig: 1,   /* A130 FT V1: die Automatik bestaetigt nie „Wusste ich" – hoechstens „Teilweise" (Befund FT B1) */
  teilweise: 1,
  "unvollständig": 2,
  unklar: -1,
  leer: 2,
};

const KNOEPFE: ReadonlyArray<{ label: string; wert: boolean | null }> = [
  { label: "Wusste ich", wert: true },
  { label: "Teilweise", wert: null },
  { label: "Wusste ich nicht", wert: false },
];

type Props = EingabeProps<"freitext"> | EingabeProps<"erklaeren">;

/* N37 U4: EIN Props-Typ fuer beide Typen statt Generik – bei generischem `T` loest TS `FrageMitWirkTyp<T>` nicht auf. */
export function Freitext({ frage, antwort, aufAntwort, gesperrt }: Props) {
  const stand = standAus(antwort);

  if (!gesperrt) {
    return <Schreibfeld typ={frage.typ} stand={stand} aufAntwort={aufAntwort} />;
  }

  const befund = einschaetzen(stand.text, frage);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-md border border-input px-3 py-2 text-[0.8125rem] whitespace-pre-wrap text-muted-foreground">
        {stand.text || "— nichts geschrieben —"}
      </div>

      <Einschaetzung befund={befund} />

      {typeof frage.musterloesung === "string" && <Musterloesung text={frage.musterloesung} />}

      <Selbsteinschaetzung stand={stand} vorschlag={VORSCHLAG[befund.stufe]} aufAntwort={aufAntwort} />
    </div>
  );
}

interface StandProps {
  stand: FreitextAntwort;
  aufAntwort: Props["aufAntwort"];
}

function Schreibfeld({ typ, stand, aufAntwort }: StandProps & { typ: Props["frage"]["typ"] }) {
  return (
    <Field className="gap-2">
      {/* N25 P3: Field + Textarea. Der Name bleibt „Deine Antwort“ (Vertrag). */}
      <FieldLabel htmlFor="freitext-antwort" className="text-[0.8125rem] font-normal text-muted-foreground">
        {typ === "erklaeren"
          ? "Erkläre es in eigenen Worten — vollständige Sätze, keine Stichpunkte."
          : "Deine Antwort"}
      </FieldLabel>
      <Textarea
        id="freitext-antwort"
        aria-label="Deine Antwort"
        rows={8}
        value={stand.text}
        onChange={(e) => aufAntwort({ ...stand, text: e.target.value })}
        className="min-h-40 resize-y text-[0.9375rem] leading-relaxed"
        placeholder="Schreib auf, was du weißt …"
      />
    </Field>
  );
}

function Einschaetzung({ befund }: { befund: AutoBefund | TeilpunkteBefund }) {
  return (
    <div className={cn("rounded-md border px-4 py-3", STUFE_RAHMEN[befund.stufe])}>
      <div className="text-[0.9375rem]">
        <b className="font-medium">Automatische Einschätzung:</b> {kernText(befund)} →{" "}
        <b className={cn("font-semibold", befund.stufe === "unvollständig" || befund.stufe === "leer"
          ? "text-destructive" : "text-foreground")}>
          {STUFE_TEXT[befund.stufe]}
        </b>
      </div>
      {/* ⚠️ Diese Zeile steht so auch in der alten App und bleibt: die Automatik ist
          ein Begriffs-Abgleich, keine Bedeutungspruefung. Sie darf sich nicht als
          Urteil ausgeben. */}
      <div className="mt-1.5 text-xs text-muted-foreground">
        Näherung über Begriffs-Abgleich — maßgeblich ist deine eigene Einschätzung.
      </div>
    </div>
  );
}

function Musterloesung({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-input px-4 py-3">
      <b className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Musterlösung
      </b>
      <p className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap">
        {text}
      </p>
    </div>
  );
}

function Selbsteinschaetzung({ stand, vorschlag, aufAntwort }: StandProps & { vorschlag: number }) {
  return (
    <div>
      <div className="mb-2 text-[0.8125rem] text-muted-foreground">
        Deine Selbsteinschätzung — sie zählt für die Statistik:
      </div>
      <div className="flex flex-wrap gap-2">
        {KNOEPFE.map((k, i) => (
          <Button
            key={k.label}
            variant={stand.selbst === k.wert && stand.selbst !== undefined ? "default" : "secondary"}
            onClick={() => aufAntwort({ ...stand, selbst: k.wert })}
          >
            {k.label}
            {i === vorschlag && (
              <span className="ml-1.5 text-xs opacity-70">(Vorschlag)</span>
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}
