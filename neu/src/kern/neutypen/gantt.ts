/* ============================================================================
   T7 (16.12.2026, PLAN_IHK_TYPEN 4.7): GANTT – je Vorgang Start- und Endtag, dazu auf Wunsch die Vorgaenger.
   Elemente: je nicht vorgegebenem Balken EINES (`B.balken`, Start UND Ende muessen stimmen), je Abhaengigkeit ein Paar (`B.nach.A`).
   Alle sicher. Soll: `ganttBerechne` (Tag 1 = Projektstart, Start = max. Ende der Vorgaenger + 1) – anders als der Netzplan ab 0.
   Folgefehler: ein Balken zaehlt auch, wenn er aus den Enden DES LERNERS richtig gerechnet ist.
   Ueberzaehlig angekreuzte Vorgaenger heben in ihrer Zeile je ein richtiges Paar auf – sonst braechte „alles ankreuzen“ volle Punkte.
   Antwort: `werte = { zeiten: { [id]: { start, ende } }, vorgaenger: { [id]: id[] } }`.
   ============================================================================ */
import { ganttBerechne } from "../generatoren.ts";
import { istObjekt, istText, istZahl } from "../pruefe.ts";
import { fehlerDerVorgaenge, vorgaenge, type Vorgang } from "./netzplan_rechnen.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import { saubereZahl } from "./zahlfeld.ts";
import type { ElementUrteil, Need, NeuFrage, NeuTyp } from "./vertrag.ts";

export interface Tage { start: number; ende: number }
export interface Achse { von: number; bis: number; einheit: string }

const FOLGE = "Folgefehler: aus deinen Vorwerten richtig gerechnet.";
const ABZUG = "Abzug: in dieser Zeile ist ein Vorgänger zu viel angekreuzt.";
/** So lang darf die Zeitachse hoechstens sein (die Vorschau zeichnet jeden Tag). */
const MAX_TAGE = 366;

export function achse(frage: NeuFrage): Achse {
  const z = istObjekt(frage.zeitachse) ? frage.zeitachse : {};
  const von = istZahl(z.von) && Number.isFinite(z.von) ? z.von : 1;
  const bis = istZahl(z.bis) && Number.isFinite(z.bis) ? Math.min(z.bis, von + MAX_TAGE) : von;
  return { von, bis: Math.max(von, bis), einheit: istText(z.einheit) ? z.einheit : "Tag" };
}

export const fragtBalken = (frage: NeuFrage): boolean => istObjekt(frage.abfrage) && frage.abfrage.balken === true;
export const fragtDeps = (frage: NeuFrage): boolean => istObjekt(frage.abfrage) && frage.abfrage.abhaengigkeiten === true;
/** Die vorgezeichneten (nicht abgefragten) Vorgaenge. */
export const gegebene = (frage: NeuFrage): ReadonlySet<string> => new Set(Array.isArray(frage.gegeben) ? frage.gegeben.filter(istText) : []);

function fehler(frage: NeuFrage): string[] {
  const aus = fehlerDerVorgaenge(frage);
  if (vorgaenge(frage).some((v) => !Number.isInteger(v.dauer) || v.dauer < 1 || v.dauer > MAX_TAGE)) aus.push("vorgaenge (dauer ganze Zahl von 1 bis 366)");
  return aus;
}

/** Die Musterloesung je Vorgang – `null` bei kaputten Daten (wirft nie). */
export function soll(frage: NeuFrage): ReadonlyMap<string, Tage> | null {
  if (fehler(frage).length > 0) return null;
  try {
    return new Map(ganttBerechne(vorgaenge(frage)).vorgaenge.map((k) => [k.id, { start: k.start, ende: k.ende }]));
  } catch { return null; }
}

interface GanttElement { id: string; punkte: number; vorgang: string; vorgaenger?: string }

function elemente(frage: NeuFrage): GanttElement[] {
  const vs = vorgaenge(frage);
  const gw = istObjekt(frage.gewichte) ? frage.gewichte : {};
  const punkte = (x: unknown) => (istHalbePunkte(x) && istZahl(x) ? x : 0);
  const fest = gegebene(frage);
  const balken = fragtBalken(frage) ? vs.filter((v) => !fest.has(v.id)).map((v) => ({ id: `${v.id}.balken`, punkte: punkte(gw.balken), vorgang: v.id })) : [];
  const paare = fragtDeps(frage)
    ? vs.flatMap((v) => v.vorgaenger.map((p) => ({ id: `${v.id}.nach.${p}`, punkte: punkte(gw.abhaengigkeit), vorgang: v.id, vorgaenger: p })))
    : [];
  return [...balken, ...paare];
}

export interface Lerner { start(id: string): number | null; ende(id: string): number | null; vorgaenger(id: string): string[] }
export function lerner(frage: NeuFrage, werte: unknown): Lerner {
  const w = istObjekt(werte) ? werte : {};
  const zeiten = istObjekt(w.zeiten) ? w.zeiten : {};
  const deps = istObjekt(w.vorgaenger) ? w.vorgaenger : {};
  const { einheit } = achse(frage);
  const ids = new Set(vorgaenge(frage).map((v) => v.id));
  const tag = (id: string, feld: "start" | "ende"): number | null => {
    const z = Object.hasOwn(zeiten, id) ? zeiten[id] : undefined;
    const x = istObjekt(z) && Object.hasOwn(z, feld) ? z[feld] : undefined;
    if (istZahl(x)) return Number.isFinite(x) ? x : null;
    return istText(x) && x.trim() !== "" ? saubereZahl(x, einheit) : null;
  };
  return {
    start: (id) => tag(id, "start"),
    ende: (id) => tag(id, "ende"),
    vorgaenger: (id) => {
      const l = Object.hasOwn(deps, id) ? deps[id] : undefined;
      return Array.isArray(l) ? [...new Set(l.filter(istText))].filter((p) => p !== id && ids.has(p)) : [];
    },
  };
}

/** Ist der Balken folgerichtig aus den Werten des Lerners? Nur fuer Vorgaenge mit Vorgaengern: der Anfang ist immer Tag 1. */
function folgt(frage: NeuFrage, s: ReadonlyMap<string, Tage>, l: Lerner, v: Vorgang, ist: Tage): boolean {
  if (v.vorgaenger.length === 0 || ist.ende !== ist.start + v.dauer - 1) return false;
  /* Mit Abfrage zaehlen die angekreuzten Vorgaenger; ohne eigenes Kreuz gibt es nichts, woraus man folgern koennte. */
  const vor = fragtDeps(frage) ? l.vorgaenger(v.id) : v.vorgaenger;
  if (vor.length === 0) return false;
  const fest = gegebene(frage);
  const enden = vor.map((p) => (fest.has(p) || !fragtBalken(frage) ? undefined : l.ende(p)) ?? s.get(p)?.ende ?? Number.NaN);
  return ist.start === Math.max(...enden) + 1;
}

function urteil(frage: NeuFrage, s: ReadonlyMap<string, Tage>, l: Lerner, e: GanttElement): Pick<ElementUrteil, "vorschlag" | "grund"> {
  const v = vorgaenge(frage).find((x) => x.id === e.vorgang);
  if (!v) return { vorschlag: false };
  if (e.vorgaenger !== undefined) {
    const an = l.vorgaenger(v.id);
    if (!an.includes(e.vorgaenger)) return { vorschlag: false };
    const zuViel = an.filter((p) => !v.vorgaenger.includes(p)).length;
    const richtig = v.vorgaenger.filter((p) => an.includes(p));
    return richtig.indexOf(e.vorgaenger) < richtig.length - zuViel ? { vorschlag: true } : { vorschlag: false, grund: ABZUG };
  }
  const start = l.start(v.id), ende = l.ende(v.id), recht = s.get(v.id);
  if (start === null || ende === null || !recht) return { vorschlag: false };
  if (start === recht.start && ende === recht.ende) return { vorschlag: true };
  return folgt(frage, s, l, v, { start, ende }) ? { vorschlag: true, grund: FOLGE } : { vorschlag: false };
}

function maximum(frage: NeuFrage): number {
  return Math.round(elemente(frage).reduce((n, e) => n + e.punkte, 0) * 1e6) / 1e6;
}

interface Muster { zeiten?: Record<string, { start: string; ende: string }>; vorgaenger?: Record<string, string[]> }

/** Die Musterantwort als Eingabe-Texte. */
function loesung(frage: NeuFrage): Muster | undefined {
  const s = soll(frage);
  if (!s) return undefined;
  const zeiten: NonNullable<Muster["zeiten"]> = {};
  const deps: NonNullable<Muster["vorgaenger"]> = {};
  for (const e of elemente(frage)) {
    const t = s.get(e.vorgang);
    if (e.vorgaenger !== undefined) (deps[e.vorgang] ??= []).push(e.vorgaenger);
    else if (t) zeiten[e.vorgang] = { start: String(t.start), ende: String(t.ende) };
  }
  return { ...(fragtBalken(frage) ? { zeiten } : {}), ...(fragtDeps(frage) ? { vorgaenger: deps } : {}) };
}

/** Musterantwort mit EINEM sicher falschen Element: der erste Balken weit daneben, sonst eine leere Vorgaengerzeile. */
function falsch(frage: NeuFrage): Muster | undefined {
  const l = loesung(frage), erstes = elemente(frage)[0];
  if (!l || !erstes) return l;
  if (erstes.vorgaenger !== undefined) return { ...l, vorgaenger: { ...l.vorgaenger, [erstes.vorgang]: [] } };
  return { ...l, zeiten: { ...l.zeiten, [erstes.vorgang]: { start: "1000", ende: "1000" } } };
}

export const GANTT: NeuTyp = {
  bewerte(frage, werte) {
    const s = soll(frage), l = lerner(frage, werte);
    return elemente(frage).map((e) => Object.assign({ id: e.id, punkte: e.punkte, sicher: true }, s ? urteil(frage, s, l, e) : { vorschlag: false }));
  },
  pruefe(frage, need) {
    for (const f of fehler(frage)) need(f, false);
    const s = soll(frage);
    need("vorgaenge (nicht rechenbar)", s !== null);
    pruefeAchse(frage, need, s);
    const a = istObjekt(frage.abfrage) ? frage.abfrage : null;
    need("abfrage", a !== null);
    need("abfrage.balken (Wahrheitswert)", typeof a?.balken === "boolean");
    need("abfrage.abhaengigkeiten (Wahrheitswert)", a?.abhaengigkeiten === undefined || typeof a.abhaengigkeiten === "boolean");
    const ids = new Set(vorgaenge(frage).map((v) => v.id));
    const g = frage.gegeben;
    need("gegeben (bekannte Vorgaenge ohne Doppel)", g === undefined || (Array.isArray(g) && g.every((x) => istText(x) && ids.has(x)) && new Set(g).size === g.length));
    const e = elemente(frage);
    need("abfrage (mindestens ein Balken oder eine Abhaengigkeit)", e.length > 0);
    pruefeGewichte(frage, need, e);
  },
  maximum,
  loesung,
  falsch,
};

function pruefeAchse(frage: NeuFrage, need: Need, s: ReadonlyMap<string, Tage> | null): void {
  const z = istObjekt(frage.zeitachse) ? frage.zeitachse : null;
  need("zeitachse", z !== null);
  if (!z) return;
  need("zeitachse.von (0 oder 1)", z.von === 0 || z.von === 1);
  const bis = istZahl(z.bis) && Number.isInteger(z.bis) ? z.bis : null;
  need("zeitachse.bis (ganze Zahl bis 366)", bis !== null && bis >= 1 && bis <= MAX_TAGE);
  need("zeitachse.einheit (nicht leer)", istText(z.einheit) && z.einheit.trim() !== "");
  if (s && bis !== null) need("zeitachse.bis (reicht bis zum Projektende)", [...s.values()].every((t) => t.ende <= bis));
}

function pruefeGewichte(frage: NeuFrage, need: Need, e: readonly GanttElement[]): void {
  const gw = istObjekt(frage.gewichte) ? frage.gewichte : null;
  need("gewichte", gw !== null);
  if (!gw) return;
  need("gewichte (nur balken und abhaengigkeit)", Object.keys(gw).every((k) => k === "balken" || k === "abhaengigkeit"));
  const balken = e.some((x) => x.vorgaenger === undefined), paare = e.some((x) => x.vorgaenger !== undefined);
  need("gewichte.balken (> 0, Vielfaches von 0,5, genau wenn abgefragt)", balken ? istHalbePunkte(gw.balken) : gw.balken === undefined);
  need("gewichte.abhaengigkeit (> 0, Vielfaches von 0,5, genau wenn abgefragt)", paare ? istHalbePunkte(gw.abhaengigkeit) : gw.abhaengigkeit === undefined);
}
