/* Fehler-Deck folgt der Auswahl (Live-Meldungen Nr. 24–26 vom 07.12.2026, v2.14.21).

   Befund: Üben übergab dem Fehler-Deck-Zweig von `ziehe` nur `uebenPasst` (Prüfungsteil) – Gebiet, Thema und
   „Wirtschaft (AP1)“ galten dort nicht. Gemessen 08.12.2026 (120 fällige Karten über alle Gebiete, 500 Züge):
   13–19 % ALLER Fragen lagen außerhalb der Auswahl, beim Feinthema 93 von 100 Fehler-Deck-Zügen.
   Seit E1 gibt `schirme/Ueben.tsx` (`zieheImUeben`) `uebenUndAuswahl` weiter. Dieser Test hält das fest – und
   prüft mit `uebenPasst` gegen, dass er den alten Fehler wirklich sieht (sonst bewiese er nichts). */
import { describe, it, expect } from "vitest";
import { FRAGEN, nachPunkt } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { nachDemZiehen } from "./ziehen";
import { zieheFuerUeben } from "./uebenablauf";
import { uebenPasst, uebenUndAuswahl, inAuswahl } from "./auswahl";
import type { Frage } from "@/daten/typen";

const NACH_ID = new Map(FRAGEN.map((f) => [f.id, f] as const));
const nachId = (id: string) => NACH_ID.get(id);
const HEUTE = 1_800_000_000_000;

/** Fester Zufall, damit jeder Lauf dieselben Züge fährt. */
function rngAus(saat: number): () => number {
  let x = saat;
  return () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
}

/** Jede zehnte AP1-Frage liegt fällig im Deck – quer über alle Gebiete. */
function standMit(filter: Partial<Lernstand>): Lernstand {
  const deck: Lernstand["fehlerDeck"] = {};
  FRAGEN.filter((f) => uebenPasst({ uebenAP: "ap1" }, f)).forEach((f, i) => {
    if (i % 10 === 0) deck[f.id] = { due: HEUTE - 1000, streak: 0 } as Lernstand["fehlerDeck"][string];
  });
  return { ...leererStand(), uebenAP: "ap1", fehlerDeck: deck, ...filter };
}

/** Zieht 200 Mal wie der Üben-Schirm (ohne Zufallsaufgaben) und zählt Fehler-Deck-Züge außerhalb der Auswahl. */
function zaehle(filter: Partial<Lernstand>, passt: (s: Lernstand, f: Frage) => boolean) {
  let s = standMit(filter);
  const rng = rngAus(7);
  let fd = 0;
  let aus = 0;
  for (let i = 0; i < 200; i++) {
    const z = zieheFuerUeben(
      { stand: s, alle: FRAGEN, nachId, letzteThemen: [], serie: [], heute: HEUTE, rng },
      (f) => passt(s, f),
      () => null,
    );
    if (!z.zug || !z.zug.id) break;
    if (z.zug.herkunft === "fehlerdeck") {
      fd++;
      const f = nachId(z.zug.id);
      if (!f || !inAuswahl(s, f)) aus++;
    }
    s = nachDemZiehen(s, z.zug, z.frage);
  }
  return { fd, aus };
}

const FILTER: [string, Partial<Lernstand>][] = [
  ["Wirtschaft (AP1)", { wirtschaftNur: true }],
  ["Gebiet A3", { gebiete: ["A3"] }],
  ["Feinthema DHCP", { themen: ["M04|DHCP & Netzwerkdienste"] }],
];

describe("Fehler-Deck folgt der Auswahl (Meldungen 24–26)", () => {
  it.each(FILTER)("%s: mit uebenUndAuswahl kommt keine Fehler-Deck-Karte von außerhalb", (_n, filter) => {
    const { fd, aus } = zaehle(filter, uebenUndAuswahl);
    expect(fd).toBeGreaterThan(0); // der Zweig läuft wirklich
    expect(aus).toBe(0);
  });

  it.each(FILTER)("%s: Gegenprobe – nur mit uebenPasst (alter Fehler) kämen fremde Karten", (_n, filter) => {
    expect(zaehle(filter, (s, f) => uebenPasst(s, f)).aus).toBeGreaterThan(0);
  });
});

/* E3 (08.12.2026, PLAN_E3 §8 Test 1): mit `punktDeck` kommt statt der Karte ein Gegenstueck desselben Wissenspunkts.
   Punkte kreuzen Themengrenzen (gemessen 08.12.: M05-kvp-anwenden liegt in drei Themen) – also muss auch JEDES
   Gegenstueck die Auswahl erfuellen. Deck: die drei Fragen aus „QM-Prozesse“, deren Punkte meist in anderen Themen liegen
   (M05-604 kvp-anwenden, im Thema nur M05-123; M05-705/951 qm-grundbegriffe, im Thema nur M05-122). */
function zaehlePunkt(filter: Partial<Lernstand>, passt: (s: Lernstand, f: Frage) => boolean) {
  const deck: Lernstand["fehlerDeck"] = {};
  for (const id of ["M05-604", "M05-705", "M05-951"]) deck[id] = { due: HEUTE - 1000, streak: 0 };
  let s: Lernstand = { ...leererStand(), uebenAP: "ap1", fehlerDeck: deck, ...filter };
  const rng = rngAus(11);
  let gegen = 0;
  let aus = 0;
  for (let i = 0; i < 200; i++) {
    const z = zieheFuerUeben(
      { stand: s, alle: FRAGEN, nachId, letzteThemen: [], serie: [], heute: HEUTE, rng, punktDeck: true, nachPunkt },
      (f) => passt(s, f),
      () => null,
    );
    if (!z.zug || !z.zug.id) break;
    if (z.zug.herkunft === "fehlerdeck") {
      if (z.zug.fuer) gegen++;
      const f = nachId(z.zug.id);
      if (!f || !inAuswahl(s, f)) aus++;
    }
    s = nachDemZiehen(s, z.zug, z.frage);
  }
  return { gegen, aus };
}

describe("E3: Gegenstuecke folgen der Auswahl", () => {
  const filter: Partial<Lernstand> = { themen: ["M05|QM-Prozesse"] };
  it("mit uebenUndAuswahl: Gegenstuecke kommen, keines von außerhalb", () => {
    const { gegen, aus } = zaehlePunkt(filter, uebenUndAuswahl);
    expect(gegen).toBeGreaterThan(0);
    expect(aus).toBe(0);
  });
  it("Gegenprobe – nur mit uebenPasst kämen Gegenstuecke aus anderen Themen", () => {
    expect(zaehlePunkt(filter, (s, f) => uebenPasst(s, f)).aus).toBeGreaterThan(0);
  });
});
