/* E3 (08.12.2026, PLAN_E3_DECK_WISSENSPUNKTE §6, Test 3): Buchen einer Deck-Karte mit Wissenspunkt.
   Echte M05-Fragen (Messung 08.12.): Punkt M05-qm-grundbegriffe, M05-101/011/112 mc kern (1 Typpunkt),
   M05-003 zuordnung rand (2 × 0,5 = 1), M05-705 mehrfach rand. */
import { describe, it, expect } from "vitest";
import { frageMitId } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { verbuche, type VerbuchbareFrage, type VerbuchOptionen } from "./verbuchen";
import { TAG_MS } from "./tabellen/konfig.ts";
import { ohnePunkt } from "@/testhilfe/ohnepunkt";
/* Fixture „Frage ohne Wissenspunkt“: M04-001/-002 verlieren den Punkt, egal wann M04 echte Punkte bekommt. */
ohnePunkt((f) => f.id === "M04-001" || f.id === "M04-002");

const JETZT = 1_800_000_000_000;
const f = (id: string): VerbuchbareFrage => {
  const q = frageMitId(id);
  if (!q) throw new Error("fehlt im Pool: " + id);
  return q;
};

function mitKarte(karte: string, e: Partial<Lernstand["fehlerDeck"][string]> = {}): Lernstand {
  return { ...leererStand(), fehlerDeck: { [karte]: { streak: 0, due: JETZT - 1, ...e } } };
}
/* A130: nur die Fehler-Karten (ohne Nachpruefungen aus ZI V4, `art: "pruefung"`). */
const fehlerKarten = (d: Lernstand["fehlerDeck"]): string[] =>
  Object.keys(d).filter((k) => (d[k] as { art?: string }).art !== "pruefung");
/** A130 R2: `seit` mehr als 7 Tage zurueck – der Austritt ist sofort erlaubt. */
const ALT = JETZT - 8 * TAG_MS;
const fuer = (karte: string, mehr: VerbuchOptionen = {}): VerbuchOptionen =>
  ({ heute: JETZT, deckFuer: karte, frageZu: frageMitId, ...mehr });

describe("Gutschrift (Gegenstueck richtig)", () => {
  it("mc kern = 1, jede Frage nur einmal, Rhythmus 3 Tage", () => {
    let s = verbuche(mitKarte("M05-101"), f("M05-011"), true, fuer("M05-101"));
    expect(s.fehlerDeck["M05-101"]).toEqual({ streak: 1, due: JETZT + 3 * TAG_MS, gut: 1, gez: ["M05-011"], seit: JETZT });
    s = verbuche(s, f("M05-011"), true, fuer("M05-101"));
    expect(s.fehlerDeck["M05-101"]).toMatchObject({ streak: 2, due: JETZT + 7 * TAG_MS, gut: 1, gez: ["M05-011"] });
  });

  it("zuordnung rand = 1 (2 × 0,5)", () => {
    const s = verbuche(mitKarte("M05-011"), f("M05-003"), true, fuer("M05-011"));
    expect(s.fehlerDeck["M05-011"]).toMatchObject({ gut: 1, gez: ["M05-003"] });
  });

  it("sicher (Gutschrift ≥ max(2, Typpunkte des Originals)) → Karte geloescht", () => {
    let s = verbuche(mitKarte("M05-101", { seit: ALT }), f("M05-011"), true, fuer("M05-101"));
    s = verbuche(s, f("M05-112"), true, fuer("M05-101"));
    expect(s.fehlerDeck["M05-101"]).toBeUndefined();
    expect(fehlerKarten(s.fehlerDeck)).toEqual([]);
  });

  it("A130 R2: sicher VOR seit + 7 Tage → Nachpruefung mit due = seit + 7 Tage", () => {
    let s = verbuche(mitKarte("M05-101", { seit: JETZT - 2 * TAG_MS }), f("M05-011"), true, fuer("M05-101"));
    s = verbuche(s, f("M05-112"), true, fuer("M05-101"));
    expect(s.fehlerDeck["M05-101"]).toEqual({ streak: 0, due: JETZT + 5 * TAG_MS, art: "pruefung", seit: JETZT - 2 * TAG_MS });
  });

  it("das Ziel folgt dem Original: mehrfach (2 Typpunkte) braucht 2, mc rand (0,5) reicht nicht allein", () => {
    let s = verbuche(mitKarte("M05-705", { seit: ALT }), f("M05-003"), true, fuer("M05-705"));   // 1
    expect(s.fehlerDeck["M05-705"]?.gut).toBe(1);
    s = verbuche(s, f("M05-011"), true, fuer("M05-705"));                        // 2 → sicher
    expect(s.fehlerDeck["M05-705"]).toBeUndefined();
  });
});

describe("Rueckfall", () => {
  it("falsch → Gutschrift 0, gez leer, Tag 1; die falsche Frage bekommt einen eigenen Eintrag", () => {
    const s = verbuche(mitKarte("M05-101", { streak: 1, gut: 1, gez: ["M05-011"] }), f("M05-112"), false, fuer("M05-101"));
    expect(s.fehlerDeck["M05-101"]).toEqual({ streak: 0, due: JETZT + TAG_MS, gut: 0, gez: [], seit: JETZT });
    expect(s.fehlerDeck["M05-112"]).toEqual({ streak: 0, due: JETZT + TAG_MS, seit: JETZT });
  });

  it("halb gewusst → zurueck wie falsch, aber KEIN eigener Eintrag", () => {
    const s = verbuche(mitKarte("M05-101", { gut: 1, gez: ["M05-011"] }), f("M05-112"), false,
      fuer("M05-101", { keinFehlerDeck: true }));
    expect(s.fehlerDeck["M05-101"]).toEqual({ streak: 0, due: JETZT + TAG_MS, gut: 0, gez: [], seit: JETZT });
    expect(s.fehlerDeck["M05-112"]).toBeUndefined();
  });

  it("M09: Rueckfall mit Tag 0 (fdTageFehlerUnterricht)", () => {
    const orig: VerbuchbareFrage = { id: "M09-900", modul: "M09", thema: "X", typ: "mc", wissenspunkt: { id: "M09-p", naehe: "kern" } };
    const gegen: VerbuchbareFrage = { id: "M09-901", modul: "M09", thema: "X", typ: "mc", wissenspunkt: { id: "M09-p", naehe: "kern" } };
    const zu = (id: string) => (id === orig.id ? orig : id === gegen.id ? gegen : undefined);
    const s = verbuche(mitKarte("M09-900", { gut: 1 }), gegen, false, { heute: JETZT, deckFuer: "M09-900", frageZu: zu });
    expect(s.fehlerDeck["M09-900"]).toEqual({ streak: 0, due: JETZT, gut: 0, gez: [], seit: JETZT });
    expect(s.fehlerDeck["M09-901"]).toEqual({ streak: 0, due: JETZT, seit: JETZT });
  });
});

describe("Randfaelle", () => {
  it("deck[K] fehlt (gekonnt, anderer Tab) → nichts, kein neuer Eintrag", () => {
    const s = verbuche(leererStand(), f("M05-011"), true, fuer("M05-101"));
    /* A130 ZI V4: der erste Treffer auf M05-011 (mc) legt nur dessen Nachpruefung an – keine Fehler-Karte. */
    expect(fehlerKarten(s.fehlerDeck)).toEqual([]);
    expect(s.fehlerDeck["M05-011"]).toMatchObject({ art: "pruefung", due: JETZT + 21 * TAG_MS });
    const t = verbuche(leererStand(), f("M05-011"), false, fuer("M05-101", { keinFehlerDeck: true }));
    expect(t.fehlerDeck).toEqual({});
  });

  it("das Original 3× richtig → bleibt im Deck (Austritt nur, wenn der Punkt sicher ist)", () => {
    let s = mitKarte("M05-101");
    for (let i = 0; i < 3; i++) s = verbuche(s, f("M05-101"), true, { heute: JETZT, frageZu: frageMitId });
    expect(s.fehlerDeck["M05-101"]).toMatchObject({ streak: 3, due: JETZT + 7 * TAG_MS });
  });

  it("ohne Punkt unveraendert: 3× richtig → raus; ein `deckFuer` auf eine Karte ohne Punkt aendert nichts", () => {
    let s = mitKarte("M04-001", { seit: ALT });
    for (let i = 0; i < 3; i++) s = verbuche(s, f("M04-001"), true, { heute: JETZT, frageZu: frageMitId });
    expect(s.fehlerDeck["M04-001"]).toBeUndefined();

    const mit = verbuche(mitKarte("M04-001"), f("M04-002"), false, fuer("M04-001"));
    const ohne = verbuche(mitKarte("M04-001"), f("M04-002"), false, { heute: JETZT });
    expect(mit).toEqual(ohne);
  });

  it("ohne frageZu (Kern ohne Pool) bucht das Deck wie vor E3", () => {
    let s = mitKarte("M05-101", { seit: ALT });
    for (let i = 0; i < 3; i++) s = verbuche(s, { id: "M05-101", modul: "M05", thema: "T", typ: "mc" }, true, { heute: JETZT });
    expect(s.fehlerDeck["M05-101"]).toBeUndefined();
  });
});

describe("A120: zwei Punkt-Karten dienen einander als Gegenstueck", () => {
  it("M05-123 fuer M05-604 richtig → 604 sicher; danach 604 fuer 123 richtig → 123 sicher", () => {
    const zwei: Lernstand = { ...leererStand(), fehlerDeck: {
      "M05-604": { streak: 0, due: JETZT - 1, seit: ALT }, "M05-123": { streak: 0, due: JETZT - 1, seit: ALT } } };
    /* 123 (mehrfach kern, 2 Typpunkte) als Gegenstueck fuer 604 (freitext, Ziel max(2, 2) = 2) */
    let s = verbuche(zwei, f("M05-123"), true, fuer("M05-604"));
    expect(s.fehlerDeck["M05-604"]).toBeUndefined();
    /* die eigene Karte von 123 wird wie ein Original gebucht: Rhythmus weiter, kein Austritt */
    expect(s.fehlerDeck["M05-123"]).toMatchObject({ streak: 1, due: JETZT + 3 * TAG_MS });
    s = verbuche(s, f("M05-604"), true, fuer("M05-123"));
    expect(fehlerKarten(s.fehlerDeck)).toEqual([]);
  });

  it("falsch: die Karte geht auf 0 zurueck, die eigene Karte der Frage ebenfalls", () => {
    const zwei: Lernstand = { ...leererStand(), fehlerDeck: {
      "M05-604": { streak: 0, due: JETZT - 1, gut: 0, gez: [] }, "M05-123": { streak: 2, due: JETZT - 1 } } };
    const s = verbuche(zwei, f("M05-123"), false, fuer("M05-604"));
    expect(s.fehlerDeck["M05-604"]).toMatchObject({ streak: 0, gut: 0, gez: [] });
    expect(s.fehlerDeck["M05-123"]).toMatchObject({ streak: 0 });
  });
});
