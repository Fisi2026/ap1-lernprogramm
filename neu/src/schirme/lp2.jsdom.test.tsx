// @vitest-environment jsdom
/* LP2: Lernplan (Startseite) und Fortschritt (Statistik) durch die echte App. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { dayKey } from "@/kern/lernen";
import { planThemen } from "@/kern/lernplan";
import { leererStand, LS_SCHLUESSEL, type Lernstand } from "@/kern/stand";
import { planRunde, themenRunde } from "@/kern/uebungsrunde";
import { imTeil } from "@/kern/wichtigkeit";

const TAG = 86_400_000;
const lege = (s: Partial<Lernstand>) => localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, ...s }));
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Lernstand;
const inTagen = (n: number) => dayKey(Date.now() + n * TAG);
const start = (adresse: string) => { history.replaceState(null, "", adresse); render(<App />); return userEvent.setup({ delay: null }); };
const plan = () => within(document.querySelector<HTMLElement>('[data-teil="lernplan"]')!);
const schritte = () => within(plan().getByRole("list", { name: "Schritte für heute" })).getAllByRole("listitem").map((l) => l.textContent!);
const kennung = () => screen.getByText(/^(M\d\d-\d+)$/).textContent!;
const kontext = (s: Partial<Lernstand>) => ({
  stand: { ...leererStand(), uebenAP: "ap1", ...s } as Lernstand, alle: FRAGEN, nachId: frageMitId, nachPunkt, heute: Date.now(),
});

/** Jedes AP1-Thema mit `n` Antworten, davon `richtig` richtig; `anders` übersteuert einzelne Themen. */
function geuebt(n: number, richtig: number, anders: Record<string, number> = {}): Partial<Lernstand> {
  const themaVerlauf: Lernstand["themaVerlauf"] = {};
  for (const t of planThemen(leererStand(), FRAGEN)) {
    const r = anders[t.key] ?? richtig;
    themaVerlauf[t.key] = Array.from({ length: n }, (_x, i) => (i < r ? 1 : 0)) as Lernstand["themaVerlauf"][string];
  }
  return { themaVerlauf, statistik: { M01: { richtig: 500, gesamt: 680 } } };
}

beforeEach(() => { localStorage.clear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("planRunde und themenRunde", () => {
  it("jedes AP1-Thema liefert drei verschiedene Fragen aus genau diesem Thema (auch Subnetting ohne Stufe 1)", () => {
    const themen = planThemen(leererStand(), FRAGEN);
    expect(themen.some((t) => t.thema.includes("Subnet"))).toBe(true);
    for (const t of themen) {
      const da = FRAGEN.filter((f) => imTeil(f, "ap1") && f.modul === t.modul && f.thema === t.thema).length;
      const r = planRunde(kontext({}), t.key, 3);
      expect(r.length, t.key).toBe(Math.min(3, da));
      expect(new Set(r.map((x) => x.id)).size).toBe(r.length);
      for (const x of r) { const f = frageMitId(x.id)!; expect(f.modul + "|" + f.thema).toBe(t.key); expect(imTeil(f, "ap1")).toBe(true); }
    }
  });
  it("ohne Thema quer durch den Stoff, unabhängig von der Themenauswahl beim Üben", () => {
    const r = planRunde(kontext({ themen: ["M05|Audit & Prüfverfahren"] }), null, 12);
    expect(r).toHaveLength(12);
    expect(new Set(r.map((x) => frageMitId(x.id)!.thema)).size).toBeGreaterThan(4);
  });
  it("fällige Karten anderer Themen drängen sich nicht in die Themenrunde", () => {
    const deck = Object.fromEntries(FRAGEN.filter((f) => imTeil(f, "ap1") && f.modul === "M01").map((f) => [f.id, { streak: 0, due: Date.now() - TAG }]));
    for (let z = 0; z < 6; z++) {
      const r = planRunde(kontext({ fehlerDeck: deck, uebenZaehler: z }), "M05|Audit & Prüfverfahren", 3);
      expect(r.map((x) => frageMitId(x.id)!.thema)).toEqual(Array(3).fill("Audit & Prüfverfahren"));
    }
  });
  it("themenRunde ohne Thema nimmt höchstens so viele fällige Karten wie verlangt", () => {
    const deck = Object.fromEntries(FRAGEN.filter((f) => imTeil(f, "ap1")).slice(0, 60).map((f) => [f.id, { streak: 0, due: Date.now() - TAG }]));
    expect(themenRunde(kontext({ fehlerDeck: deck }), null, 4)).toHaveLength(4);
  });
});

describe("Lernplan auf der Startseite", () => {
  it("Schritt starten, beantworten, Runde beenden: der Plan rechnet neu", async () => {
    lege({ tagesziel: 20, pruefungsdatum: inTagen(60) });
    const n = start("#start");
    expect(plan().getByRole("heading").textContent).toBe("Dein Plan für heute (AP1): noch 20 Fragen bis zum Tagesziel");
    const erster = /^(\d) Fragen zu (.+) \((M\d\d)\)/.exec(schritte()[0]!)!;
    expect(schritte()[0]).toContain("Noch nie geübt.");
    await n.click(plan().getAllByRole("button", { name: /^Üben:/ })[0]!);
    expect(screen.getByText(`Lernplan: Frage 1 von ${erster[1]}`)).toBeTruthy();
    const f = frageMitId(kennung())!;
    expect([f.thema, f.modul]).toEqual([erster[2], erster[3]]);
    await n.click(screen.getByRole("button", { name: /^Kann ich schon/ }));
    await n.click(screen.getByRole("button", { name: "Runde beenden" }));
    expect(stand().lastShown).toContain(f.id);
    expect(plan().getByRole("heading").textContent).toContain("Dein Plan für heute");
  });
  it("zählt die Antworten von heute ab und zeigt am Ziel keine Fragen mehr", () => {
    lege({ tagesziel: 20, dailyCounts: { [inTagen(0)]: 20 } });
    start("#start");
    expect(plan().getByRole("heading").textContent).toContain("Tagesziel erreicht.");
    expect(plan().queryByRole("list")).toBeNull();
  });
  it("fällige Karten zuerst; mehr als drei Schritte klappen auf; Simulation öffnet die Simulation", async () => {
    const faellig = Object.fromEntries(["M05-105", "M01-001"].map((id) => [id, { streak: 0, due: Date.now() - TAG }]));
    lege({ ...geuebt(5, 3), tagesziel: 20, fehlerDeck: faellig, pruefungsdatum: inTagen(60) });
    const n = start("#start");
    expect(schritte()).toHaveLength(3);
    expect(schritte()[0]).toMatch(/^\d Fragen? aus dem Fehler-Deck/);
    expect(schritte()[1]).toContain("Hier lagst du zuletzt bei 60 %.");
    await n.click(plan().getByRole("button", { name: /^Noch (einen|\d+) Schritte? zeigen/ }));
    expect(schritte().length).toBeGreaterThan(3);
    await n.click(plan().getByRole("button", { name: "Öffnen: Eine Prüfungssimulation" }));
    expect(screen.getByRole("heading", { level: 1, name: "Prüfungssimulation" })).toBeTruthy();
  });
  it("sagt, ob das Tagesziel reicht", () => {
    lege({ tagesziel: 5, pruefungsdatum: inTagen(20) });
    start("#start");
    expect(plan().getByText(/Noch 20 Tage bis zur Prüfung\..*Dein Tagesziel von 5 reicht dafür nicht\./)).toBeTruthy();
    cleanup();
    lege({ tagesziel: 20, pruefungsdatum: inTagen(60) });
    start("#start");
    expect(plan().getByText(/Dein Tagesziel von 20 reicht\./)).toBeTruthy();
  });
  it("Prüfungstag und vergangener Termin: kein Plan, sondern der Grund", () => {
    lege({ pruefungsdatum: inTagen(0) });
    start("#start");
    expect(plan().getByRole("heading").textContent).toContain("Heute ist die Prüfung.");
    expect(plan().queryByRole("button")).toBeNull();
    cleanup();
    lege({ pruefungsdatum: inTagen(-3) });
    start("#start");
    expect(plan().getByText(/einen neuen Termin eintragen/)).toBeTruthy();
    expect(plan().queryByRole("button")).toBeNull();
  });
  it("AP2 gewählt: der Plan bleibt bei der AP1 und sagt das", async () => {
    lege({ uebenAP: "ap2", tagesziel: 20, pruefungsdatum: inTagen(60) });
    const n = start("#start");
    expect(plan().getByText(/gilt nur für die AP1/)).toBeTruthy();
    await n.click(plan().getAllByRole("button", { name: /^Üben:/ })[0]!);
    expect(imTeil(frageMitId(kennung())!, "ap1")).toBe(true);
    expect(stand().uebenAP).toBe("ap2");
  });
  it("AP2 gewählt: fällige AP2-Karten zählen nicht im AP1-Plan", () => {
    const nurAp2 = FRAGEN.filter((f) => !imTeil(f, "ap1") && imTeil(f, "ap2") && f.modul !== "M09").slice(0, 5);
    expect(nurAp2).toHaveLength(5);
    lege({ uebenAP: "ap2", tagesziel: 20, pruefungsdatum: inTagen(60), fehlerDeck: Object.fromEntries(nurAp2.map((f) => [f.id, { streak: 0, due: Date.now() - TAG }])) });
    start("#start");
    expect(schritte().join()).not.toContain("Fehler-Deck");
  });
  it("A2: eine Karte, die gerade warten muss, wird nicht als Schritt angeboten", () => {
    /* Alle Gegenstücke gerade gezeigt: die Karte wartet. Vorher führte der Schritt zu „gerade keine Frage frei“. */
    const karte = { tagesziel: 20, pruefungsdatum: inTagen(60), fehlerDeck: { "M05-105": { streak: 0, due: Date.now() - TAG } } };
    lege({ ...karte, lastShown: ["M05-121", "M05-312"] });
    start("#start");
    expect(plan().queryByRole("button", { name: /aus dem Fehler-Deck/ })).toBeNull();
    expect(plan().getAllByRole("button", { name: /^Üben/ }).length).toBeGreaterThan(0);
    cleanup();
    lege(karte);
    start("#start");
    expect(plan().getByRole("button", { name: /^Üben: 1 Frage aus dem Fehler-Deck/ })).toBeTruthy();
  });
  it("Quoten stehen gerundet da (2 von 3 = 67 %)", () => {
    lege({ ...geuebt(3, 2), tagesziel: 20, pruefungsdatum: inTagen(60) });
    start("#start");
    expect(schritte()[0]).toContain("Hier lagst du zuletzt bei 67 %.");
  });
  it("alles auf „Kann ich schon“: kein Schritt, der ins Leere führt", () => {
    lege({ tagesziel: 20, pruefungsdatum: inTagen(60), gekonnt: Object.fromEntries(FRAGEN.map((f) => [f.id, Date.now()])) as unknown as Lernstand["gekonnt"] });
    start("#start");
    expect(plan().getByText(/Alle AP1-Fragen stehen auf „Kann ich schon“/)).toBeTruthy();
    expect(plan().queryByRole("button", { name: /^Üben/ })).toBeNull();
  });
  it("nur Karten im Fehler-Deck: der Bedarf nennt nur das Deck", () => {
    lege({ ...geuebt(5, 5), tagesziel: 20, pruefungsdatum: inTagen(60), fehlerDeck: { "M05-105": { streak: 0, due: Date.now() + TAG } } });
    start("#start");
    expect(plan().getByText(/hat genug Antworten\. Für das Fehler-Deck brauchst du etwa 1 Frage am Tag/)).toBeTruthy();
  });
  it("über Nacht offen: beim Zurückkommen gilt der neue Tag", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    lege({ tagesziel: 20, pruefungsdatum: inTagen(60), dailyCounts: { [inTagen(0)]: 20 } });
    start("#start");
    expect(plan().getByRole("heading").textContent).toContain("Tagesziel erreicht.");
    vi.setSystemTime(Date.now() + TAG);
    act(() => { document.dispatchEvent(new Event("visibilitychange")); });
    expect(plan().getByRole("heading").textContent).toContain("noch 20 Fragen");
  });
  it("am Handy zugeklappt, auf Klick offen", async () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("767"), media: q, addEventListener() {}, removeEventListener() {} }));
    lege({ pruefungsdatum: inTagen(60) });
    const n = start("#start");
    expect(plan().queryByRole("list")).toBeNull();
    await n.click(plan().getByRole("button", { name: /Dein Plan für heute/ }));
    expect(schritte().length).toBeGreaterThan(0);
  });
});

describe("Fortschritt in der Statistik", () => {
  const teil = (t: string) => document.querySelector(`[data-teil="${t}"]`)!.textContent!;
  it("ohne Grundlage keine Zahl, sondern der Grund", () => {
    lege({});
    start("#stat");
    expect(teil("schaetzung")).toContain("fehlen noch 100 Antworten zu AP1-Themen und mehr Themen mit mindestens drei Antworten (bisher 0 % des Stoffs, nötig sind 50 %)");
    expect(teil("schaetzung")).not.toMatch(/von 100 Punkten/);
    expect(screen.queryByText("Wirst du besser?")).toBeNull();
  });
  it("Spanne statt einer Zahl, mit Grundlage und ohne Zusage", () => {
    lege({ ...geuebt(5, 4), simHistorie: [{ datum: inTagen(-2), prozent: 70 }] as Lernstand["simHistorie"] });
    start("#stat");
    const m = /(\d+) bis (\d+) von 100 Punkten/.exec(teil("schaetzung"))!;
    expect(Number(m[2]) - Number(m[1])).toBeGreaterThan(15);
    expect(teil("schaetzung")).toContain("deiner letzten Simulation");
    expect(teil("schaetzung")).toContain("keine Zusage");
  });
  it("nennt starke und schwache Themen mit Quote", () => {
    lege(geuebt(5, 5, { "M05|Audit & Prüfverfahren": 1 }));
    start("#stat");
    expect(screen.getByRole("list", { name: "Schwach (unter 60 %)" }).textContent).toBe("Audit & Prüfverfahren M0520 %");
    expect(within(screen.getByRole("list", { name: "Stark (über 80 %)" })).getAllByRole("listitem")).toHaveLength(5);
    expect(teil("staerken")).toMatch(/und \d+ weitere/);
    expect(teil("staerken")).not.toContain("kein Urteil");
  });
  it("Wochen und Entwicklung: deutlich besser heißt Ja, gleich heißt kein klarer Unterschied", () => {
    const s = geuebt(10, 0);
    for (const k of Object.keys(s.themaVerlauf!)) s.themaVerlauf![k] = [0, 0, 0, 1, 1, 1, 1, 1, 1, 0] as never;
    lege({ ...s, dailyCounts: { [inTagen(0)]: 7 } });
    start("#stat");
    expect(screen.getByText("Ja: früher 40 % richtig, zuletzt 80 %.")).toBeTruthy();
    const w = within(screen.getByRole("list", { name: "Antworten je Woche" })).getAllByRole("listitem");
    expect(w).toHaveLength(8);
    expect(w[7]!.textContent).toMatch(/^7Woche ab /);
    cleanup();
    for (const k of Object.keys(s.themaVerlauf!)) s.themaVerlauf![k] = [0, 1, 0, 1, 1, 1, 1, 0, 1, 0] as never;
    lege(s);
    start("#stat");
    expect(screen.getByText("Kein klarer Unterschied: früher 60 % richtig, zuletzt 60 %.")).toBeTruthy();
  });
});
