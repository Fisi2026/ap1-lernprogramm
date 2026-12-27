/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `ziehen.ts`
   Grundlage: Mutationslauf 13.12.2026 (184e9c1), 42 offene Mutanten.
   1. Die Platz-Tabellen (`GEN_PLAETZE`, `FEHLER_PLAETZE`, `PRUEF_PLAETZE`) entstehen beim Laden des Moduls
      (statische Mutanten); der Plan-Test prueft sie wie jeder Leser. ⛔ N9 (26.12.2026): nicht mehr IM Test frisch laden –
      das zog `verbuchen.ts` und `auswahl.ts` mit, und Stryker zaehlte deren Modulkonstanten als „ueberlebt“ (A166).
   2. Die Sperre der letzten zehn, Faelligkeit auf die Millisekunde, Gegenstuecke, Zug und Buchfuehrung.
   Aequivalent (nicht abgedeckt): `?? []` an `gez`/`nachPunkt` (ein Fremdwert passt nie bzw. faellt an der
   Naehe raus), die Rand-Filter in `besteNaehe` und dessen `?.` (Naehe ist nur "kern"|"rand", nachPunkt liefert
   nur Fragen mit Punkt), `id !== null &&` (faelligeAusDeck liefert nur Karten mit Kandidat).
   ============================================================================ */
import { describe, it, expect, vi, afterEach } from "vitest";
import { deckKandidat, faelligeAusDeck, faelligeNachpruefungen, nachDemZiehen, platzImZyklus, ziehe, ZYKLUS, type Ziehkontext } from "./ziehen";
import { leererStand, type Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";

const TAG = 24 * 60 * 60 * 1000;
const JETZT = Date.UTC(2026, 11, 14, 8, 0, 0);

const frage = (id: string, punkt?: string): Frage => ({
  id, modul: "M01", thema: "Netzplan & Puffer", typ: "mc", schwierigkeit: 1,
  ...(punkt ? { wissenspunkt: { id: punkt, naehe: "kern" } } : {}),
} as unknown as Frage);

const FRAGEN = [frage("k1", "wp"), frage("g1", "wp"), frage("g2", "wp"), frage("o1"), frage("p1")];
const nachId = (id: string) => FRAGEN.find((f) => f.id === id);
const passt = () => true;
const faellig = { streak: 0, due: JETZT - TAG };
const nachpruefung = { streak: 0, due: JETZT - TAG, art: "pruefung" as const };
const fueller = (n: number) => Array.from({ length: n }, (_, i) => "x" + i);

function kontext(stand: Partial<Lernstand> = {}, extra: Partial<Ziehkontext> = {}): Ziehkontext {
  return {
    stand: { ...leererStand(), ...stand }, alle: FRAGEN, nachId, letzteThemen: [], serie: [],
    heute: JETZT, rng: () => 0, ...extra,
  };
}

afterEach(() => { vi.restoreAllMocks(); });

/* Der 60er-Zyklus aus der Regel (A130 Teil D), von Hand gerechnet:
   Generator: p % 4 = 2. Fehler: jede 3. bzw. 5. ab 0; trifft sie den Generator (6, 18, 30, 42, 54 bzw.
   10, 30, 50), rueckt sie um eins. Nachpruefung: jede 6. ab 4, auf die naechste Position, die weder
   Generator noch Fehler-Platz EINER der beiden Quoten ist. */
const GENERATOR = Array.from({ length: 15 }, (_, i) => 2 + 4 * i);
const PRUEFUNG = [4, 13, 16, 23, 28, 37, 41, 47, 52, 59];
const FEHLER: Record<number, number[]> = {
  0: [],
  3: [0, 3, 7, 9, 12, 15, 19, 21, 24, 27, 31, 33, 36, 39, 43, 45, 48, 51, 55, 57],
  5: [0, 5, 11, 15, 20, 25, 31, 35, 40, 45, 51, 55],
};

describe("platzImZyklus – die Plaetze liegen fest", () => {
  it.each([0, 3, 5])("Fehler-Deck-Quote %i: jede der 60 Positionen", (quote) => {
    const soll = Array.from({ length: ZYKLUS }, (_, p) =>
      FEHLER[quote]!.includes(p) ? "fehler" : PRUEFUNG.includes(p) ? "pruefung" : GENERATOR.includes(p) ? "generator" : "regel");
    expect(Array.from({ length: ZYKLUS }, (_, p) => platzImZyklus(p, quote))).toEqual(soll);
  });
});

describe("Faelligkeit und die Sperre der letzten zehn", () => {
  it("auf die Millisekunde faellig zaehlt als faellig", () => {
    const k = kontext({ fehlerDeck: { o1: { streak: 0, due: JETZT } } });
    expect(faelligeAusDeck(k, passt)).toEqual(["o1"]);
  });

  it.each<[string, string[], string[]]>([
    ["elftletzte: wieder frei", ["p1", ...fueller(10)], ["p1"]],
    ["zehntletzte: noch gesperrt", ["x", "p1", ...fueller(9)], []],
  ])("Nachpruefung %s", (_name, lastShown, soll) => {
    const k = kontext({ lastShown, fehlerDeck: { p1: nachpruefung } });
    expect(faelligeNachpruefungen(k, passt)).toEqual(soll);
  });
});

describe("deckKandidat – Gegenstueck eines Wissenspunkts", () => {
  const deck = { fehlerDeck: { k1: faellig } };
  const punkt = (...ids: string[]) => ({ punktDeck: true, nachPunkt: () => ids.map((id) => nachId(id)!) });

  it("eine Karte, die es nicht gibt: nichts", () => {
    expect(deckKandidat(kontext(deck), passt, "gibt-es-nicht")).toBeNull();
  });

  it("ohne Deck-Eintrag (nichts gutgeschrieben) kommt trotzdem ein Gegenstueck", () => {
    expect(deckKandidat(kontext({}, punkt("k1", "g1")), passt, "k1")).toBe("g1");
  });

  it("ohne die Fragen des Punkts wartet die Karte", () => {
    expect(deckKandidat(kontext(deck, { punktDeck: true }), passt, "k1")).toBeNull();
  });

  it("ein Gegenstueck, das laenger als zehn Zuege her ist, darf wieder", () => {
    const k = kontext({ ...deck, lastShown: ["g1", ...fueller(10)] }, punkt("k1", "g1"));
    expect(deckKandidat(k, passt, "k1")).toBe("g1");
  });

  it("der Zufall des Kontexts entscheidet, nicht Math.random", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const k = kontext(deck, { ...punkt("k1", "g1", "g2"), rng: () => 0.99 });
    expect(deckKandidat(k, passt, "k1")).toBe("g2");
  });
});

describe("ziehe – der Zug: nur der Regelfall mischt neu", () => {
  it("Themen-Serie", () => {
    const k = kontext({}, { serie: ["o1"] });
    expect(ziehe(k, passt)).toEqual({ id: "o1", herkunft: "serie", deckNeu: false, seen: {} });
  });

  it("Fehler-Deck mit dem Original", () => {
    const k = kontext({ uebenZaehler: 4, fehlerDeck: { o1: faellig } });   // Zug 5 = Fehler-Platz bei Quote 5
    expect(ziehe(k, passt)).toStrictEqual({ id: "o1", herkunft: "fehlerdeck", deckNeu: false, seen: {} });
  });

  it("Fehler-Deck mit Gegenstueck: gebucht wird auf die Karte", () => {
    const k = kontext({ uebenZaehler: 4, fehlerDeck: { k1: faellig } }, { punktDeck: true, nachPunkt: () => [nachId("g1")!] });
    expect(ziehe(k, passt)).toEqual({ id: "g1", herkunft: "fehlerdeck", deckNeu: false, seen: {}, fuer: "k1" });
  });

  it("Nachpruefung", () => {
    const k = kontext({ uebenZaehler: 3, fehlerDeck: { p1: nachpruefung } });   // Zug 4 = Nachpruef-Platz
    expect(ziehe(k, passt)).toEqual({ id: "p1", herkunft: "pruefung", deckNeu: false, seen: {} });
  });

  it("Generator", () => {
    const k = kontext({ uebenZaehler: 1 }, { generatorMoeglich: true });   // Zug 2 = Generator-Platz
    expect(ziehe(k, passt)).toEqual({ id: null, herkunft: "generator", deckNeu: false, seen: {} });
  });
});

describe("nachDemZiehen – Buchfuehrung", () => {
  const basis: Lernstand = { ...leererStand(), seen: { g1: true }, lastShown: ["g1"] };

  it("ausserhalb des Regelfalls bleibt die Deck-Runde unberuehrt", () => {
    const s = nachDemZiehen(basis, { id: "o1", herkunft: "fehlerdeck", deckNeu: false, seen: {} }, nachId("o1"));
    expect(s.seen).toEqual({ g1: true });
    expect(s.lastShown).toEqual(["g1", "o1"]);
  });

  it("eine Rechenaufgabe ohne Kennung steht nicht im Verlauf", () => {
    const s = nachDemZiehen(basis, { id: null, herkunft: "generator", deckNeu: false, seen: {} }, undefined);
    expect(s.lastShown).toEqual(["g1"]);
  });

  it("ein Regel-Zug ohne Frage merkt nichts als gesehen und keinen Typ", () => {
    const s = nachDemZiehen(basis, { id: null, herkunft: "deck", deckNeu: false, seen: {} }, undefined);
    expect(s.seen).toEqual({});
    expect(s.lastTyp).toBe("");
  });
});
