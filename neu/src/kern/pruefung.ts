/* ============================================================================
   N34 T4 (E50, E55, 26.09.2026): DIE PRUEFUNGSSIMULATION AUS `logik.js`
   Uebernommen aus `referenz/logik.js` (Z. 352-399, 406-415, 1189-1320): Punkte wuerfeln, IHK-Note,
   Zeit-/Punkte-Richtwert je Frage, Zuordnung zu den vier Aufgaben, Sim-Bewertbarkeit, Fallaufgabe,
   Pruefungsbau und Ergebnis – Regeln UND Begruendungs-Kommentare wortgleich, typisiert. Die Tabellen
   kommen aus T1 (`tabellen/*.ts`), der Zufall aus `zufall.ts`, die Instanziierung aus `rechenaufgabe.ts`.
   ⚠️ `simulation.ts` bleibt die App-Schicht (Pool, Faelle, Lernstand) und ruft diese Datei (E55).
   Gehalten von `pruefung.gleichheit.test.ts` gegen `referenz/logik.js`.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { AP1_AUFGABEN, M04_NETZ } from "./tabellen/pruefung.ts";
import { NOTEN_SCHLUESSEL, NOTE_BESTANDEN_AB } from "./tabellen/noten.ts";
import { THEMA_RELEVANZ } from "./tabellen/gebiete.ts";
import { TYP_META_DEFAULT } from "./tabellen/fragetypen.ts";
import { typDaten } from "./typdaten.ts";
import { SIM_TYPEN_AP1 } from "./tabellen/simtypen.ts";
import { pick, shuffle, type Zufall } from "./zufall.ts";
import { instanziiere } from "./rechenaufgabe.ts";
import { istObjekt } from "./pruefe.ts";
import { imTeil } from "./wichtigkeit.ts";

/** Was diese Datei an einer Frage liest (E49: kein `@/daten/typen`). */
export interface SimFrage {
  id: string;
  modul?: string;
  thema?: string;
  typ?: string;
  unterTyp?: unknown;
  sek?: unknown;
  punkte?: unknown;
  [weiteres: string]: unknown;
}

/** Was diese Datei an einer Fallaufgabe liest. */
export interface SimFall {
  id?: string;
  modul?: string;
  thema?: string;
  pruefungsteil?: string;
  titel?: string;
  szenario?: string;
  teilaufgaben?: readonly Record<string, unknown>[];
}

/* ---------------- G3.6b: Punkteverteilung der AP1-Aufgaben ----------------
   RECHERCHE-BEFUND (2026-07-19, zwei unabhaengige Quellen): Die AP1 besteht aus VIER
   ungebundenen Aufgaben, jede zwischen 20 und 30 Punkten, Summe 100, 90 Minuten. Der
   Schwerpunkt je Aufgabe wird zufaellig gezogen. Die bisher fest verdrahteten 25/25/26/24
   waren also nicht falsch (Summe 100, alle im Korridor), aber nur EINE moegliche Auspraegung.
   Nutzer-Entscheid: Punkte je Simulationslauf wuerfeln, die THEMATISCHE Zuordnung der vier
   Aufgaben aber fest lassen, damit jeder Durchlauf den ganzen Stoff abdeckt.
   Liefert n Werte in [min, max] mit exakter Summe `summe`. Verteilt den Rest ueber `summe`
   hinaus Punkt fuer Punkt auf zufaellige, noch nicht ausgereizte Aufgaben – dadurch sind alle
   zulaessigen Verteilungen erreichbar und die Summe stimmt immer.
   Ist die Vorgabe unerfuellbar (z. B. Summe groesser als n*max), wird defensiv so weit wie
   moeglich aufgefuellt und das Ergebnis auf den gueltigen Bereich begrenzt zurueckgegeben. */
export function wuerfelPunkte(n: number, min: number, max: number, summe: number, rng?: Zufall): number[] {
  const zufall = rng ?? Math.random;
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(min);
  let rest = summe - n * min;
  while (rest > 0) {
    const frei: number[] = [];
    for (let i = 0; i < n; i++) if (a[i]! < max) frei.push(i);
    if (!frei.length) break;                       // Kapazitaet erschoepft (unerfuellbare Vorgabe)
    const j = frei[Math.floor(zufall() * frei.length)]!;
    a[j] = a[j]! + 1;
    rest--;
  }
  return a;
}

/* ---------------- IHK-Notenschlüssel ----------------
   Der Schluessel selbst steht seit T1 in `tabellen/noten.ts`. */
export interface Note { note: number; text: string; bestanden: boolean }
export function note(prozent: unknown): Note {
  let p = Number(prozent);
  if (!isFinite(p)) p = 0;
  for (let i = 0; i < NOTEN_SCHLUESSEL.length; i++) {
    const s = NOTEN_SCHLUESSEL[i]!;
    if (p >= s.ab) return { note: s.note, text: s.text, bestanden: p >= NOTE_BESTANDEN_AB };
  }
  return { note: 6, text: "ungenügend", bestanden: false };
}

/* Liefert {sek, punkte} für eine Frage; Frage-Overrides (f.sek/f.punkte) haben Vorrang. */
export function metaFuer(f: SimFrage | null | undefined): { sek: number; punkte: number } {
  const base = (f && typDaten(String(f.typ))) ?? TYP_META_DEFAULT;   /* ohne typ: Schluessel "undefined" wie vorher */
  return {
    sek:    (f && typeof f.sek    === "number" && f.sek    > 0) ? f.sek    : base.sek,
    punkte: (f && typeof f.punkte === "number" && f.punkte > 0) ? f.punkte : base.punkte,
  };
}

/* ══════════ DIE VIER AP1-AUFGABEN UND DER PRUEFUNGSBAU (hierher am 16.09.2026) ══════════
   ⛔⛔ SIE STANDEN IN app_seiten.js UND app_sim.js — ALSO IN DER OBERFLAECHE. Solange es nur
      eine Oberflaeche gab, fiel das nicht auf. Der Neubau braucht dieselbe Ziehung, und ein
      zweiter Bauer waere eine zweite Fassung derselben Regel: zwei Listen fuer dieselbe Sache
      driften immer (nachgelesen 27.08.2026 an genau dieser Datei: `SIM_TYPEN` gegen eine
      hartkodierte Typenliste, 23 Fragen still ausgeschlossen).
   ►► Seit N34 T4 ist HIER der Ort, an dem gerechnet wird (vorher logik.js).
   ⚠️ Der Bauer ist REIN: Pool, Faelle und das Wiederholungs-Gedaechtnis kommen als Parameter.
      Diese Datei kennt weder POOL noch S noch FAELLE — und soll sie nicht kennen.
   Die vier Aufgaben und `M04_NETZ` stehen seit T1 in `tabellen/pruefung.ts`. */

/* In welche der vier Aufgaben eine Frage faellt. Alles, was keine Zuordnung hat, landet in 4. */
export function aufgabeVon(f: SimFrage): number {
  if (f.modul === "M01" || f.modul === "M02") return 0;
  if (f.modul === "M03") return 2;
  if (f.modul === "M05" || f.modul === "M06" || f.modul === "M07") return 3;
  if (f.modul === "M04") return f.thema !== undefined && M04_NETZ.indexOf(f.thema) >= 0 ? 2 : 1;
  return 3;
}

/* Ist die Frage in der AP1-Simulation zugelassen? Quelle ist die Registry (SIM_TYPEN aus TYP.simAuto)
   PLUS die Zusatz-Typen der Simulation (`SIM_ZUSATZ`: Rechnen, Befehle und die offenen Aufgaben mit
   Selbstbewertung – A130 Teil C, FT V2/V4), NICHT eine zweite Typenliste. Bei `bild` entscheidet
   der unterTyp.
   ⛔ ABWEICHUNG von `referenz/logik.js` (09.12.2026, bewusst): dort fehlen rechenassistent, kalkulation,
      konsole, freitext, erklaeren – gemessen 326 Fragen M01–M07, die die Simulation nie zog (FT B2). */
export function simBewertbar(f: SimFrage): boolean {
  const t = f.typ === "bild" ? (f.unterTyp || "mc") : f.typ;
  if (t === "code") return f.sprache === "pseudocode";   // S5: SQL bleibt draussen (Nutzer-Vorgabe „ausser SQL“)
  return typeof t === "string" && SIM_TYPEN_AP1.indexOf(t) >= 0;   /* enthaelt nur Strings */
}

/* N38 Q1: `o` wird zur SimFrage, ohne zu behaupten. Ein `typ`, der kein Text ist, faellt heraus –
   `simBewertbar` lehnte ihn ohnehin ab (gleiches Ergebnis). Die Schluessel bleiben, wie sie in `o`
   stehen (Reihenfolge, auch ein `typ: undefined`). */
function alsSimFrage(o: Record<string, unknown>, id: string): SimFrage | null {
  const typ = o.typ;
  if (typ === undefined) return { ...o, id };
  return typeof typ === "string" ? { ...o, id, typ } : null;
}

/** Die Karten eines Falls, für Simulation und Üben (U1) dieselben. */
export function fallTeile(fall: SimFall): SimFrage[] {
  return (fall.teilaufgaben ?? []).map((q, i) => {
    const o: Record<string, unknown> = {};
    Object.keys(q).forEach((k) => { o[k] = q[k]; });
    const id = (fall.id || "FALL") + "-t" + i;
    o.id = id;
    o.modul = fall.modul; o.thema = fall.thema;
    o.pruefungsteil = fall.pruefungsteil || "AP1";
    o.schwierigkeit = q.schwierigkeit || 3;
    o.fallTitel = fall.titel; o.fallSzenario = fall.szenario;
    return alsSimFrage(o, id);
  }).filter((f): f is SimFrage => f !== null && simBewertbar(f));
}

/* Eine Fallaufgabe fuer die Simulation aufbereiten — ihre Teilaufgaben werden zu eigenen
   Fragen mit Szenario-Anzeige. Gibt null, wenn keine taugt. */
export function fallFuerSim(
  faelle: readonly SimFall[] | null | undefined, vermeide: Record<string, unknown>, rng?: Zufall,
): { id: string | undefined; teile: SimFrage[] } | null {
  const liste: readonly SimFall[] = Array.isArray(faelle) ? faelle : [];   // der Gleichheitstest reicht auch "x" herein
  if (!liste.length) return null;
  const frisch = liste.filter((fall) => !vermeide["FALL:" + fall.id]);
  const fall = pick(frisch.length ? frisch : liste, rng)!;
  const teile = fallTeile(fall);
  return teile.length ? { id: fall.id, teile } : null;
}

/* Ist das die Teilaufgabe einer Fallaufgabe? Sie traegt das Szenario mit sich —
   `fallFuerSim` haengt es an. Ihre Kennung ("<Fall>-t0") entsteht erst beim
   Bauen der Pruefung und steht in KEINEM Pool.
   ⛔⛔ ANLASS 16.09.2026, GEFUNDEN IM RAUCHTEST: nach einer Simulation lagen
      fuenf solcher Kennungen im Fehler-Deck. Sie koennen dort nie wieder
      herauskommen — die Ziehung filtert jede Kennung heraus, zu der es keine
      Frage gibt. **Ein Eintrag, der nie faellig werden kann, ist kein
      Wiedersehen, sondern totes Gewicht.** Der Neubau macht es sichtbar, weil
      er unaufloesbare Kennungen ausweist; die alte App uebergeht sie still. */
export function istFallTeil(f: unknown): boolean {
  return istObjekt(f) && (typeof f.fallSzenario === "string" || typeof f.fallTitel === "string");
}

/* Erwartete Fragenzahl je Thema: `n` nach `THEMA_RELEVANZ` verteilt, hoechstens so viele, wie das Thema hat;
   was ein volles Thema nicht fasst, geht an die uebrigen. Voraussetzung: `n` ist kleiner als alle Fragen zusammen. */
function themenSoll(gruppen: readonly (readonly SimFrage[])[], n: number): number[] {
  const gewicht = gruppen.map((g) => THEMA_RELEVANZ[String(g[0]!.thema)] || 2);
  const soll = gruppen.map(() => -1);
  for (;;) {
    const offen = gruppen.map((_g, i) => i).filter((i) => soll[i]! < 0);
    const rest = n - soll.reduce((s, x) => s + Math.max(0, x), 0);
    const summe = offen.reduce((s, i) => s + gewicht[i]!, 0);
    const voll = offen.filter((i) => rest * gewicht[i]! / summe >= gruppen[i]!.length);
    if (!voll.length) {
      offen.forEach((i) => { soll[i] = rest * gewicht[i]! / summe; });
      return soll;
    }
    voll.forEach((i) => { soll[i] = gruppen[i]!.length; });
  }
}

const themaVon = (f: SimFrage): string => f.modul + "|" + f.thema;
/** Neue Fragen zuerst, danach die, deren letzter Einsatz am laengsten her ist. Stabil: gleich Altes bleibt gemischt. */
const nachAlter = <T extends SimFrage>(g: readonly T[], zuletzt: Readonly<Record<string, number>>): T[] =>
  [...g].sort((a, b) => (zuletzt[a.id] ?? 0) - (zuletzt[b.id] ?? 0));

/* Zieht `n` Fragen so, dass die THEMEN nach ihrer Pruefungsrelevanz vorkommen, nicht nach der Zahl der Fragen,
   die der Pool zu ihnen hat. Systematische Stichprobe: Jedes Thema bekommt seinen Sollwert, auf- oder abgerundet, und
   im Mittel genau ihn. Innerhalb des Themas kommen neue Fragen zuerst (Zufall), danach die, deren letzter Einsatz am laengsten
   her ist: `zuletzt` nennt je benutzter Frage die Stelle ihres letzten Einsatzes (> 0).
   S5 (Nutzer-Entscheid 25.12.2026 Nr. 12): Vorher gingen neue Fragen VOR die Themen; „Scrum & Wasserfall“ (7 Fragen) kam ab der
   13. Pruefung nicht mehr vor (`docs/befunde/folge_2026-12/funde/S5.md`). Der Preis: Fragen kleiner Themen wiederholen sich frueher.
   ⛔ ABWEICHUNG von `referenz/logik.js` (GW1, 22.12.2026, bewusst): dort zog jede Frage mit gleicher Chance. Gemessen
      ueber 1.000 Pruefungen kamen Themen mit vielen Fragen (UML, Netzplan, Englisch) rund doppelt so oft wie ihr Soll, Themen
      mit wenigen (Ergonomie, Scrum) weniger als halb so oft (`docs/befunde/pruefung_2026-12/funde/GW1.md`). */
export function nachThema<T extends SimFrage>(fragen: readonly T[], n: number, rng?: Zufall, zuletzt: Readonly<Record<string, number>> = {}): T[] {
  const gemischt = shuffle(fragen, rng);
  if (n <= 0) return [];
  if (gemischt.length <= n) return gemischt;
  const jeThema = new Map<string, T[]>();
  gemischt.forEach((f) => {
    const k = themaVon(f), g = jeThema.get(k);
    if (g) g.push(f); else jeThema.set(k, [f]);
  });
  const gruppen = [...jeThema.values()].map((g) => nachAlter(g, zuletzt)), soll = themenSoll(gruppen, n), start = (rng ?? Math.random)();
  const genommen = new Set<T>();
  let bis = 0, zahl = 0;
  gruppen.forEach((g, i) => {
    bis += soll[i]!;
    const neu = Math.ceil(bis - start);
    g.slice(0, neu - zahl).forEach((f) => genommen.add(f));
    zahl = neu;
  });
  /* Rundungsfehler der Kommazahlen: Es fehlt hoechstens eine Frage oder ist eine zu viel. */
  for (const f of nachAlter(gemischt, zuletzt)) { if (genommen.size >= n) break; genommen.add(f); }
  return gemischt.filter((f) => genommen.has(f)).slice(0, n);
}

/* N5 (Nutzer-Entscheid 26.12.2026): Der Schreibtischtest kam in allen fuenf Terminen von Herbst 2024 bis Herbst 2026 vor. Jede
   Pruefung hat darum mindestens einen und hoechstens zwei. Es zaehlen die `trace`-Fragen aus M04; die drei uebrigen
   (Netzplan, Gantt, Wertschoepfung) sind Tabellen zum Ausfuellen. */
const SCHREIBTISCHTESTS = { min: 1, max: 2 };
const istSchreibtischtest = (f: SimFrage): boolean => f.typ === "trace" && f.modul === "M04";

/* Tauscht nach der Ziehung einzelne Fragen, bis die Zahl stimmt. Getauscht wird moeglichst innerhalb eines Themas, damit die Zahl
   je Thema bleibt: Herein kommt, was am laengsten nicht dran war, hinaus geht, was zuletzt dran war. Ohne Ersatz bleibt die Ziehung. */
function mitSchreibtischtest(gezogen: readonly SimFrage[], topf: readonly SimFrage[], rng: Zufall | undefined, zuletzt: Readonly<Record<string, number>>): SimFrage[] {
  const aus = [...gezogen], drin = aus.filter(istSchreibtischtest).length;
  const fehlt = drin < SCHREIBTISCHTESTS.min;
  if (!aus.length || (!fehlt && drin <= SCHREIBTISCHTESTS.max)) return aus;
  let frei = nachAlter(shuffle(topf.filter((f) => !aus.includes(f) && istSchreibtischtest(f) === fehlt), rng), zuletzt);
  for (let n = fehlt ? SCHREIBTISCHTESTS.min - drin : drin - SCHREIBTISCHTESTS.max; n > 0 && frei.length; n--) {
    const weg = nachAlter(aus.filter((f) => istSchreibtischtest(f) !== fehlt), zuletzt).reverse();
    const neu = frei.find((f) => weg.some((w) => themaVon(w) === themaVon(f))) ?? frei[0]!;
    const alt = weg.find((w) => themaVon(w) === themaVon(neu)) ?? weg[0]!;
    aus[aus.indexOf(alt)] = neu;
    frei = frei.filter((f) => f !== neu);
  }
  return aus;
}

/* Darf die Frage in die AP1-Simulation? */
const inSimulation = (f: SimFrage): boolean =>
  f.modul !== "M08" && f.modul !== "M09" && simBewertbar(f) && imTeil(f, "ap1");

/** Wie viele der 100 Punkte die Simulation im Mittel je Thema (`<modul>|<thema>`) vergibt: die Punkte der Aufgabe,
    verteilt nach `THEMA_RELEVANZ` wie in `nachThema`. Naeherung: ohne Fallaufgabe und ohne Themen, denen die Fragen ausgehen. */
export function themenPunkte(pool: readonly SimFrage[]): Map<string, number> {
  const jeAufgabe: Map<string, number>[] = AP1_AUFGABEN.map(() => new Map<string, number>());
  for (const f of pool) if (inSimulation(f)) jeAufgabe[aufgabeVon(f)]!.set(f.modul + "|" + f.thema, THEMA_RELEVANZ[String(f.thema)] || 2);
  const out = new Map<string, number>();
  jeAufgabe.forEach((themen, a) => {
    const summe = [...themen.values()].reduce((x, y) => x + y, 0);
    for (const [k, g] of themen) out.set(k, AP1_AUFGABEN[a]!.punkte * g / summe);
  });
  return out;
}

export interface PruefungsOptionen<T extends SimFrage> {
  pool?: readonly T[] | null;
  faelle?: readonly SimFall[] | null;
  benutzt?: readonly string[] | null;
  anzahl?: number | null;
  punkte?: readonly number[] | null;
  rng?: Zufall;
}

/* Baut eine AP1-Pruefung. REIN: alles Aeussere kommt als Parameter.
     pool     — alle Fragen (M08, der Unterrichts-Pool M09 und Fragen ausserhalb AP1 werden hier ausgeschlossen)
     faelle   — FAELLE oder []
     benutzt  — Kennungen frueherer Laeufe (Wiederholungs-Gedaechtnis)
     anzahl   — gewuenschte Fragenzahl
     punkte   — Punkte je Aufgabe (Laenge 4); fehlt sie, gelten die Vorgabewerte
   Zurueck kommt { fragen, benutzt } — der Aufrufer speichert `benutzt`.
   ⚠️ `fragen` enthaelt auch die Teilaufgaben der Fallaufgabe; sie tragen nur die Felder, die
      `fallFuerSim` setzt, und sind KEINE Pool-Fragen (`istFallTeil`). */
export function baueAP1Pruefung<T extends SimFrage>(opt: PruefungsOptionen<T>): { fragen: (T | SimFrage)[]; benutzt: string[] } {
  const pool = opt.pool ?? [], anzahl = opt.anzahl || 40, rng = opt.rng;
  const punkte = opt.punkte && opt.punkte.length === AP1_AUFGABEN.length
    ? opt.punkte : AP1_AUFGABEN.map((a) => a.punkte);
  /* ⛔ ABWEICHUNG (Teilfilter-Audit 07.12.2026): nur Fragen im Teil AP1 (`imTeil`, Wichtigkeit bzw.
     `pruefungsteil`) – vorher kamen AP2-Fragen (gemessen 140 von 945, z. B. M03-029) in die AP1-Simulation. */
  const basis = pool.filter(inSimulation);
  const proBlock: SimFrage[][] = [[], [], [], []];
  basis.forEach((f) => { proBlock[aufgabeVon(f)]!.push(f); });
  const soll = AP1_AUFGABEN.map((_a, bi) => Math.max(3, Math.round(anzahl * punkte[bi]! / 100)));
  const vermeide: Record<string, number> = {};
  (opt.benutzt ?? []).forEach((id, i) => { vermeide[id] = i + 1; });   // die Stelle des LETZTEN Einsatzes (`nachThema`)
  const fall = fallFuerSim(opt.faelle, vermeide, rng);
  const fallBlock = fall ? aufgabeVon(fall.teile[0]!) : -1;
  const blockFragen: SimFrage[][] = [[], [], [], []];
  proBlock.forEach((topf, bi) => {
    let zielN = soll[bi]! - (bi === fallBlock ? fall!.teile.length : 0);
    /* Z2: Bei 12 bis 24 Fragen fuellte ein Fall die 2. Aufgabe allein, und der Schreibtischtest fehlte. */
    zielN = Math.max(bi === fallBlock ? (topf.some(istSchreibtischtest) ? SCHREIBTISCHTESTS.min : 0) : 3, zielN);
    blockFragen[bi] = mitSchreibtischtest(nachThema(topf, zielN, rng, vermeide), topf, rng, vermeide);
  });
  if (fall) blockFragen[fallBlock] = blockFragen[fallBlock]!.concat(fall.teile);
  const fragen = blockFragen[0]!.concat(blockFragen[1]!, blockFragen[2]!, blockFragen[3]!);
  /* Gedaechtnis ueber MEHRERE Laeufe. Hat es mehr Eintraege als 70 % des geeigneten Bestands (Wiederholungen und Fallteile zaehlen
     mit, rund 20 Pruefungen zu 40 Fragen), faengt es von vorn an – auch die Altersfolge aus `nachThema`. */
  const neu = fragen.map((f) => f.id);
  if (fall) neu.push("FALL:" + fall.id);
  let benutzt = (opt.benutzt ?? []).concat(neu);
  if (benutzt.length > basis.length * 0.7) benutzt = neu;
  return {
    /* N38 (30.09.2026): ehrlich `(T | SimFrage)[]` – die Teilaufgaben der Fallaufgabe sind SimFrage,
       nicht T (`istFallTeil`; ihnen fehlt u. a. `gebiet`). Vorher `as T[]`. Die Grenze zur Karte
       zieht `simulation.ts` (`istSimKarte`). */
    fragen: fragen.map((f) => instanziiere(f)),   // Zahlenvarianz auch hier
    benutzt,
  };
}

/** Eine Aufgabe der AP1 im Ergebnis – die EINE Punktzahl (A130 Teil C, FT B2, Nutzer-Entscheid F5, E096). */
export interface AufgabenPunkte {
  /** Index 0..3 in `AP1_AUFGABEN`. */
  aufgabe: number;
  /** Fragen, die ganz richtig sind (Anteil 1). */
  richtig: number;
  gesamt: number;
  /** Erreichte Aufgabenpunkte, auf eine Dezimale. */
  punkte: number;
  maxPunkte: number;
  /** Erreichter Anteil der Aufgabe in ganzen Prozent. */
  quote: number;
}

const runde1 = (x: number): number => Math.round(x * 10) / 10;
const anteil01 = (x: unknown): number => (typeof x === "number" && isFinite(x) ? Math.max(0, Math.min(1, x)) : 0);

/* Aufgabenpunkte: je Aufgabe zaehlt jede Frage gleich viel; die Aufgabe hat `punkte[a]` Punkte
   (gewuerfelt 20–30, Summe 100); eine Frage bringt ihren Anteil `teil[i]` (0..1, Teilpunkte). Aufgaben ohne
   Frage zaehlen nicht. ⛔ DAS ist die einzige Punktzahl: Kennzahl, Note und Tabelle „je Aufgabe“ lesen sie
   hier – vorher zaehlte die Kennzahl Fragen und die Tabelle Aufgabenpunkte (FT B2: zwei Zahlen, die nicht
   zueinander passen). Die Typ-Punkte `TYP_DATEN.punkte` wirken hier bewusst nicht. */
export function aufgabenPunkte(
  fragen: readonly SimFrage[], teil: readonly unknown[], punkte?: readonly number[] | null,
): AufgabenPunkte[] {
  const max = punkte && punkte.length === AP1_AUFGABEN.length ? punkte : AP1_AUFGABEN.map((a) => a.punkte);
  const aus: AufgabenPunkte[] = [];
  AP1_AUFGABEN.forEach((_a, bi) => {
    let richtig = 0, gesamt = 0, summe = 0;
    fragen.forEach((f, i) => {
      if (aufgabeVon(f) !== bi) return;
      gesamt++;
      const t = anteil01(teil[i]);
      summe += t;
      if (t >= 1) richtig++;
    });
    if (!gesamt) return;
    const maxPunkte = max[bi]!;
    aus.push({
      aufgabe: bi, richtig, gesamt, maxPunkte,
      punkte: runde1(maxPunkte * summe / gesamt),
      quote: Math.round(summe / gesamt * 100),
    });
  });
  return aus;
}

export interface Ergebnis {
  /** Erreichte Aufgabenpunkte (Summe der je Aufgabe auf eine Dezimale gerundeten Werte). */
  punkte: number;
  /** Die Punkte der Aufgaben, aus denen gefragt wurde (bei vier Aufgaben: 100). */
  gesamt: number;
  prozent: number;
  note: Note;
  /** Fragen je Modul – `richtig` zaehlt Fragen mit vollem Anteil. */
  proModul: Record<string, { richtig: number; gesamt: number }>;
}

/* Das Ergebnis aus Aufgabenpunkten: `teil[i]` ist der Punkteanteil 0..1 der Frage i (`teilpunkte.ts`).
   ⛔ ABWEICHUNG von `referenz/logik.js` (09.12.2026, bewusst): dort zaehlt jede Frage 1 Punkt, ganz oder gar nicht. */
export function simErgebnis(
  fragen: readonly SimFrage[], teil: readonly unknown[], punkte?: readonly number[] | null,
): Ergebnis {
  const je = aufgabenPunkte(fragen, teil, punkte);
  const summe = runde1(je.reduce((s, a) => s + a.punkte, 0));
  const gesamt = je.reduce((s, a) => s + a.maxPunkte, 0);
  const prozent = gesamt ? Math.round(summe / gesamt * 1000) / 10 : 0;
  const proModul: Ergebnis["proModul"] = {};
  fragen.forEach((f, i) => {
    const e = proModul[String(f.modul)] = proModul[String(f.modul)] ?? { richtig: 0, gesamt: 0 };   /* ohne modul: "undefined" wie vorher */
    e.gesamt++; if (anteil01(teil[i]) >= 1) e.richtig++;
  });
  return { punkte: summe, gesamt, prozent, note: note(prozent), proModul };
}
