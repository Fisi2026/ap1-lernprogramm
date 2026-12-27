/* N9 (26.12.2026): Stellen aus dem Mutationslauf zu v2.15.0 in `stand.ts` – was beim Laden, Pruefen und Loeschen des
   Lernstands gilt. Nicht abgedeckt, weil niemand es bemerken kann: Waechter vor einem `try`, das denselben Wert liefert,
   der unerreichbare `default`-Zweig, eine Luecke in der Kette (alle Schritte sind da). */
import { describe, expect, it } from "vitest";
import {
  DEFEKT_SCHLUESSEL, LS_SCHLUESSEL, MIGRATIONEN, STAND_VERSION, lade, leererStand, loescheSicherung, pruefe, seheNach, sicherungen, type Sicherung,
} from "./stand";

function speicher(inhalt: Record<string, string> = {}, kaputt = false): Storage {
  const m = new Map(Object.entries(inhalt));
  return {
    getItem: (k: string) => { if (kaputt) throw new Error("gesperrt"); return m.get(k) ?? null; },
    setItem: (k: string, v: string) => { m.set(k, v); },
    removeItem: (k: string) => { m.delete(k); },
  } as unknown as Storage;
}
const roh = (mehr: Record<string, unknown>) => ({ ...leererStand(), ...mehr }) as unknown as Record<string, unknown>;
const JETZT = Date.UTC(2026, 11, 26, 12);

describe("Pruefung des Inhalts: ein falscher Wert unter richtigen genuegt", () => {
  it("Verlauf eines Themas mit einer 5 darin faellt weg, der saubere bleibt", () => {
    const p = pruefe(roh({ themaVerlauf: { "M01|a": [1, 0, 5], "M01|b": [1, 0] } }));
    expect(p.stand.themaVerlauf).toEqual({ "M01|b": [1, 0] });
    expect(p.reparaturen).toHaveLength(1);
  });
  it("Deck-Karte mit einer Zahl in `gez` faellt weg, die saubere bleibt", () => {
    const karte = (gez: unknown[]) => ({ streak: 0, due: 1, gez });
    expect(Object.keys(pruefe(roh({ fehlerDeck: { a: karte(["x", 5]), b: karte(["x", "y"]) } })).stand.fehlerDeck)).toEqual(["b"]);
  });
  it("ein neuer Stand zieht keine AP2-Fragen", () => {
    expect(leererStand().inklAP2).toBe(false);
  });
  it("Wanderung ab 3: ein Datum, das kein Text ist, wird zur Vorgabe; ein eigenes bleibt", () => {
    expect(MIGRATIONEN[3]!({ pruefungsdatum: 20270224 }).pruefungsdatum).toBe(leererStand().pruefungsdatum);
    expect(MIGRATIONEN[3]!({ pruefungsdatum: "2027-05-01" }).pruefungsdatum).toBe("2027-05-01");
  });
});

describe("Eine Sicherung loeschen", () => {
  const s = (zeit: string, grund: string, r: string): Sicherung => ({ zeit, grund, roh: r });
  const liste = [s("t1", "repariert", "A"), s("t1", "unlesbar", "A"), s("t1", "unlesbar", "B")];
  it("trifft genau die mit gleicher Zeit, gleichem Grund und gleichem Text", () => {
    for (const weg of liste) {
      const sp = speicher({ [DEFEKT_SCHLUESSEL]: JSON.stringify(liste) });
      expect(loescheSicherung({ ...weg }, sp)).toBe(true);
      expect(sicherungen(sp)).toEqual(liste.filter((x) => x !== weg));
    }
  });
  it("ohne Speicher, ohne Liste, unlesbar oder unbekannt: false", () => {
    expect(loescheSicherung(liste[0]!, undefined)).toBe(false);
    expect(loescheSicherung(liste[0]!, speicher({ [DEFEKT_SCHLUESSEL]: "{}" }))).toBe(false);
    expect(loescheSicherung(liste[0]!, speicher({}, true))).toBe(false);
    expect(loescheSicherung(s("t9", "repariert", "A"), speicher({ [DEFEKT_SCHLUESSEL]: JSON.stringify(liste) }))).toBe(false);
  });
});

describe("Laden", () => {
  const von = (mehr: Record<string, unknown>) => speicher({ [LS_SCHLUESSEL]: JSON.stringify(roh(mehr)) });
  it.each([["ap2", "Nur AP2"], ["beide", "Beide"]])("aus Fassung 3 mit Pruefungsteil %s: der Hinweis nennt „%s“", (uebenAP, name) => {
    const e = lade(von({ version: 3, uebenAP }), JETZT);
    expect(e.umgestellt).toHaveLength(1);
    expect(e.umgestellt[0]).toContain(`vorher „${name}“`);
    expect(e.stand.uebenAP).toBe("ap1");
  });
  it("aus Fassung 3 mit „ap1“ gibt es nichts zu melden", () => {
    expect(lade(von({ version: 3, uebenAP: "ap1" }), JETZT).umgestellt).toEqual([]);
  });
  it("aus Fassung 4 bleibt der gewaehlte Pruefungsteil, ohne Hinweis", () => {
    const e = lade(von({ version: 4, uebenAP: "ap2" }), JETZT);
    expect(e.umgestellt).toEqual([]);
    expect(e.stand.uebenAP).toBe("ap2");
    expect(e.stand.version).toBe(STAND_VERSION);
  });
  it("Nachsehen bei Unbekanntem: keine Sicherung, kein Schreiben; Laden sichert", () => {
    const sp = von({ fremd: 1 });
    const e = seheNach(sp, JETZT);
    expect([e.gesichert, e.schreibenErlaubt]).toEqual([false, false]);
    expect(sicherungen(sp)).toEqual([]);
    expect(lade(sp, JETZT).schreibenErlaubt).toBe(true);
    expect(sicherungen(sp)).toHaveLength(1);
  });
});
