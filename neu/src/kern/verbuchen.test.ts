import { describe, it, expect } from "vitest";
import { leererStand } from "./stand";
import { EIGENES_URTEIL, istUnterricht, merkeGezeigt, urteilAus, verbuche } from "./verbuchen";
import { dayKey, themaKey } from "./lernen";

describe("merkeGezeigt", () => {
  it("merkt die Frage als gesehen und haengt sie hinten an, ohne den alten Stand zu aendern", () => {
    const alt = leererStand();
    const neu = merkeGezeigt(merkeGezeigt(alt, "a"), "b");
    expect(neu.seen).toEqual({ a: true, b: true });
    expect(neu.lastShown).toEqual(["a", "b"]);
    expect(alt.lastShown).toEqual([]);
    expect(alt.seen).toEqual({});
  });

  it("behaelt hoechstens die letzten 50", () => {
    let s = leererStand();
    for (let i = 1; i <= 50; i++) s = merkeGezeigt(s, "f" + i);
    expect(s.lastShown).toHaveLength(50);
    expect(s.lastShown[0]).toBe("f1");
    s = merkeGezeigt(s, "f51");
    expect(s.lastShown).toHaveLength(50);
    expect(s.lastShown[0]).toBe("f2");
    expect(s.lastShown.at(-1)).toBe("f51");
  });
});

/* A74 (03.12.2026): Luecken aus dem Stryker-Lauf auf verbuchen.ts (88,0 %, 14 Ueberlebende). */
describe("verbuche – Tag und adaptive Stufe", () => {
  const frage = { id: "x", modul: "M03", thema: "Subnetting", typ: "mc" };

  it("ohne `heute` zaehlt die Antwort unter dem heutigen Tag", () => {
    const s = verbuche(leererStand(), frage, true);
    expect(s.dailyCounts).toEqual({ [dayKey(Date.now())]: 1 });
  });

  it("bucht die Stufe je Thema nur im Automatik-Modus, mit Thema und nicht fuer Generatoren", () => {
    const k = themaKey("M03", "Subnetting");
    /* adaptivBuchen setzt die Stufe des Themas bei JEDER Buchung (lernen.ts) – sie ist der Beleg */
    expect(Object.keys(verbuche(leererStand(), frage, true, { heute: 0 }).themaLevel)).toEqual([k]);
    const manuell = { ...leererStand(), levelModus: "manuell" };
    expect(verbuche(manuell, frage, true, { heute: 0 }).themaLevel).toEqual({});
    expect(verbuche(leererStand(), { ...frage, thema: "" }, true, { heute: 0 }).themaLevel).toEqual({});
    expect(verbuche(leererStand(), { ...frage, typ: "generator" }, true, { heute: 0 }).themaLevel).toEqual({});
  });
});

describe("istUnterricht", () => {
  it("erkennt die Klausurvorbereitung M09 und nur sie", () => {
    expect(istUnterricht({ id: "u", modul: "M09", typ: "mc" })).toBe(true);
    expect(istUnterricht({ id: "u", modul: "", typ: "mc" })).toBe(false);
  });
});

describe("urteilAus", () => {
  it("laesst bei freitext und erklaeren den Menschen urteilen", () => {
    expect([...EIGENES_URTEIL].sort()).toEqual(["erklaeren", "freitext"]);
    for (const typ of ["freitext", "erklaeren"]) {
      expect(urteilAus(typ, { selbst: true }, false)).toEqual({ korrekt: true, keinFehlerDeck: false });
      expect(urteilAus(typ, { selbst: null }, true)).toEqual({ korrekt: false, keinFehlerDeck: true });
      expect(urteilAus(typ, {}, true)).toBeNull();
      expect(urteilAus(typ, { selbst: true }, true, true)).toBeNull();
    }
  });

  it("bucht Aufgeben als falsch mit Fehler-Deck, auch wenn die Maschine richtig sagt", () => {
    expect(urteilAus("mc", 1, true, true)).toEqual({ korrekt: false, keinFehlerDeck: false });
    expect(urteilAus("mc", 1, true)).toEqual({ korrekt: true, keinFehlerDeck: false });
  });
});
