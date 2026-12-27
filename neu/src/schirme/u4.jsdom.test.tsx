// @vitest-environment jsdom
/* U4 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): „Wie sicher bist du?“ – Versuch, ab Werk aus. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";
import { schalteMarkierung } from "@/kern/markiert";
import { Karteikarte } from "./Karteikarte";
import { fragtSicherheit } from "./sicherheitswahl";

const MC = FRAGEN.find((f) => f.typ === "mc" && f.modul !== "M09")!;
type Auswahl = (typeof FRAGEN)[number] & { loesungIndex: number; optionen: string[] };
const richtig = MC as unknown as Auswahl;
const knopf = (n: string | RegExp) => screen.getByRole<HTMLButtonElement>("button", { name: n });
const wahl = (n: string) => screen.queryByRole("radio", { name: n });
const waehle = (treffer: boolean) => {
  const i = treffer ? richtig.loesungIndex : (richtig.loesungIndex + 1) % richtig.optionen.length;
  fireEvent.click(screen.getByText(richtig.optionen[i]!));
};
function karte(extra: Partial<Parameters<typeof Karteikarte>[0]> = {}) {
  const buche = vi.fn();
  render(<Karteikarte frage={MC} nummer={1} buche={buche} sicherheit {...extra} />);
  return buche;
}

beforeEach(() => { localStorage.clear(); window.location.hash = ""; });
afterEach(() => { cleanup(); window.location.hash = ""; });

/** Ein Thema, dessen Fragen alle die App bewertet: Sonst hinge der Test an der gezogenen Frage. */
const thema = (f: (typeof FRAGEN)[number]) => `${f.modul}|${f.thema}`;
const mitOffenen = new Set(FRAGEN.filter((f) => !fragtSicherheit(f, true)).map(thema));
const NUR_AUTO = thema(FRAGEN.find((f) => !mitOffenen.has(thema(f)))!);

describe("U4: Wie sicher bist du?", () => {
  it("geraten und richtig: gebucht als geraten, die Karte sagt, dass die Frage wiederkommt", () => {
    const buche = karte();
    waehle(true);
    fireEvent.click(wahl("Geraten")!);
    fireEvent.click(knopf("Lösung prüfen"));
    expect(buche).toHaveBeenCalledExactlyOnceWith(expect.anything(), true, { keinFehlerDeck: false, geraten: true });
    expect(screen.getByRole("alert").textContent).toContain("Die Frage kommt in einigen Tagen noch einmal.");
    expect(wahl("Geraten")).toBeNull();
  });

  it("sicher und falsch: die Karte schickt zur Erklärung", () => {
    karte();
    waehle(false);
    fireEvent.click(wahl("Sicher")!);
    fireEvent.click(knopf("Lösung prüfen"));
    expect(screen.getByRole("alert").textContent).toContain("Du warst dir sicher. Lies die Erklärung deshalb genau.");
  });

  it("die Wahl ist freiwillig und lässt sich zurücknehmen", () => {
    const buche = karte();
    waehle(true);
    fireEvent.click(wahl("Geraten")!);
    fireEvent.click(wahl("Geraten")!);
    fireEvent.click(knopf("Lösung prüfen"));
    expect(buche).toHaveBeenCalledExactlyOnceWith(expect.anything(), true, { keinFehlerDeck: false });
    expect(screen.getByRole("alert").textContent).toBe("Richtig.");
  });

  it("nach „Aufgeben“ steht kein Satz zur Sicherheit da", () => {
    karte();
    fireEvent.click(wahl("Sicher")!);
    fireEvent.click(knopf("Aufgeben"));
    expect(screen.getByRole("alert").textContent).toBe("Nicht richtig.");
  });

  it("ohne Schalter, bei offenen Fragen und in der Klausurvorbereitung wird nicht gefragt", () => {
    karte({ sicherheit: false });
    expect(wahl("Sicher")).toBeNull();
    cleanup();
    karte({ frage: FRAGEN.find((f) => f.typ === "freitext")! });
    expect(wahl("Sicher")).toBeNull();
    cleanup();
    karte({ frage: { ...MC, modul: "M09" } });
    expect(wahl("Sicher")).toBeNull();
  });

  it("K3 (V1): nach dem Ausschalten zählt eine gemerkte Wahl nicht mehr", () => {
    const buche = karte({ sicherheit: false, wahlAusVerlauf: "geraten" });
    waehle(true);
    fireEvent.click(knopf("Lösung prüfen"));
    expect(buche).toHaveBeenCalledExactlyOnceWith(expect.anything(), true, { keinFehlerDeck: false });
    expect(screen.getByRole("alert").textContent).toBe("Richtig.");
  });

  it("„Geraten“ bleibt beim Zurückblättern stehen, wie die Antwort", () => {
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, sicherheitAn: true, uebenAP: "beide", themen: [NUR_AUTO] }));
    window.location.hash = "#ueben";
    render(<App />);
    fireEvent.click(knopf(/^Jetzt üben/));
    fireEvent.click(knopf(/^Nächste Frage/));
    for (let i = 0; i < 8 && !wahl("Geraten"); i++) fireEvent.click(knopf(/^Nächste Frage/));
    fireEvent.click(wahl("Geraten")!);
    fireEvent.click(knopf("← Zurück"));
    fireEvent.click(knopf(/^Zur aktuellen/));
    expect(wahl("Geraten")!.getAttribute("aria-checked")).toBe("true");
    expect(wahl("Sicher")!.getAttribute("aria-checked")).toBe("false");
  });

  it("„Geraten“ übersteht in der Tagesserie den Bereichswechsel und gilt nur für diese Frage", () => {
    const f = FRAGEN.filter((x) => x.typ === "mc" && x.modul !== "M09").slice(0, 2);
    sessionStorage.setItem("fisi_ap1_serie", JSON.stringify({ gebiet: "A1", ids: f.map((x) => x.id), pos: 0, richtig: 0, versuch: 1 }));
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, sicherheitAn: true }));
    const oeffne = () => { cleanup(); window.location.hash = "#serie"; render(<App />); };
    oeffne();
    fireEvent.click(wahl("Geraten")!);
    oeffne();
    expect(wahl("Geraten")!.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByText((f[0] as unknown as Auswahl).optionen[0]!));
    fireEvent.click(knopf("Lösung prüfen"));
    fireEvent.click(knopf("Nächste Frage"));
    expect(wahl("Geraten")!.getAttribute("aria-checked")).toBe("false");
    sessionStorage.clear();
  });

  it("in den Einstellungen als Versuch einschaltbar, ab Werk aus, und wirkt beim Üben", () => {
    const s0 = schalteMarkierung({ ...leererStand(), abrufAn: false, uebenAP: "beide", themen: [NUR_AUTO] }, MC.id);
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(s0));
    window.location.hash = "#einst";
    render(<App />);
    const s = screen.getByRole("switch", { name: "Wie sicher bist du? (Versuch)" });
    expect(s.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(s);
    expect(JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!).sicherheitAn).toBe(true);
    const oeffne = (hash: string) => { cleanup(); window.location.hash = hash; render(<App />); };
    oeffne("#ueben");
    fireEvent.click(knopf(/^Jetzt üben/));
    /* Dazwischen kann eine Zufallsaufgabe kommen, dort wird nicht gefragt. */
    for (let i = 0; i < 8 && !wahl("Geraten"); i++) fireEvent.click(knopf(/^Nächste Frage/));
    expect(wahl("Geraten")).toBeTruthy();
    oeffne("#markiert");
    fireEvent.click(knopf(/^Markierte üben/));
    waehle(true);
    fireEvent.click(wahl("Geraten")!);
    fireEvent.click(knopf("Lösung prüfen"));
    const e = JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!).fehlerDeck[MC.id];
    expect(e.streak).toBe(0);
    expect(Math.round((e.due - Date.now()) / 86_400_000)).toBe(3);
  });
});
