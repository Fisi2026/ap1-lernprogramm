import { describe, it, expect } from "vitest";
import { bereitschaftAbdeckung, themaQuote, aktivitaet, simVerlauf, MIN_ANTWORTEN } from "./bereitschaft";
import { THEMA_GEBIET } from "./tabellen/gebiete";

const eins = () => 1;
const KEY = "M04|Konsolenbefehle & Fehlersuche";
const stat = (richtig: number, gesamt: number, key = KEY) => ({ ["T:" + key.replace("|", ":")]: { richtig, gesamt } });

describe("themaQuote (V2)", () => {
  it("nimmt die letzten 10 Antworten aus dem Verlauf", () => {
    const verlauf = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] as Array<0 | 1>;   // 15 Eintraege, hier nur Fenster 10
    const t = themaQuote({ statistik: stat(5, 50), themaVerlauf: { [KEY]: verlauf } }, "M04", "Konsolenbefehle & Fehlersuche");
    expect(t!.quote).toBe(100);
  });
  it("faellt ohne brauchbaren Verlauf (< 3 Eintraege) auf die Zaehler zurueck", () => {
    const t = themaQuote({ statistik: stat(3, 4), themaVerlauf: { [KEY]: [1] } }, "M04", "Konsolenbefehle & Fehlersuche");
    expect(t).toEqual({ quote: 75, n: 4 });
  });
  it("ist null ohne Antwort", () => {
    expect(themaQuote({ statistik: {}, themaVerlauf: {} }, "M04", "x")).toBeNull();
  });
  it("alte Fehler verschwinden aus dem Fenster", () => {
    const alt = themaQuote({ statistik: stat(1, 11), themaVerlauf: { [KEY]: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] as Array<0 | 1> } }, "M04", "Konsolenbefehle & Fehlersuche");
    expect(alt!.quote).toBe(100);   // Zaehler allein ergaebe 9 %
  });
});

describe("bereitschaftAbdeckung (V1)", () => {
  const nAlle = Object.keys(THEMA_GEBIET).filter((k) => !k.startsWith("M09")).length;
  it("leerer Stand: kein Wert, aber alle Themen im Nenner", () => {
    const b = bereitschaftAbdeckung({ statistik: {}, themaVerlauf: {} }, eins);
    expect(b.gesamt.score).toBeNull();
    expect(b.gesamt.themenGesamt).toBe(nAlle);
    expect(b.gebiete).toEqual({});
  });
  it("PROBE1: 1 richtige Antwort gibt nicht gruen und zaehlt 1 Thema", () => {
    const b = bereitschaftAbdeckung({ statistik: stat(1, 1), themaVerlauf: {} }, eins);
    expect(b.gesamt.ampel).toBe("rot");
    expect(b.gesamt.themen).toBe(1);
    expect(b.gesamt.antworten).toBe(1);
  });
  it("alle Themen mit voller Quote: 100 % gruen", () => {
    const statistik = Object.fromEntries(Object.keys(THEMA_GEBIET).map((k) => ["T:" + k.replace("|", ":"), { richtig: MIN_ANTWORTEN, gesamt: MIN_ANTWORTEN }]));
    const b = bereitschaftAbdeckung({ statistik, themaVerlauf: {} }, eins);
    expect(b.gesamt.score).toBe(100);
    expect(b.gesamt.ampel).toBe("gruen");
    expect(b.gesamt.themen).toBe(nAlle);
  });
  it("unter der Mindestzahl zaehlt ein Thema nur anteilig", () => {
    const a = bereitschaftAbdeckung({ statistik: stat(1, 1), themaVerlauf: {} }, eins).gesamt.score!;
    const b = bereitschaftAbdeckung({ statistik: stat(3, 3), themaVerlauf: {} }, eins).gesamt.score!;
    expect(a).toBeLessThan(b);
  });
  it("M09 zaehlt nie mit", () => {
    const b = bereitschaftAbdeckung({ statistik: stat(10, 10, "M09|Klausurvorbereitung 1"), themaVerlauf: {} }, eins);
    expect(b.gesamt.score).toBeNull();
    expect(b.gebiete).toEqual({});
  });
  it("Gewicht 0 nimmt das Thema aus Zaehler und Nenner", () => {
    const b = bereitschaftAbdeckung({ statistik: {}, themaVerlauf: {} }, (m) => (m === "M01" ? 1 : 0));
    const n = Object.keys(THEMA_GEBIET).filter((k) => k.startsWith("M01|")).length;
    expect(b.gesamt.themenGesamt).toBe(n);
  });
});

describe("Verlauf (V6)", () => {
  it("aktivitaet: 14 Tage, aeltester zuerst, heute zuletzt", () => {
    const jetzt = new Date(2026, 11, 9, 12).getTime();
    const a = aktivitaet({ "2026-12-09": 7, "2026-11-26": 2, "2026-11-25": 9 }, jetzt);
    expect(a).toHaveLength(14);
    expect(a[0]).toEqual({ tag: "2026-11-26", n: 2 });
    expect(a.at(-1)).toEqual({ tag: "2026-12-09", n: 7 });
  });
  it("simVerlauf: letzte 5, Note nur wenn vorhanden", () => {
    expect(simVerlauf([{ prozent: 51.6 }, { prozent: 80, note: 2 }], 5)).toEqual([{ prozent: 52, note: null }, { prozent: 80, note: "2" }]);
    expect(simVerlauf(Array.from({ length: 8 }, (_, i) => ({ prozent: i })))).toHaveLength(5);
    expect(simVerlauf(undefined)).toEqual([]);
  });
});
