import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import type { ElementUrteil } from "./vertrag.ts";

type Frage = Record<string, unknown>;
const s = (id: string, wert: number, extra: Frage = {}) => ({ id, wert, punkte: 1, ...extra });
const frage = (zwischen: unknown[], ergebnis: unknown, extra: Frage = {}): Frage => ({ typ: "rechenweg", zwischen, ergebnis, ...extra });
const urteile = (f: Frage, zeilen: unknown[], ergebnis = ""): Record<string, ElementUrteil> =>
  Object.fromEntries(RECHENWEG.bewerte(f, { zeilen, ergebnis }).map((u) => [u.id, u]));
const kurz = (u: ElementUrteil | undefined) => [u?.vorschlag, u?.sicher];
const befunde = (f: Frage): string[] => {
  const aus: string[] = [];
  RECHENWEG.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};

describe("rechenweg: folge auswerten", () => {
  it.each<[string, number]>([
    ["min (z1, 500)", 100], ["max (z1, 500)", 500], ["max(z1, min(500, 7))", 100], ["(z1 + 1) * 2", 202],
    ["z1*(1+1)", 200], ["z1 + (z1)", 200],
  ])("%s ergibt %i", (folge, wert) => expect(befunde(frage([s("z1", 100)], s("e", wert, { folge })))).toEqual([]));
  it("kaputte folge: Meldung „nichts“", () => {
    expect(befunde(frage([s("z1", 100)], s("e", 100, { folge: "z1 +)" })))).toEqual(["e.folge (z1 +) ergibt mit den Soll-Werten nichts, nicht 100)"]);
    expect(befunde(frage([s("z1", 100)], s("e", 100, { folge: "(z1, 2)" })))).toEqual(["e.folge ((z1, 2) ergibt mit den Soll-Werten nichts, nicht 100)"]);
  });
  it("kaputte folge macht aus 0 keinen Folgefehler", () => {
    expect(kurz(urteile(frage([], s("e", 100, { folge: "1 +)" })), [], "0").e)).toEqual([false, true]);
  });
  it("Antwort 0 bei Schritt ohne folge: falsch, kein Wurf", () => {
    expect(kurz(urteile(frage([], s("e", 100)), [], "0").e)).toEqual([false, true]);
  });
});

describe("rechenweg: Toleranz und leere Antwort", () => {
  it("genau an der Grenze zaehlt", () => expect(urteile(frage([], s("e", 0, { toleranz: 0 })), [], "0,000000001").e?.vorschlag).toBe(true));
  it("leeres Ergebnis trifft auch den Sollwert 0 nicht", () => expect(kurz(urteile(frage([], s("e", 0)), []).e)).toEqual([false, true]));
  it("nachgerechneter Wert innerhalb der Toleranz des Solls ist kein Folgefehler", () => {
    const f = frage([s("z1", 100, { toleranz: 1 })], s("e", 100, { toleranz: 1, folge: "z1" }));
    expect(kurz(urteile(f, ["100,8"], "101,5").e)).toEqual([false, true]);
  });
  it("Zeilen ab Nummer 41 zaehlen nicht", () => {
    const f = frage([s("z1", 100)], s("e", 1));
    expect(urteile(f, [...Array<string>(39).fill(""), "100"]).z1?.vorschlag).toBe(true);
    expect(urteile(f, [...Array<string>(40).fill(""), "100"]).z1?.vorschlag).toBe(false);
  });
  it("eine Zeile ohne Zahl ist nie ein Wert fuer folge", () => {
    const f = frage([s("z1", 100)], s("e", 105, { folge: "z1+5" }));
    expect(kurz(urteile(f, ["nur Text"], "5").e)).toEqual([false, true]);
  });
});

describe("rechenweg: Folgefehler-Gruende", () => {
  const f = frage([s("z1", 10), s("z2", 20)], s("e", 30, { folge: "z1+z2" }));
  it("nennt nur die falschen Quellzeilen, alle durch Komma getrennt", () => {
    expect(urteile(f, ["10", "25"], "35").e?.grund).toBe("Folgefehler aus Zeile 2.");
    const nur = frage([s("z1", 10), s("z2", 20, { folge: "z1*2" })], s("e", 30, { folge: "z1+z2" }));
    expect(urteile(nur, ["10", "25"], "35").e?.grund).toBe("Folgefehler aus Zeile 2.");
    const beide = frage([s("z1", 10), s("z2", 20, { folge: "z1*2" })], s("e", 30, { folge: "z1+z2" }));
    expect(urteile(beide, ["11", "25"], "36").e?.grund).toBe("Folgefehler aus Zeile 1, 2.");
  });
  it("ohne Quellzeile nur „Folgefehler.“", () => {
    expect(urteile(frage([], s("e", 10, { folge: "5" })), [], "5").e).toMatchObject({ vorschlag: true, sicher: true, grund: "Folgefehler." });
  });
  it("Folgefehler eines Schritts, mit dem keiner weiterrechnet", () => {
    const g = frage([s("z1", 1800), s("z2", 5400, { folge: "z1*3" })], s("e", 1));
    expect(urteile(g, ["1.900", "5.700"]).z2).toMatchObject({ vorschlag: true, grund: "Folgefehler aus Zeile 1." });
  });
  it("die Quellzeile eines Folgefehlers gilt als verbraucht (kein F5)", () => {
    const g = frage([s("z1", 1800), s("z2", 5400, { folge: "z1*3" })], s("e", 1));
    const u = urteile(g, ["950 · 2 = 1.900", "5.700"]);
    expect(u.z2?.vorschlag).toBe(true);
    expect(kurz(u.z1)).toEqual([false, true]);
    expect(u.z1?.grund).toBeUndefined();
  });
  it("unklare Rechnung: Grund haengt an den Folgefehler an", () => {
    const g = frage([s("z1", 1800), s("z2", 5400, { folge: "z1*3" })], s("e", 1));
    expect(urteile(g, ["1.900", "6 x Monteur = 5.700"]).z2).toMatchObject({ vorschlag: true, sicher: false,
      grund: "Folgefehler aus Zeile 1. Die Rechnung in Zeile 2 kann die App nicht nachrechnen – prüfe sie selbst." });
    expect(urteile(g, ["6 x Monteur = 1.800"]).z1?.grund).toBe("Die Rechnung in Zeile 1 kann die App nicht nachrechnen – prüfe sie selbst.");
  });
  it("Zeile mit richtigem Term und falschem Ergebnis wird dem Schritt zugeordnet", () => {
    const g = frage([s("z1", 1800)], s("e", 1));
    expect(urteile(g, ["2 · 900 = 5 + 5 = 1.900"]).z1?.grund).toContain("Zeile 1:");
  });
  it("sichere Zeile schlaegt unklare", () => {
    expect(kurz(urteile(frage([s("z1", 100)], s("e", 1)), ["6 x Monteur = 100", "100"]).z1)).toEqual([true, true]);
  });
});

describe("rechenweg: weitere Wege", () => {
  it("ein Weg, der nur die folge aendert, gilt mit seinem eigenen Ergebnis", () => {
    const f = frage([s("z1", 5)], s("e", 10, { folge: "z1+5" }), { wege: [{ e: { wert: 10, folge: "z1*2" } }] });
    expect(urteile(f, ["6"], "12").e).toMatchObject({ vorschlag: true, grund: "Folgefehler aus Zeile 1." });
  });
  it("zusammengefallener Schritt: folge rechnet mit der Zeile des anderen", () => {
    const f = frage([s("z1", 100, { toleranz: 15 }), s("z2", 300)], s("e", 600, { folge: "z2*2" }), { wege: [{ z2: "z1", e: { wert: 200, folge: "z2*2" } }] });
    const u = urteile(f, ["110"], "220");
    expect(kurz(u.z2)).toEqual([true, true]);
    expect(kurz(u.e)).toEqual([true, true]);
    expect(u.e?.grund).toBe("Folgefehler.");
  });
  it("Verweis auf unbekannten Schritt: sicher falsch", () => {
    const f = frage([s("z1", 100), s("z2", 200)], s("e", 300), { wege: [{ z2: "zz", e: 999 }] });
    const u = urteile(f, [], "999");
    expect(kurz(u.e)).toEqual([true, true]);
    expect(kurz(u.z2)).toEqual([false, true]);
  });
  it("ein erreichter eigener Schritt genuegt fuer den Weg", () => {
    const f = frage([s("z1", 100), s("z2", 200)], s("e", 300), { wege: [{ z1: 111, z2: 222 }] });
    expect(urteile(f, ["111"]).z1?.vorschlag).toBe(true);
  });
  const g = frage([s("z1", 100), s("z2", 200)], s("e", 1), { wege: [{ z1: 300, z2: 400 }] });
  it("gleich viele Punkte und gleich sicher: der erste Weg bleibt", () => {
    const u = urteile(g, ["100", "400"]);
    expect([u.z1?.vorschlag, u.z2?.vorschlag]).toEqual([true, false]);
  });
  it("gleich viele Punkte: der sicherere Weg gewinnt, sonst nicht", () => {
    const u = urteile(g, ["6 x Monteur = 100", "400"]);
    expect([kurz(u.z1), kurz(u.z2)]).toEqual([[false, true], [true, true]]);
    const v = urteile(g, ["100", "6 x Monteur = 400"]);
    expect([kurz(v.z1), kurz(v.z2)]).toEqual([[true, true], [false, true]]);
  });
});

describe("rechenweg: F5 (weitere richtige Zeile)", () => {
  const f = frage([s("z1", 100), s("z2", 500)], s("e", 900));
  const F5 = "ist ein anderer, in sich richtiger Rechenschritt";
  it("macht den ersten offenen Schritt unsicher", () => {
    const u = urteile(f, ["3 · 4 = 12"]);
    expect(u.z1).toMatchObject({ vorschlag: false, sicher: false, grund: `Zeile 1 ${F5} – hake an, wenn er diesen Schritt ersetzt.` });
    expect(kurz(u.z2)).toEqual([false, true]);
  });
  it("auch eine Zeile mit Wert 0", () => expect(urteile(f, ["1 - 1 = 0"]).z1?.grund).toContain(F5));
  it("eine blosse Zahl ist kein Rechenschritt", () => expect(kurz(urteile(f, ["77"]).z1)).toEqual([false, true]));
  it("Zeile innerhalb der Schritt-Toleranz ist verbraucht", () => {
    const g = frage([s("z1", 100, { toleranz: 5 }), s("z2", 500)], s("e", 900));
    const u = urteile(g, ["51 · 2 = 102"]);
    expect(u.z1?.vorschlag).toBe(true);
    expect(kurz(u.z2)).toEqual([false, true]);
  });
  it("ein Schritt mit Grund behaelt ihn, der naechste offene wird markiert", () => {
    const u = urteile(f, ["50 · 2 = 110", "3 · 4 = 12"]);
    expect(u.z1?.grund).toContain("ergibt 100");
    expect(u.z2?.grund).toContain(`Zeile 2 ${F5}`);
  });
  it("das Ergebnisfeld wird nie markiert", () => {
    const u = urteile(f, ["100", "500", "3 · 4 = 12"], "1");
    expect(kurz(u.e)).toEqual([false, true]);
    expect(u.e?.grund).toBeUndefined();
  });
});

describe("rechenweg: Musterantwort und falsche Antwort", () => {
  it("ohne Einheit kein Anhaengsel; musterweg nur, wenn nur Text", () => {
    expect(RECHENWEG.loesung(frage([s("z1", 1800)], s("e", 3600)))).toEqual({ zeilen: ["1.800"], ergebnis: "3.600" });
    expect(RECHENWEG.loesung(frage([s("z1", 5)], s("e", 1), { einheit: "€", musterweg: ["x", 3] }))).toEqual({ zeilen: ["5"], ergebnis: "1 €" });
    expect(RECHENWEG.loesung(frage([s("z1", 5)], null, { musterweg: ["a = 5"] }))).toEqual({ zeilen: ["a = 5"], ergebnis: "" });
  });
  it("falsch liegt ueber Betrag plus Toleranz", () => {
    expect(RECHENWEG.falsch(frage([], s("e", -100, { toleranz: 0.5 })))).toEqual({ zeilen: [], ergebnis: "108" });
    expect(RECHENWEG.falsch(frage([], null))).toEqual({ zeilen: [], ergebnis: "" });
  });
});

describe("rechenweg: pruefe meldet genau das Kaputte", () => {
  const ok = frage([s("z1", 100)], s("e", 200, { folge: "z1*2" }), { einheit: "€", musterweg: ["100 · 2 = 200"], wege: [{ e: 5 }] });
  const mit = (p: Frage) => befunde({ ...ok, ...p });
  const P = "punkte (> 0, Summe ein Vielfaches von 0,5)";
  it("gute Frage ohne Befund", () => { expect(befunde(ok)).toEqual([]); expect(mit({ einheit: undefined, musterweg: undefined, wege: undefined })).toEqual([]); });
  it("zwischen, ergebnis, einheit, musterweg", () => {
    expect(befunde(frage([], s("e", 1)))).toEqual([]);
    expect(befunde({ typ: "rechenweg", ergebnis: s("e", 1) })).toEqual(["zwischen (Liste)"]);
    expect(befunde(frage([s("z1", 1)], null))).toEqual(["ergebnis"]);
    for (const einheit of [" ", 5]) expect(mit({ einheit })).toEqual(["einheit"]);
    for (const musterweg of [[], ["  "], [5], "x"]) expect(mit({ musterweg })).toEqual(["musterweg"]);
  });
  it("Schritte: id, punkte, toleranz", () => {
    expect(mit({ zwischen: [s("z1", 100), { id: "z9" }] })).toEqual(["zwischen (jeder Schritt mit id, wert, punkte)"]);
    const id = "id (eindeutig, Bezeichner wie z1)";
    expect(mit({ zwischen: [s("z1", 100), s("z1", 1)] })).toContain(id);
    expect(mit({ zwischen: [s("z1", 100), s("1a", 1)] })).toEqual([id]);
    expect(mit({ zwischen: [s("z1", 100), s("z2", 1, { punkte: 0 })] })).toEqual([P]);
    expect(mit({ zwischen: [s("z1", 100, { punkte: 0.3 })] })).toEqual([P]);
    expect(mit({ zwischen: [s("z1", 100, { toleranz: 0 })] })).toEqual([]);
    expect(mit({ zwischen: [s("z1", 100), s("z2", 1, { toleranz: -1 })] })).toContain("toleranz (>= 0)");
    expect(mit({ zwischen: [s("z1", 100), s("z2", Infinity)] }).length).toBeGreaterThan(0);
  });
  it.each<[string, unknown]>([
    ["keine Liste", "x"], ["leer", []], ["kein Objekt", [5]], ["leerer Weg", [{}]], ["unbekannter Schritt", [{ q: 1 }]],
    ["Ergebnis als Verweis", [{ e: "z1" }]], ["Verweis auf sich", [{ z1: "z1" }]], ["Verweis auf unbekannt", [{ z1: "q" }]],
    ["Verweis auf Verweis", [{ z1: "z2", z2: "z1" }]], ["Objekt ohne wert", [{ z1: { folge: "1" } }]], ["Text-Wahrheit", [{ z1: true }]],
    ["ein guter, ein kaputter", [{ e: 5 }, {}]],
  ])("wege: %s", (_n, wege) => expect(befunde({ ...ok, zwischen: [s("z1", 100), s("z2", 7)], wege })).toContain("wege"));
  it("wege: Zahl, Objekt mit wert und Verweis sind gueltig", () => {
    expect(befunde({ ...ok, zwischen: [s("z1", 100), s("z2", 7)], wege: [{ z1: 1, e: { wert: 2 } }, { z2: "z1" }] })).toEqual([]);
  });
  it("Ergebnis-Schluessel ohne Ergebnis ist unbekannt", () => expect(befunde(frage([s("z1", 1)], null, { wege: [{ "": 1 }] }))).toEqual(["ergebnis"]));
  it("folge: nur fruehere Schritte, auch hinter Klammern", () => {
    expect(befunde(frage([s("z1", 2, { folge: "z2*(1)" }), s("z2", 2)], s("e", 1)))).toEqual(["z1.folge (nur fruehere Schritte)"]);
  });
  it("folge im Weg mit zusammengefallenem Schritt", () => {
    const f = frage([s("z1", 100), s("z2", 300)], s("e", 600, { folge: "z2*2" }), { wege: [{ z2: "z1", e: { wert: 200, folge: "z2*2" } }] });
    expect(befunde(f)).toEqual([]);
  });
});
