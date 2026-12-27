/* BR8 (23.12.2026): richtige Rechenwege, die in den Testpruefungen 4 bis 6 ohne Abhilfe Punkte verloren. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import type { NeuFrage } from "./vertrag.ts";

const bezug = {
  id: "X-1", typ: "rechenweg", einheit: "€", frage: "10 Geräte zu je 180 €, 15 % Rabatt, 3 % Skonto, 45 € Lieferung. Berechne den Bezugspreis.",
  zwischen: [
    { id: "liste", name: "Listenpreis", wert: 1800, punkte: 1 },
    { id: "ziel", name: "Zieleinkaufspreis", wert: 1530, punkte: 1, folge: "liste*0.85" },
    { id: "bar", name: "Bareinkaufspreis", wert: 1484.1, punkte: 1, folge: "ziel*0.97" },
  ],
  ergebnis: { id: "e", name: "Bezugspreis", wert: 1529.1, punkte: 1, folge: "bar+45" },
} as unknown as NeuFrage;
const daten = {
  id: "X-2", typ: "rechenweg", einheit: "GB", frage: "16 Mbit/s, 2.400 Sekunden.",
  zwischen: [{ id: "bit", name: "Bit", wert: 38400000000, punkte: 1 }, { id: "byte", name: "Byte", wert: 4800000000, punkte: 1, folge: "bit/8" }],
  ergebnis: { id: "e", name: "GB", wert: 4.8, punkte: 1, folge: "byte/1000000000" },
} as unknown as NeuFrage;
const urteil = (f: NeuFrage, zeilen: string[], ergebnis: string) =>
  Object.fromEntries(RECHENWEG.bewerte(f, { zeilen, ergebnis }).map((u) => [u.id, u]));

describe("BR8: genannter Zwischenwert ohne eigenes Ergebnis", () => {
  it("zwei Werte in einer Zeile: Vorschlag ja, der Lerner bestaetigt", () => {
    const u = urteil(bezug, ["Listenpreis: 10 × 180 € = 1.800 €", "Rabatt 15 %: 270 €, Zieleinkaufspreis 1.530 €", "Skonto 3 %: 45,90 €, Bareinkaufspreis 1.484,10 €"], "1.529,10 €");
    expect(u.ziel).toMatchObject({ vorschlag: true, sicher: false });
    expect(u.ziel!.grund).toContain("Zeile 2");
    expect(u.bar).toMatchObject({ vorschlag: true, sicher: false });
  });
  it("Zwischenwert steht nur als Summand da", () => {
    const u = urteil(bezug, ["10 * 180 = 1800", "1800 * 0,85 = 1530", "1484,10 + 45 = 1529,10"], "1529,10");
    expect(u.bar).toMatchObject({ vorschlag: true, sicher: false });
  });
  it("eine Zahl aus der Aufgabe belegt keinen Schritt", () => {
    const f = { ...bezug, frage: String(bezug.frage) + " Vergleichsangebot: 1.530 €." } as NeuFrage;
    expect(urteil(f, ["10 * 180 = 1800", "Angebot 2 kostet, 1.530 €"], "")).toMatchObject({ ziel: { vorschlag: false } });
  });
  it("eine falsch gerechnete Zeile belegt nichts", () => {
    expect(urteil(bezug, ["10 * 180 = 1800", "1530 + 45 = 1600"], "1600").ziel).toMatchObject({ vorschlag: false });
  });
  it("ohne den Wert bleibt der Schritt falsch", () => {
    expect(urteil(bezug, ["10 * 180 = 1800"], "").bar).toMatchObject({ vorschlag: false, sicher: true });
  });
});

describe("BR8: Leerzeichen als Tausendertrennung und Umrechnung in der Kette", () => {
  it("„38 400 000 000“ ist eine Zahl", () => {
    const u = urteil(daten, ["16 000 000 · 2400 = 38 400 000 000 Bit", "38 400 000 000 / 8 = 4 800 000 000 Byte"], "4,8");
    expect(u.bit).toMatchObject({ vorschlag: true, sicher: true });
    expect(u.byte).toMatchObject({ vorschlag: true, sicher: true });
  });
  it("„38400 Mbit = 38 400 000 000 Bit“ rechnet um, statt sich zu verrechnen", () => {
    const u = urteil(daten, ["16 Mbit/s x 2400 s = 38400 Mbit = 38 400 000 000 Bit"], "4,8");
    expect(u.bit).toMatchObject({ vorschlag: true, sicher: false });
  });
  it("dieselbe Einheit anders geschrieben ist keine Umrechnung", () => {
    for (const z of ["1700 € = 1800 EUR", "1700 Euro = 1.800 €", "1700 min = 1800 Minuten"]) expect(urteil(bezug, [z], "").liste).toMatchObject({ vorschlag: false, sicher: true });
  });
  it("gleiche Einheit und andere Zahl bleibt ein Rechenfehler", () => {
    expect(urteil(bezug, ["1.700 € = 1.800 €"], "").liste).toMatchObject({ vorschlag: false, sicher: true });
  });
});

describe("BR8: Erlaeuterung in Klammern hinter dem Ergebnis", () => {
  it("wird vorgeschlagen, der Lerner bestaetigt", () => expect(urteil(bezug, [], "1.529,10 € (für alle 10)").e).toMatchObject({ vorschlag: true, sicher: false }));
  it("ohne Klammer bleibt es sicher", () => expect(urteil(bezug, [], "1.529,10 €").e).toMatchObject({ vorschlag: true, sicher: true }));
  it("ein zweiter Wert ohne Klammer zaehlt weiter nicht", () => expect(urteil(bezug, [], "1.529,10 € oder 1.600 €").e).toMatchObject({ vorschlag: false }));
});

describe("KZ1: Worte vor oder nach dem Ergebnis", () => {
  it.each(["Bezugspreis = 1.529,10 €", "1.529,10 € insgesamt", "BP = 1529,1", "Bezugspreis: 1.529,10 €", "Preis = 1.529,10 € für alle"])("„%s“ wird vorgeschlagen, der Lerner bestaetigt", (t) => {
    const e = urteil(bezug, [], t).e;
    expect(e).toMatchObject({ vorschlag: true, sicher: false });
    expect(e?.grund).toContain("prüfe");
  });
  it.each(["BP = 1.600 €", "1.600 € insgesamt", "1.529,10 GB insgesamt", "1.529,10 insgesamt", "Preis = 1.529,10 GB", "3 * 5 = 1.529,10 €", "1.529,10 € statt 1.600 €",
    "nicht: 1.529,10 €", "Preis != 1.529,10 €", "x <= 1.529,10 €", "1.529,10 € nicht", "1.529,10 € oder mehr", "Cent: 1.529,10", "1.529,10 € pro Jahr", "Minuten: 1.529,10", "1.529,10 € Euro"])("„%s“ zaehlt nicht", (t) =>
    expect(urteil(bezug, [], t).e).toMatchObject({ vorschlag: false }));
  it("„=“ allein davor bleibt sicher", () => expect(urteil(bezug, [], "= 1.529,10 €").e).toMatchObject({ vorschlag: true, sicher: true }));
});

describe("I16: Datenrate in einer Zeile umgerechnet", () => {
  const rate = { id: "X-9", typ: "rechenweg", einheit: "Gbit/s", frage: "Berechne die Datenrate.",
    zwischen: [{ id: "a", name: "Bilddaten", wert: 5.31, punkte: 2, toleranz: 0.01 }], ergebnis: { id: "c", name: "Frei", wert: 5.6, punkte: 1, toleranz: 0.02 } };
  const zeile = (z: string) => urteil(rate, [z], "").a?.vorschlag;
  it("„Bit/s = Gbit/s“ mit passendem Vorsatz zählt", () => {
    for (const z of ["5.308.416.000 Bit/s = 5,31 Gbit/s", "5.308.416 kbit/s = 5,31 Gbit/s", "2.560 · 1.440 · 24 · 60 = 5.308.416.000 bit/s = 5,31 Gbit/s"]) expect(zeile(z), z).toBe(true);
  });
  /* K2 (Z2 Nr. 9): dieselbe Umrechnung zwischen Bit und Byte. */
  const mbyte = { ...rate, einheit: "MB/s", zwischen: [{ id: "a", name: "Rate", wert: 5, punkte: 2, toleranz: 0.01 }] };
  const byteZeile = (z: string) => urteil(mbyte, [z], "").a?.vorschlag;
  it("Bit in Byte: die richtige Umrechnung zählt, jeder andere Faktor nicht", () => {
    for (const z of ["40 Mbit/s = 5 MB/s", "0,04 Gbit/s = 5 MB/s", "40 Mbit/s / 8 = 5 MB/s", "40.000.000 Bit/s = 5 MB/s"]) expect(byteZeile(z), z).toBe(true);
    for (const z of ["5 GB/s = 5 MB/s", "5 Mbit/s = 5 MB/s", "40 Gbit/s = 5 MB/s", "80 Mbit/s = 5 MB/s", "40 MB/s = 5 MB/s"]) expect(byteZeile(z), z).toBe(false);
  });
  /* K3 (V1): In der Kette gilt die Zahl direkt hinter dem „=“, nicht das Ergebnis des Terms dahinter. */
  it("umgerechnete Rate, danach weitergerechnet: kein Rechenfehler, der Lerner bestätigt; ein falscher Faktor bleibt einer", () => {
    const menge = { ...rate, einheit: "Gbit", zwischen: [{ id: "a", name: "Menge", wert: 300, punkte: 2, toleranz: 0.01 }] };
    const u = (z: string) => urteil(menge, [z], "").a;
    for (const z of ["5.000 Mbit/s = 5 Gbit/s · 60 s = 300 Gbit", "40 Mbit/s = 5 MB/s · 60 s = 300 MB"]) expect(u(z), z).toMatchObject({ vorschlag: true, sicher: false });
    for (const z of ["5.000 Mbit/s = 50 Gbit/s · 6 s = 300 Gbit", "5 Mbit/s = 5 MB/s · 60 s = 300 MB"]) expect(u(z)?.vorschlag, z).toBe(false);
  });
  it("rechts steht ein Term, der die Rate erst ergibt: weiter unklar, kein Rechenfehler", () => {
    for (const z of ["480 Mbit/s = 2,5 MB/s · 24 = 60 MB/s", "480.000.000 Bit/s = 480 MB/s / 8 = 60 MB/s"])
      expect(urteil({ ...rate, einheit: "MB/s", zwischen: [{ id: "a", name: "Rate", wert: 60, punkte: 2, toleranz: 0.01 }] }, [z], "").a, z).toMatchObject({ vorschlag: true, sicher: false });
  });
  it("gleiche Zahl in anderer Einheit ist kein richtiger Schritt", () => {
    for (const z of ["5,31 Gbit/s = 5,31 GB/s", "5,31 GB/s = 5,31 Gbit/s", "5,308 GB/s = 5,31 Gbit/s"]) expect(zeile(z), z).toBe(false);
    expect(zeile("5,31 Gbit/s = 5,31 Gbit/s")).toBe(true);
  });
  it("falscher Vorsatz, Byte statt Bit und „/s“ nur auf einer Seite zählen nicht", () => {
    for (const z of ["5.308.416.000 Bit/s = 5,31 Mbit/s", "5.308.416.000 Bit/s = 5,31 GB/s", "5.308.416.000 Bit/s = 53,1 Gbit/s"]) expect(zeile(z), z).toBe(false);
  });
});
