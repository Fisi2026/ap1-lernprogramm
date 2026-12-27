/* S4 (Nutzer-Entscheid 25.12.2026 Nr. 11): Zufallsaufgaben zaehlen im Pruefungsgebiet, ein Fehlklick nach der Abgabe laesst sich
   zuruecknehmen, eine wiederholte Uebungspruefung geht nicht in die Schaetzung. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { bereitschaftAbdeckung, themaQuote } from "./bereitschaft";
import { arten, aufgabeDerArt, verbucheZufall } from "./generator";
import { GENERATOREN } from "./generatoren";
import { gebietFuer, statProGebiet } from "./lernen";
import { geschaetztePunkte, planThemen } from "./lernplan";
import { leererStand, pruefe, type Lernstand } from "./stand";
import { liesLauf, merkeLauf } from "./simmerker";
import { simSchritt, simStart, werteAus } from "./simablauf";
import { ergebnis, verbucheSelbstbewertung, verbucheSimulation } from "./simulation";
import { satzLauf, startbareSaetze } from "./uebungssatz";
import { verbuche } from "./verbuchen";
import { bereitschaftsGewicht } from "./wichtigkeit";
import { gewichtsKontext } from "./ziehen";

const JETZT = new Date(2026, 11, 25, 12).getTime();
const NEU = { uebertragung: "A2", zahlensysteme: "A2", netzteil: "A2", dhcpbereich: "A3" };
const ALT = { "T:M03:Datenübertragung & Übertragungszeit": "A2", "T:M03:Zahlensysteme": "A2", "T:M03:Netzteil": "A2", "T:M04:DHCP": "A3" };

describe("Zufallsaufgaben im Prüfungsgebiet", () => {
  it.each(Object.entries(NEU))("%s zählt in %s, in der Statistik und in der Bereitschaft", (art, gebiet) => {
    const s0 = leererStand(), a = aufgabeDerArt(s0, art)!;
    const s = verbuche(verbucheZufall(s0, a, true), a, true, { heute: JETZT, keinFehlerDeck: true });
    expect(statProGebiet(s.statistik)).toEqual({ [gebiet]: { richtig: 1, gesamt: 1, themen: 1 } });
    expect(bereitschaftAbdeckung(s, bereitschaftsGewicht(FRAGEN, "ap1")).gebiete[gebiet]).toMatchObject({ themen: 1, antworten: 1 });
  });
  it("jede AP1-Art außer Netzplan (nie eingestreut) trägt ein Thema, zu dem es Pool-Fragen gibt", () => {
    const themen = new Set(FRAGEN.map((f) => `${f.modul}|${f.thema}`));
    const ohne = Object.entries(GENERATOREN).filter(([n, g]) => n !== "netzplan" && !g.ap2 && !(gebietFuer(g) && themen.has(`${g.modul}|${g.thema}`)));
    expect(ohne.map(([n]) => n)).toEqual([]);
  });
  it("die Gebietswahl A2 und A3 streut die Arten jetzt ein", () => {
    expect(arten({ ...leererStand(), gebiete: ["A2"] }).toSorted()).toEqual(["datenmengen", "netzteil", "uebertragung", "zahlensysteme"]);
    expect(arten({ ...leererStand(), gebiete: ["A3"] }).toSorted()).toEqual(["dhcpbereich", "subnetting"]);
  });
  it.each(Object.entries(ALT))("alter Lernstand: %s zählt nachträglich in %s, ohne den Stand zu ändern", (key, gebiet) => {
    const roh = JSON.parse(JSON.stringify({ ...leererStand(), statistik: { [key]: { richtig: 2, gesamt: 5 } } }));
    const s = pruefe(roh).stand;
    expect(s.statistik).toEqual({ [key]: { richtig: 2, gesamt: 5 } });
    expect(statProGebiet(s.statistik)).toEqual({ [gebiet]: { richtig: 2, gesamt: 5, themen: 1 } });
  });
  it("alter und neuer Name ergeben zusammen ein Thema", () => {
    const s: Lernstand = { ...leererStand(), statistik: { "T:M03:Zahlensysteme": { richtig: 1, gesamt: 4 }, "T:M03:Datenmengen & Präfixe": { richtig: 3, gesamt: 4 } } };
    expect(themaQuote(s, "M03", "Datenmengen & Präfixe")).toEqual({ quote: 50, n: 8 });
    expect(statProGebiet(s.statistik)).toEqual({ A2: { richtig: 4, gesamt: 8, themen: 1 } });
    const f = FRAGEN.find((x) => x.thema === "Datenmengen & Präfixe")!;
    expect(gewichtsKontext(s, []).themaStat(f)).toEqual({ richtig: 4, gesamt: 8 });
  });
});

describe("Fehlklick nach der Abgabe", () => {
  const f = FRAGEN.find((x) => x.typ === "freitext")!;
  const erg = ergebnis([f], [0], [100, 0, 0, 0]);
  const klick = (s: Lernstand, vorher: 0 | 0.5 | 1 | undefined, neu: 0 | 0.5 | 1, spur?: Parameters<typeof verbucheSelbstbewertung>[7]) =>
    verbucheSelbstbewertung(s, f, vorher, neu, erg, JETZT, undefined, spur);
  const spurVon = (vor: Lernstand, nach: Lernstand) => ({ davor: vor.fehlerDeck[f.id] ?? null, danach: nach.fehlerDeck[f.id] ?? null });

  it("ohne Karte davor: „gewusst“ und „teilweise“ entfernen sie wieder", () => {
    const s0 = leererStand(), s1 = klick(s0, undefined, 0);
    expect(s1.fehlerDeck[f.id]).toBeTruthy();
    for (const neu of [0.5, 1] as const) expect(klick(s1, 0, neu, spurVon(s0, s1)).fehlerDeck).toEqual({});
  });
  it("eine Karte von früher steht wieder genau so da", () => {
    const karte = { streak: 1, due: JETZT + 5000, seit: JETZT - 9e8 };
    const s0 = { ...leererStand(), fehlerDeck: { [f.id]: karte } }, s1 = klick(s0, undefined, 0);
    expect(s1.fehlerDeck[f.id]).not.toEqual(karte);
    expect(klick(s1, 0, 1, spurVon(s0, s1)).fehlerDeck[f.id]).toEqual(karte);
  });
  it("wurde die Karte inzwischen geübt, bleibt sie; zweimal „nicht gewusst“ nimmt nichts zurück", () => {
    const s0 = leererStand(), s1 = klick(s0, undefined, 0), spur = spurVon(s0, s1);
    const geuebt = { ...s1, fehlerDeck: { [f.id]: { ...s1.fehlerDeck[f.id]!, streak: 1 } } };
    expect(klick(geuebt, 0, 1, spur).fehlerDeck).toEqual(geuebt.fehlerDeck);
    expect(klick(s1, 0, 0, spur).fehlerDeck).toEqual(s1.fehlerDeck);
  });
  it("die Auswertung merkt sich die Spur", () => {
    const lauf = { fragen: [f], antworten: {}, markiert: {}, idx: 0, dauerMin: 1, startTs: JETZT, punkte: [100, 0, 0, 0] };
    const spur = { davor: null, danach: { streak: 0, due: 1 } };
    let z = simSchritt({ ...simStart(leererStand()), lauf }, { art: "abgegeben", auswertung: werteAus(lauf, 0) });
    z = simSchritt(z, { art: "selbst", i: 0, wert: 0, spur });
    z = simSchritt(z, { art: "selbst", i: 0, wert: 1 });
    expect(z.fertig!.deckSpur).toEqual({ 0: spur });
  });
});

describe("Übungsprüfung: nur der erste Durchgang zählt in die Schätzung", () => {
  const satz = startbareSaetze(FRAGEN, FAELLE)[0]!;
  it("der Name geht vom Start über das Neuladen bis in den Verlauf", () => {
    const m = new Map<string, string>();
    const sp = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, removeItem: (k: string) => { m.delete(k); } };
    merkeLauf(satzLauf(satz, JETZT), sp);
    const lauf = liesLauf(JETZT + 1000, sp)!;
    expect(lauf.satz).toBe("Übungsprüfung 1");
    const a = werteAus(lauf, 10);
    const s = verbucheSimulation(leererStand(), a.fragen, a.teil, a.erg, a.zeitSek, JETZT, {}, a.antworten, lauf.satz);
    expect(pruefe(JSON.parse(JSON.stringify(s))).stand.simHistorie[0]).toHaveProperty("satz", "Übungsprüfung 1");
    expect(verbucheSimulation(leererStand(), a.fragen, a.teil, a.erg, a.zeitSek, JETZT).simHistorie[0]).not.toHaveProperty("satz");
  });
  it("Wiederholung zählt nicht, andere Prüfungen und alte Einträge schon", () => {
    const themen = planThemen({ ...leererStand(), statistik: Object.fromEntries(
      planThemen(leererStand(), FRAGEN).map((t) => ["T:" + t.key.replaceAll("|", ":"), { richtig: 4, gesamt: 8 }])) }, FRAGEN);
    const e = (prozent: number, name?: string, mehr = {}) => ({ prozent, datum: "2026-12-20", ...(name && { satz: name }), ...mehr });
    const schaetze = (...h: Lernstand["simHistorie"]) => geschaetztePunkte({ ...leererStand(), simHistorie: h }, themen, JETZT);
    const A = "Übungsprüfung 1", B = "Übungsprüfung 2";
    expect(schaetze(e(50, A), e(95, A))).toEqual(schaetze(e(50, A)));
    expect(schaetze(e(50, A), e(95, B))).toMatchObject({ simulationen: 2 });
    expect(schaetze(e(50), e(95))).toMatchObject({ simulationen: 2 });
    expect(schaetze(e(0, A), e(95, A)), "leer abgegeben: die Lösungen standen da").toMatchObject({ simulationen: 0 });
    expect(schaetze(e(50, A, { vorlaeufig: true }), e(95, A))).toMatchObject({ simulationen: 0 });
  });
});
