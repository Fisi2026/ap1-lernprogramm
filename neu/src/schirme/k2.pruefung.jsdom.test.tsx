// @vitest-environment jsdom
/* K2 (27.12.2026), Funde aus Z2 und Z6 rund um die Abgabe einer Prüfung: voller Speicher, zwei Tabs, kopierter Tab, Tag im Verlauf, fremde Bilder. */
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import { bildMitId } from "@/daten/karten";
import { useLernstand } from "@/huelle/useLernstand";
import { dayKey } from "@/kern/lernen";
import { liesLetzte, merkeLetzte } from "@/kern/letztepruefung";
import { mitSelbst, werteAus, type Lauf } from "@/kern/simablauf";
import { SIM_LAUF_SCHLUESSEL, merkeLauf } from "@/kern/simmerker";
import { verbucheSimulation } from "@/kern/simulation";
import { bestaetigbar, istOffen } from "@/kern/teilpunkte";
import { leererStand, LS_SCHLUESSEL, type Lernstand } from "@/kern/stand";
import { nachAbgabe } from "./nachAbgabe";

const TAG = 24 * 3600_000;
const HW = FRAGEN.filter((f) => f.typ === "mc" && f.thema === "Hardware-Komponenten").slice(0, 8);
const OFFEN = FRAGEN.filter((f) => istOffen(f) && !bestaetigbar(f)).slice(0, 2);
const lauf = (vorMs: number, fragen: readonly unknown[] = HW, antworten: Lauf["antworten"] = { 0: 1 }): Lauf =>
  ({ fragen: fragen as Lauf["fragen"], antworten, markiert: {}, idx: 0, dauerMin: 20, startTs: Date.now() - vorMs, punkte: [25, 25, 25, 25] });
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const platte = (): Lernstand => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Lernstand;
const oeffne = () => { window.location.hash = "#sim"; render(<App />); };
const kopie = () => sessionStorage.getItem(SIM_LAUF_SCHLUESSEL);
/** Der Speicher nimmt je Schlüssel höchstens `max` Zeichen – der Lernstand darüber scheitert. */
function begrenze(max: number) {
  const echt = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, k: string, v: string) {
    if (this === localStorage && k === LS_SCHLUESSEL && v.length > max) throw new DOMException("voll", "QuotaExceededError");
    echt.call(this, k, v);
  });
}

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); window.location.hash = ""; });
afterEach(() => { cleanup(); vi.restoreAllMocks(); window.location.hash = ""; });

describe("Z2 Nr. 1: fast voller Speicher", () => {
  it("passt die abgelegte Prüfung nicht hinein, sind Ergebnis und alles danach trotzdem gespeichert", () => {
    merkeLauf(lauf(3600_000));
    begrenze(6000);
    oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(platte().simHistorie).toHaveLength(1);
    expect(platte().letztePruefung).toBeNull();
    expect(Object.keys(platte().fehlerDeck).length).toBeGreaterThan(0);
    expect(kopie()).toBeNull();
    expect(screen.getByText(/Der Speicher ist fast voll/)).toBeTruthy();
    expect(screen.queryByText(/geht beim Schließen verloren/)).toBeNull();
    const { result } = renderHook(() => useLernstand());
    act(() => result.current.aendere((s) => ({ ...s, tagesziel: 7 })));
    expect(platte()).toMatchObject({ tagesziel: 7, letztePruefung: null });
  });

  it("die Selbstbewertung direkt danach zählt, obwohl die Prüfung nicht abgelegt ist", () => {
    merkeLauf(lauf(3600_000, [OFFEN[0], ...HW.slice(1)]));
    begrenze(6000);
    oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    const vorher = platte().simHistorie[0]!.prozent;
    fireEvent.click(knopf(/Frage 1 — /));
    fireEvent.click(knopf(/^Wusste ich(?! nicht)/));
    expect(platte().simHistorie[0]!.prozent).toBeGreaterThan(vorher);
  });

  it("lässt sich gar nichts speichern, bleibt die Kopie der Prüfung liegen", () => {
    merkeLauf(lauf(3600_000));
    begrenze(0);
    oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(screen.getByText(/geht beim Schließen verloren/)).toBeTruthy();
    expect(kopie()).not.toBeNull();
    cleanup(); vi.restoreAllMocks(); oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(platte().simHistorie).toHaveLength(1);
    expect(kopie()).toBeNull();
  });
});

describe("Z6 Nr. 2: kopierter Tab", () => {
  it("dieselbe abgelaufene Prüfung wird nicht noch einmal angeboten, die Auswertung schon", () => {
    const l = lauf(3600_000);
    merkeLauf(l); oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    cleanup(); merkeLauf(l); oeffne();
    expect(screen.queryByRole("button", { name: "Trotzdem auswerten" })).toBeNull();
    expect(knopf("Auswertung öffnen")).toBeTruthy();
  });

  it("wird sie dort zu Ende geschrieben, steht sie einmal im Verlauf, und die erste Auswertung erscheint", () => {
    const l = lauf(60_000);
    merkeLauf(l); oeffne();
    fireEvent.click(knopf("Weitermachen"));
    /* der andere Tab war schneller, mit einem anderen Ergebnis */
    const a = werteAus({ ...l, antworten: Object.fromEntries(HW.map((f, i) => [i, "loesungIndex" in f ? f.loesungIndex : 0])) }, 900);
    const dort = merkeLetzte(verbucheSimulation(leererStand(), a.fragen, a.teil, a.erg, a.zeitSek, Date.now(), a.selbst, a.antworten, undefined, l), a);
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...dort, rev: 99 }));
    fireEvent.click(knopf(/Abgeben/));
    const ja = screen.queryAllByRole("button", { name: /abgeben/i }).at(-1);
    if (ja) fireEvent.click(ja);
    expect(platte().simHistorie).toHaveLength(1);
    expect(screen.getByLabelText("Ergebnis").textContent).toContain("25 / 25");
    expect(kopie()).toBeNull();
  });

  it("K3 (V1): Läuft die Zeit in einem Tab ab, der nicht schreiben darf, sagt die Auswertung es, und die Prüfung geht nicht verloren", async () => {
    Object.defineProperty(navigator, "locks", {
      configurable: true,
      value: { request: (_n: string, opt: { ifAvailable?: boolean; steal?: boolean }, cb: (l: unknown) => unknown) => {
        if (opt.ifAvailable) return Promise.resolve(cb({}));   // zuerst schreibt dieser Tab
        if (opt.steal) { void cb({}); return new Promise(() => { /* gehalten */ }); }
        return new Promise(() => { /* wartet */ });
      } },
    });
    const sperren = navigator.locks as unknown as { request: (...a: unknown[]) => Promise<unknown> };
    const nimm = sperren.request;
    let stiehl: (e: unknown) => void = () => {};
    sperren.request = (n, opt, cb) => {
      if (!(opt as { ifAvailable?: boolean }).ifAvailable) return nimm(n, opt, cb);
      void (cb as (l: unknown) => unknown)({});
      return new Promise((_ja, nein) => { stiehl = nein; });
    };
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "Date"] });
    try {
      merkeLauf(lauf(20 * 60_000 - 5000));
      oeffne();
      fireEvent.click(knopf("Weitermachen"));
      await act(async () => { stiehl(new DOMException("weg", "AbortError")); await Promise.resolve(); });
      expect(screen.getByText("Die App ist in einem anderen Tab offen")).toBeTruthy();
      act(() => { vi.advanceTimersByTime(7000); });
      const hinweis = screen.getByText(/steht nicht im Verlauf/);
      expect(screen.getByLabelText("Ergebnis").contains(hinweis)).toBe(true);
      expect(platte().simHistorie ?? []).toHaveLength(0);
      expect(screen.queryByText(/liegen jetzt im Fehler-Deck/)).toBeNull();
      /* Bewerten ginge hier verloren und brächte Karten doppelt ins Fehler-Deck: erst nach der gespeicherten Auswertung. */
      expect(screen.queryAllByRole("button", { name: /Frage \d+ — / })).toEqual([]);
      /* Der Weg, den der Hinweis nennt, führt zum Ziel. */
      await act(async () => { fireEvent.click(knopf("Hier weiterarbeiten")); await new Promise((r) => { setTimeout(r, 1500); }); });
      expect(screen.queryByText("Die App ist in einem anderen Tab offen")).toBeNull();
      fireEvent.click(knopf("Zurück zum Start"));
      fireEvent.click(knopf("Trotzdem auswerten"));
      expect(platte().simHistorie).toHaveLength(1);
      expect(screen.queryByText(/steht nicht im Verlauf/)).toBeNull();
      expect(screen.getAllByRole("button", { name: /Frage \d+ — / }).length).toBeGreaterThan(0);
    } finally { vi.useRealTimers(); Reflect.deleteProperty(navigator, "locks"); }
  });

  it("ein Verlauf von früher ohne Startzeit lädt und zählt nicht als dieselbe Prüfung", () => {
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simHistorie: [{ datum: "2026-12-01", prozent: 50, zeitSek: 60 }] }));
    merkeLauf(lauf(3600_000)); oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    expect(platte().simHistorie).toHaveLength(2);
  });
});

describe("Z2 Nr. 3, 4 und 8", () => {
  it("eine Bewertung aus einem anderen Tab bleibt, wenn hier eine andere dazukommt", () => {
    const a0 = werteAus(lauf(3600_000, [...OFFEN, ...HW.slice(2)], { 0: "irgendwas", 1: "etwas" }), 0);
    let s = merkeLetzte(verbucheSimulation(leererStand(), a0.fragen, a0.teil, a0.erg, a0.zeitSek), a0);
    const a = { ...a0, platz: 0 };
    const aendere = (fn: (x: Lernstand) => Lernstand) => { s = fn(s); };
    nachAbgabe({ aendere }, a).bewerteSelbst(0, 1);   // Tab B
    const schritte: string[] = [];
    nachAbgabe({ aendere }, a, (x) => schritte.push(x.art)).bewerteSelbst(1, 1);   // Tab A kennt B nicht
    expect(liesLetzte(s, bildMitId)?.selbst).toEqual({ 0: 1, 1: 1 });
    expect(s.simHistorie[0]).toMatchObject({ prozent: mitSelbst(mitSelbst(a0, 0, 1), 1, 1).erg.prozent });
    expect(s.simHistorie[0]!.vorlaeufig).toBeUndefined();
    expect(schritte).toEqual(["abgegeben", "selbst"]);
  });

  it("ein Bild aus einer fremden Lernstand-Datei wird nie gezeigt, es gilt das aus dem Bestand", () => {
    const mitBild = FRAGEN.find((f) => "svg" in f && f.svg)!;
    const a = werteAus(lauf(3600_000, [{ ...mitBild, svg: "<svg onload='boese()'></svg>" }, { ...HW[0], id: "M99-999", svg: "<svg onload='boese()'></svg>" }, HW[1]]), 0);
    const s = merkeLetzte(verbucheSimulation(leererStand(), a.fragen, a.teil, a.erg, a.zeitSek), a);
    const l = liesLetzte(s, bildMitId)!;
    expect(JSON.stringify(l.fragen)).not.toContain("boese");
    expect(l.fragen[0]).toMatchObject({ svg: bildMitId(mitBild.id) });
  });

  it("eine vor drei Tagen abgelaufene Prüfung steht mit dem Tag des Schreibens im Verlauf, das Fehler-Deck rechnet ab jetzt", () => {
    merkeLauf(lauf(3 * TAG)); oeffne();
    fireEvent.click(knopf("Trotzdem auswerten"));
    const tag = dayKey(Date.now() - 3 * TAG + 20 * 60_000);
    expect(platte().simHistorie[0]!.datum).toBe(tag);
    expect(Object.values(platte().fehlerDeck).every((k) => k.due > Date.now() - TAG)).toBe(true);
    cleanup(); window.location.hash = "#stat"; render(<App />);
    expect(knopf(/Letzte Prüfung nacharbeiten/).textContent).toContain(tag.split("-").toReversed().join("."));
  });
});
