/* ============================================================================
   DIE ZIEHUNG — GEMESSENES VERHALTEN, KEIN GLEICHHEITSBEWEIS

   ⚠️ DAS IST DER UNTERSCHIED ZU `auswahl.gleichheit.test.ts` UND
      `verbuchen.gleichheit.test.ts`, UND ER GEHOERT AUSGESPROCHEN:
      `naechsteFrage()` in app_seiten.js laesst sich NICHT ausfuehren, ohne die
      halbe alte Oberflaeche nachzubauen (`qa.innerHTML`, `uebenRender`,
      `uebenVerlauf`, `themenSerie`). Ein Vergleich gegen einen Nachbau beweist
      den Nachbau, nicht die Sache.
   ►► Deshalb wird hier das VERHALTEN gemessen: der Rhythmus ueber lange Folgen,
      die Vorrang-Reihenfolge, die Sperren und die Buchfuehrung. Wer diesen Test
      fuer einen Gleichheitsbeweis haelt, ueberschaetzt ihn.

   ⛔ Die Zahlen, gegen die gemessen wird, stammen aus der alten App:
      APP_CONFIG.fdEinstreuung = 5, APP_CONFIG.generatorEinstreuung = 4,
      und der Zaehler wird VOR der Pruefung hochgezaehlt.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { leererStand } from "./stand";
import type { Lernstand } from "./stand";
import {
  ziehe, nachDemZiehen, EINSTREUUNG, anzahlBeantwortet, gewichtsKontext, faelligeAusDeck, deckQuote, platzImZyklus, ZYKLUS,
  faelligFuerQuote, faelligeNachpruefungen,
} from "./ziehen";
import { uebenPasst, typVon, kandidaten } from "./auswahl";

const POOL: Record<string, (typeof FRAGEN)[number]> = {};
for (const f of FRAGEN) POOL[f.id] = f;
const nachId = (id: string) => POOL[id];

const TAG = 24 * 60 * 60 * 1000;
const JETZT = Date.UTC(2026, 8, 14, 8, 0, 0);

function zufall(saat: number): () => number {
  let s = saat >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

function kontext(stand: Lernstand, extra: Partial<Parameters<typeof ziehe>[0]> = {}) {
  return {
    stand, alle: FRAGEN, nachId, letzteThemen: [], serie: [],
    heute: JETZT, rng: zufall(99), generatorMoeglich: false,
    ...extra,
  };
}

const passt = (stand: Lernstand) => (f: (typeof FRAGEN)[number]) => uebenPasst(stand, f);

describe("Die Vorrang-Reihenfolge", () => {
  it("eine laufende Themen-Serie schlaegt alles andere", () => {
    const stand = { ...leererStand(), uebenZaehler: 4 } as Lernstand;   // waere FD-Takt
    const z = ziehe(kontext(stand, { serie: ["M01-001", "M01-002"] }), passt(stand));
    expect(z.herkunft).toBe("serie");
    expect(z.id).toBe("M01-001");
  });

  /* ⛔ A130 Teil D BEWUSST ERSETZT (vorher: „das Fehler-Deck kommt bei jeder fuenften“, Takte [4, 9, 14 …]).
     Grund: R1 (E096 F1, Nutzer-Entscheid 09.12.2026) – Quote nach Zahl der faelligen Karten statt fest 1 von 5,
     und als exakte Rate (Sim-Bericht A130 Befund 2). Eine faellige Karte = Quote 5: die alte Lage `% 5 === 0`
     bleibt, nur die Generator-Kollisionen 10/30/50 ruecken auf 11/31/51. */
  it("das Fehler-Deck kommt bei 1–10 faelligen jede fuenfte — und nur, wenn etwas faellig ist", () => {
    const mitDeck = {
      ...leererStand(),
      fehlerDeck: { "M01-001": { streak: 0, due: JETZT - TAG } },
    } as Lernstand;

    const takt: number[] = [];
    for (let z = 0; z < ZYKLUS; z++) {
      const stand = { ...mitDeck, uebenZaehler: z } as Lernstand;
      if (ziehe(kontext(stand), passt(stand)).herkunft === "fehlerdeck") takt.push(z + 1);
    }
    /* Der Zaehler wird VOR der Pruefung hochgezaehlt: getroffen wird der Stand z+1. */
    expect(takt).toEqual([5, 11, 15, 20, 25, 31, 35, 40, 45, 51, 55, 60]);
    expect(takt.length).toBe(ZYKLUS / 5);
  });

  it("ohne faellige Frage greift der Fehler-Deck-Zweig nicht", () => {
    const stand = { ...leererStand(), uebenZaehler: 4 } as Lernstand;
    expect(ziehe(kontext(stand), passt(stand)).herkunft).toBe("deck");
  });

  it("eine noch nicht faellige Frage zaehlt nicht als faellig", () => {
    const stand = {
      ...leererStand(), uebenZaehler: 4,
      fehlerDeck: { "M01-001": { streak: 0, due: JETZT + TAG } },
    } as Lernstand;
    expect(faelligeAusDeck(kontext(stand), passt(stand))).toEqual([]);
    expect(ziehe(kontext(stand), passt(stand)).herkunft).toBe("deck");
  });

  it("eine Frage aus den letzten zehn wird uebersprungen", () => {
    const basis = {
      ...leererStand(), uebenZaehler: 4,
      fehlerDeck: { "M01-001": { streak: 0, due: JETZT - TAG } },
    } as Lernstand;
    expect(faelligeAusDeck(kontext(basis), passt(basis))).toEqual(["M01-001"]);

    const gesperrt = { ...basis, lastShown: ["M01-001"] } as Lernstand;
    expect(faelligeAusDeck(kontext(gesperrt), passt(gesperrt))).toEqual([]);

    /* elf Fragen her ist nicht mehr gesperrt.
       ⚠️ Die Fuellfragen muessen ANDERE sein — `FRAGEN.slice(0, 10)` faengt
          selbst mit M01-001 an, und der erste Anlauf dieses Tests hat sich
          genau daran selbst widerlegt. */
    const langeHer = {
      ...basis,
      lastShown: ["M01-001", ...FRAGEN.filter((f) => f.id !== "M01-001").slice(0, 10).map((f) => f.id)],
    } as Lernstand;
    expect(faelligeAusDeck(kontext(langeHer), passt(langeHer))).toEqual(["M01-001"]);
  });

  it("der Generator kommt bei jeder vierten (Rest 2) und nie zweimal hintereinander", () => {
    const takt: number[] = [];
    for (let z = 0; z < 40; z++) {
      const stand = { ...leererStand(), uebenZaehler: z } as Lernstand;
      const g = ziehe(kontext(stand, { generatorMoeglich: true }), passt(stand));
      if (g.herkunft === "generator") takt.push(z);
    }
    expect(takt).toEqual([1, 5, 9, 13, 17, 21, 25, 29, 33, 37]);

    const direktDanach = { ...leererStand(), uebenZaehler: 1, lastTyp: "generator" } as Lernstand;
    expect(ziehe(kontext(direktDanach, { generatorMoeglich: true }), passt(direktDanach)).herkunft).toBe("deck");
  });

  it("solange die Oberflaeche keine Generator-Aufgabe zeichnet, wird der Zweig uebersprungen", () => {
    const stand = { ...leererStand(), uebenZaehler: 1 } as Lernstand;
    expect(ziehe(kontext(stand), passt(stand)).herkunft).toBe("deck");
  });

  /* ⛔ A130 BEWUSST ERSETZT (vorher: „die beiden Takte ueberschneiden sich bei jedem 20. — dort gewinnt das
     Fehler-Deck“). Das war der Grund, warum der Generator effektiv nur 1 von 5 kam (Sim-Befund 1). F13: fest 1 von 4. */
  it("der Generator bleibt 1 von 4, auch wenn das Fehler-Deck voll ist (F13)", () => {
    const deck: Lernstand["fehlerDeck"] = {};
    for (const f of FRAGEN.filter((f) => f.modul === "M01").slice(0, 15)) deck[f.id] = { streak: 0, due: JETZT - TAG };
    let gen = 0, fd = 0;
    for (let z = 0; z < ZYKLUS; z++) {
      const stand = { ...leererStand(), fehlerDeck: deck, uebenZaehler: z } as Lernstand;
      const h = ziehe(kontext(stand, { generatorMoeglich: true }), passt(stand)).herkunft;
      if (h === "generator") gen++;
      if (h === "fehlerdeck") fd++;
    }
    expect(gen).toBe(ZYKLUS / 4);
    expect(fd).toBe(ZYKLUS / 3);
  });
});

describe("A130 R1/R3: Quote und Zyklus", () => {
  it("deckQuote: > 10 -> jede 3., 1–10 -> jede 5., 0 -> keiner (keine dritte Stufe, Entscheid 09.12.2026)", () => {
    expect([0, 1, 10, 11, 30, 31, 500].map(deckQuote)).toEqual([0, 5, 5, 3, 3, 3, 3]);
  });

  it("die Plaetze sind disjunkt und halten ihre Rate exakt", () => {
    for (const quote of [3, 5]) {
      const n: Record<string, number> = { fehler: 0, pruefung: 0, generator: 0, regel: 0 };
      for (let z = 0; z < ZYKLUS; z++) {
        const p = platzImZyklus(z, quote);
        n[p]!++;
        if (p === "fehler") expect(z % 4, "Fehler-Platz auf dem Generator-Platz").not.toBe(2);
        if (z % 4 === 2) expect(p).toBe("generator");
      }
      expect(n.fehler).toBe(ZYKLUS / quote);
      expect(n.pruefung).toBe(ZYKLUS / EINSTREUUNG.nachpruefung);
      expect(n.generator).toBe(ZYKLUS / EINSTREUUNG.generator);
    }
    /* Ein Nachpruef-Platz ist bei JEDER Quote einer (Quotenwechsel verschiebt ihn nicht). */
    for (let z = 0; z < ZYKLUS; z++) {
      const a = platzImZyklus(z, 3) === "pruefung", b = platzImZyklus(z, 5) === "pruefung", c = platzImZyklus(z, 0) === "pruefung";
      expect(a).toBe(b); expect(b).toBe(c);
    }
    /* der Zyklus wiederholt sich */
    expect(platzImZyklus(ZYKLUS + 7, 3)).toBe(platzImZyklus(7, 3));
  });

  it("ueber `ziehe` gemessen: > 10 faellige -> 20 von 60 Fehler-Plaetzen, 1–10 -> 12 von 60 (exakte Rate)", () => {
    const ids = FRAGEN.filter((f) => uebenPasst(leererStand(), f)).slice(0, 11).map((f) => f.id);
    for (const [anzahl, soll] of [[11, 20], [10, 12], [1, 12]] as const) {
      const deck = Object.fromEntries(ids.slice(0, anzahl).map((id, i) => [id, { streak: 0, due: JETZT - (i + 1) * TAG }]));
      let n = 0;
      for (let z = 0; z < ZYKLUS; z++) {
        const stand = { ...leererStand(), uebenZaehler: z, fehlerDeck: deck } as Lernstand;
        if (ziehe(kontext(stand), passt(stand)).herkunft === "fehlerdeck") n++;
      }
      expect(n, anzahl + " faellig").toBe(soll);
    }
  });

  it("die aelteste Faelligkeit kommt zuerst (ZI V1)", () => {
    const stand = {
      ...leererStand(), uebenZaehler: 4,
      fehlerDeck: {
        "M01-002": { streak: 0, due: JETZT - TAG },
        "M01-001": { streak: 0, due: JETZT - 5 * TAG },
        "M01-003": { streak: 0, due: JETZT - 2 * TAG },
      },
    } as Lernstand;
    expect(faelligeAusDeck(kontext(stand), passt(stand))).toEqual(["M01-001", "M01-003", "M01-002"]);
    expect(ziehe(kontext(stand), passt(stand)).id).toBe("M01-001");
  });

  it("Nachpruefungen laufen ueber ihren eigenen Platz, nie ueber den Fehler-Platz", () => {
    const deck = { "M01-001": { streak: 0, due: JETZT - TAG, art: "pruefung" as const, seit: JETZT - 30 * TAG } };
    const basis = { ...leererStand(), fehlerDeck: deck } as Lernstand;
    expect(faelligeAusDeck(kontext(basis), passt(basis))).toEqual([]);
    expect(faelligFuerQuote(kontext(basis), passt(basis))).toBe(0);
    expect(faelligeNachpruefungen(kontext(basis), passt(basis))).toEqual(["M01-001"]);
    const herkunft: string[] = [];
    for (let z = 0; z < ZYKLUS; z++) {
      const stand = { ...basis, uebenZaehler: z } as Lernstand;
      const zug = ziehe(kontext(stand), passt(stand));
      if (zug.herkunft === "pruefung") { herkunft.push(String(z + 1)); expect(zug.id).toBe("M01-001"); expect(zug.fuer).toBeUndefined(); }
      expect(zug.herkunft).not.toBe("fehlerdeck");
    }
    expect(herkunft.length).toBe(ZYKLUS / EINSTREUUNG.nachpruefung);
    /* Die Klausur schaltet sie ab. */
    const p = herkunft.map(Number)[0]! - 1;
    const st = { ...basis, uebenZaehler: p } as Lernstand;
    expect(ziehe(kontext(st, { nachpruefung: false }), passt(st)).herkunft).toBe("deck");
  });
});

describe("Der Regelfall zieht aus dem Deck", () => {
  it("liefert eine Frage, die es gibt und die zur Auswahl passt", () => {
    const stand = leererStand();
    const z = ziehe(kontext(stand), passt(stand));
    expect(z.herkunft).toBe("deck");
    expect(z.id).toBeTruthy();
    expect(nachId(z.id!)).toBeDefined();
    expect(uebenPasst(stand, nachId(z.id!))).toBe(true);
  });

  it("bringt ueber eine lange Folge JEDE Frage einmal, bevor eine wiederholt wird", () => {
    /* Das ist die Kernzusage von L.deckPick — und der Nutzer-Befund vom
       30.07.2026 ("ich habe jetzt schon Wiederholungen"). */
    let stand = { ...leererStand(), themen: ["M01|Projektmerkmale & Meilensteine"] } as Lernstand;
    /* ⛔ GEMESSEN, NACHDEM DIESER TEST ZUERST FIEL: das Thema hat 9 Fragen, der
       Lerner sieht auf Stufe 1 aber nur die drei Stufe-1-Fragen — `kandidaten`
       filtert VOR der Ziehung auf die Themenstufe. Die Zusage von L.deckPick gilt
       fuer die KANDIDATEN, nicht fuer das Thema. Wer hier gegen die Themengroesse
       prueft, prueft den Stufenfilter mit und versteht den Fehlschlag falsch. */
    const imThema = FRAGEN.filter((f) => f.modul === "M01" && f.thema === "Projektmerkmale & Meilensteine");
    const auswahl = kandidaten(stand, FRAGEN);
    expect(imThema.length, "das Thema muss es geben").toBeGreaterThan(3);
    expect(auswahl.length, "auf der Stufe muss mehr als eine Frage liegen").toBeGreaterThan(1);
    expect(auswahl.length).toBeLessThan(imThema.length);

    const gezogen: string[] = [];
    const r = zufall(7);
    for (let i = 0; i < auswahl.length; i++) {
      const z = ziehe(kontext(stand, { rng: r }), passt(stand));
      expect(z.id).toBeTruthy();
      gezogen.push(z.id!);
      stand = nachDemZiehen(stand, z, nachId(z.id!));
    }
    expect(new Set(gezogen).size, `Wiederholung in ${gezogen.join(",")}`).toBe(auswahl.length);
  });

  it("mischt neu, wenn das Deck leer ist", () => {
    let stand = { ...leererStand(), themen: ["M01|Projektmerkmale & Meilensteine"] } as Lernstand;
    const anzahl = kandidaten(stand, FRAGEN).length;
    const r = zufall(11);
    let neuGemischt = 0;
    for (let i = 0; i < anzahl * 2 + 2; i++) {
      const z = ziehe(kontext(stand, { rng: r }), passt(stand));
      if (z.deckNeu) neuGemischt++;
      stand = nachDemZiehen(stand, z, nachId(z.id!));
    }
    expect(neuGemischt).toBeGreaterThan(0);
  });
});

describe("Die Buchfuehrung nach dem Ziehen", () => {
  it("zaehlt hoch, merkt die Frage und den Typ", () => {
    const stand = leererStand();
    const z = ziehe(kontext(stand), passt(stand));
    const neu = nachDemZiehen(stand, z, nachId(z.id!));
    expect(neu.uebenZaehler).toBe(1);
    expect((neu.lastShown as string[]).at(-1)).toBe(z.id);
    expect(neu.seen).toHaveProperty(z.id!);
    expect(neu.lastTyp).toBe(typVon(nachId(z.id!)));
  });

  it("haelt lastShown bei 50", () => {
    let stand = leererStand();
    const r = zufall(3);
    for (let i = 0; i < 60; i++) {
      const z = ziehe(kontext(stand, { rng: r }), passt(stand));
      stand = nachDemZiehen(stand, z, nachId(z.id!));
    }
    expect((stand.lastShown as string[]).length).toBe(50);
    expect(stand.uebenZaehler).toBe(60);
  });

  it("merkt sich `generator` als Typ, damit er nicht zweimal kommt", () => {
    const stand = { ...leererStand(), uebenZaehler: 1 } as Lernstand;
    const z = ziehe(kontext(stand, { generatorMoeglich: true }), passt(stand));
    expect(z.herkunft).toBe("generator");
    expect(nachDemZiehen(stand, z, undefined).lastTyp).toBe("generator");
  });
});

describe("Der Gewichtungs-Kontext", () => {
  it("zaehlt ueber die acht Module — M09 zaehlt NICHT auf das Gate ein", () => {
    const stand = {
      ...leererStand(),
      statistik: {
        M01: { richtig: 5, gesamt: 10 },
        M08: { richtig: 1, gesamt: 5 },
        M09: { richtig: 9, gesamt: 99 },
      },
    } as Lernstand;
    expect(anzahlBeantwortet(stand)).toBe(15);
  });

  it("schaltet die Schwaechen-Gewichtung erst OBERHALB des Gates ein", () => {
    const gate = 30;   // CONFIG.gate
    const knapp = { ...leererStand(), statistik: { M01: { richtig: 0, gesamt: gate } } } as Lernstand;
    const drueber = { ...leererStand(), statistik: { M01: { richtig: 0, gesamt: gate + 1 } } } as Lernstand;
    expect(gewichtsKontext(knapp, []).adaptivAktiv).toBe(false);
    expect(gewichtsKontext(drueber, []).adaptivAktiv).toBe(true);
  });

  it("reicht die Themen-Statistik unter dem richtigen Schluessel durch", () => {
    const stand = {
      ...leererStand(),
      statistik: { "T:M01:Netzplan & Puffer": { richtig: 2, gesamt: 8 } },
    } as Lernstand;
    const ctx = gewichtsKontext(stand, []);
    expect(ctx.themaStat({ modul: "M01", thema: "Netzplan & Puffer" } as never)).toEqual({
      richtig: 2, gesamt: 8,
    });
    expect(ctx.themaStat({ modul: "M01", thema: "gibt es nicht" } as never)).toBeNull();
  });

  it("gibt die letzten Themen weiter — daran haengt der Interleaving-Malus", () => {
    expect(gewichtsKontext(leererStand(), ["Netzplan & Puffer"]).letzteThemen).toEqual([
      "Netzplan & Puffer",
    ]);
  });
});
