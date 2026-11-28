/* ============================================================================
   A19 (28.11.2026, BUILD_LOG 319): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `auswahl.ts`
   Grundlage: Mutationslauf 46050560232 (68,62 %, 54 ueberlebt + 5 ohne Deckung). Der Gleichheitstest
   (`auswahl.gleichheit.test.ts`) vergleicht nur mit echten Pool-Fragen – Randfaelle, die im Pool nicht
   vorkommen (fehlende Frage, Thema im falschen Modul, Gebiet abweichend von der Tabelle,
   Schluesselkollision ohne Trenner), prueft er nicht. Hier stehen sie einzeln, jeweils mit dem
   Verhalten beim Lerner.
   ⛔ Die Konstante WIRTSCHAFT_THEMEN wird beim Laden des Moduls gebaut (statischer Mutant). Darum
      laedt ein Test das Modul mit `vi.resetModules()` frisch – nur so sieht er die mutierte Liste.
   ============================================================================ */
import { describe, it, expect, vi } from "vitest";
import type { Frage } from "@/daten/typen";
import type { Lernstand } from "./stand";
import { leererStand } from "./stand";
import {
  istWirtschaft, istUnterrichtsFrage, unterrichtsBestand, uebenPasst, themaGewaehlt, stufeFuer,
  aufStufeFiltern, kandidatenMitTypWechsel, typVon,
} from "./auswahl.ts";

const frage = (x: Partial<Frage> & { id: string }): Frage =>
  ({ modul: "M01", thema: "Testthema", typ: "mc", schwierigkeit: 1, ...x }) as unknown as Frage;
const stand = (x: Partial<Lernstand> = {}): Lernstand => ({ ...leererStand(), ...x }) as Lernstand;
const OHNE = undefined as unknown as Frage;

const WIRTSCHAFT_SOLL = [
  "M01|Machbarkeit & Kalkulation", "M02|Marktformen & Marktsituation", "M02|Bezugskalkulation & Skonto",
  "M02|Nutzwertanalyse", "M02|Bedarfsanalyse & Marktforschung", "M02|Vertriebsformen", "M03|Wirtschaftlichkeit & TCO",
  "M07|Vertragsarten", "M07|Vertragsstörungen & Mängel", "M07|SLA & Servicevertrag", "M07|Unternehmensziele & Leitbild",
  "M07|Aufbauorganisation & Vollmachten", "M07|Soll-Ist & Nachkalkulation",
];

describe("Schwerpunkt Wirtschaft", () => {
  it("die Liste ist frisch geladen genau die 13 Themen (Modulkonstante, statischer Mutant)", async () => {
    vi.resetModules();
    const frisch = await import("./auswahl.ts");
    expect(frisch.WIRTSCHAFT_THEMEN.map((p) => p.join("|"))).toEqual(WIRTSCHAFT_SOLL);
  });
  it("jedes Thema der Liste zaehlt nur in SEINEM Modul", () => {
    for (const e of WIRTSCHAFT_SOLL) {
      const [modul, thema] = e.split("|") as [string, string];
      expect(istWirtschaft(frage({ id: "w", modul, thema })), e).toBe(true);
      expect(istWirtschaft(frage({ id: "w", modul: "M05", thema })), "M05|" + thema).toBe(false);
    }
  });
  it("ohne Frage: false statt Absturz", () => {
    expect(istWirtschaft(OHNE)).toBe(false);
  });
});

describe("Klausurvorbereitung (M09) bleibt aus dem Ueben draussen", () => {
  it("istUnterrichtsFrage erkennt genau M09", () => {
    expect(istUnterrichtsFrage(frage({ id: "u", modul: "M09" }))).toBe(true);
    expect(istUnterrichtsFrage(frage({ id: "u", modul: "M01" }))).toBe(false);
    expect(istUnterrichtsFrage(frage({ id: "u", modul: "" as never }))).toBe(false);
    expect(istUnterrichtsFrage(OHNE)).toBe(false);
  });
  it("unterrichtsBestand zaehlt nur M09", () => {
    expect(unterrichtsBestand([frage({ id: "a", modul: "M09" }), frage({ id: "b" }), frage({ id: "c", modul: "M09" })])).toBe(2);
  });
  it.each(["beide", "ap1", "ap2"])("uebenPasst lehnt M09 und eine fehlende Frage ab (uebenAP %s)", (ap) => {
    const s = stand({ uebenAP: ap });
    expect(uebenPasst(s, frage({ id: "u", modul: "M09", pruefungsteil: "AP2" } as never))).toBe(false);
    expect(uebenPasst(s, frage({ id: "u", modul: "M09" }))).toBe(false);
    expect(uebenPasst(s, OHNE)).toBe(false);
  });
});

describe("themaGewaehlt", () => {
  it("ein alter Stand ohne gebiete/themen heisst: alles gewaehlt", () => {
    const s = { ...leererStand(), gebiete: undefined, themen: undefined } as unknown as Lernstand;
    expect(themaGewaehlt(s, frage({ id: "x" }))).toBe(true);
    const nurThemen = { ...leererStand(), gebiete: undefined, themen: ["M01|Testthema"] } as unknown as Lernstand;
    expect(themaGewaehlt(nurThemen, frage({ id: "x" }))).toBe(true);
    expect(themaGewaehlt(nurThemen, frage({ id: "x", thema: "anderes" }))).toBe(false);
    const nurGebiete = { ...leererStand(), gebiete: ["G1"], themen: undefined } as unknown as Lernstand;
    expect(themaGewaehlt(nurGebiete, frage({ id: "x", gebiet: "G1" } as never))).toBe(true);
  });
  it("das Gebiet AN der Frage gilt vor der Tabelle", () => {
    const f = frage({ id: "x", modul: "M01", thema: "Machbarkeit & Kalkulation", gebiet: "Sondergebiet" } as never);
    expect(themaGewaehlt(stand({ gebiete: ["Sondergebiet"] }), f)).toBe(true);
  });
});

describe("stufeFuer", () => {
  it("im manuellen Modus gilt die globale Stufe, auch wenn das Thema anders steht", () => {
    const s = stand({ levelModus: "manuell", level: 3, themaLevel: { "M01|Testthema": 1 } });
    expect(stufeFuer(s, frage({ id: "x" }))).toBe(3);
    expect(stufeFuer(stand({ themaLevel: { "M01|Testthema": 1 }, level: 3 }), frage({ id: "x" }))).toBe(1);
  });
});

describe("aufStufeFiltern", () => {
  it("Themen werden nach modul|thema getrennt – auch wenn die Verkettung ohne Trenner gleich waere", () => {
    const a = frage({ id: "a", modul: "M1" as never, thema: "2X" });
    const z = frage({ id: "z", modul: "M5" as never, thema: "Q" });
    const b = frage({ id: "b", modul: "M12" as never, thema: "X" });
    const s = stand({ levelModus: "manuell", level: 1 });
    expect(aufStufeFiltern(s, [a, z, b]).map((f) => f.id)).toEqual(["a", "z", "b"]);
  });
  it("bei Knappheit rueckt Stufe 1 unter Stufe 2 nach (Nachbarstufe, Nutzer-Entscheid 09.09.)", () => {
    const s = stand({ levelModus: "manuell", level: 2 });
    const menge = [frage({ id: "s2", schwierigkeit: 2 }), frage({ id: "s1a", schwierigkeit: 1 }), frage({ id: "s1b", schwierigkeit: 1 })];
    expect(aufStufeFiltern(s, menge).map((f) => f.id)).toEqual(["s2", "s1a", "s1b"]);
  });
});

describe("Typwechsel-Sperre und typVon", () => {
  it("ohne letzten Typ kommen alle Kandidaten, auch die ohne Eintrag im Index", () => {
    const alle = [frage({ id: "a" }), frage({ id: "b" })];
    const s = stand({ levelModus: "manuell", level: 1, lastTyp: "" });
    expect(kandidatenMitTypWechsel(s, alle, (id) => (id === "a" ? alle[0] : undefined))).toEqual(["a", "b"]);
  });
  it("bild ohne unterTyp zaehlt als mc", () => {
    expect(typVon(frage({ id: "x", typ: "bild" } as never))).toBe("mc");
    expect(typVon(frage({ id: "x", typ: "bild", unterTyp: "zuordnung" } as never))).toBe("zuordnung");
  });
});
