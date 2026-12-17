/* T8a: die Zeichnung – nur Anzeige, angeordnet von `kern/neutypen/diagramm_anordnung.ts`. Alles, was sie zeigt, steht auch in
   den Zeilen darueber; deshalb ein Bild mit einem Namen. Sie rollt in ihrem eigenen Rahmen, nie die Seite. */
import { ordneAn, type Kasten, type Linie, type Punkt } from "@/kern/neutypen/diagramm_anordnung";
import type { Eintrag, Kante, Knoten, Modell } from "@/kern/neutypen/diagramm_lesen";
import { istNamenlos, type Palette } from "@/kern/neutypen/diagramm_paletten";

const ZEILE = 18, KOPF = 26;
/* Geist 12–13 px: rund 7,5 px je Zeichen (geschaetzt, lieber zu breit). */
const textBreite = (s: string): number => s.length * 7.5;

interface KnotenBild { knoten: Knoten; zeilen: Eintrag[] }

export function DiagrammZeichnung({ palette, modell, fest, titel }: { palette: Palette; modell: Modell; fest: ReadonlySet<string>; titel: string }) {
  /* Namenlose Knoten (Start, Entscheidung …) zeigen ihre Art; ohne sie fehlten ihre Kanten im Bild. */
  const bilder = modell.knoten.filter((k) => k.name.trim() !== "" || istNamenlos(palette, k.art)).map((knoten): KnotenBild => ({
    knoten: knoten.name.trim() === "" ? { ...knoten, name: palette.knoten.get(knoten.art)?.titel ?? knoten.art } : knoten, zeilen: (palette.knoten.get(knoten.art)?.listen ?? []).flatMap((l) => knoten[l.feld] ?? []).filter((e) => e.name.trim() !== "") }));
  const da = new Set(bilder.map((b) => b.knoten.id));
  const kanten = modell.kanten.filter((k) => da.has(k.von) && da.has(k.nach));
  if (bilder.length === 0) return null;
  /* Mehrere Kantenarten (include, Vererbung …): ohne Namen steht die Art in der Raute. */
  const kantenText = (k: Kante): string => k.name ?? (palette.kanten.size > 1 ? (palette.kanten.get(k.art)?.titel ?? "") : "");
  const grad = (id: string): number => kanten.reduce((n, k) => n + Number(k.von === id) + Number(k.nach === id), 0);
  const kaesten: Kasten[] = [
    ...bilder.map(({ knoten, zeilen }) => ({ id: knoten.id, hoehe: KOPF + zeilen.length * ZEILE + (zeilen.length > 0 ? 8 : 0),
      breite: Math.max(90, grad(knoten.id) * 48, ...[knoten.name, ...zeilen.map((z) => z.name)].map((t) => textBreite(t) + 20)) })),
    ...kanten.map((k, i) => ({ id: `kante ${i}`, breite: Math.max(48, textBreite(kantenText(k)) * 1.3 + 36), hoehe: 40 })),
  ];
  const linien: Linie[] = kanten.flatMap((k, i) => [{ knoten: k.von, kante: `kante ${i}` }, { knoten: k.nach, kante: `kante ${i}` }]);
  const { breite, hoehe, plaetze, wege } = ordneAn(kaesten, linien);
  return (
    <figure className="flex min-w-0 flex-col gap-1">
      <figcaption className="text-xs font-medium text-muted-foreground">{titel}</figcaption>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollbarer Bereich muss per Tastatur erreichbar sein (axe scrollable-region-focusable) */}
      <section tabIndex={0} aria-label={`${titel}, rollbar`} className="overflow-x-auto rounded-md border border-input p-1">
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- inline gezeichnetes SVG, kein Bild aus einer Datei */}
        <svg role="img" aria-label={`${titel}: ${bilder.length} Kästen, ${kanten.length} Verbindungen`} width={breite} height={hoehe}
             viewBox={`0 0 ${breite} ${hoehe}`} className="block max-w-none text-[0.75rem]">
          {wege.map((w, i) => {
            const kante = kanten[Math.floor(i / 2)], erster = w.punkte[0];
            return (
              // oxlint-disable-next-line react/no-array-index-key -- Index = Linie, zwei je Kante
              <g key={i}>
                <polyline points={w.punkte.map((p) => `${p.x},${p.y}`).join(" ")} className="fill-none stroke-foreground" />
                {erster && <Kardinalitaet text={kante?.kard?.[i % 2 === 0 ? 0 : 1] ?? ""} an={erster} richtung={w.richtung} />}
              </g>
            );
          })}
          {bilder.map((b) => { const p = plaetze.get(b.knoten.id); return p && <KnotenKasten key={b.knoten.id} bild={b} an={p} fest={fest.has(b.knoten.id)} />; })}
          {kanten.map((k, i) => {
            const p = plaetze.get(`kante ${i}`);
            // oxlint-disable-next-line react/no-array-index-key -- Index = Stelle in der Antwort, Kanten haben keine id
            return p && <Raute key={i} text={kantenText(k)} an={p} />;
          })}
        </svg>
      </section>
    </figure>
  );
}

function Kardinalitaet({ text, an, richtung }: { text: string; an: Punkt; richtung: 1 | -1 }) {
  return <text x={an.x + 4} y={an.y + (richtung === 1 ? 13 : -5)} className="fill-foreground font-mono">{text}</text>;
}

function KnotenKasten({ bild: { knoten, zeilen }, an, fest }: { bild: KnotenBild; an: Punkt & Kasten; fest: boolean }) {
  return (
    <g>
      <rect x={an.x} y={an.y} width={an.breite} height={an.hoehe} className={`stroke-foreground ${fest ? "fill-muted" : "fill-card"}`} />
      <text x={an.x + an.breite / 2} y={an.y + 18} textAnchor="middle" className="fill-foreground font-medium">{knoten.name}</text>
      {zeilen.length > 0 && <line x1={an.x} x2={an.x + an.breite} y1={an.y + KOPF} y2={an.y + KOPF} className="stroke-foreground" />}
      {zeilen.map((z, i) => (
        // oxlint-disable-next-line react/no-array-index-key -- Index = Stelle in der Liste
        <text key={i} x={an.x + 8} y={an.y + KOPF + 4 + (i + 1) * ZEILE - 5} className={`fill-foreground ${z.schluessel ? "underline" : ""}`}>{z.name}</text>
      ))}
    </g>
  );
}

function Raute({ text, an }: { text: string; an: Punkt & Kasten }) {
  const x = an.x + an.breite / 2, y = an.y + an.hoehe / 2;
  return (
    <g>
      <polygon points={`${x},${an.y} ${an.x + an.breite},${y} ${x},${an.y + an.hoehe} ${an.x},${y}`} className="fill-card stroke-foreground" />
      <text x={x} y={y + 4} textAnchor="middle" className="fill-foreground">{text}</text>
    </g>
  );
}
