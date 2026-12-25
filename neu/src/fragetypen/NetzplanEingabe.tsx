/* T4 (16.12.2026, PLAN_IHK_TYPEN 4.4): der Fragetyp `netzplan` – Vorgangsknoten ausfuellen, kritischen Pfad ankreuzen,
   Projektdauer nennen; danach die Bewertung (alles sicher, Folgefehler zaehlen).
   Antwort: `{ werte: { felder: { [id]: { [feld]: Text } }, kritischerPfad: id[], projektdauer: Text } }`; ist alles leer, `undefined` (2.2).
   ⛔ Gerechnet wird im Kern (`kern/neutypen/netzplan.ts`), angeordnet mit `anordnung`/`kanten` aus `kern/netzplan.ts` (nur lesen).
   ⚠️ Der kritische Pfad wird nicht hervorgehoben – er waere die halbe Loesung. */
import { useId, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { anordnung, kanten, type NetzplanDaten } from "@/kern/netzplan";
import { netzplanTexte, NETZ_FELDER, type NetzFeld } from "@/kern/neutypen/netzplan_rechnen";
import { neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt, istText } from "@/kern/pruefe";
import { cn } from "cn";
import { NeuBestaetigung } from "./Bestaetigung";
import { FalschMarke } from "./FalschMarke";
import type { EingabeProps } from "./vertrag";
import { useRollbar } from "@/lib/useRollbar";

/* Masse des Knotens und der Luecken – die Pfeile rechnen damit. */
const BREIT = 168;
const LUECKE_X = 44;
const LUECKE_Y = 24;
const FELD = "h-7 rounded-[4px] px-1 py-0 text-center font-mono text-[0.75rem] md:text-[0.75rem] focus-visible:ring-[2px] disabled:opacity-80";
const KASTEN = "grid h-7 place-items-center rounded-[4px] bg-muted font-mono text-[0.75rem]";

type Kasten = Partial<Record<NetzFeld, string>>;
type Werte = { felder: Record<string, Kasten>; kritischerPfad: string[]; projektdauer: string };

function leseWerte(w: unknown): Werte {
  const o = istObjekt(w) ? w : {};
  const felder: Record<string, Kasten> = {};
  if (istObjekt(o.felder)) for (const [id, k] of Object.entries(o.felder)) {
    if (istObjekt(k)) felder[id] = Object.fromEntries(NETZ_FELDER.flatMap((f) => (k[f] === undefined ? [] : [[f, String(k[f])]])));
  }
  return {
    felder,
    kritischerPfad: Array.isArray(o.kritischerPfad) ? o.kritischerPfad.filter(istText) : [],
    projektdauer: o.projektdauer === undefined ? "" : String(o.projektdauer),
  };
}

/** Leere Eintraege fallen weg; bleibt nichts, ist die Antwort `undefined` (2.2). */
function aufraeumen(w: Werte): { werte: Partial<Werte> } | undefined {
  const felder = Object.fromEntries(Object.entries(w.felder).flatMap(([id, k]) => {
    const voll = Object.fromEntries(Object.entries(k).filter(([, x]) => x !== undefined && x.trim() !== ""));
    return Object.keys(voll).length ? [[id, voll]] : [];
  }));
  const werte: Partial<Werte> = {
    ...(Object.keys(felder).length ? { felder } : {}),
    ...(w.kritischerPfad.length ? { kritischerPfad: w.kritischerPfad } : {}),
    ...(w.projektdauer.trim() !== "" ? { projektdauer: w.projektdauer } : {}),
  };
  return Object.keys(werte).length ? { werte } : undefined;
}

export function NetzplanEingabe(props: EingabeProps<"netzplan">) {
  const { frage, antwort, aufAntwort, gesperrt, aufgegeben } = props;
  const a = leseAntwort(antwort);
  const stand = leseWerte(a.werte);
  const basis = useId();
  const abgefragt = new Set<NetzFeld>(frage.abfrage.felder);
  const gegeben = frage.gegeben ?? {};
  const mitFp = abgefragt.has("fp") || Object.values(gegeben).some((k) => k.fp !== undefined);
  const daten: NetzplanDaten = useMemo(() => ({
    /* `anordnung`/`kanten` lesen nur id und vorgaenger; die Rechenfelder sind hier ohne Belang. */
    vorgaenge: frage.vorgaenge.map((v) => ({ id: v.id, name: v.name ?? v.id, dauer: v.dauer, vorgaenger: v.vorgaenger.slice(),
      nachfolger: [], faz: 0, fez: 0, saz: 0, sez: 0, gp: 0, fp: 0 })),
    projektdauer: 0, kritisch: [],
  }), [frage.vorgaenge]);

  const setze = (neu: Werte) => aufAntwort(aufraeumen(neu));
  const setzeFeld = (id: string, f: NetzFeld, wert: string) =>
    setze({ ...stand, felder: { ...stand.felder, [id]: { ...stand.felder[id], [f]: wert } } });
  const setzePfad = (id: string, an: boolean) =>
    setze({ ...stand, kritischerPfad: an ? [...stand.kritischerPfad.filter((x) => x !== id), id] : stand.kritischerPfad.filter((x) => x !== id) });

  /* EP1-8: falsch laut Bewertung (Folgefehler zaehlen, sind also nicht falsch); aufgegeben wird nichts beurteilt. */
  const falsch = new Set(gesperrt && !aufgegeben ? neuUrteile(frage, antwort).flatMap((u) => (u.vorschlag ? [] : [u.id])) : []);

  /** Ein Feld im Knoten: vorgegeben (fest), abgefragt (Eingabe) oder leer. */
  const zelle = (id: string, f: NetzFeld) => {
    const vor = gegeben[id]?.[f];
    if (vor !== undefined) return <div className={KASTEN} title={`${f.toUpperCase()} (vorgegeben)`}>{String(vor).replace(".", ",")}</div>;
    if (!abgefragt.has(f)) return <div className={cn(KASTEN, "bg-muted/40")} aria-hidden="true" />;
    const daneben = falsch.has(`${id}.${f}`), marke = `${basis}-${id}-${f}`;
    return (
      <div className="relative">
        <Input type="text" inputMode="decimal" autoComplete="off" disabled={gesperrt} value={stand.felder[id]?.[f] ?? ""}
               onChange={(e) => setzeFeld(id, f, e.target.value)} placeholder={f.toUpperCase()}
               aria-label={`${f.toUpperCase()} für Vorgang ${id}`} aria-describedby={daneben ? marke : undefined}
               className={cn(FELD, daneben && "border-destructive")} />
        {daneben && <FalschMarke id={marke} kurz className="pointer-events-none absolute top-0 right-0.5 text-[0.625rem]" />}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <Vorgangsliste frage={frage} />
      <Zeichnung daten={daten} mitFp={mitFp} zelle={zelle} />
      {frage.abfrage.kritischerPfad === true && (
        <Pfad vorgaenge={frage.vorgaenge} an={stand.kritischerPfad} gesperrt={gesperrt} falsch={falsch.has("kritischerPfad")} aufHaken={setzePfad} />
      )}
      {frage.abfrage.projektdauer === true && (
        <Projektdauer wert={stand.projektdauer} gesperrt={gesperrt} falsch={falsch.has("projektdauer")} aufWert={(w) => setze({ ...stand, projektdauer: w })} />
      )}
      {gesperrt && (
        <NeuBestaetigung {...props} texte={netzplanTexte(frage)} />
      )}
    </div>
  );
}

/** Die Vorgaenge als Tabelle – lesbar auch ohne die Zeichnung (Bildschirmleser, schmaler Bildschirm). */
function Vorgangsliste({ frage }: { frage: EingabeProps<"netzplan">["frage"] }) {
  return (
    <div className="max-w-md">
      <Table className="text-[0.8125rem]">
        <TableCaption className="sr-only">Vorgänge</TableCaption>
        <TableHeader><TableRow><TableHead scope="col">Vorgang</TableHead><TableHead scope="col">Dauer</TableHead><TableHead scope="col">Vorgänger</TableHead></TableRow></TableHeader>
        <TableBody>
          {frage.vorgaenge.map((v) => (
            <TableRow key={v.id}>
              <TableHead scope="row" className="font-normal">{v.name && v.name !== v.id ? `${v.id} – ${v.name}` : v.id}</TableHead>
              <TableCell className="font-mono">{String(v.dauer).replace(".", ",")}</TableCell>
              <TableCell className="font-mono">{v.vorgaenger.length ? v.vorgaenger.join(", ") : "–"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** Das Netz: Pfeile hinter den Knoten. Breiter als der Schirm → nur die Zeichnung rollt (Plan 9, 375 px). */
function Zeichnung({ daten, mitFp, zelle }: { daten: NetzplanDaten; mitFp: boolean; zelle: (id: string, f: NetzFeld) => React.ReactNode }) {
  const { ref, attribute } = useRollbar<HTMLDivElement>("Netzplan, seitlich rollbar");
  const hoch = mitFp ? 150 : 118;
  const plaetze = useMemo(() => anordnung(daten), [daten]);
  const platzVon = new Map(plaetze.map((p) => [p.id, p]));
  const x = (s: number) => s * (BREIT + LUECKE_X), y = (z: number) => z * (hoch + LUECKE_Y);
  const breite = x(Math.max(0, ...plaetze.map((p) => p.spalte))) + BREIT;
  const hoehe = y(Math.max(0, ...plaetze.map((p) => p.zeile))) + hoch;
  return (
    <div ref={ref} {...attribute} className="overflow-x-auto rounded-md border border-input p-3 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset">
      <fieldset className="relative min-w-0" style={{ width: breite, height: hoehe }}>
        <legend className="sr-only">Netzplan</legend>
        <svg className="absolute inset-0" width={breite} height={hoehe} aria-hidden="true">
          {kanten(daten).map((k) => {
            const p = platzVon.get(k.von), q = platzVon.get(k.nach);
            if (!p || !q) return null;
            const x1 = x(p.spalte) + BREIT, y1 = y(p.zeile) + hoch / 2, x2 = x(q.spalte), y2 = y(q.zeile) + hoch / 2;
            return (
              <g key={k.von + "-" + k.nach}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-muted-foreground/50" strokeWidth={1.5} />
                <polygon points={`${x2},${y2} ${x2 - 8},${y2 - 4} ${x2 - 8},${y2 + 4}`} className="fill-muted-foreground/50" />
              </g>
            );
          })}
        </svg>
        {daten.vorgaenge.map((v) => {
          const p = platzVon.get(v.id);
          return p && (
            <fieldset key={v.id} className="absolute flex min-w-0 flex-col gap-1 rounded-lg border bg-card px-2 py-1.5"
                 style={{ left: x(p.spalte), top: y(p.zeile), width: BREIT, height: hoch }}>
              <legend className="sr-only">{`Vorgang ${v.id}`}</legend>
              <div className="grid grid-cols-3 gap-1">{zelle(v.id, "faz")}<div className={KASTEN} title="Dauer (vorgegeben)">{String(v.dauer).replace(".", ",")}</div>{zelle(v.id, "fez")}</div>
              <div className="truncate text-center text-[0.75rem]" title={v.name}>{v.name !== v.id ? `${v.id} ${v.name}` : v.id}</div>
              <div className="grid grid-cols-3 gap-1">{zelle(v.id, "saz")}{zelle(v.id, "gp")}{zelle(v.id, "sez")}</div>
              {mitFp && <div className="grid grid-cols-3 gap-1"><span className="self-center text-right text-[0.6875rem] text-muted-foreground">FP</span>{zelle(v.id, "fp")}</div>}
            </fieldset>
          );
        })}
      </fieldset>
      <p className="mt-3 text-[0.75rem] text-muted-foreground">Oben FAZ · Dauer · FEZ, unten SAZ · GP · SEZ. Erst vorwärts, dann rückwärts.</p>
    </div>
  );
}

function Pfad({ vorgaenge, an, gesperrt, falsch, aufHaken }: {
  vorgaenge: ReadonlyArray<{ id: string; name?: string | undefined }>; an: readonly string[]; gesperrt: boolean; falsch: boolean; aufHaken: (id: string, an: boolean) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-[0.8125rem] font-medium">Kritischer Pfad – welche Vorgänge liegen darauf?</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {vorgaenge.map((v) => (
          <PfadHaken key={v.id} id={v.id} name={v.name} an={an.includes(v.id)} gesperrt={gesperrt} aufHaken={(x) => aufHaken(v.id, x)} />
        ))}
      </div>
      {falsch && <FalschMarke />}
    </fieldset>
  );
}

function PfadHaken({ id, name, an, gesperrt, aufHaken }: { id: string; name?: string | undefined; an: boolean; gesperrt: boolean; aufHaken: (an: boolean) => void }) {
  const htmlId = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={htmlId} checked={an} disabled={gesperrt} onCheckedChange={(c) => aufHaken(c === true)} />
      <Label htmlFor={htmlId} className="text-[0.8125rem] font-normal">{name && name !== id ? `Vorgang ${id} (${name})` : `Vorgang ${id}`}</Label>
    </div>
  );
}

function Projektdauer({ wert, gesperrt, falsch, aufWert }: { wert: string; gesperrt: boolean; falsch: boolean; aufWert: (w: string) => void }) {
  const htmlId = useId();
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor={htmlId} className="text-[0.8125rem] font-medium">Projektdauer</Label>
      <Input id={htmlId} type="text" inputMode="decimal" autoComplete="off" disabled={gesperrt} value={wert}
             aria-describedby={falsch ? `${htmlId}-falsch` : undefined}
             onChange={(e) => aufWert(e.target.value)} className={cn("h-8 w-24 font-mono", falsch && "border-destructive")} />
      {falsch && <FalschMarke id={`${htmlId}-falsch`} />}
    </div>
  );
}
