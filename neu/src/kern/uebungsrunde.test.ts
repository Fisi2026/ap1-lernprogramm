/* UE1: Fehlerdeck nach Thema, aehnliche Aufgabe, Kurzuebung – am echten Pool. */
import { describe, expect, it } from "vitest";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { deckStand } from "./fehlerdeck";
import { uebenPasst } from "./auswahl";
import { setzeGekonnt } from "./gekonnt";
import { metaFuer } from "./pruefung";
import {
  aehnlicheAufgabe, baueKurzuebung, deckNachThema, themenRunde,
  KURZUEBUNG_HOECHSTENS_SEK, KURZUEBUNG_SEK, type RundenKontext,
} from "./uebungsrunde";

const HEUTE = 1_800_000_000_000;
const TAG = 86_400_000;
function saat(n: number): () => number {
  let x = n;
  return () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
}
function stand(deck: Record<string, number>, mehr: Partial<Lernstand> = {}): Lernstand {
  const fehlerDeck = Object.fromEntries(Object.entries(deck).map(([id, tage]) => [id, { streak: 0, due: HEUTE + tage * TAG }]));
  return { ...leererStand(), fehlerDeck, ...mehr };
}
const kontext = (s: Lernstand, n = 1): RundenKontext =>
  ({ stand: s, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: HEUTE, rng: saat(n) });

/* Wie deckpunkt.test.ts: M05-qm-grundbegriffe, kern M05-011/101/112/122, rand M05-003/705/951. */
const KERN = ["M05-011", "M05-101", "M05-112", "M05-122"];

describe("deckNachThema", () => {
  it("fasst nach Modul und Thema zusammen, die meisten faelligen zuerst, keine Karte fehlt", () => {
    const s = stand({ "M05-011": -1, "M05-101": -2, "M01-003": -1, "M05-112": 3 });
    const d = deckStand(s, frageMitId, HEUTE);
    const t = deckNachThema(d);
    expect(t[0]!.faellig.map((e) => e.id)).toEqual(["M05-101", "M05-011"]);
    expect(t[0]!.spaeter.map((e) => e.id)).toEqual(["M05-112"]);
    expect(t.flatMap((x) => x.faellig)).toHaveLength(d.faellig.length);
    expect(t.flatMap((x) => x.spaeter)).toHaveLength(d.spaeter.length);
    for (const x of t) for (const e of [...x.faellig, ...x.spaeter]) expect(`${e.frage!.modul}|${e.frage!.thema}`).toBe(x.key);
  });
  it("leeres Deck: keine Themen", () => {
    expect(deckNachThema(deckStand(leererStand(), frageMitId, HEUTE))).toEqual([]);
  });
});

describe("themenRunde", () => {
  const key = () => `M05|${frageMitId("M05-011")!.thema}`;
  it("stellt Gegenstuecke statt der Karten, jede Frage einmal, nur faellige aus dem Thema", () => {
    const s = stand({ "M05-011": -1, "M05-101": -2, "M05-112": 3, "M01-003": -1 });
    for (let n = 1; n < 30; n++) {
      const r = themenRunde(kontext(s, n), key());
      expect(r.map((k) => k.fuer)).toEqual(["M05-101", "M05-011"]);
      expect(new Set(r.map((k) => k.id)).size).toBe(2);
      for (const k of r) {
        expect(k.id).not.toBe(k.fuer);
        expect(frageMitId(k.id)!.wissenspunkt!.id).toBe("M05-qm-grundbegriffe");
      }
    }
  });
  it("alle faelligen Karten eines Punkts: keine kommt doppelt dran, weder selbst noch ueber ein Gegenstueck", () => {
    const punkte = new Set(FRAGEN.filter((f) => f.wissenspunkt && uebenPasst(leererStand(), f)).map((f) => f.wissenspunkt!.id));
    let karten = 0;
    for (const p of punkte) {
      const ids = nachPunkt(p).slice(0, 4).map((f) => f.id);
      const s = stand(Object.fromEntries(ids.map((id) => [id, -1])));
      for (const t of new Set(ids.map((id) => `${frageMitId(id)!.modul}|${frageMitId(id)!.thema}`))) {
        const r = themenRunde(kontext(s, karten + 1), t);
        karten += r.length;
        const dran = r.flatMap((k) => (k.fuer ? [k.id, k.fuer] : [k.id]));
        expect(new Set(dran).size, `${p}: ${dran.join(" ")}`).toBe(dran.length);
      }
    }
    expect(karten).toBeGreaterThan(200);
  });
  it("ohne freies Gegenstueck wartet die Karte", () => {
    let s = stand({ "M05-011": -1 });
    for (const f of nachPunkt("M05-qm-grundbegriffe")) if (f.id !== "M05-011") s = setzeGekonnt(s, f.id, HEUTE);
    expect(themenRunde(kontext(s), key())).toEqual([]);
  });
  it("fremdes Thema oder fremder Pruefungsteil: leer", () => {
    expect(themenRunde(kontext(stand({ "M05-011": -1 })), "M01|gibt es nicht")).toEqual([]);
    const m8 = FRAGEN.find((f) => f.modul === "M08" && !uebenPasst({ uebenAP: "ap1" }, f))!;
    expect(themenRunde(kontext(stand({ [m8.id]: -1 })), `M08|${m8.thema}`)).toEqual([]);
  });
});

describe("aehnlicheAufgabe", () => {
  it("andere Frage zum selben Punkt, Kern zuerst", () => {
    const f = frageMitId("M05-011")!;
    for (let n = 1; n < 30; n++) expect(KERN.slice(1)).toContain(aehnlicheAufgabe(kontext(leererStand(), n), f));
  });
  it("zuletzt Gezeigtes und Gekonntes faellt weg; bleibt nichts, kommt null", () => {
    const f = frageMitId("M05-011")!;
    const s = setzeGekonnt({ ...leererStand(), lastShown: ["M05-101"] }, "M05-112", HEUTE);
    for (let n = 1; n < 20; n++) expect(aehnlicheAufgabe(kontext(s, n), f)).toBe("M05-122");
    let leer = leererStand();
    for (const x of nachPunkt("M05-qm-grundbegriffe")) leer = setzeGekonnt(leer, x.id, HEUTE);
    expect(aehnlicheAufgabe(kontext(leer), f)).toBeNull();
  });
  it("jede Frage im Pool: das Angebot passt zum Pruefungsteil und ist nie sie selbst", () => {
    const k = kontext(leererStand());
    let mit = 0, gefragt = 0;
    for (const f of FRAGEN) {
      if (!uebenPasst(k.stand, f)) continue;
      gefragt++;
      const id = aehnlicheAufgabe(k, f);
      if (id === null) continue;
      mit++;
      expect(id).not.toBe(f.id);
      expect(uebenPasst(k.stand, frageMitId(id)!)).toBe(true);
      expect(frageMitId(id)!.wissenspunkt!.id).toBe(f.wissenspunkt!.id);
    }
    expect(mit / gefragt).toBeGreaterThan(0.9);
  });
});

describe("baueKurzuebung", () => {
  it("100 Runden: hoechstens fuenf Minuten, mindestens vier, keine Frage doppelt, nur Passendes", () => {
    for (let n = 1; n <= 100; n++) {
      const { karten, sek } = baueKurzuebung(kontext(leererStand(), n));
      expect(sek).toBe(karten.reduce((s, k) => s + metaFuer(frageMitId(k.id)).sek, 0));
      expect(sek).toBeLessThanOrEqual(KURZUEBUNG_SEK);
      expect(sek).toBeGreaterThan(KURZUEBUNG_SEK - 60);
      expect(karten.length).toBeGreaterThanOrEqual(3);
      expect(new Set(karten.map((k) => k.id)).size).toBe(karten.length);
      for (const k of karten) {
        expect(uebenPasst(leererStand(), frageMitId(k.id)!)).toBe(true);
        expect(metaFuer(frageMitId(k.id)).sek).toBeLessThanOrEqual(KURZUEBUNG_HOECHSTENS_SEK);
      }
    }
  });
  it("faellige Fehler kommen als Gegenstueck vor, die Karte selbst nie zusaetzlich", () => {
    const s = stand(Object.fromEntries(FRAGEN.filter((f) => f.modul === "M05" && f.wissenspunkt).slice(0, 12).map((f) => [f.id, -1])));
    let mitDeck = 0;
    for (let n = 1; n <= 40; n++) {
      const { karten } = baueKurzuebung(kontext(s, n));
      if (karten.some((k) => k.fuer)) mitDeck++;
      const ids = karten.map((k) => k.id);
      for (const k of karten) if (k.fuer) expect(ids).not.toContain(k.fuer);
    }
    expect(mitDeck).toBeGreaterThan(30);
  });
  it("dieselbe Deck-Karte kommt je Runde hoechstens einmal dran", () => {
    const faellig = FRAGEN.filter((f) => uebenPasst(leererStand(), f)).filter((_, i) => i % 40 === 0);
    const s = stand(Object.fromEntries(faellig.map((f, i) => [f.id, -1 - i])));
    let zwei = 0;
    for (let n = 1; n <= 400; n++) {
      const { karten } = baueKurzuebung(kontext({ ...s, uebenZaehler: n }, n));
      const dran = karten.flatMap((k) => (k.fuer ? [k.id, k.fuer] : [k.id]));
      expect(new Set(dran).size).toBe(dran.length);
      if (karten.filter((k) => k.fuer).length >= 2) zwei++;
    }
    expect(zwei).toBeGreaterThan(10);
    expect(Object.values(s.fehlerDeck).every((e) => e.due < HEUTE)).toBe(true);
  });
  it("nach dem Gegenstueck kommt die Karte auch dann nicht, wenn fast nichts anderes da ist", () => {
    const s = { ...stand({ "M05-011": -1 }), uebenZaehler: 4 };
    let mitDeck = 0;
    for (let n = 1; n <= 40; n++) {
      const { karten } = baueKurzuebung({ ...kontext(s, n), alle: nachPunkt("M05-qm-grundbegriffe") });
      if (karten[0]?.fuer !== "M05-011") continue;
      mitDeck++;
      expect(karten.map((k) => k.id)).not.toContain("M05-011");
    }
    expect(mitDeck).toBe(40);
  });
  it("die Themenauswahl von Üben gilt nicht, der Stand bleibt unveraendert", () => {
    const s = { ...leererStand(), gebiete: ["B2"] };
    const kopie = JSON.stringify(s);
    const module = new Set<string>();
    for (let n = 1; n <= 20; n++) for (const k of baueKurzuebung(kontext(s, n)).karten) module.add(frageMitId(k.id)!.modul);
    expect(module.size).toBeGreaterThan(3);
    expect(JSON.stringify(s)).toBe(kopie);
  });
  it("leerer Bestand endet mit leerer Runde", () => {
    expect(baueKurzuebung({ ...kontext(leererStand()), alle: [] })).toEqual({ karten: [], sek: 0 });
  });
});
