/* ============================================================================
   A19 (28.11.2026, BUILD_LOG 319): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `auswahl.ts`
   Grundlage: Mutationslauf 46050560232 (68,62 %, 54 ueberlebt + 5 ohne Deckung). Der Gleichheitstest
   (`auswahl.gleichheit.test.ts`) vergleicht nur mit echten Pool-Fragen – Randfaelle, die im Pool nicht
   vorkommen (fehlende Frage, Thema im falschen Modul, Gebiet abweichend von der Tabelle,
   Schluesselkollision ohne Trenner), prueft er nicht. Hier stehen sie einzeln, jeweils mit dem
   Verhalten beim Lerner.
   ⛔ N9 (26.12.2026): das Modul wird nur auf Dateiebene geladen. Frisch im Test geladen zog es `verbuchen.ts` mit,
      und Stryker zaehlte dessen Modulkonstanten als „ueberlebt“ (A166, vitest.stryker.config.ts).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import type { Frage } from "@/daten/typen";
import type { Lernstand } from "./stand";
import { leererStand } from "./stand";
import {
  istWirtschaft, istUnterrichtsFrage, unterrichtsBestand, uebenPasst, themaGewaehlt, stufeFuer,
  aufStufeFiltern, inAuswahl, istPruefform, kandidaten, kandidatenMitTypWechsel, leerWegenTeil, nurPruefform, pruefformTeil, stufeTiefer, typVon,
  uebenBestand, WIRTSCHAFT_THEMEN,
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
  it("die Liste ist genau die 13 Themen", () => {
    expect(WIRTSCHAFT_THEMEN.map((p) => p.join("|"))).toEqual(WIRTSCHAFT_SOLL);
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

/* ---- N9 (26.12.2026): Stellen aus dem Mutationslauf zu v2.15.0 ---- */
const zahlen = (n: number, f: (z: number) => boolean) => Array.from({ length: n }, (_, z) => z).filter(f);

describe("welche Zuege eine Stufe tiefer bzw. aus den Pruefformen ziehen", () => {
  it("stufeTiefer: von den ersten 25 Zuegen genau der 3., 8., 16. und 21.", () => {
    const soll = zahlen(25, (z) => { const x = z * ((Math.sqrt(5) - 1) / 2); return x - Math.floor(x) >= 0.85; });
    expect(soll).toEqual([3, 8, 16, 21]);
    expect(zahlen(25, stufeTiefer)).toEqual(soll);
  });
  it("nurPruefform: jeder zweite Zug, fest verteilt; ohne Schalter nie", () => {
    expect(zahlen(11, (z) => nurPruefform({ pruefungsform: true }, z))).toEqual([0, 1, 3, 5, 6, 8, 10]);
    expect(zahlen(11, (z) => nurPruefform({ pruefungsform: false }, z))).toEqual([]);
  });
  it("kandidaten nimmt den NAECHSTEN Zug: Zaehler 2 zieht tiefer, 3 und 4 nicht", () => {
    const alle = [1, 2].flatMap((st) => [1, 2, 3].map((i) => frage({ id: `s${st}-${i}`, schwierigkeit: st as never })));
    const bei = (uebenZaehler: number) => kandidaten(stand({ uebenAP: "beide", levelModus: "auto", level: 2, uebenZaehler }), alle).map((i) => i.slice(0, 2));
    expect(new Set(bei(2))).toEqual(new Set(["s1"]));
    expect(new Set(bei(3))).toEqual(new Set(["s2"]));
    expect(new Set(bei(4))).toEqual(new Set(["s2"]));
  });
  it("pruefformTeil nimmt den NAECHSTEN Zug und laesst Auswahlformen weg", () => {
    const f = [frage({ id: "a", typ: "mc" }), frage({ id: "b", typ: "trace" as never })];
    const bei = (uebenZaehler: number) => pruefformTeil(stand({ pruefungsform: true, uebenZaehler }), ["a", "b", "weg"], (id) => f.find((x) => x.id === id));
    expect(bei(2)).toEqual(["b"]);
    expect(bei(1)).toBeNull();
    expect(bei(3)).toBeNull();
  });
  it("Pruefformen sind genau diese neun Typen, dazu Text mit Punkteliste", () => {
    const typen = ["felder", "rechenweg", "kalkulation", "diagramm", "netzplan", "lueckentext", "trace", "gantt", "code"];
    for (const typ of typen) expect(istPruefform(frage({ id: "x", typ: typ as never })), typ).toBe(true);
    for (const typ of ["mc", "mehrfach", "mtf", "", "freitext"]) expect(istPruefform(frage({ id: "x", typ: typ as never })), typ).toBe(false);
    expect(istPruefform(frage({ id: "x", typ: "freitext", punkteliste: [] } as never))).toBe(true);
  });
});

describe("Auswahl und Zahlen je Gebiet", () => {
  const eigen = frage({ id: "g", modul: "M04", thema: "Subnetting", gebiet: "B2" as never });
  it("inAuswahl: das Gebiet an der Frage geht vor der Tabelle", () => {
    expect(inAuswahl(stand({ gebiete: ["B2"] as never }), eigen)).toBe(true);
    expect(inAuswahl(stand({ gebiete: ["A3"] as never }), eigen)).toBe(false);
  });
  it("inAuswahl: ein Stand ohne Listen heisst nur Wirtschaft, wenn der Schwerpunkt an ist", () => {
    const s = stand({ gebiete: undefined, themen: undefined, wirtschaftNur: true } as never);
    expect(inAuswahl(s, frage({ id: "x" }))).toBe(false);
    expect(inAuswahl({ ...s, wirtschaftNur: false }, frage({ id: "x" }))).toBe(true);
  });
  it("uebenBestand zaehlt nach dem Gebiet der Frage; ohne Gebiet entsteht kein Eintrag", () => {
    const b = uebenBestand(stand({ uebenAP: "beide" }), [eigen, frage({ id: "o", modul: "M77" as never, thema: "ohne" })]);
    expect(b.gebiete).toEqual({ B2: 1 });
    expect(b.gesamt).toBe(2);
  });
});

describe("leerWegenTeil nennt den Teil, in dem die Fragen stehen", () => {
  const ap = (t: string) => frage({ id: t, pruefungsteil: t } as never);
  const bei = (uebenAP: string, f: Frage[]) => leerWegenTeil(stand({ uebenAP } as never), f);
  it("AP1 eingestellt, nur AP2 da: „ap2“, und umgekehrt „ap1“", () => {
    expect(bei("ap1", [ap("AP2")])).toBe("ap2");
    expect(bei("ap2", [ap("AP1")])).toBe("ap1");
  });
  it("steht eine passende Frage da, ist die Auswahl nicht leer", () => {
    expect(bei("ap1", [ap("AP2"), ap("AP1")])).toBeNull();
    expect(bei("ap1", [])).toBeNull();
  });
  it("bei „beide“ gibt es keinen anderen Teil", () => {
    const nie = frage({ id: "n", wichtigkeit: { ap1: 0, ap2: 0 } } as never);
    expect(bei("beide", [ap("AP2")])).toBeNull();
    expect(bei("beide", [nie])).toBeNull();
    expect(bei("ap1", [nie])).toBeNull();
  });
});
