/* T8a: die Zeichnung – nur Anzeige, angeordnet von `kern/neutypen/diagramm_anordnung.ts`. Alles, was sie zeigt, steht auch in
   den Zeilen darueber; deshalb ein Bild mit einem Namen. Sie rollt in ihrem eigenen Rahmen, nie die Seite. */
import { ordneAn, type Anordnung, type Kasten, type Linie, type Punkt } from "@/kern/neutypen/diagramm_anordnung";
import type { Eintrag, Kante, Knoten, Modell } from "@/kern/neutypen/diagramm_lesen";
import { istNamenlos, type Palette } from "@/kern/neutypen/diagramm_paletten";
import { cn } from "cn";

const ZEILE = 18, KOPF = 26;
/* Geist 12–13 px: rund 7,5 px je Zeichen (geschaetzt, lieber zu breit). */
const textBreite = (s: string): number => s.length * 7.5;

/* EP1-17: UML-Formen. Ohne Eintrag ist ein Knoten ein Kasten, eine Verbindung eine schlichte Linie. Nur die Beziehung im
   ER-Diagramm steht selbst in einer Raute. */
const KNOTEN_RAUTE: ReadonlySet<string> = new Set(["entscheidung", "zusammenfuehrung"]);
const KANTE_RAUTE = "beziehung";
type Spitze = "offen" | "dreieck" | "raute" | "volleRaute";
/** Die Spitze sitzt bei „nach“: Ziel, Oberklasse oder Ganzes (Bedeutung in `diagramm_paletten.ts`). */
const SPITZE: ReadonlyMap<string, Spitze> = new Map([
  ["fluss", "offen"], ["include", "offen"], ["extend", "offen"], ["generalisierung", "dreieck"], ["vererbung", "dreieck"],
  ["aggregation", "raute"], ["komposition", "volleRaute"],
]);
const GESTRICHELT: ReadonlySet<string> = new Set(["include", "extend"]);

/** Punkt am Rand der Raute statt an dem ihres Kastens – sonst endet eine Linie neben der Mitte in der Luft. */
function anRaute(p: Punkt, k: Kasten & Punkt): Punkt {
  const tiefe = (k.hoehe / 2) * Math.min(1, Math.abs(p.x - k.x - k.breite / 2) / (k.breite / 2));
  return { x: p.x, y: p.y > k.y + k.hoehe / 2 ? p.y - tiefe : p.y + tiefe };
}
const zug = (punkte: readonly Punkt[]): string => punkte.map((p) => `${p.x},${p.y}`).join(" ");

interface KnotenBild { knoten: Knoten; zeilen: Eintrag[] }

export function DiagrammZeichnung({ palette, modell, fest, titel }: { palette: Palette; modell: Modell; fest: ReadonlySet<string>; titel: string }) {
  /* Namenlose Knoten (Start, Entscheidung …) zeigen ihre Art; ohne sie fehlten ihre Kanten im Bild. */
  const bilder = modell.knoten.filter((k) => k.name.trim() !== "" || istNamenlos(palette, k.art)).map((knoten): KnotenBild => ({
    knoten: knoten.name.trim() === "" ? { ...knoten, name: palette.knoten.get(knoten.art)?.titel ?? knoten.art } : knoten, zeilen: (palette.knoten.get(knoten.art)?.listen ?? []).flatMap((l) => knoten[l.feld] ?? []).filter((e) => e.name.trim() !== "") }));
  const da = new Set(bilder.map((b) => b.knoten.id));
  const kanten = modell.kanten.filter((k) => da.has(k.von) && da.has(k.nach));
  if (bilder.length === 0) return null;
  /* Mehrere Kantenarten (include, Vererbung …): ohne Namen steht die Art an der Verbindung. */
  const kantenText = (k: Kante): string => k.name ?? (palette.kanten.size > 1 ? (palette.kanten.get(k.art)?.titel ?? "") : "");
  const grad = (id: string): number => kanten.reduce((n, k) => n + Number(k.von === id) + Number(k.nach === id), 0);
  const kaesten: Kasten[] = [
    ...bilder.map(({ knoten, zeilen }) => KNOTEN_RAUTE.has(knoten.art) ? { id: knoten.id, ...rautenMass(knoten.name, grad(knoten.id) * 48) } : ({ id: knoten.id, hoehe: KOPF + zeilen.length * ZEILE + (zeilen.length > 0 ? 8 : 0),
      breite: Math.max(90, grad(knoten.id) * 48, ...[knoten.name, ...zeilen.map((z) => z.name)].map((t) => textBreite(t) + 20)) })),
    ...kanten.map((k, i) => ({ id: `kante ${i}`, ...(k.art === KANTE_RAUTE ? rautenMass(kantenText(k), 48)
      : { breite: Math.max(24, textBreite(kantenText(k)) + 12), hoehe: kantenText(k) === "" ? 0 : 24 }) })),
  ];
  const linien: Linie[] = kanten.flatMap((k, i) => [{ knoten: k.von, kante: `kante ${i}` }, { knoten: k.nach, kante: `kante ${i}` }]);
  const { breite, hoehe, plaetze, wege } = ordneAn(kaesten, linien);
  const inRaute = new Set(bilder.flatMap((b) => (KNOTEN_RAUTE.has(b.knoten.art) ? [b.knoten.id] : [])));
  const amKnoten = (w: Weg, id: string): Weg => {
    const [erster, ...rest] = w.punkte, p = plaetze.get(id);
    return erster && p && inRaute.has(id) ? { ...w, punkte: [anRaute(erster, p), ...rest] } : w;
  };
  return (
    <figure className="flex min-w-0 flex-col gap-1">
      <figcaption className="text-xs font-medium text-muted-foreground">{titel}</figcaption>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollbarer Bereich muss per Tastatur erreichbar sein (axe scrollable-region-focusable) */}
      <section tabIndex={0} aria-label={`${titel}, rollbar`} className="overflow-x-auto rounded-md border border-input p-1">
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- inline gezeichnetes SVG, kein Bild aus einer Datei */}
        <svg role="img" aria-label={`${titel}: ${bilder.length} Kästen, ${kanten.length} Verbindungen`} width={breite} height={hoehe}
             viewBox={`0 0 ${breite} ${hoehe}`} className="block max-w-none text-[0.75rem]">
          {/* `ordneAn` legt je Kante zwei Wege an: von → Verbindung und nach → Verbindung. */}
          {kanten.map((k, i) => {
            const von = wege[2 * i], nach = wege[2 * i + 1], mitte = plaetze.get(`kante ${i}`);
            // oxlint-disable-next-line react/no-array-index-key -- Index = Stelle in der Antwort, Kanten haben keine id
            return von && nach && mitte && <Verbindung key={i} kante={k} text={kantenText(k)} mitte={mitte} von={amKnoten(von, k.von)} nach={amKnoten(nach, k.nach)} />;
          })}
          {bilder.map((b) => { const p = plaetze.get(b.knoten.id); return p && <KnotenKasten key={b.knoten.id} bild={b} an={p} fest={fest.has(b.knoten.id)} />; })}
        </svg>
      </section>
    </figure>
  );
}

type Weg = Anordnung["wege"][number];
const rautenMass = (text: string, mindestens: number) => ({ breite: Math.max(48, mindestens, textBreite(text) * 1.3 + 36), hoehe: 40 });

/** Eine Verbindung: durchgehende Linie mit Text darauf und Spitze bei „nach“ – oder mit der ER-Raute in der Mitte. */
function Verbindung({ kante, text, mitte, von, nach }: { kante: Kante; text: string; mitte: Punkt & Kasten; von: Weg; nach: Weg }) {
  const raute = kante.art === KANTE_RAUTE, a = von.punkte[0], b = nach.punkte[0], spitze = SPITZE.get(kante.art);
  const bisRaute = ({ punkte }: Weg): Punkt[] => punkte.map((p, i) => (i === punkte.length - 1 ? anRaute(p, mitte) : p));
  return (
    <g data-kante={kante.art}>
      {(raute ? [bisRaute(von), bisRaute(nach)] : [[...von.punkte, ...nach.punkte.toReversed()]]).map((punkte) => (
        <polyline key={zug(punkte)} points={zug(punkte)} className="fill-none stroke-foreground" strokeDasharray={GESTRICHELT.has(kante.art) ? "5 4" : undefined} />
      ))}
      {a && <Kardinalitaet text={kante.kard?.[0] ?? ""} an={a} richtung={von.richtung} />}
      {b && <Kardinalitaet text={kante.kard?.[1] ?? ""} an={b} richtung={nach.richtung} neben={spitze ? 9 : 4} />}
      {b && spitze && <Pfeilspitze art={spitze} an={b} richtung={nach.richtung} />}
      {raute ? <Raute text={text} an={mitte} /> : text !== "" && (
        <>
          <rect x={mitte.x} y={mitte.y + 3} width={mitte.breite} height={mitte.hoehe - 6} className="fill-card" />
          <text x={mitte.x + mitte.breite / 2} y={mitte.y + mitte.hoehe / 2 + 4} textAnchor="middle" className="fill-foreground">{text}</text>
        </>
      )}
    </g>
  );
}

/** Spitze am Knoten; `richtung` 1 = die Linie verlaesst ihn nach unten. */
function Pfeilspitze({ art, an: { x, y }, richtung: r }: { art: Spitze; an: Punkt; richtung: 1 | -1 }) {
  if (art === "offen") return <polyline data-spitze={art} points={`${x - 5},${y + r * 9} ${x},${y} ${x + 5},${y + r * 9}`} className="fill-none stroke-foreground" />;
  if (art === "dreieck") return <polygon data-spitze={art} points={`${x},${y} ${x + 6},${y + r * 11} ${x - 6},${y + r * 11}`} className="fill-card stroke-foreground" />;
  return <polygon data-spitze={art} points={`${x},${y} ${x + 5},${y + r * 8} ${x},${y + r * 16} ${x - 5},${y + r * 8}`}
                  className={cn("stroke-foreground", art === "raute" ? "fill-card" : "fill-foreground")} />;
}

function Kardinalitaet({ text, an, richtung, neben = 4 }: { text: string; an: Punkt; richtung: 1 | -1; neben?: number }) {
  return <text x={an.x + neben} y={an.y + (richtung === 1 ? 13 : -5)} className="fill-foreground font-mono">{text}</text>;
}

function KnotenKasten({ bild: { knoten, zeilen }, an, fest }: { bild: KnotenBild; an: Punkt & Kasten; fest: boolean }) {
  if (KNOTEN_RAUTE.has(knoten.art)) return <Raute text={knoten.name} an={an} fest={fest} />;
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

function Raute({ text, an, fest = false }: { text: string; an: Punkt & Kasten; fest?: boolean }) {
  const x = an.x + an.breite / 2, y = an.y + an.hoehe / 2;
  return (
    <g>
      <polygon points={`${x},${an.y} ${an.x + an.breite},${y} ${x},${an.y + an.hoehe} ${an.x},${y}`} className={cn("stroke-foreground", fest ? "fill-muted" : "fill-card")} />
      <text x={x} y={y + 4} textAnchor="middle" className="fill-foreground">{text}</text>
    </g>
  );
}
