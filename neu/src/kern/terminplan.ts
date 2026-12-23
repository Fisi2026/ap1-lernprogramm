/* ============================================================================
   TERMINPLAN RECHNEN: Netzplan (Vorwaerts-/Rueckwaertsrechnung ab 0) und Balkenplan (ab Tag 1).
   Aus `referenz/logik.js`, herausgeloest aus `generatoren.ts` (CK1, 23.12.2026): auch die Fragetypen `netzplan` und
   `gantt` rechnen damit und brauchen die Zufallsaufgaben nicht. Gehalten von `generatoren.gleichheit.test.ts`.
   ⚠️ Mutation wie in logik.js: `netzplanBerechne` schreibt faz/fez/saz/sez/gp/fp/nachfolger IN
      die uebergebenen Vorgaenge und gibt dieselben Objekte zurueck; `genNetzplan` liest danach
      die Namen ueber `vg` – beides haengt daran. `ganttBerechne` dagegen arbeitet auf Kopien.
   ============================================================================ */
import { da } from "./da.ts";

export interface NetzplanEingang { id: string; dauer: number; vorgaenger: string[]; [weiteres: string]: unknown }
export interface NetzplanKnoten extends NetzplanEingang {
  name?: string; faz: number; fez: number; saz: number; sez: number; gp: number; fp: number; nachfolger: string[];
}
export interface GanttEingang { id: string; name: string; dauer: number; vorgaenger: string[] }
export interface GanttKnoten extends GanttEingang { start: number; ende: number; spStart: number; spEnde: number; puffer: number }

/* ---- Netzplan (Vorwärts-/Rückwärtsrechnung) ---- */
export function netzplanBerechne(vorgaenge: NetzplanEingang[]): { vorgaenge: NetzplanKnoten[]; projektdauer: number; kritisch: string[] } {
  // vorgaenge: [{id, dauer, vorgaenger:[ids]}] – topologisch sortierbar
  /* N38 Q1: BEGRUENDET STEHEN GELASSEN (auch `vg` in genNetzplan und `as GanttKnoten` in ganttBerechne):
     die Knoten werden IN PLACE ergaenzt (faz, fez, …) – `genNetzplan` liest danach die Namen an denselben
     Objekten. Ein Umbau auf neue Objekte aendert, was der Gleichheitstest vergleicht; eigener Schritt. */
  const vs = vorgaenge as NetzplanKnoten[];
  const map: Record<string, NetzplanKnoten> = {}; vs.forEach((v) => { map[v.id] = v; });
  const knoten = (id: string): NetzplanKnoten => da(map[id], "Netzplan-Vorgang " + id);
  const offen = vs.slice(); let guard = 0;
  while (offen.length && guard++ < 1000) {          // Vorwärtsrechnung
    for (const [i, v] of offen.entries()) {       /* N38 Q1: nach dem splice folgt sofort break */
      if (v.vorgaenger.every((p) => knoten(p).fez != null)) {
        v.faz = v.vorgaenger.length ? Math.max(...v.vorgaenger.map((p) => knoten(p).fez)) : 0;
        v.fez = v.faz + v.dauer;
        offen.splice(i, 1); break;
      }
    }
  }
  const dauer = Math.max(...vs.map((v) => v.fez));
  vs.forEach((v) => {                  // Nachfolger ermitteln
    v.nachfolger = vs.filter((n) => n.vorgaenger.indexOf(v.id) >= 0).map((n) => n.id);
  });
  const offen2 = vs.slice(); guard = 0;
  while (offen2.length && guard++ < 1000) {         // Rückwärtsrechnung
    for (const [j, w] of offen2.entries()) {
      if (w.nachfolger.every((n) => knoten(n).saz != null)) {
        w.sez = w.nachfolger.length ? Math.min(...w.nachfolger.map((n) => knoten(n).saz)) : dauer;
        w.saz = w.sez - w.dauer;
        offen2.splice(j, 1); break;
      }
    }
  }
  vs.forEach((v) => {
    v.gp = v.saz - v.faz;
    v.fp = v.nachfolger.length ? Math.min(...v.nachfolger.map((n) => knoten(n).faz)) - v.fez : dauer - v.fez;
  });
  const kritisch = vs.filter((v) => v.gp === 0).map((v) => v.id);
  return { vorgaenge: vs, projektdauer: dauer, kritisch };
}

/* ---- Gantt / Balkenplan: früheste Terminplanung (Ende-Start-Beziehung, Tag 1 = Projektstart) ---- */
export function ganttBerechne(vg: GanttEingang[]): { vorgaenge: GanttKnoten[]; projektdauer: number; kritisch: string[] } {
  type Arbeit = GanttEingang & Partial<Omit<GanttKnoten, keyof GanttEingang>>;
  const map: Record<string, Arbeit> = {};
  vg.forEach((v) => { map[v.id] = { id: v.id, name: v.name, dauer: v.dauer, vorgaenger: v.vorgaenger.slice() }; });
  const knoten = (id: string): Arbeit => da(map[id], "Gantt-Vorgang " + id);
  // Vorwärts: frühester Start-/End-Tag (Start = 1 wenn kein Vorgänger, sonst max. End-Tag der Vorgänger + 1)
  let offen = vg.map((v) => v.id), guard = 0;
  while (offen.length && guard++ < 300) {
    offen = offen.filter((id) => {
      const v = knoten(id);
      const enden = v.vorgaenger.map((p) => knoten(p).ende);
      if (!enden.every((e): e is number => e != null)) return true;
      let s = 1;
      enden.forEach((e) => { s = Math.max(s, e + 1); });
      v.start = s; v.ende = s + v.dauer - 1;
      return false;
    });
  }
  let projektdauer = 0;
  vg.forEach((v) => { projektdauer = Math.max(projektdauer, knoten(v.id).ende ?? NaN); });   /* wie vorher: ohne Ende NaN */
  // Nachfolger bestimmen
  const nachf: Record<string, string[]> = {}; vg.forEach((v) => { nachf[v.id] = []; });
  vg.forEach((v) => { v.vorgaenger.forEach((p) => { da(nachf[p], "Gantt-Vorgaenger " + p).push(v.id); }); });
  // Rückwärts: spätester Start-/End-Tag und Puffer
  let offen2 = vg.map((v) => v.id); guard = 0;
  while (offen2.length && guard++ < 300) {
    // oxlint-disable-next-line eslint/no-loop-func -- filter laeuft synchron in derselben Runde; projektdauer aendert sich in der Schleife nicht
    offen2 = offen2.filter((id) => {
      const v = knoten(id), starts = da(nachf[id], "Gantt-Nachfolger von " + id).map((s) => knoten(s).spStart);
      if (!starts.every((st): st is number => st != null)) return true;
      let e = projektdauer;
      starts.forEach((st) => { e = Math.min(e, st - 1); });
      v.spEnde = e; v.spStart = e - v.dauer + 1; v.puffer = v.spStart - (v.start ?? NaN);   /* wie vorher: ohne Start NaN */
      return false;
    });
  }
  const vorgaenge = vg.map((v) => {
    const mm = knoten(v.id);
    return { id: mm.id, name: mm.name, dauer: mm.dauer, vorgaenger: mm.vorgaenger, start: mm.start, ende: mm.ende, spStart: mm.spStart, spEnde: mm.spEnde, puffer: mm.puffer } as GanttKnoten;
  });
  const kritisch = vorgaenge.filter((v) => v.puffer === 0).map((v) => v.id);
  return { vorgaenge, projektdauer, kritisch };
}
