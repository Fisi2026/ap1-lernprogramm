/* T8a: die Zeilen-Eingabe des Diagramms. Vertrag mit testhilfe/neutypen/diagramm.stichprobe.ts sind die Feldnamen
   „Entität 1: Name“, „Entität 1, Attribut 2: Name“, „Beziehung 1: von“ … (Titel aus der Palette). */
import { useId } from "react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import type { Eintrag, Kante, Knoten, Modell } from "@/kern/neutypen/diagramm_lesen";
import { istNamenlos, kardTitel, type ListenFeld, type Palette } from "@/kern/neutypen/diagramm_paletten";
import { ersetzt, kanteAus, knotenAus, kuerze, kuerzeListe, neueId, nurWennVoll } from "@/kern/neutypen/diagramm_zeilen";

interface Rahmen { palette: Palette; gesperrt: boolean }

export function DiagrammZeilen({ palette, vorgabe, eigen, gesperrt, aufModell }: Rahmen & {
  vorgabe: Modell;
  eigen: Modell;
  aufModell: (m: Modell) => void;
}) {
  const standard = palette.knoten.keys().next().value ?? "";
  const kantenStandard = palette.kanten.keys().next().value ?? "";
  const melde = (m: Modell) => aufModell(kuerze(m, standard, kantenStandard));
  const ids = [...vorgabe.knoten, ...eigen.knoten].map((k) => k.id);
  const neuerKnoten: Knoten = { id: neueId(ids), art: standard, name: "" };
  const neueKante: Kante = { von: "", nach: "", art: kantenStandard };
  /* Namenlose Knoten (Start, Entscheidung …) heissen in der Auswahl nach Art und Zeile. */
  const titel = (k: Knoten) => palette.knoten.get(k.art)?.titel ?? "";
  const wahl = [...vorgabe.knoten.map((k) => ({ id: k.id, name: k.name.trim() || `${titel(k)} (vorgegeben)` })),
    ...eigen.knoten.map((k, i) => ({ id: k.id, name: k.name.trim() || `${titel(k)} ${i + 1}${istNamenlos(palette, k.art) ? "" : " (ohne Namen)"}` }))];
  return (
    <div className="flex flex-col gap-3">
      {[...eigen.knoten, ...(gesperrt ? [] : [neuerKnoten])].map((k, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- Index = Stelle: die leere Zeile wird beim Tippen zur echten und behaelt den Fokus
        <KnotenZeile key={i} nr={i + 1} knoten={k} neu={i === eigen.knoten.length} palette={palette} gesperrt={gesperrt}
                     aufKnoten={(x) => melde({ ...eigen, knoten: ersetzt(eigen.knoten, i, x) })}
                     aufLoeschen={() => aufModell(knotenAus(eigen, i))} />
      ))}
      {wahl.length + eigen.kanten.length > 0 && [...eigen.kanten, ...(gesperrt ? [] : [neueKante])].map((k, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- wie oben
        <KantenZeile key={i} nr={i + 1} kante={k} neu={i === eigen.kanten.length} palette={palette} gesperrt={gesperrt} wahl={wahl}
                     aufKante={(x) => melde({ ...eigen, kanten: ersetzt(eigen.kanten, i, x) })}
                     aufLoeschen={() => aufModell(kanteAus(eigen, i))} />
      ))}
    </div>
  );
}

/** Nach dem Loeschen steht der Fokus im ersten Feld derselben Stelle – dort ist dann die naechste (oder die leere) Zeile. */
function Loeschen({ name, ziel, aufLoeschen }: { name: string; ziel: string; aufLoeschen: () => void }) {
  return (
    <Button type="button" variant="ghost" size="icon-sm" aria-label={`${name} löschen`}
            onClick={() => { document.getElementById(ziel)?.focus(); aufLoeschen(); }}>
      <XIcon aria-hidden="true" />
    </Button>
  );
}

function Textfeld({ id, name, sicht, wert, gesperrt, aufWert, breit = "min-w-0 flex-1" }: {
  id?: string; name: string; sicht: string; wert: string; gesperrt: boolean; aufWert: (w: string) => void; breit?: string;
}) {
  return (
    <Input id={id} type="text" autoComplete="off" spellCheck={false} aria-label={name} placeholder={sicht} disabled={gesperrt} value={wert}
           onChange={(e) => aufWert(e.target.value)} className={`h-8 px-2 text-[0.8125rem] disabled:opacity-80 ${breit}`} />
  );
}

const KASTEN = "min-w-0 gap-2 rounded-md border border-input px-3 py-2";

function KnotenZeile({ nr, knoten, neu, palette, gesperrt, aufKnoten, aufLoeschen }: Rahmen & {
  nr: number; knoten: Knoten; neu: boolean; aufKnoten: (k: Knoten) => void; aufLoeschen: () => void;
}) {
  const id = useId(), art = palette.knoten.get(knoten.art), name = `${art?.titel ?? knoten.art} ${nr}`;
  return (
    <FieldSet className={KASTEN}>
      <FieldLegend variant="label" className="mb-0 text-xs">{neu ? `${name} (neu)` : name}</FieldLegend>
      <div className="flex flex-wrap items-center gap-1.5">
        {palette.knoten.size > 1 && (
          <Artwahl name={`${name}: Art`} arten={palette.knoten} art={knoten.art} gesperrt={gesperrt} aufArt={(x) => aufKnoten({ ...knoten, art: x })} />
        )}
        <Textfeld id={id} name={`${name}: Name`} sicht={art?.namenlos ? "Bezeichnung (frei, nicht bewertet)" : "Name"} wert={knoten.name} gesperrt={gesperrt}
                  breit={art?.namenlos ? "min-w-52 flex-1" : "min-w-36 flex-1"} aufWert={(w) => aufKnoten({ ...knoten, name: w })} />
        {!neu && !gesperrt && <Loeschen name={name} ziel={id} aufLoeschen={aufLoeschen} />}
      </div>
      {!neu && art?.listen.map((l) => (
        <Liste key={l.feld} knotenName={name} feld={l} eintraege={knoten[l.feld] ?? []} gesperrt={gesperrt}
               aufListe={(x) => aufKnoten({ ...knoten, [l.feld]: x })} />
      ))}
    </FieldSet>
  );
}

function Liste({ knotenName, feld, eintraege, gesperrt, aufListe }: {
  knotenName: string; feld: ListenFeld; eintraege: readonly Eintrag[]; gesperrt: boolean; aufListe: (x: Eintrag[]) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5 pl-3">
      {[...eintraege, ...(gesperrt ? [] : [{ name: "" }])].map((e: Eintrag, i) => {
        const name = `${knotenName}, ${feld.titel} ${i + 1}`, neu = i === eintraege.length;
        return (
          // oxlint-disable-next-line react/no-array-index-key -- Index = Stelle, wie bei den Knoten
          <div key={i} className="flex items-center gap-1.5">
            <Textfeld id={`${id}${i}`} name={`${name}: Name`} sicht={feld.titel} wert={e.name} gesperrt={gesperrt}
                      aufWert={(w) => aufListe(kuerzeListe(ersetzt(eintraege, i, { ...e, name: w })))} />
            {feld.schluessel && !neu && (
              <Label className="gap-1.5 text-xs font-normal">
                <Checkbox aria-label={`${name}: Schlüssel`} checked={e.schluessel === true} disabled={gesperrt}
                          onCheckedChange={(c) => aufListe(ersetzt(eintraege, i, { name: e.name, ...(c === true && { schluessel: true }) }))} />
                Schlüssel
              </Label>
            )}
            {!neu && !gesperrt && <Loeschen name={name} ziel={`${id}${i}`} aufLoeschen={() => aufListe(eintraege.filter((_, j) => j !== i))} />}
          </div>
        );
      })}
    </div>
  );
}

function Artwahl({ name, arten, art, gesperrt, aufArt }: {
  name: string; arten: ReadonlyMap<string, { titel: string }>; art: string; gesperrt: boolean; aufArt: (art: string) => void;
}) {
  return (
    <NativeSelect aria-label={name} disabled={gesperrt} value={art} onChange={(e) => aufArt(e.target.value)}>
      {[...arten].map(([k, a]) => <NativeSelectOption key={k} value={k}>{a.titel}</NativeSelectOption>)}
    </NativeSelect>
  );
}

/** CR3: eine Art ohne Multiplizitaet nimmt sie mit weg – sonst blieb sie unsichtbar in Antwort und Zeichnung stehen. */
function mitArt(k: Kante, art: string, hatKard: boolean): Kante {
  const neu = { ...k, art };
  if (!hatKard) delete neu.kard;
  return neu;
}

function KantenZeile({ nr, kante, neu, palette, gesperrt, wahl, aufKante, aufLoeschen }: Rahmen & {
  nr: number; kante: Kante; neu: boolean; wahl: ReadonlyArray<{ id: string; name: string }>;
  aufKante: (k: Kante) => void; aufLoeschen: () => void;
}) {
  const id = useId(), art = palette.kanten.get(kante.art), name = `${art?.titel ?? kante.art} ${nr}`;
  const kard = kante.kard ?? ["", ""];
  const ende = (seite: "von" | "nach", i: 0 | 1) => (
    <div className="flex min-w-0 items-center gap-1.5">
      <NativeSelect id={i === 0 ? id : undefined} aria-label={`${name}: ${seite}`} disabled={gesperrt} value={kante[seite]} className="min-w-0 flex-1"
                    onChange={(e) => aufKante({ ...kante, [seite]: e.target.value })}>
        <NativeSelectOption value="">{`— ${seite} —`}</NativeSelectOption>
        {wahl.map((k) => <NativeSelectOption key={k.id} value={k.id}>{k.name}</NativeSelectOption>)}
      </NativeSelect>
      {art?.kard && (
        <Textfeld name={`${name}: ${kardTitel(palette, kante.art)} bei „${seite}“`} sicht={kardTitel(palette, kante.art).slice(0, 5) + "."} wert={kard[i]} gesperrt={gesperrt} breit="w-[5.25rem] shrink-0"
                  aufWert={(w) => aufKante(nurWennVoll({ ...kante, kard: i === 0 ? [w, kard[1]] : [kard[0], w] }))} />
      )}
    </div>
  );
  return (
    <FieldSet className={KASTEN}>
      <FieldLegend variant="label" className="mb-0 text-xs">{neu ? `${name} (neu)` : name}</FieldLegend>
      {ende("von", 0)}
      <div className="flex flex-wrap items-center gap-1.5">
        {palette.kanten.size > 1 && (
          <Artwahl name={`${name}: Art`} arten={palette.kanten} art={kante.art} gesperrt={gesperrt} aufArt={(x) => aufKante(mitArt(kante, x, !!palette.kanten.get(x)?.kard))} />
        )}
        <Textfeld name={`${name}: Name`} sicht={art?.nameTitel ?? "Name der Verbindung"} wert={kante.name ?? ""} gesperrt={gesperrt} breit="min-w-40 flex-1"
                  aufWert={(w) => aufKante(nurWennVoll({ ...kante, name: w }))} />
        {!neu && !gesperrt && <Loeschen name={name} ziel={id} aufLoeschen={aufLoeschen} />}
      </div>
      {ende("nach", 1)}
      {art?.richtung && <p className="text-xs text-muted-foreground">{art.richtung}</p>}
    </FieldSet>
  );
}
