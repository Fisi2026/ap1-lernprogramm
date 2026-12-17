/* T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): liest Frage und Antwort des Diagramms aus rohem JSON. Wirft nie; Kaputtes faellt weg. */
import { istObjekt, istText, istZahl } from "../pruefe.ts";
import { istNamenlos, kardTitel, paletteVon, type ListenName, type Palette } from "./diagramm_paletten.ts";
import type { NeuFrage } from "./vertrag.ts";

type Roh = Readonly<Record<string, unknown>>;
export type Kard = readonly [string, string];

/* ---- was der Lerner eingibt (und was vorgegeben ist) ---- */
export interface Eintrag { name: string; schluessel?: boolean }
export interface Knoten { id: string; art: string; name: string; attribute?: Eintrag[]; methoden?: Eintrag[] }
export interface Kante { von: string; nach: string; art: string; name?: string; kard?: Kard }
export interface Modell { knoten: Knoten[]; kanten: Kante[] }

/* ---- die Loesung ---- */
interface SollEintrag { id: string; namen: string[]; schluessel: boolean; punkte: unknown }
export interface SollKnoten { id: string; art: string; namen: string[]; listen: Array<{ feld: ListenName; titel: string; eintraege: SollEintrag[] }>; punkte: unknown }
export interface SollKante { id: string; art: string; von: string; nach: string; namen: string[]; kard: Kard | null; punkte: unknown; kardPunkte: unknown }
export interface Soll { knoten: SollKnoten[]; kanten: SollKante[] }

export const objekte = (x: unknown): Roh[] => (Array.isArray(x) ? x.filter((o: unknown) => istObjekt(o)) : []);
const objekt = (x: unknown): Roh => (istObjekt(x) ? x : {});
const text = (x: unknown): string => (istText(x) ? x : "");
const texte = (x: unknown): string[] => (Array.isArray(x) ? x.filter((t: unknown) => istText(t)) : []);
const kardAus = (x: unknown): Kard | null => (Array.isArray(x) && x.length === 2 ? [text(x[0]), text(x[1])] : null);

function eintraege(x: unknown): Eintrag[] | undefined {
  const alle = objekte(x).map((e): Eintrag => (e.schluessel === true ? { name: text(e.name), schluessel: true } : { name: text(e.name) }));
  return alle.length > 0 ? alle : undefined;
}
function knoten(k: Roh): Knoten {
  const attribute = eintraege(k.attribute), methoden = eintraege(k.methoden);
  return { id: text(k.id), art: text(k.art), name: text(k.name), ...(attribute && { attribute }), ...(methoden && { methoden }) };
}
function kante(k: Roh): Kante {
  const kard = kardAus(k.kard), name = text(k.name);
  return { von: text(k.von), nach: text(k.nach), art: text(k.art), ...(name && { name }), ...(kard && { kard }) };
}
export function leseModell(werte: unknown): Modell {
  const w = objekt(werte);
  return { knoten: objekte(w.knoten).map(knoten), kanten: objekte(w.kanten).map(kante) };
}
export const leseVorgabe = (frage: NeuFrage): Modell => leseModell(frage.vorgabe);

export function leseSoll(frage: NeuFrage, palette: Palette | undefined = paletteVon(frage.palette)): Soll {
  const soll = objekt(frage.soll);
  return {
    knoten: objekte(soll.knoten).map((k) => ({
      id: text(k.id), art: text(k.art), namen: texte(k.name), punkte: k.punkte,
      listen: (palette?.knoten.get(text(k.art))?.listen ?? []).map((l) => ({
        feld: l.feld, titel: l.titel,
        eintraege: objekte(k[l.feld]).map((e, i) => ({
          id: `${text(k.id)}.${l.kurz}${i}`, namen: texte(e.name), schluessel: e.schluessel === true, punkte: e.punkte })),
      })),
    })),
    kanten: objekte(soll.kanten).map((k) => ({
      id: text(k.id), art: text(k.art), von: text(k.von), nach: text(k.nach), namen: texte(k.name), kard: kardAus(k.kard),
      punkte: k.punkte, kardPunkte: k.kardPunkte })),
  };
}

/** Ein bewertetes Element: `titel` und `loesung` zeigt die Bestaetigung. */
export interface Element { id: string; punkte: number; titel: string; loesung: string; eigene: unknown }

export const kardText = (k: Kard): string => k.map((x) => x.trim() || "?").join(" : ");

/** Alle Elemente in Lesereihenfolge. Punkte: eigene, sonst der Anteil am Block `sammel` (Nutzer-Entscheid 16). */
export function elemente(frage: NeuFrage, palette: Palette | undefined = paletteVon(frage.palette)): Element[] {
  const soll = leseSoll(frage, palette);
  const bloecke = new Map<string, number>();
  for (const b of objekte(frage.sammel)) {
    const ids = texte(b.elemente);
    for (const id of ids) bloecke.set(id, (istZahl(b.punkte) ? b.punkte : 0) / ids.length);
  }
  const element = (id: string, eigene: unknown, titel: string, loesung: string): Element =>
    ({ id, eigene, titel, loesung, punkte: istZahl(eigene) ? eigene : (bloecke.get(id) ?? 0) });
  const artTitel = (art: string): string => palette?.knoten.get(art)?.titel ?? art;
  const namen = new Map([...leseVorgabe(frage).knoten.map((k) => [k.id, k.name.trim() || artTitel(k.art)] as const),
                         ...soll.knoten.map((k) => [k.id, k.namen[0] ?? artTitel(k.art)] as const)]);
  /* Ein namenloser Knoten (Entscheidung …) heisst nach seinem Vorgaenger, sonst nach seinem Nachfolger. */
  const kanten = [...leseVorgabe(frage).kanten, ...soll.kanten];
  const beschreibe = (k: SollKnoten): string => {
    const vor = kanten.find((x) => x.nach === k.id && x.von !== k.id), nach = kanten.find((x) => x.von === k.id && x.nach !== k.id);
    return vor ? `${artTitel(k.art)} nach „${namen.get(vor.von) ?? vor.von}“`
      : nach ? `${artTitel(k.art)} vor „${namen.get(nach.nach) ?? nach.nach}“` : artTitel(k.art);
  };
  return [
    ...soll.knoten.flatMap((k) => {
      const name = k.namen[0] ?? "";
      if (istNamenlos(palette, k.art)) return [element(k.id, k.punkte, beschreibe(k), beschreibe(k))];
      return [element(k.id, k.punkte, `${artTitel(k.art)} ${name}`, k.namen.join(" / "))].concat(
        k.listen.flatMap((l) => l.eintraege.map((e) =>
          element(e.id, e.punkte, `${l.titel} ${e.namen[0] ?? ""} (${name})`, e.namen.join(" / ") + (e.schluessel ? " – Schlüssel" : "")))));
    }),
    ...soll.kanten.flatMap((k) => {
      const enden = `${namen.get(k.von) ?? k.von} – ${namen.get(k.nach) ?? k.nach}`;
      const titel = palette?.kanten.get(k.art)?.titel ?? k.art;
      const selbst = element(k.id, k.punkte, `${titel} ${enden}`, k.namen.length > 0 ? `${enden}: ${k.namen.join(" / ")}` : enden);
      const kt = palette ? kardTitel(palette, k.art) : "Kardinalität";
      return k.kard ? [selbst, element(`${k.id}.kard`, k.kardPunkte, `${kt} ${enden}`, `${enden} = ${kardText(k.kard)}`)] : [selbst];
    }),
  ];
}
