/* T6: die Elementliste – einfuegen, Text waehlen, verschieben, loeschen. Alles sind Knoepfe und Auswahlfelder (Tastatur). */
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ARTEN, type Knoten } from "@/kern/neutypen/struktogramm_baum";
import {
  behaelter, einfuegen, entfernen, neuerBlock, nummern, schieben, setzeText, versetzen, ziele, type Behaelter,
} from "@/kern/neutypen/struktogramm_bearbeiten";

interface Liste {
  baum: readonly Knoten[];
  bausteine: readonly string[];
  /** `fokus`: wohin die Tastatur danach gehoert (`data-fokus`); das erste nicht gesperrte Ziel gewinnt. */
  aendere: (baum: Knoten[], ...fokus: string[]) => void;
}

export function StruktogrammListe({ baum, bausteine, aufBaum }: {
  baum: readonly Knoten[];
  bausteine: readonly string[];
  aufBaum: (baum: Knoten[]) => void;
}) {
  const wurzel = useRef<HTMLDivElement>(null);
  const fokus = useRef<string[]>([]);
  useEffect(() => {
    if (fokus.current.length === 0) return;
    fokus.current.map((f) => wurzel.current?.querySelector<HTMLElement>(`[data-fokus="${f}"]:not(:disabled)`))
      .find((e) => e)?.focus();
    fokus.current = [];
  });
  const liste: Liste = { baum, bausteine, aendere: (neu, ...ziel) => { fokus.current = ziel; aufBaum(neu); } };
  const namen = nummern(baum);
  return (
    <div ref={wurzel} className="flex flex-col gap-3">
      <Neu {...liste} />
      <Ebene {...liste} hier={baum} namen={namen} />
    </div>
  );
}

function Neu({ baum, aendere }: Liste) {
  const [art, setArt] = useState("anweisung");
  const [wahl, setWahl] = useState("");
  const orte = behaelter(baum);
  const ort: Behaelter | undefined = orte.find((o) => o.schluessel === wahl) ?? orte[0];
  function fuegeEin() {
    if (!ort) return;
    const k = neuerBlock(baum, ort.faelle ? "fall" : art);
    aendere(einfuegen(baum, ort.liste, k), `text-${k.k}`);
  }
  return (
    <fieldset className="m-0 flex flex-wrap items-end gap-2 rounded-md border border-input p-3">
      <legend className="px-1 text-xs font-medium text-muted-foreground">Neuer Block</legend>
      <NativeSelect aria-label="Art des neuen Blocks" value={ort?.faelle ? "fall" : art} disabled={ort?.faelle}
                    onChange={(e) => setArt(e.target.value)}>
        {[...ARTEN].filter(([name]) => (name === "fall") === (ort?.faelle === true))
          .map(([name, info]) => <NativeSelectOption key={name} value={name}>{info.titel}</NativeSelectOption>)}
      </NativeSelect>
      <NativeSelect aria-label="Einfügen in" value={ort?.schluessel ?? ""} onChange={(e) => setWahl(e.target.value)}>
        {orte.map((o) => <NativeSelectOption key={o.schluessel} value={o.schluessel}>{o.name}</NativeSelectOption>)}
      </NativeSelect>
      <Button type="button" variant="secondary" data-fokus="neu" onClick={fuegeEin}>Einfügen</Button>
    </fieldset>
  );
}

function Ebene(p: Liste & { hier: readonly Knoten[]; namen: ReadonlyMap<Knoten, string> }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {p.hier.map((k, i) => (
        <li key={k.k} className="flex min-w-0 flex-col gap-2">
          <Block {...p} k={k} nummer={p.namen.get(k) ?? ""} erster={i === 0} letzter={i === p.hier.length - 1} />
          {k.zweige.map((z, j) => (
            // oxlint-disable-next-line react/no-array-index-key -- die Zweige eines Blocks stehen fest
            <div key={j} className="ml-2 border-l-2 border-input pl-2">
              <p className="m-0 pb-1 text-xs text-muted-foreground">{ARTEN.get(k.art)?.zweige[j]?.[1]}</p>
              <Ebene {...p} hier={z} />
            </div>
          ))}
        </li>
      ))}
    </ul>
  );
}

function Block({ k, nummer, erster, letzter, baum, bausteine, aendere }: Liste & {
  k: Knoten; nummer: string; erster: boolean; letzter: boolean;
}) {
  const name = `Block ${nummer}`;
  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-md border border-input px-2.5 py-2">
      <span className="text-xs font-medium">{`${name}: ${ARTEN.get(k.art)?.titel}${k.fest ? " (vorgegeben)" : ""}`}</span>
      {k.fest ? <span className="font-mono text-[0.8125rem] break-words">{k.text}</span> : (
        <>
          <div className="flex flex-wrap gap-2">
            <NativeSelect aria-label={`Baustein, ${name}`} data-fokus={`text-${k.k}`} className="max-w-full"
                          value={bausteine.includes(k.text) ? k.text : ""}
                          onChange={(e) => aendere(setzeText(baum, k, e.target.value))}>
              <NativeSelectOption value="">— Baustein wählen —</NativeSelectOption>
              {bausteine.map((b) => <NativeSelectOption key={b} value={b}>{b}</NativeSelectOption>)}
            </NativeSelect>
            <Input type="text" aria-label={`Eigener Text, ${name}`} autoComplete="off" spellCheck={false} value={k.text}
                   placeholder="oder eigener Text" onChange={(e) => aendere(setzeText(baum, k, e.target.value))}
                   className="h-8 min-w-40 flex-1 px-2 font-mono text-[0.8125rem]" />
          </div>
          <Griffe k={k} name={name} erster={erster} letzter={letzter} baum={baum} bausteine={bausteine} aendere={aendere} />
        </>
      )}
    </div>
  );
}

function Griffe({ k, name, erster, letzter, baum, aendere }: Liste & {
  k: Knoten; name: string; erster: boolean; letzter: boolean;
}) {
  const orte = ziele(baum, k);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" size="icon-sm" disabled={erster} aria-label={`${name} nach oben`}
              data-fokus={`hoch-${k.k}`} onClick={() => aendere(schieben(baum, k, -1), `hoch-${k.k}`, `runter-${k.k}`)}><ChevronUp strokeWidth={1.75} aria-hidden /></Button>
      <Button type="button" variant="outline" size="icon-sm" disabled={letzter} aria-label={`${name} nach unten`}
              data-fokus={`runter-${k.k}`} onClick={() => aendere(schieben(baum, k, 1), `runter-${k.k}`, `hoch-${k.k}`)}><ChevronDown strokeWidth={1.75} aria-hidden /></Button>
      <NativeSelect aria-label={`Verschieben, ${name}`} data-fokus={`ziel-${k.k}`} value="" disabled={orte.length === 0}
                    onChange={(e) => {
                      const ziel = orte.find((o) => o.schluessel === (e.target.value === "oben" ? "" : e.target.value));
                      if (ziel) aendere(versetzen(baum, k, ziel.liste), `ziel-${k.k}`);
                    }}>
        <NativeSelectOption value="">verschieben in …</NativeSelectOption>
        {orte.map((o) => <NativeSelectOption key={o.schluessel} value={o.schluessel || "oben"}>{o.name}</NativeSelectOption>)}
      </NativeSelect>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`${name} löschen`}
              onClick={() => aendere(entfernen(baum, k), "neu")}><Trash2 strokeWidth={1.75} aria-hidden /></Button>
    </div>
  );
}
