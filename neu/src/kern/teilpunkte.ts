/* ============================================================================
   A130 Teil C (FT V3, 09.12.2026): TEILPUNKTE JE FRAGE FUER DIE PRUEFUNGSSIMULATION
   `teilPunkte(frage, antwort)` liefert den Anteil 0..1, den eine Antwort an den Punkten der Frage
   verdient. EINE Regel, EINE Stelle: die Simulation rechnet NUR hiermit (nicht mehr „ganz oder gar nicht“).
   ⛔ Die Wertung je Teil laeuft ueber DIESELBEN Bewerter wie die ganze Frage (`gradeX` mit einem
      Teil der Frage) – keine zweite Fassung der Toleranz-Regeln. Neu geschrieben sind nur Mehrfach, Kreuztabelle
      und Wahr/Falsch (Treffer minus Fehlgriffe, S2), Zuordnung (je Paar) und Reihenfolge, weil ihre Bewerter nur das Ganze kennen.
   ⚠️ Gilt NUR in der Simulation. Ueben, Fehler-Deck und „richtig/falsch“ der Karten bleiben bei den
      `grade*` (ganz oder gar nicht). Ins Fehler-Deck kommt aus der Simulation erst eine Frage UNTER
      ½ der Punkte (Nutzer-Entscheid F10, E096).
   ⚠️ OFFENE Aufgaben (freitext/erklaeren) haben hier keine Maschinen-Wertung: 0, bis der Lerner nach der
      Abgabe selbst bewertet (`selbstAnteil`).
   ⚠️ G2 (16.12.2026, PLAN_IHK_TYPEN 2.3/3): NEUE TYPEN und FREITEXT MIT PUNKTELISTE rechnen ihren Anteil aus den
      Element-Urteilen und der Bestaetigung (`kern/neutypen/vorschlag.ts` `anteil`) – VOR der 0,99-Kappung, sonst kaeme
      eine voll bestaetigte Antwort nur auf 0,99 (`gradeSim` ist fuer sie nie wahr). S1 (Nutzer-Entscheid 25.12.2026,
      loest F1 fuer die Simulation ab): Unsichere Elemente zaehlen bis zur Entscheidung des Lerners, wie die App sie
      vorschlaegt. Bis zum Abschluss (`fertig`) ist die Frage `offenNeu` und das Ergebnis vorlaeufig.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import {
  gradeBaukasten, gradeBeschriftung, gradeDropdown, gradeKalkulation, gradeKonsole, gradeLueckeTolerant, gradeMatrix,
  gradeRechenassistent, gradeSim, gradeTrace, mtfTreffer, schrittZahl, szenario2Treffer, type BewertbareFrage,
} from "./bewertung.ts";
import { OFFENE_TYPEN } from "./tabellen/simtypen.ts";
import { istObjekt, istText, istZahl } from "./pruefe.ts";
import { evalFormel } from "./rechenaufgabe.ts";
import { rundeAuf } from "./zahlen.ts";
import { PUNKTELISTE } from "./neutypen/punkteliste.ts";
import { neuMaximum, neuTypFuer, neuUrteile } from "./neutypen/register.ts";
import { leseAntwort, type ElementUrteil } from "./neutypen/vertrag.ts";
import { anteil as elementAnteil, brauchtBestaetigung, vorlaeufigBestaetigt } from "./neutypen/vorschlag.ts";

/** Die Selbstbewertung einer offenen Aufgabe: nichts / halb / voll. */
export type SelbstWert = 0 | 0.5 | 1;

/** Die Typ-Schluessel einer Frage (bei `bild` entscheidet der unterTyp). */
function wirkTyp(f: BewertbareFrage): string {
  return String(f.typ === "bild" ? (f.unterTyp || "mc") : f.typ);
}

/** Ist das eine offene Aufgabe (Selbstbewertung nach der Abgabe)? */
export function istOffen(f: { typ?: unknown } | null | undefined): boolean {
  return !!f && typeof f.typ === "string" && OFFENE_TYPEN.indexOf(f.typ) >= 0;
}

/** Die Antwort des Freitext-Eingabefelds (`{ text, selbst }`) als Selbstbewertung:
    Wusste ich = 1, Teilweise = ½, Wusste ich nicht = 0, nichts gewaehlt = `undefined`. */
export function selbstAnteil(antwort: unknown): SelbstWert | undefined {
  const s = antwort && typeof antwort === "object" ? (antwort as { selbst?: unknown }).selbst : undefined;
  if (s === true) return 1;
  if (s === null) return 0.5;
  if (s === false) return 0;
  return undefined;
}

/** Der Umkehrweg: Selbstbewertung → der `selbst`-Wert, den die Eingabe zeigt. */
export function selbstFuerEingabe(w: SelbstWert | undefined): boolean | null | undefined {
  return w === 1 ? true : w === 0.5 ? null : w === 0 ? false : undefined;
}

const anteil = (treffer: number, gesamt: number): number => (gesamt > 0 ? Math.max(0, Math.min(1, treffer / gesamt)) : 0);

/** Wie viele der `n` Teile `bewerter(i)` als richtig wertet – ein Wurf zaehlt als falsch. */
function teileRichtig(n: number, bewerter: (i: number) => boolean): number {
  let r = 0;
  for (let i = 0; i < n; i++) {
    try { if (bewerter(i)) r++; } catch { /* kaputte Daten: Teil gilt als falsch, wie die Bewerter selbst */ }
  }
  return r;
}

/* ---------------------------------------------------------------------------------------------
   G2: BESTAETIGUNG (neue Typen, Punkteliste). ⛔ Die Punkteliste rechnet hier mit demselben Bewerter wie das Ueben
   (`PUNKTELISTE`, T1) – sonst ergaebe dieselbe Antwort in der Simulation andere Punkte als auf der Karte. */

/** Element-Urteile, Nenner und Hoechstzahl der Punkteliste einer `freitext`/`erklaeren`-Frage – sonst `undefined`. */
function punktelisteVon(frage: object, antwort: unknown): { urteile: ElementUrteil[]; maximum: number; hoechstens: number } | undefined {
  const l: unknown = Reflect.get(frage, "punkteliste");
  if (!istObjekt(l)) return undefined;
  const a = istObjekt(antwort) ? antwort : {};
  const eingabe = a.nennungen ?? a.text;
  return {
    urteile: PUNKTELISTE.bewerte(l, eingabe, Reflect.get(frage, "musterloesung")),
    maximum: PUNKTELISTE.maximum(l), hoechstens: PUNKTELISTE.hoechstens(l, eingabe),
  };
}

/** Wird diese Frage nach der Abgabe BESTAETIGT (neuer Typ oder Freitext mit Punkteliste) statt selbst bewertet? */
export function bestaetigbar(frage: { typ?: unknown } | null | undefined): boolean {
  return !!frage && (neuTypFuer(frage.typ) !== undefined || (istOffen(frage) && istObjekt(Reflect.get(frage, "punkteliste"))));
}

/** Wartet die Antwort noch auf die Bestaetigung (unsichere Elemente, `fertig` fehlt)? Alte Typen: nie. */
export function offenNeu(frage: BewertbareFrage, antwort: unknown): boolean {
  if (!bestaetigbar(frage) || leseAntwort(antwort).fertig) return false;
  if (neuTypFuer(frage.typ)) return brauchtBestaetigung(neuUrteile({ ...frage }, antwort));
  return brauchtBestaetigung(punktelisteVon(frage, antwort)?.urteile ?? []);
}

/** Der Anteil einer bestaetigbaren Frage – `undefined` fuer alle anderen. Unfertig: Vorschlaege zaehlen vorlaeufig mit (S1). */
function bestaetigtAnteil(frage: BewertbareFrage, antwort: unknown): number | undefined {
  if (!bestaetigbar(frage)) return undefined;
  const a = leseAntwort(antwort);
  const entscheid = (u: readonly ElementUrteil[]) => (a.fertig ? a.bestaetigt : vorlaeufigBestaetigt(u, a.bestaetigt));
  if (neuTypFuer(frage.typ)) {
    const urteile = neuUrteile({ ...frage }, antwort);
    return elementAnteil(urteile, entscheid(urteile), neuMaximum({ ...frage }));
  }
  const l = punktelisteVon(frage, antwort);
  return l ? elementAnteil(l.urteile, entscheid(l.urteile), l.maximum, l.hoechstens) : 0;
}

/** Der Punkteanteil 0..1 fuer diese Antwort. Unbeantwortet = 0. Ist die Frage ganz richtig, ist er 1. */
export function teilPunkte(frage: BewertbareFrage, antwort: unknown): number {
  if (antwort == null) return 0;
  /* G2: vor `istOffen` (Punkteliste) und vor der 0,99-Kappung (PLAN 2.3). */
  try {
    const b = bestaetigtAnteil(frage, antwort);
    if (b !== undefined) return b;
  } catch {
    return 0;
  }
  if (istOffen(frage)) return 0;
  /* Ganz richtig → 1, ohne den Umweg (die Teilregeln unten duerfen das Ganze nie ueberholen). */
  if (gradeSim(frage, antwort)) return 1;
  try {
    return Math.min(0.99, teilInner(frage, antwort));   // nicht ganz richtig → nie die volle Zahl
  } catch {
    return 0;
  }
}

/* Je Typ EIN Teilbewerter (Tabelle statt switch: haelt die Funktionen klein – Qualitaets-Ratsche CCN/Zeilen). */
type Teilbewerter = (f: BewertbareFrage, a: unknown) => number;

function teilMehrfach(f: BewertbareFrage, a: unknown): number {
  if (!Array.isArray(a)) return 0;
  const soll = new Set(f.loesungIndizes ?? []);
  const gewaehlt = new Set<unknown>(a);
  let treffer = 0, fehl = 0;
  gewaehlt.forEach((x) => { if (typeof x === "number" && soll.has(x)) treffer++; else fehl++; });
  return anteil(treffer - fehl, soll.size);   // Raten wird nicht belohnt: ein Fehlgriff nimmt einen Treffer
}

function teilZuordnung(f: BewertbareFrage, a: unknown): number {
  if (!a || typeof a !== "object") return 0;
  const paare = f.paare!;
  const r = paare.filter((p, i) => {
    const j: unknown = Reflect.get(a, i);
    const q = j == null ? undefined : paare[Number(j)];
    return !!q && q[1] === p[1];
  }).length;
  return anteil(r, paare.length);
}

/** Wahr/Falsch: richtige minus falsche Aussagen (S2, Nutzer-Entscheid 25.12.2026). Offen gelassen (`null`) zaehlt 0.
    Vorher zaehlten nur die richtigen: blindes Raten gab im Mittel die Haelfte der Punkte (BR3). */
function teilMtf(f: BewertbareFrage, a: unknown): number {
  const treffer = mtfTreffer(f, a);   // keine Liste → 0
  const beantwortet = Array.isArray(a) ? f.aussagen!.filter((_, i) => typeof a[i] === "boolean").length : 0;
  return anteil(treffer - (beantwortet - treffer), f.aussagen!.length);
}

/** Kreuztabelle: Treffer minus Fehlkreuze ueber die ganze Aufgabe (S2, wie `teilMehrfach`; bis 25.12.2026 endete der Abzug je
    Zeile), geteilt durch alle verlangten Kreuze. Leer gelassene Felder bringen nichts: Bis 22.12.2026 zaehlte jede richtig LEERE
    Zelle, eine fast leere Tabelle gab so bis zu 77 % (BR3). */
function teilKreuztabelle(f: BewertbareFrage, a: unknown): number {
  if (!Array.isArray(a)) return 0;
  let soll = 0, punkte = 0;
  f.loesung!.forEach((zeile, r) => {
    const z: unknown = a[r];
    zeile.forEach((verlangt, c) => {
      if (verlangt) soll++;
      if (Array.isArray(z) && z[c] === true) punkte += verlangt ? 1 : -1;
    });
  });
  return anteil(punkte, soll);
}

/** Reihenfolge: je Schritt am richtigen Platz. Ist nur EIN Schritt verrutscht, kostet er genau einen Schritt – sonst verschoebe er
    alle folgenden mit (Folgefehler, BEWERTUNG.md Regel 4; bis 22.12.2026 gab „erster Schritt ans Ende“ 0 Punkte, BR3). */
function teilReihenfolge(f: BewertbareFrage, a: unknown): number {
  const n = f.schritte!.length;
  if (!Array.isArray(a) || a.length !== n || !f.schritte!.every((_, i) => a.includes(i))) return 0;   // jede Nummer genau einmal
  const einerVerrutscht = a.some((_, i) => {
    const rest = a.filter((_x, j) => j !== i);
    return rest.every((v, j) => j === 0 || Number(v) > Number(rest[j - 1]));
  });
  return anteil(n > 3 && einerVerrutscht ? n - 1 : a.filter((v, i) => v === i).length, n);
}

/** Der Wert, den die Formel des Schritts mit den EIGENEN frueheren Werten des Lerners ergibt – `null` ohne Formel oder wenn ein
    benutzter Schritt leer ist. */
function folgeWert(formel: unknown, dezimalen: unknown, eigene: Record<string, unknown>): number | null {
  if (!istText(formel)) return null;
  try { return rundeAuf(evalFormel(formel, eigene), dezimalen); } catch { return null; }
}
/** Rechenassistent: je Schritt. Wer nach einem Fehler richtig weiterrechnet, verliert nur den falschen Schritt (Folgefehler,
    BEWERTUNG.md Regel 4; BR4, 22.12.2026 – vorher war alles danach falsch). Ausnahme nach Regel 5: Null, ein winziger
    Wert (die Toleranz von 0,01 traefe ihn blind) oder das falsche Vorzeichen haette auffallen muessen. Dieselbe Zahl in jedem Feld
    ist geraten, nicht gerechnet. */
const FOLGE_MIN = 0.1;
function teilRechenassistent(f: BewertbareFrage, a: unknown): number {
  if (!Array.isArray(a)) return 0;
  const schritte = f.schritte!, werte: unknown = Reflect.get(f, "_werte");
  const eigene: Record<string, unknown> = istObjekt(werte) ? { ...werte } : {};
  const zahlen = a.map((x, i) => { const s = schritte[i]; return istObjekt(s) && istZahl(s.wert) ? schrittZahl(x, s.wert, s.einheit) : NaN; });
  const geraten = new Set(zahlen.filter((z) => isFinite(z))).size === 1;
  return anteil(teileRichtig(schritte.length, (i) => {
    const s = schritte[i], eingabe: unknown = a[i];
    if (!istObjekt(s) || !istZahl(s.wert)) return gradeRechenassistent({ schritte: [s] }, [eingabe]);
    const folge = folgeWert(s.formel, s.dezimalen, eigene);
    eigene[`s${String(i + 1)}`] = zahlen[i];   // NaN (leer, kaputt): `evalFormel` wirft, also kein Folgefehler
    if (gradeRechenassistent({ schritte: [s] }, [eingabe])) return true;
    return !geraten && folge !== null && Math.abs(folge) >= FOLGE_MIN && folge * s.wert > 0 && gradeRechenassistent({ schritte: [{ ...s, wert: folge }] }, [eingabe]);
  }), schritte.length);
}

/** Teile einer Liste je Stelle mit `einzeln(i, a)` werten; keine Liste → 0. */
const jeTeil = (n: (f: BewertbareFrage) => number, einzeln: (f: BewertbareFrage, i: number, a: unknown[]) => boolean): Teilbewerter =>
  (f, a) => {
    if (!Array.isArray(a)) return 0;
    const zahl = n(f);
    return anteil(teileRichtig(zahl, (i) => einzeln(f, i, a)), zahl);
  };

function teilKalkulation(f: BewertbareFrage, a: unknown): number {
  /* Teil = eine Loesungszelle; feste Zellen zaehlen nicht. */
  const e: object = a && typeof a === "object" ? a : {};
  let gesamt = 0, richtig = 0;
  f.zeilen!.forEach((row, r) => {
    if (!Array.isArray(row)) return;
    row.forEach((cell, c) => {
      if (!cell || typeof cell !== "object" || !Array.isArray(Reflect.get(cell, "loesung"))) return;
      gesamt++;
      const wert: unknown = Reflect.get(e, r + "," + c);
      try { if (gradeKalkulation({ zeilen: [[cell]] }, { "0,0": wert })) richtig++; } catch { /* falsch */ }
    });
  });
  return anteil(richtig, gesamt);
}

/** Matrix/Beschriftung/Baukasten speichern `{ index: wert }` (kein Array): je Element bzw. Ziel ein Teil, gewertet mit
    `einzeln(f, i, wert)`; keine Zuordnung → 0. */
const jeEintrag = (n: (f: BewertbareFrage) => number, einzeln: (f: BewertbareFrage, i: number, w: unknown) => boolean): Teilbewerter =>
  (f, a) => {
    if (!a || typeof a !== "object") return 0;
    const zahl = n(f);
    return anteil(teileRichtig(zahl, (i) => einzeln(f, i, Reflect.get(a, i))), zahl);
  };

function teilTrace(f: BewertbareFrage, a: unknown): number {
  /* Teil = eine Zelle der Trace-Tabelle; wie `gradeTrace` je Zelle mit `gradeLuecke`. */
  if (!Array.isArray(a)) return 0;
  let gesamt = 0, richtig = 0;
  f.zeilen!.forEach((row, r) => {
    if (!Array.isArray(row)) return;
    const z: unknown = a[r];
    row.forEach((cell, c) => {
      gesamt++;
      const wert: unknown = Array.isArray(z) ? z[c] : undefined;
      try { if (gradeTrace({ zeilen: [[cell]] }, [[wert]])) richtig++; } catch { /* falsch */ }
    });
  });
  return anteil(richtig, gesamt);
}

const TEIL = new Map<string, Teilbewerter>(Object.entries({
  mtf: teilMtf,
  szenario2: (f, a) => anteil(szenario2Treffer(f, a), 2),
  kreuztabelle: teilKreuztabelle,
  mehrfach: teilMehrfach,
  zuordnung: teilZuordnung,
  lueckentext: jeTeil((f) => f.luecken!.length, (f, i, a) => {
    const l = f.luecken!;
    return gradeLueckeTolerant(Array.isArray(l[i]) ? (l[i] as unknown[]) : [l[i]], a[i]);
  }),
  dropdown: jeTeil((f) => f.luecken!.length, (f, i, a) => gradeDropdown({ luecken: [f.luecken![i]] }, [a[i]])),
  rechenassistent: teilRechenassistent,
  konsole: jeTeil((f) => f.aufgaben!.length, (f, i, a) => gradeKonsole({ aufgaben: [f.aufgaben![i]!] }, [a[i]])),
  kalkulation: teilKalkulation,
  /* G2 (PLAN 6 Nr. 3): je Element, Ziel, Zelle bzw. Stelle – ueber dieselben Bewerter mit einem Teil der Frage. */
  matrix: jeEintrag((f) => f.elemente!.length, (f, i, w) => gradeMatrix({ elemente: [f.elemente![i]!] }, [w])),
  beschriftung: jeEintrag((f) => f.ziele!.length, (f, i, w) => gradeBeschriftung({ ziele: [f.ziele![i]!] }, [w])),
  baukasten: jeEintrag((f) => f.ziele!.length, (f, i, w) => gradeBaukasten({ ziele: [f.ziele![i]!] }, [w])),
  trace: teilTrace,
  reihenfolge: teilReihenfolge,
} satisfies Record<string, Teilbewerter>));

function teilInner(f: BewertbareFrage, a: unknown): number {
  const t = TEIL.get(wirkTyp(f));   // Map: Schluessel wie „constructor“ treffen nichts
  return t ? t(f, a) : 0;   // mc, bild, hotspot …: ganz oder gar nicht
}
