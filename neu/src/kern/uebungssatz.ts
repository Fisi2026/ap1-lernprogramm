/* ============================================================================
   PA1 (23.12.2026): DIE FESTEN UEBUNGSPRUEFUNGEN DER SIMULATION

   `pool/sets/uebung_1.json` bis `uebung_3.json` sind Listen von VERWEISEN: Pool-IDs und Teilaufgaben eines Falls
   (`FALL-11a` = erste Teilaufgabe, in der Simulation `FALL-11-t0`). Reihenfolge und Punkte stehen fest, gerechnet und
   gebucht wird danach wie in jeder Simulation (`simulation.ts`).
   ⚠️ Die Uhr steht immer auf 90 Minuten, auch bei anderem `simDauerMin`: Der Satz ist fuer diese Zeit gebaut.
   ⚠️ Fehlt auch nur eine Frage, gibt es den Satz nicht – eine kuerzere Pruefung haette eine falsche Note.
   ============================================================================ */
import type { Frage, SimKarte } from "@/daten/typen";
import type { Fall } from "@/daten/faelle";
import type { Lauf } from "./simablauf";
import { instanziiere } from "./instanz";
import { fallFuerSim, type SimFrage } from "./pruefung.ts";
import { AP1_AUFGABEN, AP1_MINUTEN, istSimKarte } from "./simulation";
import { istObjekt, istText, istZahl, listeAus } from "./pruefe.ts";

interface SatzAufgabe { nr: number; punkte: number; ids: string[] }
export interface Uebungssatz { name: string; aufgaben: SatzAufgabe[] }
/** Ein Satz mit seinen Fragen – fertig zum Starten. */
export interface Satzpruefung { name: string; fragen: SimKarte[]; punkte: number[] }

// Stryker disable next-line all: Vite verlangt hier ein woertliches Argument (Mutation des Musters bricht den Lauf)
const dateien = import.meta.glob<{ default: unknown }>("@pool/sets/uebung_*.json", { eager: true });

const istAufgabe = (x: unknown): x is SatzAufgabe =>
  istObjekt(x) && istZahl(x.nr) && istZahl(x.punkte) && listeAus(istText)(x.ids);

function istSatz(x: unknown): x is Uebungssatz {
  const ok = istObjekt(x) && istText(x.name) && listeAus(istAufgabe)(x.aufgaben) && x.aufgaben.length === AP1_AUFGABEN.length;
  if (!ok) console.error("[Übungsprüfung] unbrauchbarer Satz");
  return ok;
}

/** Die brauchbaren Saetze, nach Namen geordnet; ein kaputter faellt laut heraus. */
export const leseSaetze = (roh: readonly unknown[]): Uebungssatz[] =>
  roh.filter(istSatz).toSorted((a, b) => a.name.localeCompare(b.name, "de"));

export const UEBUNGSSAETZE: Uebungssatz[] = leseSaetze(Object.values(dateien).map((d) => d.default));

/** Die Teilaufgabe hinter `FALL-11a` – so, wie die Simulation sie auch sonst stellt. */
function fallTeil(id: string, faelle: readonly Fall[]): SimFrage | undefined {
  const m = /^(FALL-\d+)([a-z])$/.exec(id);
  const fall = m && faelle.find((f) => f.id === m[1]);
  if (!fall) return undefined;
  const kennung = `${fall.id}-t${m[2]!.charCodeAt(0) - 97}`;
  return fallFuerSim([fall], {})?.teile.find((t) => t.id === kennung);
}

/** Die Teilaufgaben eines Falls neu durchzaehlen: Fehlt im Satz eine, stuende sonst „d)“ gleich nach „b)“. */
function zaehleNeu(karten: readonly SimKarte[]): SimKarte[] {
  const stand = new Map<unknown, number>();
  return karten.map((f) => {
    if (f.fallTitel === undefined || !/^[a-z]\) /.test(f.frage)) return f;
    const n = stand.get(f.fallTitel) ?? 0;
    stand.set(f.fallTitel, n + 1);
    return { ...f, frage: String.fromCharCode(97 + n) + f.frage.slice(1) };
  });
}

/** Loest die Verweise auf – `null`, sobald eine Frage fehlt. */
export function baueSatz(satz: Uebungssatz, pool: readonly Frage[], faelle: readonly Fall[]): Satzpruefung | null {
  const ids = satz.aufgaben.flatMap((a) => a.ids);
  const gesucht = new Set(ids);
  const nachId = new Map<string, SimKarte>(pool.filter((f) => gesucht.has(f.id)).map((f) => [f.id, f]));
  const karten = ids.map((id) => nachId.get(id) ?? fallTeil(id, faelle)).filter((f) => f !== undefined && istSimKarte(f));
  return karten.length === ids.length ? { name: satz.name, fragen: zaehleNeu(karten), punkte: satz.aufgaben.map((a) => a.punkte) } : null;
}

/** Alle Saetze, die der Bestand vollstaendig hergibt. */
export const startbareSaetze = (pool: readonly Frage[], faelle: readonly Fall[]): Satzpruefung[] =>
  UEBUNGSSAETZE.map((s) => baueSatz(s, pool, faelle)).filter((s) => s !== null);

/** Der Lauf dazu. Zahlen werden hier eingesetzt wie in `baueAP1Pruefung`, damit Frage und Bewertung dieselben haben. */
export const satzLauf = (s: Satzpruefung, jetzt: number): Lauf =>
  ({ fragen: s.fragen.map((f) => instanziiere(f)), antworten: {}, markiert: {}, idx: 0, dauerMin: AP1_MINUTEN, startTs: jetzt, punkte: s.punkte, satz: s.name, zeit: { seit: jetzt, ms: {} } });
