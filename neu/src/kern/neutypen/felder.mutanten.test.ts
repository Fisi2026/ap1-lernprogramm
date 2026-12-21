import { describe, expect, it } from "vitest";
import { FELDER } from "./felder.ts";

type F = Record<string, unknown>;
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  FELDER.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const tabelle = (...zeilen: unknown[][]): F => ({ typ: "felder", spalten: zeilen[0]!.map((_, i) => "S" + i), zeilen });
const zelle = (z: F): F => tabelle([{ id: "x", punkte: 1, ...z }]);
const frei = (nennungen: unknown, ...zeilen: unknown[][]): F => ({ ...tabelle(...zeilen), zeilenFrei: true, nennungen });
const vorschlag = (z: F, wert: unknown): boolean => FELDER.bewerte(zelle(z), { x: wert })[0]!.vorschlag;
const loesung = (z: F): unknown => (FELDER.loesung(zelle(z)) as F).x;
const falsch = (z: F): unknown => (FELDER.falsch(zelle(z)) as F).x;

const zahl = (o: F = {}): F => ({ art: "zahl", loesung: [3], ...o });
const wahl = (o: F = {}): F => ({ art: "auswahl", optionen: ["ja", "nein"], loesungIndex: 0, ...o });
const mehr = (o: F = {}): F => ({ art: "mehrfach", optionen: ["a", "b", "c"], loesungIndizes: [0, 2], ...o });
const adr = (o: F = {}): F => ({ art: "adresse", format: "ipv4", loesung: ["10.0.0.1"], ...o });

describe("felder: zahl", () => {
  it("nur Zahlen der Loesung zaehlen, Musterantwort ist die erste", () => {
    expect(loesung(zahl({ loesung: ["x", 3] }))).toBe("3");
    expect(loesung(zahl({ loesung: undefined }))).toBe("0");
  });
  it("ohne Einheit im Feld darf eine Einheit dastehen", () => expect(vorschlag(zahl(), "3 €")).toBe(true));
  it("Toleranz: Grenze eingeschlossen, eine passende Loesung genuegt, Text trifft nie", () => {
    expect(vorschlag(zahl({ loesung: [5], toleranz: 0 }), "5")).toBe(true);
    expect(vorschlag(zahl({ loesung: [1e-9], toleranz: 0 }), "0")).toBe(true);
    expect(vorschlag(zahl({ loesung: [1, 2] }), "1")).toBe(true);
    expect(vorschlag(zahl({ loesung: [0] }), "abc")).toBe(false);
  });
  it("die falsche Antwort liegt 7 ueber der groessten Loesung samt Toleranz", () => {
    expect(falsch(zahl())).toBe("11");
    expect(falsch(zahl({ toleranz: 5 }))).toBe("15");
  });
  it("pruefe: Loesungen, Toleranz und Einheit", () => {
    const meldung = ["x (zahl)"];
    expect(befunde(zelle(zahl({ loesung: [1, "x"] })))).toEqual(meldung);
    expect(befunde(zelle(zahl({ loesung: [Infinity] })))).toEqual(meldung);
    expect(befunde(zelle(zahl({ loesung: [5, 0.02] })))).toEqual(meldung);
    expect(befunde(zelle(zahl({ einheit: "" })))).toEqual(meldung);
    expect(befunde(zelle(zahl({ loesung: [0] })))).toEqual([]);
    expect(befunde(zelle(zahl({ loesung: [0.1] })))).toEqual([]);
  });
});

describe("felder: text, auswahl, mehrfach, adresse", () => {
  it("text: falsche Antwort, Muster fehlt, Begriffe muessen gueltig sein", () => {
    const text = { art: "text", begriffe: ["Katze"], muster: "Katze" };
    expect(falsch(text)).toBe("###falsch");
    expect(loesung({ art: "text", begriffe: ["Katze"] })).toBe("");
    expect(befunde(zelle(text))).toEqual([]);
    expect(befunde(zelle({ ...text, begriffe: [["Katze"]] }))).toEqual(["x (text)"]);
  });
  it("auswahl: mindestens zwei Optionen, Index in der Liste", () => {
    expect(befunde(zelle(wahl({ optionen: ["ja"] })))).toEqual(["x (auswahl)"]);
    expect(befunde(zelle(wahl({ loesungIndex: -1 })))).toEqual(["x (auswahl)"]);
    expect(falsch(wahl({ loesungIndex: 1 }))).toBe(0);
    expect(falsch(wahl())).toBe(1);
  });
  it("mehrfach: genaue Menge, Kaputtes faellt weg", () => {
    expect(vorschlag(mehr(), [2, 1.5, "x", null, 0, 0])).toBe(true);
    expect(vorschlag(mehr(), [0, 1])).toBe(false);
    expect(loesung(mehr({ loesungIndizes: undefined }))).toEqual([]);
    expect(vorschlag(mehr({ loesungIndizes: undefined }), [])).toBe(false);
  });
  it("mehrfach: falsche Antwort ist sortiert und nie leer", () => {
    expect(falsch(mehr())).toEqual([2]);
    expect(falsch(mehr({ loesungIndizes: [0] }))).toEqual([0, 1]);
    expect(falsch(mehr({ loesungIndizes: [2] }))).toEqual([0, 2]);
  });
  it("mehrfach: pruefe verlangt gueltige Optionen und Indizes", () => {
    expect(befunde(zelle(mehr()))).toEqual([]);
    expect(befunde(zelle(mehr({ optionen: ["a"], loesungIndizes: [0] })))).toEqual(["x (mehrfach)"]);
    expect(befunde(zelle(mehr({ loesungIndizes: [0, 5] })))).toEqual(["x (mehrfach)"]);
  });
  it("adresse: Musterantwort, falsche Antwort, alle Loesungen im Format", () => {
    expect(loesung(adr())).toBe("10.0.0.1");
    expect(loesung(adr({ loesung: undefined }))).toBe("");
    expect(loesung(adr({ loesung: [5] }))).toBe("");
    expect(falsch(adr())).toBe("###falsch");
    expect(befunde(zelle(adr()))).toEqual([]);
    expect(befunde(zelle(adr({ loesung: ["10.0.0.1", "x"] })))).toEqual(["x (adresse)"]);
  });
});

const t = (id: string, punkte = 1, o: F = {}): F => ({ id, punkte, ...wahl(o) });

describe("felder: zeilenFrei", () => {
  it("nennungen muss eine positive ganze Zahl sein, sonst ist das Maximum 0", () => {
    const zeilen = [[t("a", 1)], [t("b", 1)]];
    for (const n of [1.5, -1, "1", 0]) expect(FELDER.maximum(frei(n, ...zeilen)), String(n)).toBe(0);
    expect(FELDER.maximum(frei(1, ...zeilen))).toBe(1);
  });
  it("eine Zelle unbekannter Art macht eine Zeile nicht zur Nennung und bricht nichts", () => {
    const f = frei(1, [{ id: "a", punkte: 1, art: "neu" }]);
    expect(FELDER.bewerte(f, { zeilen: [{ 0: "x" }] })).toEqual([{ id: "a", punkte: 1, vorschlag: false, sicher: true }]);
    expect(FELDER.loesung(f)).toEqual({ zeilen: [{}] });
    expect(FELDER.falsch(f)).toEqual({ zeilen: [{ 0: undefined }] });
    expect(FELDER.loesung(tabelle([{ id: "a", punkte: 1, art: "neu" }]))).toEqual({});
  });
  it("mehr Nennungen als Zeilen (kaputte Frage) werfen nicht", () => {
    const u = FELDER.bewerte(frei(2, [t("a")]), { zeilen: [{ 0: 0 }, { 0: 0 }] });
    expect(u.map((x) => x.vorschlag)).toEqual([true]);
  });
  it("die falsche Antwort fuellt jede Spalte, die keine Zeile treffen kann", () => {
    const text = (id: string): F => ({ id, punkte: 1, art: "text", begriffe: ["Katze"], muster: "Katze" });
    expect(FELDER.falsch(frei(2, [text("a")], [text("b")]))).toEqual({ zeilen: [{ 0: "###falsch" }, { 0: "###falsch" }] });
  });
  it("pruefe: jede Regel hat ihre Meldung", () => {
    const n = "nennungen (ganze Zahl von 1 bis zur Zeilenzahl)";
    const spalte = "zeilen (bei zeilenFrei je Spalte dieselbe art, optionen, einheit, format)";
    expect(befunde(frei(1, [t("a")], [t("b")]))).toEqual([]);
    expect(befunde(frei(3, [t("a")], [t("b")]))).toEqual([n]);
    const viele = (zahlZeilen: number) => Array.from({ length: zahlZeilen }, (_, i) => [t("z" + i)]);
    expect(befunde(frei(1, ...viele(12)))).toEqual([]);
    expect(befunde(frei(1, ...viele(13)))).toEqual(["zeilen (bei zeilenFrei hoechstens 12)"]);
    expect(befunde(frei(1, [t("a"), { fest: "x" }], [t("b"), { fest: "y" }]))).toEqual(["zeilen (bei zeilenFrei keine festen Zellen)"]);
    expect(befunde(frei(1, [t("a")], [{ fest: "x", ...wahl() }]))).toEqual(
      ["zeilen (bei zeilenFrei keine festen Zellen)", spalte, "zeilen (Zelle ist fest oder hat eine id)"]);
    expect(befunde(frei(1, [t("a"), t("b")], [t("c")]))).toEqual(["zeilen (je Zeile so viele Zellen wie Spalten)", spalte]);
  });
  it("pruefe: Spalten muessen in Art, Optionen, Einheit und Format gleich sein", () => {
    const paar = (a: F, b: F) => befunde(frei(1, [{ id: "a", punkte: 1, ...a }], [{ id: "b", punkte: 1, ...b }]));
    const spalte = ["zeilen (bei zeilenFrei je Spalte dieselbe art, optionen, einheit, format)"];
    const text = { art: "text", begriffe: ["Katze"], muster: "Katze" };
    expect(paar(zahl({ einheit: "€" }), zahl({ einheit: "kg" }))).toEqual(spalte);
    expect(paar(wahl(), wahl({ optionen: ["ja", "vielleicht"] }))).toEqual(spalte);
    expect(paar(adr(), adr({ format: "port", loesung: ["80"] }))).toEqual(spalte);
    expect(paar(zahl(), wahl())).toEqual(spalte);
    expect(paar({ ...text, einheit: "" }, text)).toEqual([]);
  });
});

describe("felder: pruefe der Tabelle", () => {
  const feld = t("a");
  it("Spalten, Zeilen und Felder", () => {
    expect(befunde({ spalten: [], zeilen: [[]] })).toEqual(["spalten", "zeilen (mindestens ein Feld)", "punkte (> 0, Summe ein Vielfaches von 0,5)"]);
    expect(befunde({ spalten: ["s"], zeilen: [] })).toEqual(
      ["zeilen (je Zeile so viele Zellen wie Spalten)", "zeilen (mindestens ein Feld)", "punkte (> 0, Summe ein Vielfaches von 0,5)"]);
    expect(befunde({ spalten: ["s", "t"], zeilen: [[feld, 5]] })).toEqual(["zeilen (je Zeile so viele Zellen wie Spalten)"]);
    expect(befunde({ spalten: ["s"], zeilen: [5, [feld]] })).toEqual(["zeilen (je Zeile so viele Zellen wie Spalten)"]);
  });
  it("ids und Punkte je Feld", () => {
    const punkte = "punkte (> 0, Summe ein Vielfaches von 0,5)";
    expect(befunde(tabelle([t(""), t("b")]))).toEqual(["id (eindeutig, nicht leer)"]);
    expect(befunde(tabelle([t("a", 1), t("b", 0)]))).toEqual([punkte]);
    expect(befunde(tabelle([t("a"), t("a")]))).toEqual(["id (eindeutig, nicht leer)"]);
  });
  it("unbekannte Art wird benannt", () => {
    expect(befunde(tabelle([{ id: "a", punkte: 1, art: "neu" }]))).toEqual(["a: art „neu“ unbekannt"]);
  });
});
