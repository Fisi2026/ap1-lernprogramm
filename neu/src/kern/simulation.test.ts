/* ============================================================================
   DIE PRUEFUNGSSIMULATION — DER KERN

   ⛔ Gerechnet wird in `kern/pruefung.ts` (seit N34 T4, vorher logik.js), auch der Pruefungsbau.
      Hier wird gemessen, dass der Neubau ihn WIRKLICH benutzt und richtig
      einspannt — nicht, dass er ihn nachbaut.
   ============================================================================ */
import { CONFIG } from "./tabellen/konfig.ts";
import { AP1_AUFGABEN as AP1_TABELLE, M04_NETZ } from "./tabellen/pruefung.ts";
import { fallFuerSim } from "./pruefung.ts";
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { leererStand } from "./stand";
import type { Lernstand } from "./stand";
import {
  AP1_AUFGABEN, aufgabeVon, simBewertbar, punkteVerteilung, bauePruefung,
  vorschlagMinuten, bewerte, ergebnis, jeAufgabe, verbucheSimulation, istFallTeil, istSimKarte,
  verbucheSelbstbewertung, offeneFragen,
} from "./simulation";
import { bestaetigbar, istOffen } from "./teilpunkte.ts";
/* R424: Freitext MIT Punkteliste ist offen, wird aber selbst bewertet (bestaetigbar) und kommt ins Deck wie jede Frage. */
const selbstBewertet = (f: Parameters<typeof istOffen>[0]): boolean => istOffen(f) && !bestaetigbar(f as never);

const stand = leererStand() as Lernstand;
const PUNKTE = AP1_AUFGABEN.map((a) => a.punkte);
const JETZT = Date.UTC(2026, 8, 16, 12, 0, 0);

describe("Die vier Aufgaben und die Zuordnung", () => {
  it("kommen aus kern/tabellen/pruefung.ts, nicht aus einer eigenen Liste", () => {
    expect(AP1_AUFGABEN).toBe(AP1_TABELLE);
    expect(AP1_AUFGABEN.length).toBe(4);
    expect(AP1_AUFGABEN.reduce((s, a) => s + a.punkte, 0)).toBe(100);
  });

  it("ordnet jedes Modul einer der vier Aufgaben zu", () => {
    for (const f of FRAGEN) {
      const bi = aufgabeVon(f);
      expect(bi, f.id).toBeGreaterThanOrEqual(0);
      expect(bi, f.id).toBeLessThan(4);
    }
  });

  it("trennt M04 nach Fein-Thema in Netz und Software", () => {
    const netz = M04_NETZ;
    const m04 = FRAGEN.filter((f) => f.modul === "M04");
    expect(m04.length).toBeGreaterThan(10);
    for (const f of m04) {
      expect(aufgabeVon(f), f.id + " / " + f.thema).toBe(netz.indexOf(f.thema) >= 0 ? 2 : 1);
    }
  });
});

describe("Der Pruefungsbau", () => {
  it("zieht ungefaehr die gewuenschte Zahl und verteilt sie auf alle vier Aufgaben", () => {
    const p = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
    expect(p.fragen.length).toBeGreaterThan(30);
    expect(p.fragen.length).toBeLessThanOrEqual(48);
    const je = [0, 0, 0, 0];
    for (const f of p.fragen) je[aufgabeVon(f)]++;
    for (let i = 0; i < 4; i++) expect(je[i], "Aufgabe " + (i + 1)).toBeGreaterThan(0);
  });

  /* ⛔ M08 (WiSo) ist nicht Teil der AP1 — davon liegen 103 Fragen im Bestand,
     69 davon automatisch bewertbar. Der Filter ist also am echten Bestand messbar. */
  it("laesst M08 draussen und nimmt nur automatisch Bewertbares", () => {
    const p = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
    for (const f of p.fragen) {
      expect(f.modul, f.id).not.toBe("M08");
      expect(simBewertbar(f), f.id + " / " + f.typ).toBe(true);
    }
  });

  /* ⛔⛔ DER M09-FILTER IST AM ECHTEN BESTAND NICHT MESSBAR: `pool/pool_m*.json`
     enthaelt **null** M09-Fragen (nachgemessen 16.09.2026 — der Unterrichts-Pool
     wird anderswo gefuehrt). Die Sabotage, die den Filter entfernt, blieb
     deshalb gruen, und ein Test ueber die gezogenen Fragen haette nie etwas
     gesagt. ►► Gemessen wird an einem GEBAUTEN Bestand, und der Test sagt
     ausdruecklich, dass der Bestand den Fall nicht erreicht. */
  it("laesst den Unterrichts-Pool M09 draussen — auch wenn er im Bestand laege", () => {
    expect(FRAGEN.filter((f) => f.modul === "M09").length).toBe(0);
    const echte = FRAGEN.filter((f) => simBewertbar(f) && f.modul !== "M08").slice(0, 60);
    const getarnt = echte.slice(0, 20).map((f, i) => Object.assign({}, f, { id: "M09-x" + i, modul: "M09" }));
    const p = bauePruefung(stand, 40, PUNKTE, [...echte, ...getarnt], FAELLE);
    expect(p.fragen.length).toBeGreaterThan(0);
    expect(p.fragen.some((f) => f.modul === "M09")).toBe(false);
  });

  it("schreibt das Wiederholungs-Gedaechtnis fort", () => {
    const eins = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
    expect(eins.benutzt.length).toBeGreaterThanOrEqual(eins.fragen.length);
    const danach = { ...stand, simUsedIds: eins.benutzt } as Lernstand;
    const zwei = bauePruefung(danach, 40, PUNKTE, FRAGEN, FAELLE);
    /* Die zweite Pruefung meidet die Kennungen der ersten, solange der Bestand reicht. */
    const wieder = zwei.fragen.filter((f) => eins.benutzt.indexOf(f.id) >= 0);
    expect(wieder.length).toBeLessThan(zwei.fragen.length / 2);
  });

  it("nimmt eine Fallaufgabe geschlossen mit — samt Szenario", () => {
    expect(FAELLE.length).toBeGreaterThan(0);
    let gefunden = false;
    for (let i = 0; i < 10 && !gefunden; i++) {
      const p = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
      const teile = p.fragen.filter((f) => typeof f.fallSzenario === "string");
      if (teile.length) {
        gefunden = true;
        for (const t of teile) {
          expect(typeof t.fallTitel).toBe("string");
          expect(t.id).toContain("-t");
        }
      }
    }
    expect(gefunden, "in 10 Anlaeufen kam keine Fallaufgabe").toBe(true);
  });

  it("wuerfelt — zwei Pruefungen sind nicht dieselbe Folge", () => {
    const a = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen.map((f) => f.id).join(",");
    const b = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen.map((f) => f.id).join(",");
    expect(a).not.toBe(b);
  });

  it("schlaegt eine Dauer vor, die mit der Fragenzahl waechst", () => {
    const p = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
    const wenig = vorschlagMinuten(p.fragen.slice(0, 5));
    const viel = vorschlagMinuten(p.fragen);
    expect(wenig).toBeGreaterThan(0);
    expect(viel).toBeGreaterThan(wenig);
  });
});

describe("Die Punkteverteilung", () => {
  it("summiert sich auf 100 und bleibt in den Grenzen", () => {
    for (let i = 0; i < 20; i++) {
      const p = punkteVerteilung();
      expect(p.length).toBe(4);
      expect(p.reduce((s, x) => s + x, 0)).toBe(CONFIG.ap1PunkteSumme);
      for (const x of p) {
        expect(x).toBeGreaterThanOrEqual(CONFIG.ap1PunkteMin);
        expect(x).toBeLessThanOrEqual(CONFIG.ap1PunkteMax);
      }
    }
  });
});

describe("Die Auswertung", () => {
  const fragen = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen;

  it("zaehlt eine unbeantwortete Pruefung als null Punkte", () => {
    const korrekt = bewerte(fragen, {});
    expect(korrekt.length).toBe(fragen.length);
    expect(korrekt.some(Boolean)).toBe(false);
    const e = ergebnis(fragen, korrekt, PUNKTE);
    expect(e.punkte).toBe(0);
    expect(e.prozent).toBe(0);
    expect(e.note.bestanden).toBe(false);
  });

  it("gibt bei durchweg richtigen Antworten die beste Note", () => {
    const e = ergebnis(fragen, fragen.map(() => 1), PUNKTE);
    /* A130 C (FT B2): EINE Punktzahl – die Aufgabenpunkte, nicht die Zahl der Fragen. */
    expect(e.gesamt).toBe(PUNKTE.reduce((x, y) => x + y, 0));
    expect(e.punkte).toBe(e.gesamt);
    expect(e.prozent).toBe(100);
    expect(e.note.bestanden).toBe(true);
  });

  it("rechnet je Aufgabe Punkte anteilig aus den Treffern", () => {
    const korrekt = fragen.map(() => 1);
    const je = jeAufgabe(fragen, korrekt, PUNKTE);
    expect(je.length).toBeGreaterThan(0);
    for (const a of je) {
      expect(a.richtig).toBe(a.gesamt);
      expect(a.quote).toBe(100);
      expect(a.punkte).toBe(a.maxPunkte);
    }
    expect(je.reduce((s, a) => s + a.gesamt, 0)).toBe(fragen.length);
  });

  /* ⛔⛔ MIT LAUTER RICHTIGEN ANTWORTEN IST "ANTEILIG" NICHT MESSBAR: dort ist der
     Anteil 1, und die Sabotage `punkte: maxPunkte` blieb gruen. Gemessen wird
     deshalb ein TEILWEISE richtiger Durchgang. */
  it("gibt bei halb richtiger Aufgabe auch ungefaehr die halben Punkte", () => {
    const erste = fragen.filter((f) => aufgabeVon(f) === 0);
    expect(erste.length).toBeGreaterThan(1);
    const korrekt = erste.map((_, i) => (i === 0 ? 1 : 0));        // genau EINE richtig
    const je = jeAufgabe(erste, korrekt, PUNKTE);
    expect(je.length).toBe(1);
    expect(je[0].richtig).toBe(1);
    expect(je[0].punkte).toBe(Math.round((je[0].maxPunkte * 10) / erste.length) / 10);
    expect(je[0].punkte).toBeLessThan(je[0].maxPunkte);
  });

  it("laesst eine Aufgabe ohne Fragen weg, statt 0 von 0 zu zeigen", () => {
    const nurEine = fragen.filter((f) => aufgabeVon(f) === 0);
    expect(nurEine.length).toBeGreaterThan(0);
    const je = jeAufgabe(nurEine, nurEine.map(() => 1), PUNKTE);
    expect(je.length).toBe(1);
    expect(je[0].aufgabe.nr).toBe(1);
  });
});

describe("Das Verbuchen am Ende", () => {
  const fragen = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen;

  it("legt jede falsch beantwortete Frage ins Fehler-Deck — und nur die", () => {
    const korrekt = fragen.map((_, i) => (i % 2 === 0 ? 1 : 0));
    const e = ergebnis(fragen, korrekt, PUNKTE);
    const s = verbucheSimulation(stand, fragen, korrekt, e, 600, JETZT);
    const deck = Object.keys(s.fehlerDeck as object);
    const falsche = fragen
      .filter((f, i) => korrekt[i]! < 0.5 && !istFallTeil(f) && !selbstBewertet(f))   /* offene: erst mit der Selbstbewertung */
      .map((f) => f.id);
    expect(deck.sort()).toEqual([...new Set(falsche)].sort());
  });

  /* ⛔⛔ GEFUNDEN IM RAUCHTEST AM 16.09.2026, nicht von einem Test: nach einer
     Simulation lagen fuenf Kennungen im Fehler-Deck, zu denen es keine Frage gibt
     — die Teilaufgaben der Fallaufgabe. Sie entstehen erst beim Bauen der
     Pruefung, die Ziehung findet sie nie wieder, und sie blieben als
     unaufloesbare Eintraege liegen. **Ein Eintrag, der nie faellig werden kann,
     ist kein Wiedersehen, sondern totes Gewicht.** */
  it("laesst die Teilaufgaben einer Fallaufgabe draussen — sie kaemen nie wieder", () => {
    /* Erst nachsehen, ob der Fall im Bestand ueberhaupt vorkommt — sonst misst
       dieser Test nichts (und sagt es). */
    let mitFall = fragen;
    for (let i = 0; i < 10 && !mitFall.some(istFallTeil); i++) {
      mitFall = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen;
    }
    const teile = mitFall.filter(istFallTeil);
    expect(teile.length, "in 10 Anlaeufen kam keine Fallaufgabe").toBeGreaterThan(0);

    const korrekt = mitFall.map(() => 0);
    const s = verbucheSimulation(stand, mitFall, korrekt, ergebnis(mitFall, korrekt, PUNKTE), 60, JETZT);
    const deck = Object.keys(s.fehlerDeck as object);
    for (const t of teile) expect(deck, t.id).not.toContain(t.id);
    /* Die echten Fragen liegen sehr wohl drin. */
    expect(deck.length).toBe(mitFall.filter((f) => !istFallTeil(f) && !selbstBewertet(f)).length);
  });

  it("schreibt genau einen Eintrag in die Historie", () => {
    const korrekt = fragen.map(() => 1);
    const e = ergebnis(fragen, korrekt, PUNKTE);
    const s = verbucheSimulation(stand, fragen, korrekt, e, 1234, JETZT);
    const h = s.simHistorie;
    expect(h.length).toBe(1);
    expect(h[0].prozent).toBe(100);
    expect(h[0].zeitSek).toBe(1234);
    expect(h[0].gesamt).toBe(e.gesamt);
  });

  /* ⛔ KEIN Tageszaehler und KEINE Modul-Statistik — eine Simulation ist eine
     Pruefung, kein Uebungsdurchgang. So macht es `simAbgeben`. */
  it("ruehrt Tageszaehler und Modul-Statistik nicht an", () => {
    const korrekt = fragen.map(() => 0);
    const e = ergebnis(fragen, korrekt, PUNKTE);
    const s = verbucheSimulation(stand, fragen, korrekt, e, 60, JETZT);
    expect(Object.keys(s.dailyCounts as object)).toEqual([]);
    expect(Object.keys(s.statistik as object)).toEqual([]);
  });

  it("laesst den Ausgangsstand unveraendert", () => {
    const vorher = JSON.stringify(stand);
    const korrekt = fragen.map(() => 0);
    verbucheSimulation(stand, fragen, korrekt, ergebnis(fragen, korrekt, PUNKTE), 60, JETZT);
    expect(JSON.stringify(stand)).toBe(vorher);
  });
});

/* N38 (30.09.2026): die Grenze `istSimKarte` – die Teilaufgaben der Faelle sind keine `Frage`
   (kein `gebiet`), aber jede muss als Karte taugen. Bekannte Antwort: 15 Faelle, 75 Teile, alle bestehen. */
describe("istSimKarte", () => {
  const teile = FAELLE.flatMap((f) => fallFuerSim([f], {})?.teile.map((t) => ({ t })) ?? []);
  it("alle Teilaufgaben aller Faelle bestehen (und keine traegt ein gebiet)", () => {
    expect(FAELLE.length).toBe(15);
    expect(teile.length).toBe(75);
    expect(teile.filter(({ t }) => !istSimKarte(t)).map(({ t }) => t.id)).toEqual([]);
    expect(teile.filter(({ t }) => "gebiet" in t)).toEqual([]);
  });
  it("lehnt ab, was keine Karte ist", () => {
    const leise = console.error;
    console.error = () => {};
    try {
      expect(istSimKarte({ id: "x", frage: "f", thema: "t", typ: "gibtsnicht" })).toBe(false);
      expect(istSimKarte({ id: "x", thema: "t", typ: "mc" })).toBe(false);
      expect(istSimKarte({ id: "x", frage: "f", thema: "t", typ: "mc" })).toBe(true);
    } finally { console.error = leise; }
  });
});

/* ===================== A130 Teil C: FT V2 (Rechnen/Befehle), V4 (offene Aufgaben), V3 (Teilpunkte) ===================== */
describe("A130 C: die Simulation zieht Rechnen, Befehle und offene Aufgaben (FT V2/V4)", () => {
  const typen = (fr: readonly { typ?: string }[]) => new Set(fr.map((f) => f.typ));

  it("simBewertbar nimmt rechenassistent, kalkulation, konsole, freitext, erklaeren – hotspot weiter nicht", () => {
    for (const t of ["rechenassistent", "kalkulation", "konsole", "freitext", "erklaeren"]) {
      expect(simBewertbar({ id: "x", typ: t }), t).toBe(true);
    }
    expect(simBewertbar({ id: "x", typ: "hotspot" })).toBe(false);
  });

  it("der echte Bestand liefert Pruefungen mit diesen Typen (vorher: 326 Fragen nie gezogen, FT B2)", () => {
    const gesehen = new Set<string>();
    for (let i = 0; i < 40; i++) typen(bauePruefung(stand, 80, PUNKTE, FRAGEN, FAELLE).fragen).forEach((t) => gesehen.add(String(t)));
    for (const t of ["rechenassistent", "kalkulation", "konsole", "freitext", "erklaeren"]) expect(gesehen.has(t), t).toBe(true);
  });

  /* Zugprobe P3-Rest2 (10.12.2026): an die 90 Minuten der echten AP1 gekoppelt, anteilig zu 40 Fragen. */
  it("die Dauer folgt der echten AP1: 40 Fragen = 90 min, anteilig, unabhaengig vom Typ", () => {
    const f = (typ: string) => ({ id: typ, typ, frage: "?", thema: "T" }) as never;
    const n = (k: number, typ = "mc") => Array.from({ length: k }, () => f(typ));
    expect(vorschlagMinuten(n(40))).toBe(90);
    expect(vorschlagMinuten(n(12))).toBe(27);
    expect(vorschlagMinuten(n(80))).toBe(180);
    expect(vorschlagMinuten(n(20, "erklaeren"))).toBe(vorschlagMinuten(n(20, "mc")));
    expect(vorschlagMinuten([])).toBe(1);
  });
  it("ein echter Lauf mit 40 Fragen schlaegt 90 Minuten vor", () => {
    const p = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE);
    expect(p.fragen).toHaveLength(40);
    expect(vorschlagMinuten(p.fragen)).toBe(90);
  });
});

describe("A130 C: EINE Punktzahl, Note aus Aufgabenpunkten (F5, FT B2)", () => {
  it("Kennzahl, Note und Tabelle je Aufgabe rechnen dieselben Punkte", () => {
    const fragen = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen;
    const teil = fragen.map((_, i) => (i % 3 === 0 ? 1 : i % 3 === 1 ? 0.5 : 0));
    const e = ergebnis(fragen, teil, PUNKTE);
    const je = jeAufgabe(fragen, teil, PUNKTE);
    expect(e.punkte).toBeCloseTo(je.reduce((s, a) => s + a.punkte, 0), 6);
    expect(e.gesamt).toBe(je.reduce((s, a) => s + a.maxPunkte, 0));
    expect(e.prozent).toBe(Math.round(e.punkte / e.gesamt * 1000) / 10);
  });

  it("Teilpunkte zaehlen: halbe Punkte je Frage geben die halbe Aufgabenpunktzahl", () => {
    const fragen = bauePruefung(stand, 40, PUNKTE, FRAGEN, FAELLE).fragen;
    const e = ergebnis(fragen, fragen.map(() => 0.5), PUNKTE);
    expect(e.prozent).toBeCloseTo(50, 1);
    expect(e.note.bestanden).toBe(true);
  });
});

describe("A130 C: Selbstbewertung offener Aufgaben und das Fehler-Deck (V4, F10)", () => {
  const offen = (id: string) => ({ id, typ: "erklaeren", frage: "Erklaeren Sie.", thema: "T", modul: "M01" }) as never;
  const mc = (id: string) => ({ id, typ: "mc", frage: "?", thema: "T", modul: "M01" }) as never;

  it("bewerte: offene Aufgaben zaehlen 0 bis zur Selbstbewertung, danach deren Wert", () => {
    const fr = [offen("O1"), mc("C1")];
    expect(bewerte(fr, { 0: { text: "viel Text" } })).toEqual([0, 0]);
    expect(bewerte(fr, {}, { 0: 0.5 })).toEqual([0.5, 0]);
    expect(offeneFragen(fr, {})).toEqual([0]);
    expect(offeneFragen(fr, { 0: 0 })).toEqual([]);
  });

  it("Fehler-Deck: erst unter ½ – nicht bei 0,5, nicht bei unbewerteter offener Aufgabe", () => {
    const fr = [mc("A"), mc("B"), mc("C"), offen("D")];
    const teil = [0.49, 0.5, 1, 0];
    const s = verbucheSimulation(stand, fr, teil, ergebnis(fr, teil, PUNKTE), 60, JETZT);
    expect(Object.keys(s.fehlerDeck as object)).toEqual(["A"]);
  });

  it("Selbstbewertung unter ½ bucht ins Deck, aktualisiert die Historie, bucht nicht doppelt", () => {
    const fr = [mc("A"), offen("D")];
    const teil0 = [1, 0];
    const s0 = verbucheSimulation(stand, fr, teil0, ergebnis(fr, teil0, PUNKTE), 60, JETZT);
    expect(Object.keys(s0.fehlerDeck as object)).toEqual([]);
    const teil1 = [1, 0.5];
    const s1 = verbucheSelbstbewertung(s0, fr[1]!, undefined, 0.5, ergebnis(fr, teil1, PUNKTE), JETZT);
    expect(Object.keys(s1.fehlerDeck as object)).toEqual([]);
    expect(s1.simHistorie[0]!.prozent).toBe(ergebnis(fr, teil1, PUNKTE).prozent);
    expect(s1.simHistorie.length).toBe(1);
    const teil2 = [1, 0];
    const s2 = verbucheSelbstbewertung(s1, fr[1]!, 0.5, 0, ergebnis(fr, teil2, PUNKTE), JETZT);
    expect(Object.keys(s2.fehlerDeck as object)).toEqual(["D"]);
    expect(s2.simHistorie[0]!.prozent).toBe(ergebnis(fr, teil2, PUNKTE).prozent);
    expect(istOffen(fr[1])).toBe(true);
  });
});

describe("A130 L30 (pruefer D Nr. 4, F12): die Simulation setzt `seit` wie verbuchen.ts", () => {
  const mcL = (id: string) => ({ ...FRAGEN.find((f) => f.typ === "mc")!, id }) as never;
  it("neue Karte: seit = jetzt", () => {
    const fr = [mcL("A")];
    const s = verbucheSimulation(stand, fr, [0], ergebnis(fr, [0], PUNKTE), 60, JETZT);
    expect((s.fehlerDeck["A"] as { seit?: number }).seit).toBe(JETZT);
  });
  it("bestehende Fehler-Karte behaelt ihr seit", () => {
    const fr = [mcL("A")];
    const alt = JETZT - 3 * 86400000;
    const st = { ...stand, fehlerDeck: { A: { streak: 1, due: JETZT, seit: alt } } } as unknown as Lernstand;
    const s = verbucheSimulation(st, fr, [0], ergebnis(fr, [0], PUNKTE), 60, JETZT);
    expect((s.fehlerDeck["A"] as { seit?: number }).seit).toBe(alt);
  });
  it("Selbstbewertung unter ½ nach der Abgabe setzt seit = jetzt", () => {
    const fr = [({ id: "D", typ: "erklaeren", frage: "Erklaeren Sie.", thema: "T", modul: "M01" }) as never];
    const s0 = verbucheSimulation(stand, fr, [1], ergebnis(fr, [1], PUNKTE), 60, JETZT);
    const s1 = verbucheSelbstbewertung(s0, fr[0]!, undefined, 0, ergebnis(fr, [0], PUNKTE), JETZT);
    expect((s1.fehlerDeck["D"] as { seit?: number }).seit).toBe(JETZT);
  });
  it("Nachpruef-Karte wird wieder Fehler-Karte mit neuem seit", () => {
    const fr = [mcL("A")];
    const st = { ...stand, fehlerDeck: { A: { streak: 0, due: JETZT + 86400000, art: "pruefung", seit: JETZT - 5 * 86400000 } } } as unknown as Lernstand;
    const s = verbucheSimulation(st, fr, [0], ergebnis(fr, [0], PUNKTE), 60, JETZT);
    const e = s.fehlerDeck["A"] as { seit?: number; art?: string };
    expect(e.seit).toBe(JETZT);
    expect(e.art).toBeUndefined();
  });
});
