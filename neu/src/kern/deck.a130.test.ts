/* A130 Teil D (09.12.2026, PLAN_BEWERTUNG §3/§6/§9, E096 F2/F7/F9/F11/F12, Nr. 14): die neuen Deck-Regeln.
   Quote und Zyklus haelt `ziehen.test.ts`; hier: Fehler-/Nachpruef-Karte, 7-Tage-Austritt (R2), Nachpruefung (R3,
   ZI V4), „Kann ich schon“ (WP V1), Gutschrift an alle Karten des Punkts (WP V5), themaVerlauf, genSerie (ZI V8),
   Tagesserie-Schwelle (F11) und die Klausur-Kollision. */
import { describe, it, expect } from "vitest";
import { FRAGEN, frageMitId } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { verbuche, type VerbuchbareFrage, type VerbuchOptionen } from "./verbuchen";
import { fdAustritt, merkeSeit, fdNachpruefungAnlegen, NACHPRUEFUNG_TAGE, type Deck } from "./deckpunkt";
import { istFehlerKarte, istPruefKarte, faelligImUeben, deckStand } from "./fehlerdeck";
import { uebenPasst } from "./auswahl";
import { tagesserieDeckMax, baueTagesserie, schwaechstesGebiet } from "./tagesserie";
import { gebietFuer } from "./lernen";
import { arten, zufallsaufgabe, verbucheZufall, verbucheAufGeneratorschirm, GEN_SERIE_HALB } from "./generator";
import { platzImZyklus, ZYKLUS } from "./ziehen";
import { KLAUSUR_GENERATOR_TAKT } from "./klausur";
import { ueberspringe } from "./gekonnt";
import { TAG_MS } from "./tabellen/konfig.ts";

const JETZT = 1_800_000_000_000;
const ALT = JETZT - 8 * TAG_MS;
const mc = (id: string, modul = "M01"): VerbuchbareFrage => ({ id, modul, thema: "T", typ: "mc" });
const mitDeck = (deck: Deck): Lernstand => ({ ...leererStand(), fehlerDeck: deck as Lernstand["fehlerDeck"] });
const pool = (id: string): VerbuchbareFrage => {
  const q = frageMitId(id);
  if (!q) throw new Error("fehlt im Pool: " + id);
  return q;
};
const fuer = (karte: string, mehr: VerbuchOptionen = {}): VerbuchOptionen =>
  ({ heute: JETZT, deckFuer: karte, frageZu: frageMitId, ...mehr });

describe("istFehlerKarte / istPruefKarte", () => {
  it("ohne `art` und `art: fehler` sind Fehler-Karten, `pruefung` nicht; leer ist keins", () => {
    expect(istFehlerKarte({ streak: 0, due: 0 })).toBe(true);
    expect(istFehlerKarte({ streak: 0, due: 0, art: "fehler" } as never)).toBe(true);
    expect(istFehlerKarte({ streak: 0, due: 0, art: "pruefung" } as never)).toBe(false);
    expect(istFehlerKarte(undefined)).toBe(false);
    expect(istPruefKarte({ streak: 0, due: 0, art: "pruefung" } as never)).toBe(true);
    expect(istPruefKarte({ streak: 0, due: 0 })).toBe(false);
    expect(istPruefKarte(null)).toBe(false);
  });

  it("faelligImUeben und deckStand zaehlen Nachpruefungen nur in der eigenen Zahl (F2)", () => {
    const ids = FRAGEN.filter((f) => uebenPasst(leererStand(), f)).slice(0, 3).map((f) => f.id);
    const [a, b, c] = ids as [string, string, string];
    const s = mitDeck({
      [a]: { streak: 0, due: JETZT - 1 },
      [b]: { streak: 0, due: JETZT - 1, art: "pruefung", seit: ALT },
      [c]: { streak: 0, due: JETZT + TAG_MS, art: "pruefung", seit: ALT },
    });
    expect(faelligImUeben(s, frageMitId, JETZT)).toEqual([a]);
    const st = deckStand(s, frageMitId, JETZT);
    expect(st.faellig.map((e) => e.id)).toEqual([a]);
    expect(st.spaeter).toEqual([]);
    expect(st.nachpruefung).toEqual({ faellig: 1, spaeter: 1 });
  });
});

describe("R2: Austritt erst 7 Tage nach `seit`", () => {
  it("merkeSeit setzt nur, wenn es fehlt", () => {
    const e = { streak: 0, due: 0 } as Deck[string];
    expect(merkeSeit(e, JETZT)).toBe(JETZT);
    expect(merkeSeit(e, JETZT + 5)).toBe(JETZT);
  });

  it("vor der Frist → Nachpruefung mit due = seit + 7 T; ab der Frist → weg; ohne seit zaehlt ab jetzt", () => {
    const d: Deck = { a: { streak: 2, due: 0, seit: JETZT - 3 * TAG_MS, gut: 1, gez: ["x"] } };
    fdAustritt(d, "a", JETZT);
    expect(d.a).toEqual({ streak: 0, due: JETZT + 4 * TAG_MS, art: "pruefung", seit: JETZT - 3 * TAG_MS });
    const e: Deck = { a: { streak: 2, due: 0, seit: JETZT - 7 * TAG_MS } };
    expect(fdAustritt(e, "a", JETZT)).toEqual({});
    const f: Deck = { a: { streak: 2, due: 0 } };
    fdAustritt(f, "a", JETZT);
    expect(f.a).toMatchObject({ art: "pruefung", due: JETZT + 7 * TAG_MS, seit: JETZT });
  });

  it("ohne Punkt: 3× richtig innerhalb der Woche → Nachpruefung, nicht weg; M09 tritt sofort aus", () => {
    let s = mitDeck({ "M01-900": { streak: 0, due: JETZT - 1, seit: JETZT - TAG_MS } });
    for (let i = 0; i < 3; i++) s = verbuche(s, mc("M01-900"), true, { heute: JETZT });
    expect(s.fehlerDeck["M01-900"]).toMatchObject({ art: "pruefung", due: JETZT + 6 * TAG_MS });
    let m = mitDeck({ "M09-900": { streak: 0, due: JETZT - 1, seit: JETZT } });
    for (let i = 0; i < 3; i++) m = verbuche(m, mc("M09-900", "M09"), true, { heute: JETZT });
    expect(m.fehlerDeck["M09-900"]).toBeUndefined();
  });
});

describe("R3: die Nachpruef-Karte beim Verbuchen", () => {
  const karte = (due: number) => mitDeck({ "M01-900": { streak: 0, due, art: "pruefung", seit: ALT } });

  it("richtig und faellig → weg; richtig VOR der Faelligkeit → unveraendert", () => {
    expect(verbuche(karte(JETZT - 1), mc("M01-900"), true, { heute: JETZT }).fehlerDeck).toEqual({});
    const frueh = karte(JETZT + TAG_MS);
    expect(verbuche(frueh, mc("M01-900"), true, { heute: JETZT }).fehlerDeck).toEqual(frueh.fehlerDeck);
  });

  it("falsch und „halb gewusst“ → wieder Fehler-Karte mit NEUEM seit", () => {
    for (const opt of [{}, { keinFehlerDeck: true }]) {
      const s = verbuche(karte(JETZT + TAG_MS), mc("M01-900"), false, { heute: JETZT, ...opt });
      expect(s.fehlerDeck["M01-900"]).toEqual({ streak: 0, due: JETZT + TAG_MS, seit: JETZT });
    }
  });

  it("„Kann ich schon“ auf eine nicht faellige Nachpruefung → weg", () => {
    expect(verbuche(karte(JETZT + TAG_MS), mc("M01-900"), true, { heute: JETZT, kannIchSchon: true }).fehlerDeck).toEqual({});
  });

  it("eine Nachpruefung bekommt keine Gutschrift als Gegenstueck-Ziel (nur Fehler-Karten)", () => {
    const s = mitDeck({ "M05-101": { streak: 0, due: JETZT - 1, art: "pruefung", seit: ALT } });
    const t = verbuche(s, pool("M05-011"), true, fuer("M05-101"));
    expect(t.fehlerDeck["M05-101"]).toEqual(s.fehlerDeck["M05-101"]);
  });
});

describe("ZI V4 (F9): spaete Wiederholung nach der ersten richtigen Antwort", () => {
  it("mc/mehrfach/mtf: einmal je Frage, `geprueft` + Nachpruefung in 21 Tagen", () => {
    for (const typ of ["mc", "mehrfach", "mtf"]) {
      const f: VerbuchbareFrage = { id: "M01-9" + typ, modul: "M01", thema: "T", typ };
      const s = verbuche(leererStand(), f, true, { heute: JETZT });
      expect(s.geprueft[f.id], typ).toBe(JETZT);
      expect(s.fehlerDeck[f.id], typ).toEqual({ streak: 0, due: JETZT + NACHPRUEFUNG_TAGE * TAG_MS, art: "pruefung", seit: JETZT });
      /* die Nachpruefung faellig richtig → weg; ein zweiter Treffer legt KEINE neue an (einmal je Frage) */
      const spaeter = JETZT + NACHPRUEFUNG_TAGE * TAG_MS;
      const t = verbuche(s, f, true, { heute: spaeter });
      expect(t.fehlerDeck[f.id], typ).toBeUndefined();
      const u = verbuche(t, f, true, { heute: spaeter + 1 });
      expect(u.fehlerDeck[f.id], typ).toBeUndefined();
      expect(u.geprueft[f.id], typ).toBe(JETZT);
    }
  });

  it("nicht bei anderen Typen, M09, Generator, „halb gewusst“-Wegen, „Kann ich schon“ und falsch", () => {
    const faelle: [VerbuchbareFrage, boolean, VerbuchOptionen][] = [
      [{ id: "M01-901", modul: "M01", thema: "T", typ: "freitext" }, true, {}],
      [mc("M09-901", "M09"), true, {}],
      [{ id: "GEN-x", modul: "M05", thema: "T", typ: "generator" }, true, {}],
      [mc("M01-902"), true, { keinFehlerDeck: true }],
      [mc("M01-903"), true, { kannIchSchon: true }],
    ];
    for (const [f, k, o] of faelle) {
      const s = verbuche(leererStand(), f, k, { heute: JETZT, ...o });
      expect(s.geprueft[f.id], f.id).toBeUndefined();
      expect(s.fehlerDeck[f.id], f.id).toBeUndefined();
    }
    /* falsch → Fehler-Karte; der spaetere Treffer auf die Fehler-Karte ist kein „erster Treffer“ */
    let s = verbuche(leererStand(), mc("M01-904"), false, { heute: JETZT });
    s = verbuche(s, mc("M01-904"), true, { heute: JETZT + TAG_MS });
    expect(s.geprueft["M01-904"]).toBeUndefined();
    expect(istFehlerKarte(s.fehlerDeck["M01-904"])).toBe(true);
  });
});

describe("WP V1: „Kann ich schon“", () => {
  it("auf das Original: die Fehler-Karte tritt sofort aus (ohne 7-Tage-Frist, ohne Punkt sicher)", () => {
    const s = mitDeck({ "M05-101": { streak: 0, due: JETZT - 1, seit: JETZT } });
    const t = ueberspringe(s, pool("M05-101"), "M05-101", JETZT, { frageZu: frageMitId });
    expect(t.fehlerDeck["M05-101"]).toBeUndefined();
    expect(Object.keys(t.gekonnt)).toEqual(["M05-101"]);
  });

  it("auf ein Gegenstueck: bucht dessen Karte einen Treffer gut, die eigene Frage bekommt keine Nachpruefung", () => {
    const s = mitDeck({ "M05-101": { streak: 0, due: JETZT - 1, seit: ALT } });
    const t = ueberspringe(s, pool("M05-011"), "M05-011", JETZT, { deckFuer: "M05-101", frageZu: frageMitId });
    expect(t.fehlerDeck["M05-101"]).toMatchObject({ gut: 1, gez: ["M05-011"], streak: 1 });
    expect(t.fehlerDeck["M05-011"]).toBeUndefined();
    expect(t.geprueft["M05-011"]).toBeUndefined();
  });

  it("Sim „Kann ich schon“: 200 Antworten mit 15 % Ueberspringen hinterlassen keine Karte gekonnter Fragen", () => {
    let r = 4711;
    const zufall = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; };
    const ids = FRAGEN.filter((f) => f.typ === "mc").slice(0, 40);
    let s = leererStand();
    for (let i = 0; i < 200; i++) {
      const f = ids[Math.floor(zufall() * ids.length)]!;
      if (s.gekonnt[f.id]) continue;
      const heute = JETZT + i * TAG_MS;
      if (zufall() < 0.15) s = ueberspringe(s, f, f.id, heute, { frageZu: frageMitId });
      else s = verbuche(s, f, zufall() < 0.6, { heute, frageZu: frageMitId });
    }
    const zombies = Object.keys(s.fehlerDeck).filter((id) => s.gekonnt[id]);
    expect(Object.keys(s.gekonnt).length).toBeGreaterThan(5);
    expect(zombies).toEqual([]);
  });
});

describe("WP V5: ein Treffer schreibt allen Fehler-Karten desselben Punkts gut", () => {
  it("M05-011 fuer M05-101 richtig → auch M05-112 (gleicher Punkt) bekommt die Gutschrift, je Frage einmal", () => {
    const s = mitDeck({
      "M05-101": { streak: 0, due: JETZT - 1, seit: ALT },
      "M05-112": { streak: 0, due: JETZT + TAG_MS, seit: ALT },
    });
    let t = verbuche(s, pool("M05-011"), true, fuer("M05-101"));
    expect(t.fehlerDeck["M05-101"]).toMatchObject({ gut: 1, gez: ["M05-011"] });
    /* Nutzer-Entscheid 10.12.2026 „Nur gut/gez buchen“: die andere Karte behaelt streak/due (vorher: streak 1, due +3 T). */
    expect(t.fehlerDeck["M05-112"]).toEqual({ streak: 0, due: JETZT + TAG_MS, seit: ALT, gut: 1, gez: ["M05-011"] });
    t = verbuche(t, pool("M05-011"), true, fuer("M05-112"));
    expect(t.fehlerDeck["M05-112"]).toMatchObject({ gut: 1 });
  });

  /* Nutzer-Entscheid 10.12.2026 „Bei jedem Treffer“: nicht nur der Gegenstueck-Zug (`deckFuer`) schreibt gut. */
  it("Treffer OHNE `deckFuer` (Tagesserie, Regelfall, Markiert) schreibt allen Fehler-Karten des Punkts gut – nur gut/gez", () => {
    const s = mitDeck({
      "M05-101": { streak: 1, due: JETZT - 1, seit: ALT },
      "M05-112": { streak: 0, due: JETZT + TAG_MS, seit: ALT },
      "M05-003": { streak: 0, due: JETZT + TAG_MS, art: "pruefung", seit: ALT },
    });
    const t = verbuche(s, pool("M05-011"), true, { heute: JETZT, frageZu: frageMitId });
    expect(t.fehlerDeck["M05-101"]).toEqual({ streak: 1, due: JETZT - 1, seit: ALT, gut: 1, gez: ["M05-011"] });
    expect(t.fehlerDeck["M05-112"]).toEqual({ streak: 0, due: JETZT + TAG_MS, seit: ALT, gut: 1, gez: ["M05-011"] });
    expect(t.fehlerDeck["M05-003"]).toEqual(s.fehlerDeck["M05-003"]);   // Nachpruefung: keine Gutschrift (Plan 9.1)
    // falsch schreibt nichts gut; ohne `frageZu` (Kern ohne Pool) auch nicht
    expect(verbuche(s, pool("M05-011"), false, { heute: JETZT, frageZu: frageMitId }).fehlerDeck["M05-112"])
      .toEqual(s.fehlerDeck["M05-112"]);
    expect(verbuche(s, pool("M05-011"), true, { heute: JETZT }).fehlerDeck["M05-112"]).toEqual(s.fehlerDeck["M05-112"]);
  });

  it("die eigene Karte bekommt keine Punkt-Gutschrift (nur Rhythmus); „Kann ich schon“ schreibt den anderen gut", () => {
    const s = mitDeck({
      "M05-101": { streak: 0, due: JETZT + TAG_MS, seit: ALT },
      "M05-112": { streak: 0, due: JETZT - 1, seit: ALT },
    });
    const t = verbuche(s, pool("M05-112"), true, { heute: JETZT, frageZu: frageMitId });
    expect(t.fehlerDeck["M05-112"]?.gut).toBeUndefined();   // pruefer: Sabotage `andere === frage.id` faellt hier auf
    expect(t.fehlerDeck["M05-112"]).toMatchObject({ streak: 1 });
    expect(t.fehlerDeck["M05-101"]).toEqual({ streak: 0, due: JETZT + TAG_MS, seit: ALT, gut: 1, gez: ["M05-112"] });
    // „Kann ich schon“ bucht als Treffer (`gekonnt.ts`): eigene Karte tritt aus, die andere bekommt gut/gez
    const k = ueberspringe(s, pool("M05-112"), "M05-112", JETZT, { frageZu: frageMitId });
    expect(k.fehlerDeck["M05-112"]).toBeUndefined();
    expect(k.fehlerDeck["M05-101"]).toMatchObject({ gut: 1, gez: ["M05-112"], streak: 0 });
  });

  it("die Gutschrift aus Treffern ohne `deckFuer` fuehrt bei gut ≥ Ziel zum Austritt (`fdAustritt`): vor 7 T Nachpruefung", () => {
    const seit = JETZT - TAG_MS;
    const s = mitDeck({ "M05-112": { streak: 0, due: JETZT + TAG_MS, seit } });
    let t = verbuche(s, pool("M05-011"), true, { heute: JETZT, frageZu: frageMitId });
    t = verbuche(t, pool("M05-122"), true, { heute: JETZT, frageZu: frageMitId });   // mc kern 1 + 1 = Ziel 2
    expect(t.fehlerDeck["M05-112"]).toEqual({ streak: 0, due: seit + 7 * TAG_MS, art: "pruefung", seit });
    const alt = mitDeck({ "M05-112": { streak: 0, due: JETZT + TAG_MS, seit: ALT } });
    t = verbuche(alt, pool("M05-011"), true, { heute: JETZT, frageZu: frageMitId });
    t = verbuche(t, pool("M05-122"), true, { heute: JETZT, frageZu: frageMitId });
    expect(t.fehlerDeck["M05-112"]).toBeUndefined();
  });
});

describe("themaVerlauf (LS V2)", () => {
  it("die letzten 10 je modul|thema, 1 = richtig; Generator zaehlt nicht", () => {
    let s = leererStand();
    for (let i = 0; i < 12; i++) s = verbuche(s, mc("M01-95" + i), i % 3 !== 0, { heute: JETZT, keinFehlerDeck: true });
    const v = Object.values(s.themaVerlauf);
    expect(v).toHaveLength(1);
    expect(v[0]).toEqual([1, 0, 1, 1, 0, 1, 1, 0, 1, 1]);   // i = 2..11, falsch bei i % 3 === 0
    const g = verbuche(leererStand(), { id: "GEN-x", modul: "M05", thema: "T", typ: "generator" }, true, { heute: JETZT });
    expect(g.themaVerlauf).toEqual({});
  });
});

describe("ZI V8: genSerie und die halbe Art", () => {
  it("Einstreuung zaehlt Treffer in Folge (falsch → 0), der Generator-Schirm zaehlt nicht", () => {
    const f = zufallsaufgabe(leererStand(), () => 0.1)!;
    let s = verbucheZufall(leererStand(), f, true);
    s = verbucheZufall(s, f, true);
    expect(s.genSerie[f.generatorArt]).toBe(2);
    expect(verbucheZufall(s, f, false).genSerie[f.generatorArt]).toBe(0);
    expect(verbucheAufGeneratorschirm(leererStand(), f, true, JETZT).genSerie).toEqual({});
  });

  it("eine Art mit Serie ≥ 3 kommt halb so oft wie die anderen", () => {
    const moeglich = arten(leererStand());
    expect(moeglich.length).toBeGreaterThan(3);
    const halb = moeglich[0]!;
    const s = { ...leererStand(), genSerie: { [halb]: GEN_SERIE_HALB } };
    let r = 99;
    const zufall = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; };
    const n: Record<string, number> = {};
    const N = 20000;
    for (let i = 0; i < N; i++) { const a = zufallsaufgabe(s, zufall)!.generatorArt; n[a] = (n[a] ?? 0) + 1; }
    const erwartet = N / (moeglich.length - 0.5);
    expect(n[halb]! / erwartet).toBeGreaterThan(0.4);
    expect(n[halb]! / erwartet).toBeLessThan(0.6);
  });
});

describe("F11: Tagesserie-Schwelle", () => {
  it("> 10 faellige Fehler-Karten → bis zu 3 Deck-Fragen, sonst 2", () => {
    expect([0, 1, 10, 11, 40].map(tagesserieDeckMax)).toEqual([2, 2, 2, 3, 3]);
  });

  it("baueTagesserie nimmt bei 11 faelligen Fehler-Karten 3 aus dem Gebiet, bei 10 nur 2; Nachpruefungen nie", () => {
    const leer = leererStand();
    const gebiet = schwaechstesGebiet(leer, FRAGEN);
    const imGebiet = FRAGEN.filter((f) => uebenPasst(leer, f) && gebietFuer(f) === gebiet).map((f) => f.id);
    const draussen = FRAGEN.filter((f) => uebenPasst(leer, f) && gebietFuer(f) !== gebiet).map((f) => f.id);
    expect(imGebiet.length).toBeGreaterThan(8);
    const mit = (n: number, pruef = false): Lernstand => mitDeck(Object.fromEntries(
      [...imGebiet.slice(0, 3), ...draussen.slice(0, n - 3)].map((id) =>
        [id, pruef ? { streak: 0, due: JETZT - 1, art: "pruefung" as const, seit: ALT } : { streak: 0, due: JETZT - 1 }])));
    const zaehle = (s: Lernstand) => {
      const t = baueTagesserie(s, FRAGEN, () => 0.3, JETZT);
      expect(t.gebiet).toBe(gebiet);
      return t.ids.filter((id) => s.fehlerDeck[id]).length;
    };
    expect(zaehle(mit(11))).toBe(3);
    expect(zaehle(mit(10))).toBe(2);
    /* Nachpruefungen zaehlen wie gewoehnliche Fragen: dieselbe Serie wie mit leerem Deck. */
    expect(baueTagesserie(mit(11, true), FRAGEN, () => 0.3, JETZT).ids).toEqual(baueTagesserie(leer, FRAGEN, () => 0.3, JETZT).ids);
  });
});

describe("Klausur: Rechenaufgabe (% 5 === 3) vor den Fehler-Plaetzen", () => {
  it("Quote 5: keine Kollision; Quote 3: genau die Positionen 3, 33, 43, 48 (Kommentar `klausur.ts`)", () => {
    const kollision = (quote: number) => Array.from({ length: ZYKLUS }, (_, p) => p)
      .filter((p) => platzImZyklus(p, quote) === "fehler" && p % KLAUSUR_GENERATOR_TAKT === 3);
    expect(kollision(5)).toEqual([]);
    expect(kollision(3)).toEqual([3, 33, 43, 48]);
  });
});

describe("pruefer D2: M09 und gekonnte Nachpruefungen", () => {
  it("eine M09-Punkt-Karte, die sicher wird, ist sofort weg (keine Nachpruefung, die Klausur zieht keine)", () => {
    const orig: VerbuchbareFrage = { id: "M09-900", modul: "M09", thema: "X", typ: "mehrfach", wissenspunkt: { id: "M09-p", naehe: "kern" } };
    const gegen: VerbuchbareFrage = { id: "M09-901", modul: "M09", thema: "X", typ: "mehrfach", wissenspunkt: { id: "M09-p", naehe: "kern" } };
    const zu = (id: string) => (id === orig.id ? orig : id === gegen.id ? gegen : undefined);
    const s = verbuche(mitDeck({ "M09-900": { streak: 0, due: JETZT - 1, seit: JETZT } }), gegen, true,
      { heute: JETZT, deckFuer: "M09-900", frageZu: zu });
    expect(s.fehlerDeck["M09-900"]).toBeUndefined();
  });

  it("die Nachpruefung einer gekonnten Frage zaehlt nicht in deckStand.nachpruefung", () => {
    const id = FRAGEN.find((f) => uebenPasst(leererStand(), f))!.id;
    const s = { ...mitDeck({ [id]: { streak: 0, due: JETZT + TAG_MS, art: "pruefung", seit: ALT } }), gekonnt: { [id]: JETZT } };
    expect(deckStand(s, frageMitId, JETZT).nachpruefung).toEqual({ faellig: 0, spaeter: 0 });
  });
});

describe("fdNachpruefungAnlegen", () => {
  it("legt nur an, wenn die Frage keinen Eintrag hat", () => {
    const d: Deck = { a: { streak: 1, due: 5 } };
    fdNachpruefungAnlegen(d, "a", JETZT);
    expect(d.a).toEqual({ streak: 1, due: 5 });
    fdNachpruefungAnlegen(d, "b", JETZT);
    expect(d.b).toMatchObject({ art: "pruefung", due: JETZT + NACHPRUEFUNG_TAGE * TAG_MS });
  });
});
