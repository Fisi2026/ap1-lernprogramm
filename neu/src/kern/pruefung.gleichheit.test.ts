/* ============================================================================
   N34 T4 (E50, E55, 26.09.2026): GLEICHHEITSBEWEIS FUER `pruefung.ts`
   Gegen `L` aus `referenz/logik.js` (eingefroren).
   ⛔ Zufall wird GESEEDET: beide Seiten bekommen je Fall einen frischen, gleichen Generator; nach
      dem Aufruf wird der NAECHSTE Wert verglichen – gleiche Ziehung heisst gleich viele Zufallszahlen
      verbraucht. `baueAP1Pruefung` instanziiert OHNE rng (Math.random) – auch Math.random wird
      deshalb je Seite gleich geseedet und danach verglichen.
   ⛔ Mutation zaehlt mit: der Bauer ist REIN, Pool, Faelle und Gedaechtnis bleiben unberuehrt.
   ⛔ Exportmenge fest (LEHREN B151); Node laedt die Datei nativ (E49).
   ⛔⛔ A130 TEIL C (09.12.2026) – ZWEI BEWUSSTE ABWEICHUNGEN von `referenz/logik.js`, hier nachgezogen:
      1. `simBewertbar` laesst zusaetzlich rechenassistent, kalkulation, konsole, freitext, erklaeren zu (FT V2/V4,
         `tabellen/simtypen.ts`). Gleichheit bleibt dort gemessen, wo beide Seiten dieselbe Frage kennen: Bestand
         und Faelle werden dafuer auf das reduziert, was `L.simBewertbar` kennt (`nurAlt`, `FAELLE_ALT`); die
         neuen Typen prueft `simulation.test.ts`.
      2. `simErgebnis` rechnet Aufgabenpunkte aus Teilpunkten statt „Fragen ganz oder gar nicht“ (F5, FT B2): kein
         Vergleich mit L mehr, sondern gegen eine unabhaengige Rechnung (Test unten); die Note (`note`) bleibt gleich L.
   ⛔⛔ GW1 (22.12.2026) – DRITTE BEWUSSTE ABWEICHUNG: WELCHE Fragen ein Block bekommt, entscheidet jetzt `nachThema` (Themen nach
      Relevanz statt nach Fragenzahl; `pruefung.thema.test.ts`). Gleich bleiben muss alles andere, und genau das misst `bau`: Zahl
      und Reihenfolge der Bloecke, Fallaufgabe samt Teilaufgaben, Fortschreiben und Zuruecksetzen des Gedaechtnisses.
      Beide Seiten bekommen dafuer in jedem Lauf dasselbe Gedaechtnis.
   ⛔⛔ S5 (Nutzer-Entscheid 25.12.2026 Nr. 12) – VIERTE BEWUSSTE ABWEICHUNG: Zahl und Platz der Wiederholungen. L nimmt je Aufgabe erst alle
      frischen Fragen; jetzt steht erst die Zahl je Thema fest, und neue Fragen gehen nur INNERHALB des Themas vor. Das misst `neuVorAlt`.
   ============================================================================ */
import { BESTAETIGUNG } from "./typdaten";
import { describe, it, expect, vi, afterEach } from "vitest";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { altQuelle } from "../testhilfe/altquelle";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import * as pruefung from "./pruefung.ts";
import { imTeil } from "./wichtigkeit.ts";
import { SIM_ZUSATZ } from "./tabellen/simtypen.ts";
/* ⛔ ABWEICHUNG (Teilfilter-Audit 07.12.2026): `baueAP1Pruefung` nimmt nur Fragen im Teil AP1 (`imTeil`);
   die alte App nimmt alle. Verglichen wird deshalb: neu auf dem ganzen Pool = alt auf dem AP1-Pool. */
const nurAP1 = <T,>(p: T[]): T[] => p.filter((f) => imTeil(f as Parameters<typeof imTeil>[0], "ap1"));

const hier = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(hier, "../../..");
const req = createRequire(import.meta.url);
type Fn = (...a: unknown[]) => unknown;
type Lx = Record<string, Fn>;
const QUELLEN: Array<[string, Lx]> = [
  ["referenz/logik.js", req(altQuelle(WURZEL, "logik.js")) as Lx],
];
const NAMEN = ["wuerfelPunkte", "note", "metaFuer", "aufgabeVon", "simBewertbar", "fallFuerSim", "istFallTeil", "fallTeile",
  "baueAP1Pruefung", "simErgebnis", "aufgabenPunkte", "nachThema", "themenPunkte"];
/* Nur noch die Namen, die es in `L` gibt (aufgabenPunkte ist neu in A130 Teil C, nachThema in GW1, themenPunkte in LP1, fallTeile in U1 aus fallFuerSim gezogen). */
const NAMEN_IN_L = NAMEN.filter((n) => n !== "aufgabenPunkte" && n !== "nachThema" && n !== "themenPunkte" && n !== "fallTeile");

/* A130 C: was `L` als simBewertbar kennt – darauf wird verglichen (siehe Kopf, Abweichung 1). */
const LS = QUELLEN[0]![1];
const nurAlt = <T,>(p: T[]): T[] => p.filter((f) => LS.simBewertbar!(f) === true);
const FAELLE_ALT = (FAELLE as unknown as Array<Record<string, unknown>>).map((fall) =>
  Object.assign({}, fall, { teilaufgaben: (fall.teilaufgaben as Q[]).filter((q) => LS.simBewertbar!(q) === true) }));
const wirkTypVon = (f: Q): string => String(f.typ === "bild" ? (f.unterTyp || "mc") : f.typ);

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const klon = <T,>(x: T): T => (x === undefined ? x : JSON.parse(JSON.stringify(x)) as T);
const K = pruefung as unknown as Record<string, Fn>;
type Q = Record<string, unknown>;

/** Ruft fn mit geseedetem rng UND geseedetem Math.random; liefert Ergebnis + die je naechste Zahl. */
function mitZufall(s: number, fn: (rng: () => number) => unknown): unknown[] {
  const rng = seed(s);
  const mr = seed(s + 7919);
  const spion = vi.spyOn(Math, "random").mockImplementation(mr);
  try {
    const erg = fn(rng);
    return [klon(erg), rng(), Math.random()];
  } finally { spion.mockRestore(); }
}
afterEach(() => { vi.restoreAllMocks(); });

/** Was an einer gebauten Pruefung gleich L bleiben muss (GW1, siehe Kopf) – alles ausser der Wahl der einzelnen Frage. */
interface Bau { fragen: Q[]; benutzt: string[] }
function bau(p: Bau) {
  const teil = p.fragen.filter((f) => K.istFallTeil!(f));
  return {
    bloecke: p.fragen.map((f) => String(K.aufgabeVon!(f)) + (K.istFallTeil!(f) ? "F" : "")),
    fall: [teil, p.benutzt.filter((id) => id.startsWith("FALL:")).slice(-1)],
    gedaechtnis: p.benutzt.length,
    verschieden: new Set(p.fragen.map((f) => f.id)).size,
  };
}

/** S5: Themen, in denen eine Frage wiederkommt, obwohl eine noch nicht benutzte uebrig war – muss leer sein. */
function neuVorAlt(p: Bau, pool: readonly Q[], ged: readonly string[]): string[] {
  const benutzt = new Set(ged), drin = new Set(p.fragen.map((f) => f.id));
  const thema = (f: Q) => String(f.modul) + "|" + String(f.thema);
  const uebrig = new Set(nurAP1([...pool]).filter((f) => K.simBewertbar!(f) && !benutzt.has(String(f.id)) && !drin.has(f.id)).map(thema));
  return p.fragen.filter((f) => !K.istFallTeil!(f) && benutzt.has(String(f.id)) && uebrig.has(thema(f))).map(thema);
}

/* Gebaute Faelle fuer Wege, die der Bestand nicht (sicher) nimmt – je Fall steht der Weg dabei. */
const GEBAUT: Q[] = [
  { id: "x1", typ: "bild" },                                  // bild ohne unterTyp -> "mc"
  { id: "x2", typ: "bild", unterTyp: "freitext" },            // bild, unterTyp nicht simAuto
  { id: "x3", typ: "mc", modul: "M04", thema: "Subnetting" }, // M04-Netz
  { id: "x4", typ: "mc", modul: "M04", thema: "UML" },        // M04-Software
  { id: "x5", typ: "mc", modul: "M99" },                      // ohne Zuordnung -> Aufgabe 4
  { id: "x6", typ: "freitext", sek: 0, punkte: -1 },          // Overrides ungueltig
  { id: "x7", typ: "mc", sek: 17, punkte: 3 },                // Overrides gueltig
  { id: "x12", typ: "mc", punkte: 0 },                        // punkte 0 -> Vorgabe (Sabotage 26.09.: >= 0 blieb sonst gruen)
  { id: "x8", typ: "unbekannt", sek: "30" },                  // unbekannter Typ, sek als Text
  { id: "x9", fallTitel: "T" }, { id: "x10", fallSzenario: "S" }, { id: "x11", fallSzenario: 5 },
];

it("die Exportmenge ist genau die gepruefte Liste", () => {
  expect(Object.keys(pruefung).sort()).toEqual([...NAMEN].sort());
  expect(FRAGEN.length).toBeGreaterThan(1000);
  expect(FAELLE.length).toBeGreaterThan(0);
});

describe.each(QUELLEN)("gleich %s", (_name, L) => {
  it("jede Funktion hat ihr Gegenstueck in L", () => {
    for (const n of NAMEN_IN_L) expect(typeof L[n], n).toBe("function");
  });

  it("wuerfelPunkte: 2000 Vorgaben, auch unerfuellbare – gleiche Werte, gleicher Zufallsverbrauch", () => {
    for (let s = 1; s <= 2000; s++) {
      const n = s % 7, min = (s % 5) * 5, max = min + (s % 13), summe = (s % 3 === 0) ? n * max + (s % 4) : 100;
      expect(mitZufall(s, (r) => K.wuerfelPunkte!(n, min, max, summe, r)), "s=" + s)
        .toEqual(mitZufall(s, (r) => L.wuerfelPunkte!(n, min, max, summe, r)));
    }
    expect(mitZufall(3, () => K.wuerfelPunkte!(4, 20, 30, 100))).toEqual(mitZufall(3, () => L.wuerfelPunkte!(4, 20, 30, 100)));
  });

  it("note: -10 bis 110 in Zehnteln und Sonderwerte", () => {
    const werte: unknown[] = [NaN, Infinity, -Infinity, "abc", "50", "", null, undefined, true, [], {}, 49.99, 91.99, 92];
    for (let p = -100; p <= 1100; p++) werte.push(p / 10);
    for (const w of werte) expect(K.note!(w), String(w)).toEqual(L.note!(w));
  });

  it("metaFuer, aufgabeVon, simBewertbar, istFallTeil: jede Frage und die gebauten Faelle", () => {
    /* G0: neue Typen kennt logik.js nicht (es gaebe die Vorgabe) – ihre Werte kommen aus typdaten. */
    const alle: Q[] = [...(FRAGEN as unknown as Q[]).filter((f) => !BESTAETIGUNG.has(String(f.typ))), ...GEBAUT];
    expect(K.metaFuer!({ id: "n", typ: "felder" })).toEqual({ sek: 180, punkte: 3 });
    for (const f of alle) {
      const id = String(f.id);
      expect(K.metaFuer!(f), id).toEqual(L.metaFuer!(f));
      expect(K.aufgabeVon!(f), id).toBe(L.aufgabeVon!(f));
      expect(K.simBewertbar!(f), id).toBe(L.simBewertbar!(f) || SIM_ZUSATZ.includes(wirkTypVon(f)));
      expect(K.istFallTeil!(f), id).toBe(L.istFallTeil!(f));
    }
    for (const x of [null, undefined]) {
      expect(K.metaFuer!(x)).toEqual(L.metaFuer!(x));
      expect(K.istFallTeil!(x)).toBe(L.istFallTeil!(x));
    }
    // Der Bestand muss die Wege wirklich nehmen, die hier gleich sein sollen:
    expect(alle.filter((f) => K.simBewertbar!(f)).length).toBeGreaterThan(500);
    expect(new Set(alle.map((f) => K.aufgabeVon!(f)))).toEqual(new Set([0, 1, 2, 3]));
  });

  it("fallFuerSim: 600 Samen × Gedaechtnis, dazu leere, kaputte und untaugliche Faelle", () => {
    const faelle = FAELLE_ALT as unknown as Q[];
    const kaputt: unknown[] = [
      [], null, "x", [{ titel: "ohne id und Teile" }],
      [{ id: "nurFrei", teilaufgaben: [{ typ: "hotspot", frage: "?" }] }],         // nichts simBewertbar -> null
      [{ modul: "M03", thema: "T", titel: "t", szenario: "s", teilaufgaben: [{ typ: "mc", frage: "?" }, { typ: "mc", schwierigkeit: 1 }] }],
    ];
    for (let s = 1; s <= 600; s++) {
      const vermeide: Record<string, number> = {};
      faelle.forEach((f, i) => { if ((s >> (i % 8)) & 1) vermeide["FALL:" + String(f.id)] = 1; });
      if (s % 50 === 0) faelle.forEach((f) => { vermeide["FALL:" + String(f.id)] = 1; });   // alle benutzt -> Rueckfall auf die ganze Liste
      expect(mitZufall(s, (r) => K.fallFuerSim!(faelle, vermeide, r)), "s=" + s)
        .toEqual(mitZufall(s, (r) => L.fallFuerSim!(faelle, vermeide, r)));
    }
    kaputt.forEach((k, i) => expect(mitZufall(i, (r) => K.fallFuerSim!(k, {}, r)), "kaputt " + i)
      .toEqual(mitZufall(i, (r) => L.fallFuerSim!(k, {}, r))));
  });

  it("baueAP1Pruefung: 400 Laeufe – Anzahl, Punkte, Gedaechtnis ueber Laeufe, Faelle; rein", () => {
    const pool = nurAlt(FRAGEN as unknown as Q[]);
    const vorher = JSON.stringify([pool.length, FAELLE]);
    let ged: string[] = [];
    let resets = 0, wiederholt = 0;
    for (let s = 1; s <= 400; s++) {
      const anzahl = [undefined, 0, 10, 40, 80][s % 5];
      const punkte = s % 4 === 0 ? undefined : s % 4 === 1 ? [25, 25, 26] : (K.wuerfelPunkte!(4, 20, 30, 100, seed(s)) as number[]);
      const faelle = s % 6 === 0 ? [] : FAELLE_ALT;
      const teil = s % 9 === 0 ? pool.filter((f) => f.modul === "M03" || f.modul === "M04") : pool;
      const opt = (r: () => number) => ({ pool: teil, faelle, benutzt: ged, anzahl, punkte, rng: r });
      const k = mitZufall(s, (r) => K.baueAP1Pruefung!(opt(r)))[0] as Bau;
      const l = mitZufall(s, (r) => L.baueAP1Pruefung!({ ...opt(r), pool: nurAP1(teil) }))[0] as Bau;
      expect(bau(k), "s=" + s).toEqual(bau(l));
      expect(neuVorAlt(k, teil, ged), "s=" + s).toEqual([]);
      wiederholt += k.fragen.filter((f) => ged.includes(String(f.id))).length;
      expect(k.benutzt.slice(-k.fragen.length - 1).filter((id) => !id.startsWith("FALL:")).slice(-k.fragen.length)).toEqual(k.fragen.map((f) => f.id));
      if (k.benutzt.length < ged.length) resets++;
      ged = k.benutzt;
    }
    expect(resets, "das 70-%-Zuruecksetzen muss vorkommen").toBeGreaterThan(0);
    expect(wiederholt, "Wiederholungen muessen vorkommen").toBeGreaterThan(0);
    expect(JSON.stringify([pool.length, FAELLE])).toBe(vorher);
    expect(mitZufall(1, () => K.baueAP1Pruefung!({}))).toEqual(mitZufall(1, () => L.baueAP1Pruefung!({})));
  });

  /* ⚠️ Was der BESTAND nicht erreicht, wird an gebauten Faellen gemessen – und der Test sagt es (PLAN_NEUBAU §4 Regel 4).
     Gefunden per Sabotage (26.09.): M09-Ausschluss, Instanziierung, die 70-%-Grenze und die Mindestzahl 3 im
     Fall-Block blieben mit dem Bestand allein gruen. */
  it("gebaute Pruefungen fuer die Wege, die der Bestand nicht nimmt", () => {
    const pool = nurAlt(FRAGEN as unknown as Q[]);
    const sim = pool.filter((f) => K.simBewertbar!(f));
    expect(sim.filter((f) => f.variablen || f.varianten).length, "Bestand: sim-bewertbar UND veraenderlich").toBe(0);
    expect(pool.filter((f) => f.modul === "M09").length, "Bestand: M09").toBe(0);
    const extra: Q[] = sim.slice(0, 40).map((f, i) => Object.assign({}, f, { id: "G" + i },
      i % 2 ? { varianten: [{ frage: "Variante A" }, { frage: "Variante B" }, { frage: "Variante C" }] } : { modul: "M09" }));
    const einTeil = [{ id: "EIN", modul: "M03", thema: "T", titel: "t", szenario: "s", teilaufgaben: [{ typ: "mc", frage: "?" }] }];
    let gezogen = 0;
    for (let s = 1; s <= 60; s++) {
      const opt = (r: () => number) => ({ pool: pool.concat(extra), faelle: einTeil, anzahl: s % 2 ? 5 : 40, rng: r });
      const k = mitZufall(s, (r) => K.baueAP1Pruefung!(opt(r)))[0] as Bau;
      const l = mitZufall(s, (r) => L.baueAP1Pruefung!({ ...opt(r), pool: nurAP1(opt(r).pool) }))[0] as Bau;
      expect(bau(k), "s=" + s).toEqual(bau(l));
      expect(k.fragen.filter((f) => f.modul === "M09"), "M09 bleibt draussen").toEqual([]);
      k.fragen.filter((f) => /^G\d+$/.test(String(f.id))).forEach((f) => { gezogen++; expect(String(f.frage)).toMatch(/^Variante [ABC]$/); });
    }
    expect(gezogen, "Fragen mit Varianten muessen vorkommen").toBeGreaterThan(0);
    // 70-%-Grenze: Schritte von ~80 laufen sicher durch das Fenster 0,7..0,8 des Bestands
    let ged: string[] = [], resets = 0;
    for (let s = 1; s <= 40; s++) {
      const opt = (r: () => number) => ({ pool, faelle: FAELLE_ALT, benutzt: ged, anzahl: 80, rng: r });
      const k = mitZufall(s, (r) => K.baueAP1Pruefung!(opt(r)))[0] as Bau;
      const l = mitZufall(s, (r) => L.baueAP1Pruefung!({ ...opt(r), pool: nurAP1(pool) }))[0] as Bau;
      expect(bau(k), "Kette s=" + s).toEqual(bau(l));
      if (k.benutzt.length < ged.length) resets++;
      ged = k.benutzt;
    }
    expect(resets).toBeGreaterThan(0);
  });

  /* A130 C (F5, FT B2): EINE Punktzahl aus Aufgabenpunkten. Gegen eine unabhaengige Rechnung gemessen, nicht gegen L. */
  it("simErgebnis: 500 zufaellige Teilpunkt-Listen gegen die unabhaengige Aufgabenpunkt-Rechnung; Note gleich L.note", () => {
    const pool = FRAGEN as unknown as Q[];
    for (let s = 1; s <= 500; s++) {
      const r = seed(s);
      const fr = pool.slice(s, s + 1 + (s % 60));
      const teil = fr.map(() => [1, 0, 0.5, 0.25, 1, 0][Math.floor(r() * 6)]!);
      const punkte = K.wuerfelPunkte!(4, 20, 30, 100, seed(s)) as number[];
      const erg = K.simErgebnis!(fr, teil, punkte) as { punkte: number; gesamt: number; prozent: number; note: unknown };
      let soll = 0, max = 0;
      for (let a = 0; a < 4; a++) {
        const in_a = fr.map((f, i) => (K.aufgabeVon!(f) === a ? i : -1)).filter((i) => i >= 0);
        if (!in_a.length) continue;
        const summe = in_a.reduce((x, i) => x + teil[i]!, 0);
        soll += Math.round(punkte[a]! * summe / in_a.length * 10) / 10;
        max += punkte[a]!;
      }
      expect(erg.gesamt, "gesamt s=" + s).toBe(max);
      expect(erg.punkte, "punkte s=" + s).toBeCloseTo(soll, 6);
      expect(erg.prozent, "prozent s=" + s).toBe(Math.round(erg.punkte / max * 1000) / 10);
      expect(erg.note, "note s=" + s).toEqual(L.note!(erg.prozent));
    }
    expect(K.simErgebnis!([], [], [25, 25, 25, 25])).toEqual({ punkte: 0, gesamt: 0, prozent: 0, note: L.note!(0), proModul: {} });
  });
});

it("Node laedt die Datei nativ per require (E49)", () => {
  const skript = "console.log(Object.keys(require(process.argv[1])).sort().join(','))";
  const r = spawnSync(process.execPath, ["-e", skript, path.join(hier, "pruefung.ts")], { encoding: "utf8" });
  expect(r.status, r.stderr).toBe(0);
  expect(r.stdout.trim()).toBe(Object.keys(pruefung).sort().join(","));
});
