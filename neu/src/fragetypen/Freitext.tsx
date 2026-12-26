/* freitext und erklaeren — die beiden Typen, die TYP NICHT bewertet.

   ⛔ Der Ablauf ist bewusst derselbe wie in der alten App (app_loeser.js R_TYP.freitext):
      1. schreiben
      2. AUTOMATISCHE EINSCHAETZUNG — ausdruecklich als Naeherung beschriftet
      3. Musterloesung
      4. SELBSTEINSCHAETZUNG mit drei Knoepfen; die Automatik schlaegt einen vor,
         entscheiden tut der Mensch.
   ⚠️ Die Mitte ("teilweise") bucht die Frage NICHT ins Fehler-Deck — so war es schon
      in der alten App, und daran haengt der Lernrhythmus.
   T1 (16.12.2026, PLAN_IHK_TYPEN 4.1/2.7, Entscheid F7): hat die Frage eine `punkteliste`, ersetzt die Bestaetigung
      der Kernpunkte die drei Knoepfe. Mit `nennungen` gibt es je Nennung ein Feld. Beim Abschluss setzt diese Datei
      `selbst` aus dem Anteil – gebucht wird also weiter nur ueber `selbst`, wie ohne Punkteliste. */
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { leereOffene } from "@/kern/teilpunkte";
import { einschaetzen } from "@/kern/freitext";
import { kbloecke } from "@/kern/kursmd";
import { Texttabelle } from "@/schirme/Fliesstext";
import type { Stufe, AutoBefund, TeilpunkteBefund } from "@/kern/freitext";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { PUNKTELISTE } from "@/kern/neutypen/punkteliste";
import type { NeuAntwort } from "@/kern/neutypen/vertrag";
import { anteil, brauchtBestaetigung } from "@/kern/neutypen/vorschlag";
import type { EingabeProps } from "./vertrag";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import { istObjekt, istText, istWahrheit, listeVon, tabelleVon } from "@/kern/pruefe";

/** Was die Oberflaeche einsammelt: der geschriebene Text und — nach dem Pruefen —
    die Selbsteinschaetzung. `null` in der Mitte heisst "teilweise". */
interface FreitextAntwort {
  text: string;
  selbst?: boolean | null;
  /** T1: je Nennungsfeld ein Text (nur bei `punkteliste.nennungen`); `text` = die Nennungen mit Zeilenumbruch. */
  nennungen?: string[];
  /** T1: die Bestaetigung der Kernpunkte (2.2). */
  bestaetigt?: Record<string, boolean>;
  fertig?: boolean;
}

const STUFE_TEXT: Record<Stufe, string> = {
  richtig: "wahrscheinlich richtig",
  teilweise: "teilweise richtig",
  "unvollständig": "wenig erkannt, prüfe selbst",
  unklar: "nicht sicher bewertbar",
  leer: "keine Antwort erkannt",
};

/* Farbe nur dort, wo sie etwas bedeutet. Der shadcn-Neutral-Satz kennt nur
   --destructive als Farbe; "richtig" bleibt bewusst neutral-hell statt gruen,
   weil der Satz kein success-Token hat, das nicht erfunden waere. */
const STUFE_RAHMEN: Record<Stufe, string> = {
  richtig: "border-chart-1/40",
  teilweise: "border-input",
  "unvollständig": "border-input",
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
  const stand: FreitextAntwort = selbst === undefined ? { text } : { text, selbst };
  const nennungen = listeVon(roh.nennungen, istText);
  if (nennungen) stand.nennungen = nennungen;
  if (istObjekt(roh.bestaetigt)) stand.bestaetigt = tabelleVon(roh.bestaetigt, istWahrheit);
  if (roh.fertig === true) stand.fertig = true;
  return stand;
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

/* Vorschlag wie in der alten App: richtig und teilweise -> Mitte (siehe unten),
   leer -> "wusste ich nicht", unvollstaendig/unklar -> kein Vorschlag (B3).
   Die Zahl ist die Stelle in KNOEPFE, -1 = keiner. */
const VORSCHLAG: Record<Stufe, number> = {
  richtig: 1,   /* A130 FT V1: die Automatik bestaetigt nie „Wusste ich" – hoechstens „Teilweise" (Befund FT B1) */
  teilweise: 1,
  "unvollständig": -1,   /* B3 (22.12.2026): nicht erkannt ist nicht falsch – der Abgleich zaehlt nur Woerter */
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
export function Freitext({ frage, antwort, aufAntwort, gesperrt, nurAnzeige, teilpunkte }: Props) {
  const stand = standAus(antwort);

  const liste = frage.punkteliste;
  const n = liste?.nennungen;

  if (!gesperrt) {
    return n === undefined
      ? <Schreibfeld typ={frage.typ} stand={stand} aufAntwort={aufAntwort} />
      : <Nennungsfelder anzahl={n} stand={stand} aufAntwort={aufAntwort} />;
  }

  /* T1: mit Punkteliste bewertet der Lerner Kernpunkt fuer Kernpunkt statt mit den drei Knoepfen (F7). */
  /* N1: In der Simulation leer abgegeben gibt es keine Nennung zu bestaetigen; auf Papier geloest, genuegen die drei Knoepfe. */
  if (liste && !(teilpunkte && leereOffene(frage, antwort))) {
    return (
      <div className="flex flex-col gap-4">
        <Antworttext text={stand.text} />
        {typeof frage.musterloesung === "string" && <Musterloesung text={frage.musterloesung} />}
        <Kernpunkte liste={liste} muster={frage.musterloesung} stand={stand} aufAntwort={aufAntwort}
                    nurAnzeige={nurAnzeige === true} />
      </div>
    );
  }

  const befund = einschaetzen(stand.text, frage);

  return (
    <div className="flex flex-col gap-4">
      <Antworttext text={stand.text} />

      <Einschaetzung befund={befund} />

      {typeof frage.musterloesung === "string" && <Musterloesung text={frage.musterloesung} />}

      <div data-teil="bewertung" tabIndex={-1}>
        <Selbsteinschaetzung stand={stand} vorschlag={VORSCHLAG[befund.stufe]} aufAntwort={aufAntwort} fest={nurAnzeige === true} />
      </div>
    </div>
  );
}

function Antworttext({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-input px-3 py-2 text-[0.8125rem] whitespace-pre-wrap text-muted-foreground">
      {text || "— nichts geschrieben —"}
    </div>
  );
}

type Liste = NonNullable<Props["frage"]["punkteliste"]>;

/** T1: die Bestaetigung der Kernpunkte. Beim Abschluss wird `selbst` aus dem Anteil gesetzt (2.7) – nur so bucht das Ueben. */
function Kernpunkte({ liste, muster, stand, aufAntwort, nurAnzeige }: StandProps & { liste: Liste; muster: unknown; nurAnzeige: boolean }) {
  const eingabe = stand.nennungen ?? stand.text;
  const urteile = PUNKTELISTE.bewerte(liste, eingabe, muster);
  const maximum = PUNKTELISTE.maximum(liste);
  const hoechstens = PUNKTELISTE.hoechstens(liste, eingabe);
  const texte = new Map<string, ElementText>(PUNKTELISTE.punkte(liste).map((p, i) => [p.id, { name: `Kernpunkt ${i + 1}`, loesung: p.text }]));
  const neu: NeuAntwort = { werte: eingabe, bestaetigt: stand.bestaetigt ?? {}, fertig: stand.fertig === true };
  function melde(a: NeuAntwort) {
    const naechster: FreitextAntwort = { ...stand, bestaetigt: a.bestaetigt };
    if (a.fertig) {
      naechster.fertig = true;
      naechster.selbst = PUNKTELISTE.selbst(anteil(urteile, a.bestaetigt, maximum, hoechstens));
    }
    aufAntwort(naechster);
  }
  /* Nichts zu bestaetigen (leere Antwort, auch nach „Aufgeben“): der Abschluss muss trotzdem moeglich sein, sonst
     bliebe `selbst` leer und die Karte nie gebucht (pruefer-Fund 1). Ergebnis: 0 Punkte → `selbst: false`. */
  const nurAbschluss = !nurAnzeige && !neu.fertig && !brauchtBestaetigung(urteile);
  return (
    <div className="flex flex-col gap-2">
      <Bestaetigung urteile={urteile} texte={texte} maximum={maximum} antwort={neu} aufAntwort={melde}
                    nurAnzeige={nurAnzeige} hoechstens={hoechstens} />
      {nurAbschluss && (
        <Button type="button" className="self-start" onClick={() => melde({ ...neu, fertig: true })}>Bewertung abschließen</Button>
      )}
    </div>
  );
}

/** T1: je Nennung ein Feld; `text` haelt die Nennungen mit Zeilenumbruch (4.1). Alles leer → `undefined`. */
function Nennungsfelder({ anzahl, stand, aufAntwort }: StandProps & { anzahl: number }) {
  const felder = Array.from({ length: anzahl }, (_, i) => stand.nennungen?.[i] ?? "");
  /* Die Felder stehen fest (Nennung 1 … n) – ihr Name ist der Schluessel. */
  const namen = felder.map((_, i) => `Nennung ${i + 1}`);
  function setze(i: number, wert: string) {
    const nennungen = felder.map((t, j) => (j === i ? wert : t));
    const text = nennungen.join("\n").trim();
    aufAntwort(nennungen.every((t) => t.trim() === "") ? undefined : { text, nennungen });
  }
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-[0.8125rem] text-muted-foreground">
        {`Nenne ${anzahl === 1 ? "einen Punkt" : `${anzahl} Punkte`} – je Feld einen. Es zählen nur diese Felder.`}
      </legend>
      {felder.map((t, i) => (
        <Input key={namen[i]} aria-label={namen[i]} value={t} onChange={(e) => setze(i, e.target.value)}
               className="text-[0.9375rem]" />
      ))}
    </fieldset>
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
        <b className={cn("font-semibold", befund.stufe === "leer"
          ? "text-destructive" : "text-foreground")}>
          {STUFE_TEXT[befund.stufe]}
        </b>
      </div>
      {/* ⚠️ Diese Zeile steht so auch in der alten App und bleibt: die Automatik ist
          ein Begriffs-Abgleich, keine Bedeutungspruefung. Sie darf sich nicht als
          Urteil ausgeben. */}
      <div className="mt-1.5 text-xs text-muted-foreground">
        Die App sucht nur nach Fachbegriffen, den Sinn versteht sie nicht. Es zählt deine eigene Einschätzung.
      </div>
    </div>
  );
}

/** EA4-18: Zeilen mit `|` am Anfang bilden eine Tabelle (Schreibtischtest M04-012, M04-106); alles andere bleibt Text, wie es dasteht. */
const TABELLE = /((?:^[ \t]*\|.*(?:\n|$)){2,})/m;

function Musterteil({ text }: { text: string }) {
  const block = TABELLE.test(text) ? kbloecke(text)[0] : undefined;
  if (block?.art === "tabelle") return <Texttabelle kopf={block.kopf} zeilen={block.zeilen} />;
  return <p className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap">{text.trim()}</p>;
}

function Musterloesung({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-input px-4 py-3">
      <b className="mb-1.5 block text-xs font-medium tracking-wider text-muted-foreground uppercase">
        Musterlösung
      </b>
      {TABELLE.test(text) ? (
        /* Schmalere Spalten als im Kurs: die Karte ist nur halb so breit, sonst rollte die Spalte „Ausgabe“ am PC aus dem Bild. */
        <div className="flex flex-col gap-2 [&_td]:px-1.5 [&_th]:min-w-0! [&_th]:px-1.5">
          {text.split(TABELLE).filter((t) => t.trim() !== "").map((t) => <Musterteil key={t} text={t} />)}
        </div>
      ) : (
        <p className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap">
          {text}
        </p>
      )}
    </div>
  );
}

/** `fest` (CR3): gebucht oder aus dem Verlauf. Die Wahl bleibt sichtbar, aendern laesst sie sich nicht mehr – sonst zeigte sie
    etwas anderes, als gebucht ist. `aria-disabled` statt `disabled`: der Fokus bleibt auf dem gedrueckten Knopf. */
function Selbsteinschaetzung({ stand, vorschlag, aufAntwort, fest }: StandProps & { vorschlag: number; fest: boolean }) {
  if (fest && stand.selbst === undefined) return null;
  return (
    <div>
      <div className="mb-2 text-[0.8125rem] text-muted-foreground">
        {fest ? "Deine Selbsteinschätzung:" : "Deine Selbsteinschätzung — sie zählt für die Statistik:"}
      </div>
      <div className="flex flex-wrap gap-2">
        {KNOEPFE.map((k, i) => (
          <Button
            key={k.label}
            variant={stand.selbst === k.wert && stand.selbst !== undefined ? "default" : "secondary"}
            aria-disabled={fest || undefined}
            className={cn(fest && "cursor-default", fest && stand.selbst !== k.wert && "opacity-50")}
            onClick={() => { if (!fest) aufAntwort({ ...stand, selbst: k.wert }); }}
          >
            {k.label}
            {i === vorschlag && !fest && (
              <span className="ml-1.5 text-xs opacity-70">(Vorschlag)</span>
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}
