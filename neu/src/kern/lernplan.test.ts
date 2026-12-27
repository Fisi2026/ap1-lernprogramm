/* LP1: Lernplan und Fortschritt – am echten Pool. */
import { describe, expect, it } from "vitest";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { themenRunde } from "./uebungsrunde";
import { dayKey } from "./lernen";
import { aufgabeVon, baueAP1Pruefung, simErgebnis, themenPunkte } from "./pruefung";
import {
  abdeckung, entwicklung, geschaetztePunkte, phase, planThemen, staerken, tagesvorschlag, tempo, wochen,
  MIN_ABDECKUNG, MIN_SCHAETZUNG, planKarten, type PlanThema,
} from "./lernplan";

const HEUTE = new Date(2026, 11, 23, 12).getTime();   // ein Mittwoch
const tagPlus = (n: number) => dayKey(new Date(2026, 11, 23 + n));
function saat(s: number): () => number {
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
type Antworten = Record<string, Array<0 | 1>>;
/** Ein Stand, in dem je Thema genau diese Antworten gegeben wurden. */
function geuebt(a: Antworten, mehr: Partial<Lernstand> = {}): Lernstand {
  const s = leererStand();
  for (const [k, v] of Object.entries(a)) {
    if (!v.length) continue;
    s.themaVerlauf[k] = v.slice(-10);
    s.statistik["T:" + k.replaceAll("|", ":")] = { richtig: v.filter(Boolean).length, gesamt: v.length };
  }
  return { ...s, ...mehr };
}
const KEYS = () => [...themenPunkte(FRAGEN).keys()];
const alle = (v: Array<0 | 1>): Antworten => Object.fromEntries(KEYS().map((k) => [k, v]));
const themen = (s: Lernstand) => planThemen(s, FRAGEN);

describe("themenPunkte", () => {
  it("zusammen 100 Punkte, kein M08 und M09, nur Themen, die die Simulation zieht", () => {
    const p = themenPunkte(FRAGEN);
    expect([...p.values()].reduce((a, b) => a + b, 0)).toBeCloseTo(100, 6);
    expect([...p.keys()].filter((k) => /^M0[89]/.test(k))).toEqual([]);
    expect(p.size).toBeGreaterThan(50);
  });
  it("trifft im Mittel, was die Simulation wirklich zieht", () => {
    const p = themenPunkte(FRAGEN), ist = new Map<string, number>(), rng = saat(5), N = 200;
    for (let i = 0; i < N; i++) {
      const { fragen } = baueAP1Pruefung({ pool: FRAGEN, rng });
      const je = [0, 0, 0, 0];
      for (const f of fragen) je[aufgabeVon(f)]!++;
      for (const f of fragen) {
        const k = f.modul + "|" + f.thema, a = aufgabeVon(f);
        ist.set(k, (ist.get(k) ?? 0) + [25, 25, 26, 24][a]! / je[a]! / N);
      }
    }
    let falsch = 0;
    for (const [k, w] of p) falsch += Math.abs(w - (ist.get(k) ?? 0)) / 2;
    expect(falsch).toBeLessThan(6);
  });
});

describe("staerken", () => {
  it("trennt stark, schwach und duenn; unter drei Antworten kein Urteil", () => {
    const [a, b, c, d] = KEYS() as [string, string, string, string];
    const s = staerken(themen(geuebt({ [a]: [1, 1, 1, 1], [b]: [0, 0, 1], [c]: [1, 1], [d]: [1, 1, 0] })));
    expect(s.stark.map((t) => t.key)).toEqual([a]);
    expect(s.schwach.map((t) => t.key)).toEqual([b]);
    expect(s.duenn.map((t) => t.key)).toContain(c);
    expect(s.duenn.map((t) => t.key)).not.toContain(d);
    expect(s.duenn).toHaveLength(KEYS().length - 3);
  });
  it("leerer Stand: alles duenn, das wichtigste Thema zuerst", () => {
    const s = staerken(themen(leererStand()));
    expect([s.stark, s.schwach]).toEqual([[], []]);
    expect(s.duenn[0]!.punkte).toBe(Math.max(...s.duenn.map((t) => t.punkte)));
  });
});

describe("tempo und phase", () => {
  it("Phasen an den Grenzen", () => {
    expect([null, -1, 0, 1, 14, 15].map(phase)).toEqual(["ohne-termin", "vorbei", "pruefungstag", "endspurt", "endspurt", "aufbau"]);
  });
  const KEINE = { faellig: 0, imDeck: 0 };
  it("offene Antworten auf die Lerntage, Karten einmal in der Woche", () => {
    const [a] = KEYS() as [string];
    const s = geuebt({ [a]: [1, 1] }, { pruefungsdatum: tagPlus(54), tagesziel: 8 });
    const offen = (KEYS().length - 1) * 3 + 1, neu = Math.ceil(offen / 40);
    expect(tempo(s, themen(s), { faellig: 0, imDeck: 8 }, HEUTE)).toEqual({
      themenOffen: KEYS().length, antwortenOffen: offen, lerntage: 40, neuProTag: neu, proTag: neu + 2, reicht: true,
    });
    expect(neu + 2).toBe(8);
    expect(tempo({ ...s, tagesziel: 7 }, themen(s), { faellig: 0, imDeck: 8 }, HEUTE)!.reicht).toBe(false);
  });
  it("springt am Endspurt nicht", () => {
    const n = [3, 13, 14, 15, 16, 28, 29, 40].map((t) => tempo({ ...leererStand(), pruefungsdatum: tagPlus(t) }, themen(leererStand()), KEINE, HEUTE)!.lerntage);
    expect(n).toEqual([3, 13, 14, 14, 14, 14, 15, 26]);
  });
  it("kein Tempo ohne Termin, am Pruefungstag und danach", () => {
    for (const d of ["", tagPlus(0), tagPlus(-3)]) {
      const s = { ...leererStand(), pruefungsdatum: d };
      expect(tempo(s, themen(s), KEINE, HEUTE)).toBeNull();
    }
  });
  it("planKarten zaehlt nur, was Üben ziehen kann", () => {
    const s = leererStand();
    const ids = FRAGEN.filter((f) => f.modul === "M01" && f.wichtigkeit!.ap1 > 0).slice(0, 3).map((f) => f.id) as [string, string, string];
    s.fehlerDeck = { [ids[0]]: { streak: 0, due: 0 }, [ids[1]]: { streak: 0, due: HEUTE + 9e8 }, [ids[2]]: { streak: 0, due: 0 }, "M01-GIBTSNICHT": { streak: 0, due: 0 } };
    s.gekonnt = { [ids[2]]: 1 };
    expect(planKarten(s, frageMitId, HEUTE, nachPunkt)).toEqual({ faellig: 1, imDeck: 2 });
  });
  it("A2: eine Karte, die gerade warten muss, verspricht keinen Schritt „wiederholen“ – die Runde dazu waere leer", () => {
    const s = leererStand();
    s.fehlerDeck = { "M05-105": { streak: 0, due: 0 } };
    expect(planKarten(s, frageMitId, HEUTE, nachPunkt)).toEqual({ faellig: 1, imDeck: 1 });
    s.lastShown = ["M05-121", "M05-312"];   // alle Gegenstuecke eben gezeigt
    expect(themenRunde({ stand: s, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: HEUTE }, null, 1)).toEqual([]);
    expect(planKarten(s, frageMitId, HEUTE, nachPunkt)).toEqual({ faellig: 0, imDeck: 1 });
  });
});

describe("tagesvorschlag", () => {
  const plan = (s: Lernstand, faellig = 0, imDeck = faellig) => tagesvorschlag(s, themen(s), { faellig, imDeck }, HEUTE);
  const zahl = (p: ReturnType<typeof plan>) => p.schritte.reduce((n, x) => n + (x.art === "simulation" ? 0 : x.n), 0);
  const thema = (p: ReturnType<typeof plan>) => p.schritte.filter((x) => x.art === "thema");
  const karten = (p: ReturnType<typeof plan>) => p.schritte.reduce((n, x) => n + (x.art === "wiederholen" ? x.n : 0), 0);

  it("fuellt genau den Rest des Tagesziels, Karten hoechstens zur Haelfte", () => {
    for (const heute of [0, 3, 13, 19, 20, 50]) for (const faellig of [0, 2, 40]) {
      const p = plan({ ...leererStand(), dailyCounts: { [tagPlus(0)]: heute } }, faellig);
      expect(p.rest).toBe(Math.max(0, 20 - heute));
      expect(zahl(p)).toBe(p.rest);
      expect(karten(p)).toBeLessThanOrEqual(Math.min(faellig, Math.ceil(p.rest / 2)));
      if (faellig && p.rest) expect(karten(p)).toBeGreaterThan(0);
    }
  });
  it("Karten lassen den offenen Themen ihren Tagesanteil", () => {
    const s = { ...leererStand(), pruefungsdatum: tagPlus(30) };
    expect(tempo(s, themen(s), { faellig: 30, imDeck: 30 }, HEUTE)!.neuProTag).toBe(13);
    expect(karten(plan(s, 30))).toBe(7);
    expect(thema(plan(s, 30)).reduce((n, x) => n + x.n, 0)).toBe(13);
  });
  it("wer dem Vorschlag folgt, hat zum Termin kein offenes Thema mehr", () => {
    let s: Lernstand = { ...leererStand(), pruefungsdatum: tagPlus(30) };
    expect(tempo(s, themen(s), { faellig: 30, imDeck: 30 }, HEUTE)!.reicht).toBe(true);
    for (let tag = 0; tag < 30; tag++) {
      const jetzt = new Date(2026, 11, 23 + tag, 12).getTime();
      const p = tagesvorschlag(s, themen(s), { faellig: 30, imDeck: 30 }, jetzt);
      const a: Antworten = Object.fromEntries(Object.entries(s.themaVerlauf));
      for (const x of Object.keys(s.statistik)) { const k = x.slice(2).replace(":", "|"); a[k] ??= Array.from({ length: s.statistik[x]!.gesamt }, () => 1 as const); }
      for (const x of thema(p)) a[x.thema.key] = [...(a[x.thema.key] ?? []), ...Array.from({ length: x.n }, () => 1 as const)];
      s = geuebt(a, { pruefungsdatum: s.pruefungsdatum });
    }
    expect(staerken(themen(s)).duenn).toEqual([]);
  });
  it("erst offene Themen mit dem, was bis drei Antworten fehlt; die wichtigsten zuerst", () => {
    const t = themen(leererStand()).toSorted((x, y) => y.punkte - x.punkte);
    const s = geuebt({ [t[0]!.key]: [1] }, { pruefungsdatum: "" });
    const th = thema(plan(s));
    expect(th.map((x) => x.n)).toEqual([3, 3]);
    expect(th[0]!.thema.punkte).toBe(t[1]!.punkte);
    expect(th.every((x) => x.grund === "duenn")).toBe(true);
  });
  it("unter den schwachen das Thema mit den meisten offenen Punkten, nicht das mit der schlechtesten Quote", () => {
    const t = themen(leererStand()).toSorted((x, y) => x.punkte - y.punkte);
    const klein = t[0]!.key, gross = t.at(-1)!.key;
    const s = geuebt({ ...alle([1, 1, 1, 1]), [klein]: [0, 0, 0, 0], [gross]: [1, 0, 0, 1] });
    expect(t.at(-1)!.punkte / 2).toBeGreaterThan(t[0]!.punkte);
    expect(thema(plan(s)).map((x) => [x.thema.key, x.grund, x.n])).toEqual([[gross, "schwach", 5], [klein, "schwach", 5]]);
  });
  it("ein Thema, das ganz auf „Kann ich schon“ steht, wird nicht geplant", () => {
    const erstes = thema(plan(leererStand()))[0]!.thema.key;
    const s = leererStand();
    for (const f of FRAGEN) if (f.modul + "|" + f.thema === erstes) s.gekonnt[f.id] = 1;
    expect(thema(plan(s)).map((x) => x.thema.key)).not.toContain(erstes);
    expect(tempo(s, themen(s), { faellig: 0, imDeck: 0 }, HEUTE)!.themenOffen).toBe(KEYS().length - 1);
  });
  it("Simulation: erst mit Stoff, dann nach Abstand, nicht am Tag vor der Pruefung", () => {
    const sim = (s: Lernstand) => plan(s).schritte.some((x) => x.art === "simulation");
    const mit = (tage: number, datum?: string) => geuebt(alle([1, 1, 0]), {
      pruefungsdatum: tagPlus(tage), simHistorie: datum ? [{ prozent: 60, datum }] : [],
    });
    expect(sim(leererStand())).toBe(false);
    expect(sim(mit(60))).toBe(true);
    expect(sim(mit(60, tagPlus(-13)))).toBe(false);
    expect(sim(mit(60, tagPlus(-14)))).toBe(true);
    expect(sim(mit(10, tagPlus(-3)))).toBe(false);
    expect(sim(mit(10, tagPlus(-4)))).toBe(true);
    expect(sim(mit(1))).toBe(false);
  });
  it("Pruefungstag und danach: keine Schritte; ohne Termin geht es normal weiter", () => {
    expect(plan({ ...leererStand(), pruefungsdatum: tagPlus(0) }).schritte).toEqual([]);
    expect(plan({ ...leererStand(), pruefungsdatum: tagPlus(-1) }).schritte).toEqual([]);
    expect(zahl(plan({ ...leererStand(), pruefungsdatum: "" }))).toBe(20);
  });
});

describe("Verlauf", () => {
  it("Wochen beginnen am Montag, die laufende steht zuletzt", () => {
    const w = wochen({ [tagPlus(0)]: 5, [tagPlus(-2)]: 3, [tagPlus(-3)]: 7 }, HEUTE, 2);
    expect(w).toEqual([{ ab: tagPlus(-9), antworten: 7, tage: 1 }, { ab: tagPlus(-2), antworten: 8, tage: 2 }]);
  });
  it("sonntags gehoert der Tag noch zur alten Woche", () => {
    expect(wochen({}, new Date(2026, 11, 27, 12).getTime(), 1)[0]!.ab).toBe("2026-12-21");
  });
  it("Entwicklung erst ab fuenf Themen mit zehn Antworten", () => {
    const v: Array<0 | 1> = [0, 0, 1, 0, 0, 1, 1, 1, 0, 1];
    const n = (z: number) => { const s = geuebt(Object.fromEntries(KEYS().slice(0, z).map((k) => [k, v]))); return entwicklung(s, themen(s)); };
    expect(n(4)).toBeNull();
    expect(n(5)).toEqual({ frueher: 20, zuletzt: 80, themen: 5, deutlich: true });
    const knapp: Array<0 | 1> = [0, 0, 1, 0, 1, 0, 1, 1, 0, 1];
    const s = geuebt(Object.fromEntries(KEYS().slice(0, 5).map((k) => [k, knapp])));
    expect(entwicklung(s, themen(s))).toEqual({ frueher: 40, zuletzt: 60, themen: 5, deutlich: false });
  });
});

describe("geschaetztePunkte", () => {
  const rechne = (s: Lernstand) => geschaetztePunkte(s, themen(s), HEUTE);
  const spanne = (s: Lernstand) => { const r = rechne(s); if (r.art !== "punkte") throw new Error("keine Schaetzung"); return r; };

  it("ohne genug Antworten oder Stoff keine Zahl, sondern der Grund", () => {
    expect(rechne(leererStand())).toEqual({ art: "zu-wenig", antwortenFehlen: MIN_SCHAETZUNG, abdeckung: 0 });
    const [a] = KEYS() as [string];
    const r = rechne(geuebt({ [a]: Array.from({ length: 200 }, () => 1 as const) }));
    expect(r).toMatchObject({ art: "zu-wenig", antwortenFehlen: 0 });
  });
  it("mehr Richtiges gibt mehr Punkte, die Spanne bleibt in 0 bis 100", () => {
    const m = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1]].map((v) => spanne(geuebt(alle(v as Array<0 | 1>))));
    for (let i = 1; i < m.length; i++) expect(m[i]!.mitte).toBeGreaterThan(m[i - 1]!.mitte);
    for (const x of m) { expect(x.von).toBeGreaterThanOrEqual(0); expect(x.bis).toBeLessThanOrEqual(100); expect(x.von).toBeLessThanOrEqual(x.mitte); expect(x.bis).toBeGreaterThanOrEqual(x.mitte); }
  });
  it("Simulationen ziehen die Mitte zu sich und machen die Spanne schmaler; alte und unlesbare zaehlen nicht", () => {
    const s = geuebt(alle([1, 1, 1, 0]));
    const ohne = spanne(s);
    const mit = spanne({ ...s, simHistorie: [{ prozent: 40, datum: tagPlus(-1) }, { prozent: 44, datum: tagPlus(-9) }] });
    expect(mit.simulationen).toBe(2);
    expect(mit.mitte).toBeLessThan(ohne.mitte - 10);
    expect(mit.bis - mit.von).toBeLessThan(ohne.bis - ohne.von);
    expect(rechne({ ...s, simHistorie: [{ prozent: 0, datum: tagPlus(-31) }, { prozent: 0 }, { prozent: 0, datum: "?" }, { prozent: 0, datum: tagPlus(2) }] })).toEqual(ohne);
  });

  /* Unabhaengig in Python nachgerechnet an zwei Themen zu je 50 Punkten (funde/LP1.md). */
  const zwei = (a: number, qa: number, b: number, qb: number | null): PlanThema[] => [
    { key: "a", modul: "", thema: "", punkte: 50, antworten: a, quote: qa, ziehbar: true },
    { key: "b", modul: "", thema: "", punkte: 50, antworten: b, quote: qb, ziehbar: true },
  ];
  const mitSims = (...p: Array<[number, number]>) => ({ ...leererStand(), simHistorie: p.map(([prozent, vor]) => ({ prozent, datum: tagPlus(-vor) })) });
  it("feste Werte ohne Simulation", () => {
    expect(geschaetztePunkte(leererStand(), zwei(100, 80, 100, 40), HEUTE)).toEqual({ art: "punkte", mitte: 60, von: 40, bis: 80, simulationen: 0, abdeckung: 1 });
    expect(geschaetztePunkte(leererStand(), zwei(100, 80, 0, null), HEUTE)).toEqual({ art: "punkte", mitte: 60, von: 37, bis: 83, simulationen: 0, abdeckung: 0.5 });
    expect(geschaetztePunkte(leererStand(), zwei(97, 80, 3, 0), HEUTE)).toMatchObject({ mitte: 45, von: 24, bis: 65 });
  });
  it("feste Werte mit Simulationen: nur die letzten drei, bis 30 Tage alt, keine mit 0 %", () => {
    const g = (...p: Array<[number, number]>) => geschaetztePunkte(mitSims(...p), zwei(100, 80, 100, 40), HEUTE);
    expect(g([30, 30])).toMatchObject({ mitte: 38, von: 23, bis: 53, simulationen: 1 });
    expect(g([90, 4], [30, 3], [30, 2], [30, 1])).toMatchObject({ mitte: 33, von: 20, bis: 46, simulationen: 3 });
    expect(g([30, 31])).toMatchObject({ mitte: 60, simulationen: 0 });
    expect(g([0, 1])).toMatchObject({ mitte: 60, simulationen: 0 });
    expect(g([1, 1])).toMatchObject({ mitte: 14 });
  });
  it("Schwelle: 99 Antworten zu wenig, 100 genug", () => {
    expect(geschaetztePunkte(leererStand(), zwei(96, 80, 3, 40), HEUTE)).toEqual({ art: "zu-wenig", antwortenFehlen: 1, abdeckung: 1 });
    expect(geschaetztePunkte(leererStand(), zwei(97, 80, 3, 40), HEUTE).art).toBe("punkte");
  });
  it("ein schiefer Zaehler (mehr richtig als gestellt) gibt keine Zahl ueber 100", () => {
    const s = geuebt(alle([1, 1, 1]));
    s.themaVerlauf = {};
    for (const e of Object.values(s.statistik)) e.richtig = 900;
    expect(spanne(s)).toMatchObject({ mitte: 100, bis: 100 });
    expect(spanne(s).von).toBeGreaterThan(80);
  });

  /* Der Beweis fuer die Breite: gedachte Lerner mit bekanntem Koennen je Thema schreiben eine echte Simulation der App. */
  const normal = (rng: () => number) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
  function lerner(rng: () => number, keys: readonly string[]): { koennen: Record<string, number>; a: Antworten } {
    const grund = 0.35 + 0.5 * rng(), koennen: Record<string, number> = {}, a: Antworten = {};
    for (const k of keys) {
      const nie = rng() < 0.2;
      const p = Math.max(0.02, Math.min(0.98, (nie ? grund / 2 : grund) + 0.2 * normal(rng)));
      koennen[k] = p;
      a[k] = nie ? [] : Array.from({ length: 1 + Math.floor(rng() * 12) }, () => (rng() < p ? 1 : 0));
    }
    return { koennen, a };
  }
  it("hoechstens 1 % der gedachten Lerner bekommen keine Zahl", () => {
    /* K4: eigener Test mit 6.000 Lernern. Ueber 20.000 gemessen bleiben 0,7 % ohne Zahl; bei 1.500 Lernern riss die Grenze von 1 % darum in 3 von 12
       Saaten durch Zufall. Die Grenze ist unveraendert. */
    const N = 6000, rng = saat(2026), keys = KEYS();
    let ohne = 0;
    for (let i = 0; i < N; i++) if (rechne(geuebt(lerner(rng, keys).a)).art !== "punkte") ohne++;
    if (process.env.LP1_ZEIGE) console.log({ ohne: ohne / N });
    expect(ohne).toBeGreaterThan(0);
    expect(ohne / N).toBeLessThanOrEqual(0.01);
  });
  it("die Spanne enthaelt das Ergebnis in mindestens 8 von 10 Faellen, ohne einseitig danebenzuliegen", () => {
    let drin = 0, abweichung = 0, breite = 0, ohne = 0;
    const N = 1500, rng = saat(2026), keys = KEYS();
    for (let i = 0; i < N; i++) {
      const { koennen, a } = lerner(rng, keys);
      const uebertragung = 0.08 * normal(rng);
      /* Wer zu wenig geuebt hat, bekommt zu Recht keine Zahl (Test oben). Er zaehlt extra, sein Platz wird neu besetzt: Es bleiben N Lerner. */
      const s = geuebt(a), r = rechne(s);
      if (r.art !== "punkte") {
        expect(abdeckung(themen(s))).toBeLessThan(MIN_ABDECKUNG);
        ohne++; i--;
        expect(ohne).toBeLessThan(N / 10);   // nur gegen eine Endlosschleife, die Grenze von 1 % prueft der Test oben
        continue;
      }
      const { fragen } = baueAP1Pruefung({ pool: FRAGEN, rng });
      const e = simErgebnis(fragen, fragen.map((f) => (rng() < koennen[f.modul + "|" + f.thema]! + uebertragung ? 1 : 0))).prozent;
      if (e >= r.von && e <= r.bis) drin++;
      abweichung += (r.mitte - e) / N;
      breite += (r.bis - r.von) / N;
    }
    if (process.env.LP1_ZEIGE) console.log({ drin: drin / N, abweichung, breite, ohne });
    expect(drin / N).toBeGreaterThanOrEqual(0.8);
    expect(Math.abs(abweichung)).toBeLessThan(3);
    expect(breite).toBeLessThan(40);
  });
});

describe("abdeckung", () => {
  it("zaehlt nach Punkten, nur Themen mit drei Antworten", () => {
    const t = (punkte: number, antworten: number): PlanThema => ({ key: "", modul: "", thema: "", punkte, antworten, quote: 50, ziehbar: true });
    expect(abdeckung([t(3, 3), t(1, 2)])).toBe(0.75);
    expect(abdeckung([])).toBe(0);
  });
});
