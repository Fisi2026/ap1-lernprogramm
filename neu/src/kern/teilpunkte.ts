/* ============================================================================
   A130 Teil C (FT V3, 09.12.2026): TEILPUNKTE JE FRAGE FUER DIE PRUEFUNGSSIMULATION
   `teilPunkte(frage, antwort)` liefert den Anteil 0..1, den eine Antwort an den Punkten der Frage
   verdient. EINE Regel, EINE Stelle: die Simulation rechnet NUR hiermit (nicht mehr „ganz oder gar nicht“).
   ⛔ Die Wertung je Teil laeuft ueber DIESELBEN Bewerter wie die ganze Frage (`gradeX` mit einem
      Teil der Frage) – keine zweite Fassung der Toleranz-Regeln. Neu geschrieben sind nur Mehrfach
      (Treffer minus Fehlgriffe) und Zuordnung (je Paar), weil ihre Bewerter nur das Ganze kennen.
   ⚠️ Gilt NUR in der Simulation. Ueben, Fehler-Deck und „richtig/falsch“ der Karten bleiben bei den
      `grade*` (ganz oder gar nicht). Ins Fehler-Deck kommt aus der Simulation erst eine Frage UNTER
      ½ der Punkte (Nutzer-Entscheid F10, E096).
   ⚠️ OFFENE Aufgaben (freitext/erklaeren) haben hier keine Maschinen-Wertung: 0, bis der Lerner nach der
      Abgabe selbst bewertet (`selbstAnteil`).
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import {
  gradeDropdown, gradeKalkulation, gradeKonsole, gradeLueckeTolerant, gradeRechenassistent,
  gradeSim, kreuztabelleTreffer, mtfTreffer, szenario2Treffer, type BewertbareFrage,
} from "./bewertung.ts";
import { OFFENE_TYPEN } from "./tabellen/simtypen.ts";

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

/** Der Punkteanteil 0..1 fuer diese Antwort. Unbeantwortet = 0. Ist die Frage ganz richtig, ist er 1. */
export function teilPunkte(frage: BewertbareFrage, antwort: unknown): number {
  if (antwort == null || istOffen(frage)) return 0;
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

const TEIL = new Map<string, Teilbewerter>(Object.entries({
  mtf: (f, a) => anteil(mtfTreffer(f, a), f.aussagen!.length),
  szenario2: (f, a) => anteil(szenario2Treffer(f, a), 2),
  kreuztabelle: (f, a) => anteil(kreuztabelleTreffer(f, a), f.loesung!.reduce((n, z) => n + z.length, 0)),
  mehrfach: teilMehrfach,
  zuordnung: teilZuordnung,
  lueckentext: jeTeil((f) => f.luecken!.length, (f, i, a) => {
    const l = f.luecken!;
    return gradeLueckeTolerant(Array.isArray(l[i]) ? (l[i] as unknown[]) : [l[i]], a[i]);
  }),
  dropdown: jeTeil((f) => f.luecken!.length, (f, i, a) => gradeDropdown({ luecken: [f.luecken![i]] }, [a[i]])),
  rechenassistent: jeTeil((f) => f.schritte!.length, (f, i, a) => gradeRechenassistent({ schritte: [f.schritte![i]] }, [a[i]])),
  konsole: jeTeil((f) => f.aufgaben!.length, (f, i, a) => gradeKonsole({ aufgaben: [f.aufgaben![i]!] }, [a[i]])),
  kalkulation: teilKalkulation,
} satisfies Record<string, Teilbewerter>));

function teilInner(f: BewertbareFrage, a: unknown): number {
  const t = TEIL.get(wirkTyp(f));   // Map: Schluessel wie „constructor“ treffen nichts
  return t ? t(f, a) : 0;   // mc, reihenfolge, bild, hotspot …: ganz oder gar nicht
}
