// @vitest-environment jsdom
/* E1 „Geführter Einstieg“ (Nutzer-Entscheide 07.12.2026, docs/plaene/PLAN_UEBEN_EINSTIEG.md): die Startseite
   und der Klick auf „Üben“ fragen Teil und Gebiete/Themen; „Start“ schreibt die Auswahl und öffnet Üben.
   Ersetzt `startseite.jsdom.test.tsx` (Kacheln und „Dein Stand“ sind nach Nutzer-Entscheid weg). */
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";
import { FRAGEN } from "@/daten/laden";
import { uebenBestand } from "@/kern/auswahl";
import { themenJeGebiet, WEITER_MS } from "@/kern/einstieg";

const gespeichert = (): Record<string, any> => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) || "{}");
const legeStand = (extra: Record<string, unknown> = {}) =>
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, ...extra }));
const nutzer = () => userEvent.setup({ delay: null });
const knopf = (gebiet: string) => document.querySelector<HTMLElement>(`[data-gebiet="${gebiet}"]`);
const start = () => document.querySelector<HTMLElement>('[data-teil="start"]')!;
const imEinstieg = () => !!document.querySelector('[data-teil="einstieg"]');
const imUeben = () => !!screen.queryByRole("button", { name: "Auswahl ändern" });

beforeEach(() => { localStorage.clear(); cleanup(); history.replaceState(null, "", location.pathname); });

describe("Der Einstieg", () => {
  it("ohne Adresse: der Einstieg, vorbelegt mit der letzten Wahl aus dem Stand", () => {
    legeStand({ uebenAP: "ap1", gebiete: ["A2"], wirtschaftNur: true });
    render(<App />);
    expect(imEinstieg()).toBe(true);
    expect(screen.getByRole("button", { name: "AP1" }).getAttribute("aria-pressed")).toBe("true");
    expect(knopf("A2")!.getAttribute("aria-pressed")).toBe("true");
    expect(knopf("A1")!.getAttribute("aria-pressed")).toBe("false");
    expect(knopf("wirtschaft")!.getAttribute("aria-pressed")).toBe("true");
  });

  it("der Teil bestimmt Gebiete und Zahlen (AP1: nur A, AP2: nur B und kein „Wirtschaft (AP1)“)", async () => {
    legeStand({ uebenAP: "ap1" });
    const n = nutzer();
    render(<App />);
    const ap1 = uebenBestand({ uebenAP: "ap1", gekonnt: {} }, FRAGEN);
    expect(knopf("B1")).toBeNull();
    expect(knopf("A1")!.textContent).toContain(String(ap1.gebiete.A1));
    await n.click(screen.getByRole("button", { name: "AP2" }));
    expect(knopf("A1")).toBeNull();
    expect(knopf("wirtschaft")).toBeNull();
    const ap2 = uebenBestand({ uebenAP: "ap2", gekonnt: {} }, FRAGEN);
    expect(knopf("B2")!.textContent).toContain(String(ap2.gebiete.B2));
    expect(gespeichert().uebenAP).toBe("ap1");   // Entwurf – erst „Start“ schreibt
  });

  it("A66: Gebiets-Knöpfe kürzen ihre Namen nicht ab (Umbruch statt `truncate`)", () => {
    render(<App />);
    const knoepfe = within(screen.getByRole("group", { name: "Gebiete" })).getAllByRole("button");
    expect(knoepfe.length).toBeGreaterThan(0);
    for (const k of knoepfe) {
      expect(k.querySelector(".truncate"), k.textContent ?? "").toBeNull();
      expect(k.className).toMatch(/whitespace-normal/);
    }
  });

  it("Mehrfachwahl + Start: schreibt Teil und Auswahl, merkt die Zeit und öffnet Üben aus der Auswahl", async () => {
    legeStand({ uebenAP: "beide", lastTyp: "generator" });
    const n = nutzer();
    render(<App />);
    await n.click(knopf("A1")!);
    await n.click(knopf("A3")!);
    expect(start().textContent).toMatch(/^Start \(\d+ Fragen\)$/);
    const vor = Date.now();
    await n.click(start());
    expect(gespeichert()).toMatchObject({ uebenAP: "beide", gebiete: ["A1", "A3"], themen: [], wirtschaftNur: false });
    expect(gespeichert().auswahlZeit).toBeGreaterThanOrEqual(vor);
    expect(location.hash).toBe("#ueben");
    expect(imUeben()).toBe(true);
    const id = (gespeichert().lastShown as string[]).at(-1)!;
    expect(["A1", "A3"]).toContain(FRAGEN.find((f) => f.id === id)!.gebiet);
  });

  it("Suchfeld: ein Vorschlag fügt das Thema hinzu, der Chip nimmt es wieder heraus", async () => {
    legeStand({ uebenAP: "beide" });
    const n = nutzer();
    render(<App />);
    const bestand = uebenBestand({ uebenAP: "beide", gekonnt: {} }, FRAGEN);
    const t = Object.values(themenJeGebiet()).flat().find((x) => (bestand.themen[x.key] ?? 0) > 0 && x.thema.length > 6)!;
    await n.type(screen.getByRole("searchbox", { name: "Gebiet oder Thema suchen" }), t.thema);
    const liste = screen.getByRole("list", { name: "Vorschläge" });
    const treffer = within(liste).getAllByRole("button").find((b) => b.textContent!.includes(t.modul))!;
    await n.click(treffer);
    const chip = screen.getByRole("button", { name: `${t.thema} abwählen` });
    await n.click(start());
    expect(gespeichert().themen).toEqual([t.key]);
    expect(chip).toBeTruthy();
  });

  it("„Alles im Teil“ startet ohne Auswahl", async () => {
    legeStand({ uebenAP: "ap1", gebiete: ["A2"], themen: ["M01|X"], wirtschaftNur: true });
    render(<App />);
    await nutzer().click(screen.getByRole("button", { name: /^Alles im Teil/ }));
    expect(gespeichert()).toMatchObject({ uebenAP: "ap1", gebiete: [], themen: [], wirtschaftNur: false });
    expect(imUeben()).toBe(true);
  });

  it("„Üben“ in der Leiste zeigt immer den Einstieg, auch mitten im Üben; „Auswahl ändern“ ebenso", async () => {
    legeStand();
    const n = nutzer();
    render(<App />);
    await n.click(start());
    expect(imUeben()).toBe(true);
    await n.click(screen.getByRole("button", { name: "Üben" }));
    expect(imEinstieg()).toBe(true);
    await n.click(start());
    await n.click(screen.getByRole("button", { name: "Auswahl ändern" }));
    expect(imEinstieg()).toBe(true);
  });
});

describe("Neuladen auf #ueben (2-h-Timer, Nutzer-Entscheid 07.12.2026)", () => {
  const lade = (zeit: number | null) => {
    legeStand({ gebiete: ["A1"], auswahlZeit: zeit ?? 0 });
    history.replaceState(null, "", "#ueben");
    render(<App />);
  };
  it("binnen 2 h nach „Start“: es geht mit der Auswahl weiter", () => {
    lade(Date.now() - WEITER_MS + 60_000);
    expect(imUeben()).toBe(true);
  });
  it("nach 2 h: neue Auswahl (Einstieg, vorbelegt)", () => {
    lade(Date.now() - WEITER_MS - 1);
    expect(imEinstieg()).toBe(true);
    expect(knopf("A1")!.getAttribute("aria-pressed")).toBe("true");
  });
  it("nie gestartet: Einstieg", () => {
    lade(null);
    expect(imEinstieg()).toBe(true);
  });
  it("„Start“ schreibt die Zeit in den Lernstand (auswahlZeit)", async () => {
    lade(null);
    const vorher = Date.now();
    await nutzer().click(start());
    expect(imUeben()).toBe(true);
    expect(gespeichert().auswahlZeit).toBeGreaterThanOrEqual(vorher);
  });
  it("alter Stand (Fassung 2) ohne auswahlZeit: keine Reparatur-Meldung, Feld ist 0", () => {
    const { auswahlZeit: _weg, ...alt } = leererStand();
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...alt, version: 2, abrufAn: false }));
    history.replaceState(null, "", "#ueben");
    render(<App />);
    expect(imEinstieg()).toBe(true);
    expect(localStorage.getItem("fisi_ap1_stand_defekt")).toBeNull();
  });
});

describe("Als Nächstes (A130 LS V3)", () => {
  it("eine Zeile mit einem Knopf; der Knopf startet Üben im genannten Gebiet", async () => {
    legeStand({ uebenAP: "ap1", pruefungsdatum: "2099-01-01" });
    const n = nutzer();
    render(<App />);
    const karte = document.querySelector<HTMLElement>('[data-teil="naechstes"]')!;
    expect(karte.textContent).toMatch(/Als Nächstes:.*Tage bis AP1/);
    expect(karte.querySelectorAll("button").length).toBe(1);
    const code = karte.querySelector("button")!.textContent!.replace("Jetzt üben: ", "");
    await n.click(karte.querySelector("button")!);
    expect(imUeben()).toBe(true);
    expect(gespeichert().gebiete).toEqual([code]);
  });
});
