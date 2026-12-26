// @vitest-environment jsdom
/* G2 (16.12.2026, PLAN_IHK_TYPEN 3): der Schirm nach der Abgabe zeigt bei neuen Typen die Bestaetigung statt der drei
   Knoepfe; Vorschlaege zaehlen bis zur Entscheidung vorlaeufig mit (S1, 25.12.2026), das Fehler-Deck bucht erst beim Abschluss.
   ⚠️ `felder` steht noch nicht in `SIM_ZUSATZ` (schreibt die Leitung) – der Test haengt ihn hier per Mock an. */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Simulation } from "./Simulation";
import { useLernstand } from "@/huelle/useLernstand";
import type { Frage } from "@/daten/typen";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";

vi.mock("@/kern/tabellen/simtypen", async (orig) => {
  const m = await orig<typeof import("@/kern/tabellen/simtypen")>();
  return { ...m, SIM_TYPEN_AP1: [...m.SIM_TYPEN_AP1, "felder"] };
});

function Buehne({ pool }: { pool: readonly Frage[] }) {
  return <Simulation lernstand={useLernstand()} pool={pool} />;
}
const deck = (): string[] => Object.keys((JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as { fehlerDeck: object }).fehlerDeck);
const mod = ["M01", "M04", "M03", "M05"];
const pool = (): Frage[] => mod.flatMap((m, a) => Array.from({ length: 4 }, (_, i) => JSON.parse(JSON.stringify({
  id: `${m}-fe${i}`, modul: m, thema: m === "M04" ? "Netzwerkgrundlagen" : "Thema", typ: "felder", frage: `Tabelle Nr. ${a}-${i}`,
  schwierigkeit: 2, gebiet: "G", pruefungsteil: "AP1", spalten: ["Verfahren", "Wert"],
  zeilen: [[{ fest: "RAID 1" }, { id: "t", art: "text", punkte: 2, begriffe: ["Spiegelung"], muster: "Spiegelung" }]],
}))));

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(leererStand())); });
afterEach(() => { cleanup(); });

const historie = (): Array<Record<string, unknown>> => (JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as { simHistorie: Array<Record<string, unknown>> }).simHistorie;
const stand = () => screen.getByText(/^[\d.,]+ \/ \d+$/).textContent;

describe("Simulation: Bestaetigung neuer Typen nach der Abgabe", () => {
  it("Hinweis, Abzeichen „offen – bestätigen“, der Vorschlag zaehlt vorlaeufig, das Urteil sofort; Verlauf erst nach dem Abschluss", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Buehne pool={pool()} />);
    const feld = screen.getByLabelText("Fragen insgesamt");
    await n.clear(feld);
    await n.type(feld, "12");
    await n.click(screen.getByRole("button", { name: "Prüfung starten" }));
    /* die erste Tabellenfrage beantworten (die Pruefung mischt Fall-Teilaufgaben bei) */
    for (const knopf of screen.getAllByRole("button", { name: /^Frage \d+$/ })) {
      await n.click(knopf);
      if (screen.queryByText(/^Tabelle Nr/)) { await n.type(await screen.findByRole("textbox", {}, { timeout: 5000 }), "Spiegelung"); break; }
    }
    await n.click(screen.getByRole("button", { name: "Abgeben" }));
    await n.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    expect(screen.getByText(/1 Aufgabe wartet auf deine Bestätigung/)).toBeTruthy();
    expect(deck().some((id) => id.includes("-fe"))).toBe(true);   // unbeantwortete Tabellen: sicher ✗, sofort gebucht
    const vorher = deck();
    const klappe = [...document.querySelectorAll<HTMLElement>('[data-slot="accordion-trigger"]')]
      .find((k) => /^offen – bestätigen/.test(k.textContent ?? ""))!;
    expect(klappe).toBeTruthy();
    const punkte = stand();
    expect(punkte).not.toMatch(/^0 /);                       // S1: „Spiegelung“ ist erkannt und zaehlt vorlaeufig
    expect(historie()).toMatchObject([{ vorlaeufig: true }]);
    await n.click(klappe);
    expect(await screen.findByText("Vorläufig 2 von 2 Punkten", {}, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByText(/zählt ein erkannter Punkt vorläufig mit/)).toBeTruthy();
    await n.click(screen.getByRole("button", { name: /: trifft nicht zu$/ }));
    expect(stand()).toMatch(/^0 /);                          // abgelehnt: gilt sofort
    expect(deck()).toEqual(vorher);                          // gebucht wird erst beim Abschluss
    await n.click(screen.getByRole("button", { name: /: trifft zu$/ }));
    expect(stand()).toBe(punkte);
    await n.click(screen.getByRole("button", { name: "Bewertung abschließen" }));
    expect(klappe.textContent).toMatch(/^richtig/);
    expect(stand()).toBe(punkte);
    expect(historie()[0]).not.toHaveProperty("vorlaeufig");
    expect(screen.queryByText(/wartet auf deine Bestätigung/)).toBeNull();
    expect(deck()).toEqual(vorher);   // voll bestaetigt: nichts Neues im Deck
  });
});

/* S5 (Nutzer-Entscheid 25.12.2026 Nr. 12): Pseudocode-Fragen in der Simulation. */
describe("Simulation: Pseudocode", () => {
  const codePool = (): Frage[] => mod.flatMap((m) => Array.from({ length: 4 }, (_, i) => JSON.parse(JSON.stringify({
    id: `${m}-co${i}`, modul: m, thema: "Thema", typ: "code", sprache: "pseudocode", frage: `Korrigiere den Code ${m}-${i}.`,
    schwierigkeit: 2, gebiet: "G", pruefungsteil: "AP1", vorgabe: "solange i < n\nende", musterloesung: "solange i <= n\nende",
    zeilen: [{ id: "a", punkte: 2, soll: ["solange i <= n"] }],
  }))));

  it("die Vorgabe steht im Feld, die Musterloesung erst nach der Abgabe; eine erkannte Zeile zaehlt sofort", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Buehne pool={codePool()} />);
    const zahl = screen.getByLabelText("Fragen insgesamt");
    await n.clear(zahl);
    await n.type(zahl, "12");
    await n.click(screen.getByRole("button", { name: "Prüfung starten" }));
    for (const knopf of screen.getAllByRole("button", { name: /^Frage \d+$/ })) {
      await n.click(knopf);
      if (screen.queryByText(/^Korrigiere den Code/)) break;
    }
    const feld = await screen.findByRole<HTMLTextAreaElement>("textbox", { name: "Dein Code" }, { timeout: 5000 });
    expect(feld.value).toBe("solange i < n\nende");
    expect(screen.queryByText("Musterlösung")).toBeNull();
    await n.clear(feld);
    await n.type(feld, "solange i <= n\nende");
    await n.click(screen.getByRole("button", { name: "Abgeben" }));
    await n.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    expect(stand()).not.toMatch(/^0 /);
    expect(screen.queryByText(/wartet auf deine Bestätigung/)).toBeNull();
    expect(deck().filter((id) => id.includes("-co")).length).toBeGreaterThan(0);   // die leeren sind sicher falsch
  });
});
