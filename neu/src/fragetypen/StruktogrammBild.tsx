/* T6: die Zeichnung (Nassi-Shneiderman). Nur Anzeige – bedient wird die Elementliste (`StruktogrammListe.tsx`). */
import type { Knoten } from "@/kern/neutypen/struktogramm_baum";

export function StruktogrammBild({ baum }: { baum: readonly Knoten[] }) {
  return (
    <figure aria-label="Struktogramm" className="m-0 border border-foreground/40 text-[0.8125rem]">
      <Folge liste={baum} />
    </figure>
  );
}

function Folge({ liste }: { liste: readonly Knoten[] }) {
  if (liste.length === 0) return <div className="px-2 py-1.5 text-center text-muted-foreground">∅</div>;
  return (
    <div className="flex min-w-0 flex-col divide-y divide-foreground/40">
      {liste.map((k) => <Block key={k.k} k={k} />)}
    </div>
  );
}

const KOPF = "px-2 py-1.5 break-words";

function Block({ k }: { k: Knoten }) {
  const text = k.text || "…";
  const [erster = [], zweiter = []] = k.zweige;
  switch (k.art) {
    case "anweisung": return <div className={`${KOPF} font-mono`}>{text}</div>;
    case "wenn": return (
      <div>
        <div className={`${KOPF} border-b border-foreground/40 text-center`}>{`wenn ${text}`}</div>
        <div className="grid grid-cols-2 divide-x divide-foreground/40">
          {[erster, zweiter].map((z, i) => (
            // oxlint-disable-next-line react/no-array-index-key -- genau zwei Zweige, nie umsortiert
            <div key={i} className="min-w-0">
              <div className="border-b border-foreground/40 px-2 text-center text-xs text-muted-foreground">{i === 0 ? "ja" : "nein"}</div>
              <Folge liste={z} />
            </div>
          ))}
        </div>
      </div>
    );
    case "auswahl": return (
      <div>
        <div className={`${KOPF} border-b border-foreground/40 text-center`}>{`Fallauswahl: ${text}`}</div>
        <div className="flex flex-wrap divide-x divide-foreground/40">
          {erster.map((f) => (
            <div key={f.k} className="min-w-24 flex-1">
              <div className="border-b border-foreground/40 px-2 text-center text-xs break-words">{f.text || "…"}</div>
              <Folge liste={f.zweige[0] ?? []} />
            </div>
          ))}
        </div>
      </div>
    );
    default: return <Schleife k={k} text={text} />;
  }
}

function Schleife({ k, text }: { k: Knoten; text: string }) {
  const unten = k.art === "wiederhole";
  const kopf = <div className={KOPF}>{unten ? `wiederhole bis ${text}` : `${k.art === "solange" ? "solange" : "zähle"} ${text}`}</div>;
  return (
    <div>
      {!unten && kopf}
      <div className={`ml-5 border-l border-foreground/40 ${unten ? "border-b" : "border-t"}`}><Folge liste={k.zweige[0] ?? []} /></div>
      {unten && kopf}
    </div>
  );
}
