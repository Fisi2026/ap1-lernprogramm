/* ============================================================================
   N34 T3 (E50, E53, 26.09.2026): GLEICHHEITSBEWEIS FUER `lernen.ts` UND `zufall.ts`
   Gegen `L` aus `referenz/logik.js` (eingefroren).
   ⛔ Zufall wird GESEEDET: beide Seiten bekommen je Fall einen frischen, gleichen Generator –
      gleiche Ziehung heisst gleiche Zahlenfolge verbraucht, nicht nur gleiches Ergebnis.
   ⛔ Zustandsfunktionen (adaptivBuchen, fdOn*) laufen als lange Zufallsfolge auf zwei getrennten
      Kopien; nach JEDEM Schritt muessen Rueckgabe UND mutierter Zustand gleich sein.
   ⛔ Exportmenge fest (LEHREN B151); Node laedt beide Dateien nativ (E49).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { altQuelle } from "../testhilfe/altquelle";
import { FRAGEN } from "@/daten/laden";
import * as lernen from "./lernen.ts";
import * as zufall from "./zufall.ts";
import { GEBIETE } from "./tabellen/gebiete.ts";
import { CONFIG } from "./tabellen/konfig.ts";

const hier = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(hier, "../../..");
const req = createRequire(import.meta.url);
type Fn = (...a: unknown[]) => unknown;
type Lx = Record<string, Fn>;
const QUELLEN: Array<[string, Lx]> = [
  ["referenz/logik.js", req(altQuelle(WURZEL, "logik.js")) as Lx],
];
const LERNEN = ["deckPick", "gebietFuer", "gebietName", "gewichteFrage", "ampelFuer", "themaKeyTeile", "statProGebiet",
  "bereitschaft", "themaKey", "themaStufe", "blockFuerStufe", "adaptivBuchen", "fdOnWrong", "fdOnCorrect", "fdDue", "dayKey"];
const ZUFALL = ["shuffle", "pick", "pickGewichtet"];

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const klon = <T,>(x: T): T => (x === undefined ? x : JSON.parse(JSON.stringify(x)) as T);
const K = lernen as unknown as Record<string, Fn>;
const Z = zufall as unknown as Record<string, Fn>;
const IDS = FRAGEN.map((f) => f.id);
/* E60 „je Fall“ (K2, 14.10.2026, BUILD_LOG 183): drei AP2-Themen der Klausurvorbereitung sind NEU in THEMA_GEBIET/
   THEMA_RELEVANZ (tabellen.gleichheit.test.ts, NEU_K2) – die alte App kennt sie nicht (Gebiet undefined, Gewicht Standard).
   Ihre Fragen werden darum nicht mit der alten App verglichen, sondern auf die neue Regel geprueft (Gebiet B2). */
const K2_THEMEN = new Set(["M06:RAID-Systeme", "M06:IDS/IPS", "M03:Netzwerktopologien", "M04:Netzwerktopologien", "M04:SQL & Normalformen"]);
const istK2 = (f: { modul?: unknown; thema?: unknown }) => K2_THEMEN.has(String(f.modul) + ":" + String(f.thema));
/* Runde 426 (Nutzer-Entscheid 17.12.2026 „nach aktuellem Katalog“): M04|Subnetting ist A3 (AP1); die eingefrorene alte App
   fuehrt es als B2. I13 (Nutzer-Entscheid 26.12.2026): ebenso das ER-Modell, alt B1. Ihre Fragen werden wie K2 nicht mit der alten App verglichen, sondern auf die neue Regel geprueft. */
const istK426 = (f: { modul?: unknown; thema?: unknown }) => ["M04:Subnetting", "M04:ER-Modell & Datenbanken"].includes(String(f.modul) + ":" + String(f.thema));
const THEMEN = [...new Set(FRAGEN.filter((f) => !istK2(f) && !istK426(f)).map((f) => f.modul + ":" + f.thema))];

it("die Exportmenge ist genau die gepruefte Liste", () => {
  /* S4 (25.12.2026): `themaZaehler` ist neu, die alte App kennt es nicht; geprueft in `s4.zaehlung.test.ts`. */
  expect(Object.keys(lernen).sort()).toEqual([...LERNEN, "themaZaehler"].sort());
  expect(Object.keys(zufall).sort()).toEqual([...ZUFALL].sort());
  expect(IDS.length).toBeGreaterThan(1000);
});

describe.each(QUELLEN)("gleich %s", (_name, L) => {
  it("jede Funktion hat ihr Gegenstueck in L", () => {
    for (const n of [...LERNEN, ...ZUFALL]) expect(typeof L[n], n).toBe("function");
  });

  it("Zufall: shuffle, pick, pickGewichtet – gleiche Ziehung bei gleichem Samen", () => {
    for (let s = 1; s <= 300; s++) {
      const arr = IDS.slice(s, s + (s % 40));
      expect(Z.shuffle!(arr, seed(s)), "shuffle " + s).toEqual(L.shuffle!(arr, seed(s)));
      expect(Z.pick!(arr, seed(s)), "pick " + s).toEqual(L.pick!(arr, seed(s)));
      const gw = (id: string) => (s % 7 === 0 ? 0 : (id.charCodeAt(id.length - 1) % 5) - 1);
      expect(Z.pickGewichtet!(arr, gw, seed(s)), "pickGewichtet " + s).toEqual(L.pickGewichtet!(arr, gw, seed(s)));
    }
    expect(Z.pickGewichtet!(null, () => 1)).toBe(L.pickGewichtet!(null, () => 1));
    /* Randfall der Grenze `z < 0`: Zufall genau 0 und ein Gewicht 0 vorn – die Karte mit Gewicht 0 darf NICHT kommen */
    for (const gw of [[0, 1, 1], [0, 0, 2], [1, 0, 0], [2, 3, 0]]) {
      const ids = ["a", "b", "c"], f = (id: string) => gw[ids.indexOf(id)];
      for (const z of [0, 0.3333333333333333, 0.5, 0.999999]) expect(Z.pickGewichtet!(ids, f, () => z), String(gw) + " " + z).toBe(L.pickGewichtet!(ids, f, () => z));
    }
  });

  /* A130 Teil F (09.12.2026, R5 Umlauf) – BEWUSST NACHGEZOGEN: deckPick ist nicht mehr ueberall gleich logik.js.
     Erlaubt sind genau drei Abweichungen (Begruendung im Kopf von `deckPick` und `PLAN_BEWERTUNG.md` R5):
       A  ZI V2 – mit Gewicht darf eine Frage UEBER dem Mittelgewicht nach Ablauf ihrer Sperre in der Runde wiederkommen;
       B  ZI V6 – nach dem Neumischen sperrt die Frist hoechstens Kandidaten − 1 (logik.js: volle Frist, dann alles frei);
       C  ZI V6 – die zuletzt gezeigte Frage kommt nie direkt wieder, solange es eine zweite gibt.
     Jeder andere Unterschied ist ein Fehler. Ohne Gewicht, ohne Neumischen und ohne C bleibt es Zug fuer Zug gleich. */
  /* Unabhaengig nachgerechnet nach dem Kopf von `deckPick` (ZI V2): gesehen, r = w / Mittel > 1, Abstand in `last`
     groesser als min(n − 1, max(1, round(umlaufFenster / r))); fehlt sie in `last` und ist `last` kuerzer als die
     Sperre, ist der Abstand nicht messbar -> gesperrt. */
  function wiederkehrSatz(kand: string[], seen: Record<string, boolean>, last: string[], gw: (id: string) => unknown): Set<string> {
    const n = kand.length;
    const w = kand.map((id) => Math.max(0, Number(gw(id)) || 0));
    const mittel = w.reduce((x, y) => x + y, 0) / n;
    const satz = new Set<string>();
    if (!(mittel > 0)) return satz;
    kand.forEach((id, i) => {
      const r = (w[i] ?? 0) / mittel;
      if (!seen[id] || r <= 1) return;
      const sperre = Math.min(n - 1, Math.max(1, Math.round(CONFIG.umlaufFenster / r)));
      const pos = last.lastIndexOf(id);
      const ab = pos >= 0 ? last.length - pos : (last.length < sperre ? 0 : Infinity);
      if (ab > sperre) satz.add(id);
    });
    return satz;
  }

  it("deckPick: gleich logik.js bis auf die Abweichungen A/B/C – ueber 1200 gewuerfelte Lagen", () => {
    const zaehl = { gleich: 0, A: 0, B: 0, C: 0 };
    for (let s = 1; s <= 1200; s++) {
      const r = seed(s * 7);
      const n = Math.floor(r() * 30);
      const kand = IDS.slice(s % 900, s % 900 + n);
      const seen: Record<string, boolean> = {};
      kand.forEach((id) => { if (r() < (s % 3 === 0 ? 1 : 0.6)) seen[id] = true; });
      /* ab s > 600 ein langer Verlauf (bis 50 wie `lastShown`), damit Abweichung A ueberhaupt eintreten kann */
      const last = s <= 600 ? kand.filter(() => r() < 0.4) : Array.from({ length: 20 + Math.floor(r() * 31) }, () => (r() < 0.5 && n ? kand[Math.floor(r() * n)]! : IDS[1000 + Math.floor(r() * 400)]!));
      const frist = [null, undefined, 0, 1, 3, 10, 50][s % 7];
      const gw = s % 2 ? (id: string) => lernen.gewichteFrage(FRAGEN.find((f) => f.id === id) ?? {}, { relevanzAn: true, letzteThemen: s % 4 === 1 ? [FRAGEN.find((f) => f.id === id)?.thema] : [] }) : undefined;
      const a = K.deckPick!(kand, klon(seen), last, frist, seed(s), gw) as { id: string; deckReset: boolean; seen: unknown };
      const b = L.deckPick!(kand, klon(seen), last, frist, seed(s), gw) as { id: string; deckReset: boolean; seen: unknown };
      const letzte = last[last.length - 1];
      const nurLetzte = n >= 2 && kand.filter((id) => !seen[id]).join() === letzte;
      /* C: ist die einzige ungesehene die zuletzt gezeigte, mischt deckPick neu (logik.js zeigte sie direkt wieder) */
      expect(a.deckReset, "Reset " + s).toBe(b.deckReset || nurLetzte);
      if (!nurLetzte) expect(a.seen, "seen " + s).toEqual(b.seen);
      if (n >= 2) expect(a.id, "C: nie direkt wieder " + s).not.toBe(letzte);
      if (a.id === b.id) { zaehl.gleich++; continue; }
      const f = frist ?? 10;
      if (b.id === letzte && n >= 2) zaehl.C++;
      /* B: nach dem Neumischen nur, was die gekappte Frist (min(f, n − 1)) frei laesst */
      else if (a.deckReset && f > n - 1 && !last.slice(-Math.min(f, n - 1)).includes(a.id)) zaehl.B++;
      /* A: eine ungesehene (die Wiederkehr-Kandidaten verschieben den Zufall) oder eine aus dem nachgerechneten
         Wiederkehr-Satz (gesehen, r > 1, Abstand > eigene Sperre) */
      else if (gw && !a.deckReset && (!seen[a.id] || wiederkehrSatz(kand, seen, last, gw).has(a.id))) zaehl.A++;
      else expect.fail("unerlaubte Abweichung " + s + ": " + a.id + " statt " + b.id);
    }
    /* Die Abweichungen muessen in der Probe vorkommen, sonst prueft der Test sie nicht (Zahlen gemessen 09.12.2026). */
    expect(zaehl.A, JSON.stringify(zaehl)).toBeGreaterThan(0);
    expect(zaehl.B + zaehl.C, JSON.stringify(zaehl)).toBeGreaterThan(0);
    expect(zaehl.gleich, JSON.stringify(zaehl)).toBeGreaterThan(900);
    expect(K.deckPick!([], null, null)).toEqual(L.deckPick!([], null, null));
  });

  it("Gebiet, Name, Gewicht: gleich fuer JEDE Frage des Pools", () => {
    const ctxe = [undefined, {}, { relevanzAn: true }, { relevanzAn: true, adaptivAktiv: true, themaStat: () => ({ richtig: 3, gesamt: 40 }) },
      { adaptivAktiv: true, themaStat: () => null }, { letzteThemen: FRAGEN.slice(0, 50).map((f) => f.thema) }];
    const k2 = FRAGEN.filter(istK2);
    expect(k2.length).toBeGreaterThanOrEqual(48);
    for (const f of k2) { expect(K.gebietFuer!(f), f.id).toBe(f.thema === "SQL & Normalformen" ? "B1" : "B2"); expect(L.gebietFuer!(f), f.id).toBeUndefined(); }
    const k426 = FRAGEN.filter(istK426);
    expect(k426.length).toBeGreaterThan(0);
    for (const f of k426) { expect(K.gebietFuer!(f), f.id).toBe("A3"); expect(L.gebietFuer!(f), f.id).toBe(f.thema === "Subnetting" ? "B2" : "B1"); }
    for (const f of FRAGEN.filter((x) => !istK2(x) && !istK426(x))) {
      expect(K.gebietFuer!(f), f.id).toBe(L.gebietFuer!(f));
      /* A27 (E084, E60): bewertete Fragen wiegen mit max(ap1, ap2) statt THEMA_RELEVANZ – nur wo relevanzAn;
         z. B. M05-104: alt 1 (THEMA_RELEVANZ „Audit & Prüfverfahren“), neu max(1, 2) = 2. Ohne Relevanz bleibt alles gleich. */
      for (const c of ctxe) {
        if (f.wichtigkeit && c && "relevanzAn" in c) continue;
        expect(K.gewichteFrage!(f, c), f.id).toBe(L.gewichteFrage!(f, c));
      }
      if (f.wichtigkeit) expect(K.gewichteFrage!(f, { relevanzAn: true }), f.id).toBe(Math.max(f.wichtigkeit.ap1, f.wichtigkeit.ap2));
    }
    for (const c of [...GEBIETE.map((g) => g[0]), "XX", ""]) expect(K.gebietName!(c)).toBe(L.gebietName!(c));
    expect(K.gebietFuer!(null)).toBe(L.gebietFuer!(null));
    expect(K.gebietFuer!({ modul: "M09", thema: "x" })).toBe(L.gebietFuer!({ modul: "M09", thema: "x" }));
  });

  it("Statistik: ampelFuer, themaKeyTeile, statProGebiet, bereitschaft", () => {
    for (const v of [null, undefined, -1, 0, 59, 60, 61, 80, 81, 100, NaN]) expect(K.ampelFuer!(v), String(v)).toBe(L.ampelFuer!(v));
    for (const k of ["T:M01:Thema", "T:M03:a:b:c", "x", "", "T:"]) expect(K.themaKeyTeile!(k)).toEqual(L.themaKeyTeile!(k));
    const ALT_RELEVANZ = (L as unknown as { THEMA_RELEVANZ: Record<string, number> }).THEMA_RELEVANZ;
    const N6_THEMEN = ["M01:KI im Störungsmanagement", "M04:UML & Schreibtischtest"];
    expect(N6_THEMEN.every((t) => THEMEN.includes(t))).toBe(true);
    for (let s = 1; s <= 200; s++) {
      const r = seed(s);
      const stat: Record<string, unknown> = {};
      for (const t of THEMEN) if (r() < 0.3) { const g = Math.floor(r() * 20); stat["T:" + t] = { richtig: Math.floor(r() * (g + 1)), gesamt: g }; }
      stat["T:M09:Wertschöpfung"] = { richtig: 1, gesamt: 2 }; stat["T:MXX:unbekannt"] = { richtig: 1, gesamt: 1 }; stat["M:M01"] = { richtig: 1, gesamt: 1 };
      if (s % 5 === 0) stat["T:M01:leer"] = null;
      expect(K.statProGebiet!(stat), "stat " + s).toEqual(L.statProGebiet!(stat));
      /* N6 (Nutzer-Entscheid 26.12.2026): zwei Themen wiegen mehr als in der alten App. Mit deren Gewichten bleibt die Rechnung gleich,
         mit den eigenen auch, sobald die beiden Themen fehlen. */
      expect(K.bereitschaft!(stat, (_m: string, t: string) => ALT_RELEVANZ[t] || 2), "ber " + s).toEqual(L.bereitschaft!(stat));
      for (const t of N6_THEMEN) delete stat["T:" + t];
      expect(K.bereitschaft!(stat), "ber ohne N6 " + s).toEqual(L.bereitschaft!(stat));
    }
    expect(K.bereitschaft!(undefined)).toEqual(L.bereitschaft!(undefined));
  });
});

describe.each(QUELLEN)("gleich %s – Zustand und Zeit", (_name, L) => {
  it("adaptive Stufe: themaKey, themaStufe, blockFuerStufe und 3000 gebuchte Antworten, Zustand nach jedem Schritt", () => {
    for (const [m, t] of [["M01", "a"], [1, null], [undefined, "x"]]) expect(K.themaKey!(m, t)).toBe(L.themaKey!(m, t));
    for (const st of [0, 1, 2, 3, 4, 5, -1]) expect(K.blockFuerStufe!(st)).toBe(L.blockFuerStufe!(st));
    const lv: Array<Record<string, unknown> | undefined> = [undefined, {}, { k: 2 }, { k: 9 }, { k: "3" }, { k: NaN }, { k: 2.6 }];
    for (const l of lv) for (const start of [undefined, 1, 3, 7, NaN, "2"]) expect(K.themaStufe!(l, "k", start)).toBe(L.themaStufe!(l, "k", start));
    const r = seed(42);
    let ka: Record<string, unknown> = {}, kt: Record<string, boolean[]> = {}, la: Record<string, unknown> = {}, lt: Record<string, boolean[]> = {};
    for (let i = 0; i < 3000; i++) {
      const key = "M0" + Math.floor(r() * 3) + "|t" + Math.floor(r() * 2);
      const richtig = r() < 0.6;
      const start = [undefined, 1, 2, 4][i % 4];
      const a = K.adaptivBuchen!(ka, kt, key, richtig, start) as { levels: typeof ka; track: typeof kt; stufe: number };
      const b = L.adaptivBuchen!(la, lt, key, richtig, start) as { levels: typeof la; track: typeof lt; stufe: number };
      expect(a.stufe, "Schritt " + i).toBe(b.stufe);
      expect(ka).toEqual(la); expect(kt).toEqual(lt);
      expect(a.levels).toBe(ka); expect(b.levels).toBe(la);   /* in-place, wie in logik.js */
      ka = a.levels; kt = a.track; la = b.levels; lt = b.track;
    }
    expect(K.adaptivBuchen!(null, null, "k", true)).toEqual(L.adaptivBuchen!(null, null, "k", true));
  });

  it("Fehler-Deck: 3000 Schritte falsch/richtig/faellig, Zustand und faellige Liste gleich", () => {
    const r = seed(7);
    const kd: Record<string, unknown> = {}, ld: Record<string, unknown> = {};
    let jetzt = 1_789_600_000_000;
    for (let i = 0; i < 3000; i++) {
      const id = IDS[Math.floor(r() * 40)]!;
      jetzt += Math.floor(r() * 3) * 86_400_000;
      const w = r();
      if (w < 0.4) {
        const tage = [undefined, 0, 1, 2.5, "3"][i % 5];
        expect(K.fdOnWrong!(kd, id, jetzt, tage)).toBe(kd); L.fdOnWrong!(ld, id, jetzt, tage);
      } else { expect(K.fdOnCorrect!(kd, id, jetzt)).toBe(kd); L.fdOnCorrect!(ld, id, jetzt); }
      expect(kd, "Schritt " + i).toEqual(ld);
      expect(K.fdDue!(kd, jetzt)).toEqual(L.fdDue!(ld, jetzt));
    }
    expect(K.fdDue!(null, 0)).toEqual(L.fdDue!(null, 0));
    expect(K.fdOnCorrect!(undefined, "x", 0)).toEqual(L.fdOnCorrect!(undefined, "x", 0));
  });

  it("dayKey: gleich ueber Jahreswechsel, Sommerzeit und Mitternacht", () => {
    const zeiten = [0, 1_789_600_000_000, Date.UTC(2026, 11, 31, 22, 59), Date.UTC(2026, 11, 31, 23, 1), Date.UTC(2026, 2, 29, 0, 30), Date.UTC(2026, 9, 25, 1, 30), "2026-09-26T00:00:00"];
    for (let s = 0; s < 500; s++) zeiten.push(1_700_000_000_000 + s * 3_600_000 * 7);
    for (const t of zeiten) expect(K.dayKey!(t), String(t)).toBe(L.dayKey!(t));
  });
});

it("Node laedt beide Dateien nativ per require (E49)", () => {
  const dateien = ["lernen.ts", "zufall.ts"].map((d) => path.join(hier, d));
  const skript = "for (const p of JSON.parse(process.argv[1])) console.log(Object.keys(require(p)).sort().join(','))";
  const r = spawnSync(process.execPath, ["-e", skript, JSON.stringify(dateien)], { encoding: "utf8" });
  expect(r.status, r.stderr).toBe(0);
  expect(r.stdout.trim().split(/\r?\n/)).toEqual([Object.keys(lernen).sort().join(","), Object.keys(zufall).sort().join(",")]);
});
