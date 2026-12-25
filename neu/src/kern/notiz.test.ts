/* SN1: die eigene Notiz je Frage. */
import { describe, expect, it } from "vitest";
import { NOTIZ_LAENGE, notizFuer, notizIds, setzeNotiz } from "./notiz";
import { alsDatei, ausDatei } from "./lernstanddatei";
import { leererStand } from "./stand";

describe("notiz", () => {
  it("setzen, ändern, leeren – ohne den alten Stand anzufassen", () => {
    const s0 = leererStand();
    const s1 = setzeNotiz(s0, "M01-001", "  Merke \n zwei ");
    expect(s0.notizen).toEqual({});
    expect(notizFuer(s1, "M01-001")).toBe("Merke \n zwei");
    expect(setzeNotiz(s1, "M01-001", " \n ").notizen).toEqual({});
    expect(setzeNotiz(s1, "M01-002", "b").notizen).toEqual({ "M01-001": "Merke \n zwei", "M01-002": "b" });
  });
  it("kürzt eine lange Notiz der alten App nicht", () => {
    expect(notizFuer(setzeNotiz(leererStand(), "a", "x".repeat(NOTIZ_LAENGE + 5)), "a")).toHaveLength(NOTIZ_LAENGE + 5);
  });
  it("übersteht Sichern und Laden der Lernstand-Datei", () => {
    const i = ausDatei(alsDatei(setzeNotiz(leererStand(), "M01-001", "Merke"), 0, "1"));
    expect(i.ok && notizFuer(i.stand, "M01-001")).toBe("Merke");
  });
  it("kaputte und geerbte Einträge gelten als keine Notiz", () => {
    const s = { ...leererStand(), notizen: { b: "Text", a: 3, c: null, d: "", e: { t: 1 } } };
    expect(notizIds(s)).toEqual(["b"]);
    expect(notizFuer(s, "constructor")).toBe("");
  });
});
