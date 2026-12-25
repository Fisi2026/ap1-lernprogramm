/* T7 (16.12.2026, PLAN_IHK_TYPEN 4.7): der Fragetyp `gantt` – je Vorgang Start und Ende, auf Wunsch die Vorgaenger;
   darueber eine Balken-Vorschau, die den Feldern folgt; danach die Bewertung (alles sicher, Folgefehler zaehlen).
   Antwort: `{ werte: { zeiten: { [id]: { start, ende } }, vorgaenger: { [id]: id[] } } }`; ist alles leer, `undefined` (2.2).
   ⛔ Gerechnet wird im Kern (`kern/neutypen/gantt.ts`), gezeichnet mit `Feldzeilen` (nur benutzt).
   ⚠️ Die Vorschau zeigt nur, was der Lerner eingetragen hat (und die vorgegebenen Balken) – nie die Loesung. */
import { achse, fragtBalken, fragtDeps, gegebene, lerner, soll, type Lerner, type Tage } from "@/kern/neutypen/gantt";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt } from "@/kern/pruefe";
import { NeuBestaetigung, type ElementText } from "./Bestaetigung";
import { Feldzeilen } from "./Feldzeilen";
import type { FeldWert, Zelle } from "./feldzelle";
import type { EingabeProps } from "./vertrag";
import { useRollbar } from "@/lib/useRollbar";

type Frage = EingabeProps<"gantt">["frage"];
type Werte = { zeiten: Record<string, { start?: string; ende?: string }>; vorgaenger: Record<string, string[]> };

const nameVon = (v: { id: string; name?: string | undefined }): string => (v.name && v.name !== v.id ? `${v.id} ${v.name}` : v.id);

function leseWerte(frage: Frage, w: unknown): Werte {
  const o = istObjekt(w) ? w : {};
  const zeiten: Werte["zeiten"] = {};
  if (istObjekt(o.zeiten)) for (const [id, z] of Object.entries(o.zeiten)) {
    if (!istObjekt(z)) continue;
    zeiten[id] = { ...(z.start === undefined ? {} : { start: String(z.start) }), ...(z.ende === undefined ? {} : { ende: String(z.ende) }) };
  }
  const l = lerner(frage, w);
  return { zeiten, vorgaenger: Object.fromEntries(frage.vorgaenge.map((v) => [v.id, l.vorgaenger(v.id)])) };
}

/** Leere Eintraege fallen weg; bleibt nichts, ist die Antwort `undefined` (2.2). */
function aufraeumen(w: Werte): { werte: Partial<Werte> } | undefined {
  const zeiten = Object.fromEntries(Object.entries(w.zeiten).flatMap(([id, z]) => (Object.keys(z).length ? [[id, z]] : [])));
  const vorgaenger = Object.fromEntries(Object.entries(w.vorgaenger).filter(([, l]) => l.length > 0));
  const werte: Partial<Werte> = {
    ...(Object.keys(zeiten).length ? { zeiten } : {}),
    ...(Object.keys(vorgaenger).length ? { vorgaenger } : {}),
  };
  return Object.keys(werte).length ? { werte } : undefined;
}

export function GanttEingabe(props: EingabeProps<"gantt">) {
  const { frage, antwort, aufAntwort, gesperrt } = props;
  const a = leseAntwort(antwort);
  const stand = leseWerte(frage, a.werte);
  const fest = gegebene(frage);
  const s = soll(frage);

  return (
    <div className="flex flex-col gap-4">
      <Vorschau frage={frage} lerner={lerner(frage, a.werte)} fest={fest} soll={s} />
      <Zeiten frage={frage} stand={stand} soll={s} gesperrt={gesperrt} aufStand={(neu) => aufAntwort(aufraeumen(neu))} />
      {fragtDeps(frage) && <Abhaengigkeiten frage={frage} stand={stand} gesperrt={gesperrt} aufStand={(neu) => aufAntwort(aufraeumen(neu))} />}
      {gesperrt && (
        <NeuBestaetigung {...props} texte={texte(frage, s)} />
      )}
    </div>
  );
}

interface TabellenProps { frage: Frage; stand: Werte; gesperrt: boolean; aufStand: (neu: Werte) => void }

/** Je Vorgang eine Zeile mit Start und Ende. */
function Zeiten({ frage, stand, soll: s, gesperrt, aufStand }: TabellenProps & { soll: ReadonlyMap<string, Tage> | null }) {
  const mitBalken = fragtBalken(frage);
  const mitDeps = fragtDeps(frage);
  const fest = gegebene(frage);
  const setzeZeit = (id: string, feld: "start" | "ende", wert: FeldWert | undefined) => {
    const z = { ...stand.zeiten[id] };
    if (wert === undefined) delete z[feld];
    else z[feld] = String(wert);
    aufStand({ ...stand, zeiten: { ...stand.zeiten, [id]: z } });
  };
  /** Ein Zeitfeld: vorgegeben oder nicht abgefragt (fest), sonst Eingabe. */
  const zeit = (id: string, feld: "start" | "ende"): Zelle => {
    if (fest.has(id) || !mitBalken) return { fest: String(s?.get(id)?.[feld] ?? "–") };
    return { id: `${id}.${feld}`, art: "zahl", punkte: 0, loesung: [] };
  };
  const zeitStand = Object.fromEntries(Object.entries(stand.zeiten).flatMap(([id, z]) => [[`${id}.start`, z.start], [`${id}.ende`, z.ende]]));

  return (
    <Feldzeilen
      spalten={["Vorgang", `Dauer (${achse(frage).einheit})`, ...(mitDeps ? [] : ["Vorgänger"]), "Start", "Ende"]}
      zeilen={frage.vorgaenge.map((v): Zelle[] => [
        { fest: nameVon(v) }, { fest: String(v.dauer) },
        ...(mitDeps ? [] : [{ fest: v.vorgaenger.join(", ") || "–" }]),
        zeit(v.id, "start"), zeit(v.id, "ende"),
      ])}
      stand={zeitStand} gesperrt={gesperrt}
      aufWert={(feldId, wert) => {
        const punkt = feldId.lastIndexOf(".");
        setzeZeit(feldId.slice(0, punkt), feldId.slice(punkt + 1) === "ende" ? "ende" : "start", wert);
      }} />
  );
}

/** Je Vorgang eine Auswahl-Zeile „Vorgänger von X“ aus den anderen Vorgaengen. */
function Abhaengigkeiten({ frage, stand, gesperrt, aufStand }: TabellenProps) {
  const andere = (id: string) => frage.vorgaenge.filter((v) => v.id !== id);
  const depStand = Object.fromEntries(Object.entries(stand.vorgaenger).map(([id, l]) =>
    [id, andere(id).flatMap((v, i) => (l.includes(v.id) ? [i] : []))]));
  return (
    <Feldzeilen
      spalten={["Abhängigkeit", "Vorgänger"]}
      zeilen={frage.vorgaenge.map((v): Zelle[] => [
        { fest: `Vorgänger von ${nameVon(v)}` },
        { id: v.id, art: "mehrfach", punkte: 0, optionen: andere(v.id).map(nameVon), loesungIndizes: [] },
      ])}
      stand={depStand} gesperrt={gesperrt}
      aufWert={(id, wert) => {
        const optionen = andere(id);
        const an = Array.isArray(wert) ? wert.flatMap((i) => optionen[i]?.id ?? []) : [];
        aufStand({ ...stand, vorgaenger: { ...stand.vorgaenger, [id]: an } });
      }} />
  );
}

/** Name und Musterloesung je Element. */
function texte(frage: Frage, s: ReadonlyMap<string, Tage> | null): ReadonlyMap<string, ElementText> {
  const einheit = achse(frage).einheit;
  return new Map(frage.vorgaenge.flatMap((v): Array<[string, ElementText]> => {
    const t = s?.get(v.id);
    return [
      [`${v.id}.balken`, { name: `Balken ${nameVon(v)}`, loesung: t ? `${einheit} ${t.start} bis ${t.ende}` : "–" }],
      ...v.vorgaenger.map((p): [string, ElementText] =>
        [`${v.id}.nach.${p}`, { name: `Vorgänger von ${v.id}: ${p}`, loesung: `${p} ist Vorgänger von ${v.id}` }]),
    ];
  }));
}

/* Masse der Zeichnung. */
const TAG = 24;
const ZEILE = 24;
const NAMEN = 40;

/** Die Balken nach den Feldern – breiter als der Schirm → nur die Zeichnung rollt (Plan 9, 375 px). */
function Vorschau({ frage, lerner: l, fest, soll: s }: { frage: Frage; lerner: Lerner; fest: ReadonlySet<string>; soll: ReadonlyMap<string, Tage> | null }) {
  const { ref, attribute } = useRollbar<HTMLDivElement>("Balkenplan, seitlich rollbar");
  const { von, bis, einheit } = achse(frage);
  const tage = Array.from({ length: bis - von + 1 }, (_, i) => von + i);
  const breite = NAMEN + tage.length * TAG;
  const hoehe = (frage.vorgaenge.length + 1) * ZEILE;
  /** Von–bis auf der Achse; ausserhalb wird abgeschnitten, Unfertiges oder Verdrehtes zeigt nichts. */
  const balken = (id: string): Tage | null => {
    const start = fest.has(id) ? s?.get(id)?.start ?? null : l.start(id);
    const ende = fest.has(id) ? s?.get(id)?.ende ?? null : l.ende(id);
    if (start === null || ende === null || ende < start || ende < von || start > bis) return null;
    return { start: Math.max(start, von), ende: Math.min(ende, bis) };
  };
  return (
    <figure className="rounded-md border border-input p-3">
      <div ref={ref} {...attribute} className="overflow-x-auto focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset">
        <svg width={breite} height={hoehe} aria-hidden="true">
          {tage.map((t, i) => (
            <g key={t}>
              <line x1={NAMEN + i * TAG} y1={ZEILE} x2={NAMEN + i * TAG} y2={hoehe} className="stroke-muted-foreground/20" />
              <text x={NAMEN + i * TAG + TAG / 2} y={ZEILE - 8} textAnchor="middle" className="fill-muted-foreground text-[0.625rem]">{t}</text>
            </g>
          ))}
          {frage.vorgaenge.map((v, r) => {
            const b = balken(v.id);
            return (
              <g key={v.id}>
                <text x={4} y={(r + 1) * ZEILE + 16} className="fill-foreground text-[0.75rem]">{v.id}</text>
                {b && (
                  <rect data-vorgang={v.id} x={NAMEN + (b.start - von) * TAG + 1} y={(r + 1) * ZEILE + 4} rx={3}
                        width={(b.ende - b.start + 1) * TAG - 2} height={ZEILE - 8} className={fest.has(v.id) ? "fill-muted-foreground/50" : "fill-primary"} />
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-2 text-[0.75rem] text-muted-foreground">{`Zeitachse in ${einheit} ${von} bis ${bis}. Ende-Start-Beziehung, ${einheit} 1 = Projektstart.`}</figcaption>
    </figure>
  );
}
