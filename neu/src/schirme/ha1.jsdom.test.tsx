// @vitest-environment jsdom
/* HA1 (Große Prüfung, 23.12.2026): Bedienung am Handy (unter 768 px) – Reihenfolge der Karteikarte, zugeklappte
   Fragenübersicht, Rückfrage vor der Abgabe, „Suche“ vorn. Größen misst nur der Browser (`funde/HA1.md`). */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { SCHMAL_ABFRAGE } from "@/huelle/useSchmal";
import { LS_SCHLUESSEL } from "@/kern/stand";

function breite(schmal: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: q === SCHMAL_ABFRAGE && schmal, media: q, addEventListener: () => {}, removeEventListener: () => {},
  }));
}
function oeffne(hash: string) {
  history.replaceState(null, "", hash);
  return render(<App />);
}
const historie = () => (JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}").simHistorie ?? []).length;

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); cleanup(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Karteikarte: Rückseite, Notiz und Melden", () => {
  it.each([[true, "nach"], [false, "vor"]])("schmal=%s: %s den Antworten, genau einmal", async (schmal, lage) => {
    breite(schmal);
    oeffne("#frage=M03-003");
    const antwort = (await screen.findAllByRole("radio"))[0]!;
    const fuss = document.querySelectorAll('[data-teil="rueckseite"]');
    expect(fuss).toHaveLength(1);
    expect(screen.getAllByText("Eigene Notiz")).toHaveLength(1);
    const danach = !!(antwort.compareDocumentPosition(fuss[0]!) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(danach).toBe(lage === "nach");
  });
});

describe("Drehen des Handys", () => {
  /** matchMedia, das umschaltet und die Hörer ruft – wie ein echtes Drehen. */
  function drehbar() {
    let schmal = true;
    const hoerer = new Set<() => void>();
    vi.stubGlobal("matchMedia", (q: string) => ({
      get matches() { return q === SCHMAL_ABFRAGE && schmal; }, media: q,
      addEventListener: (_: string, h: () => void) => { hoerer.add(h); },
      removeEventListener: (_: string, h: () => void) => { hoerer.delete(h); },
    }));
    return (s: boolean) => { act(() => { schmal = s; hoerer.forEach((h) => h()); }); };
  }

  it("Karteikarte: das Notizfeld bleibt dasselbe Element, offen und im Fokus", async () => {
    const drehe = drehbar();
    oeffne("#frage=M03-003");
    await userEvent.click(await screen.findByRole("button", { name: "Eigene Notiz" }));
    const feld = screen.getByRole("textbox", { name: "Eigene Notiz zu dieser Frage" });
    await userEvent.type(feld, "Merksatz");
    drehe(false);
    expect(screen.queryByRole("button", { name: "Mehr Bereiche" })).toBeNull();   // wirklich breit
    expect(screen.getByRole("textbox", { name: "Eigene Notiz zu dieser Frage" })).toBe(feld);
    expect(document.activeElement).toBe(feld);
  });

  it("Simulation: Drehen allein rollt nicht", async () => {
    const drehe = drehbar();
    drehe(false);
    oeffne("#sim");
    await userEvent.click(await screen.findByRole("button", { name: "Prüfung starten" }));
    const rolle = screen.getByLabelText("Restzeit").closest<HTMLElement>(".overflow-auto")!;
    rolle.scrollTop = 500;
    drehe(true);
    expect(screen.getByRole("button", { name: /Alle Fragen/ })).toBeTruthy();
    expect(rolle.scrollTop).toBe(500);
  });
});

describe("Prüfungssimulation am Handy", () => {
  async function starte(schmal: boolean) {
    breite(schmal);
    oeffne("#sim");
    await userEvent.click(await screen.findByRole("button", { name: "Prüfung starten" }));
  }

  it("schmal: Übersicht zu, zeigt den Stand; ein Sprung klappt zu, rollt nach oben und setzt den Fokus auf die Frage", async () => {
    await starte(true);
    expect(screen.queryByRole("button", { name: "Frage 2" })).toBeNull();
    const schalter = screen.getByRole("button", { name: /Alle Fragen/ });
    expect(schalter.textContent).toMatch(/0 von \d+ beantwortet/);
    await userEvent.click(screen.getByRole("button", { name: "Später prüfen" }));
    expect(schalter.textContent).toContain("1 markiert");
    await userEvent.click(schalter);
    const rolle = schalter.closest<HTMLElement>(".overflow-auto")!;
    rolle.scrollTop = 300;
    await userEvent.click(screen.getByRole("button", { name: "Frage 7" }));
    expect(screen.getByText(/^Frage 7 \/ \d+$/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Frage 2" })).toBeNull();
    expect(rolle.scrollTop).toBe(0);
    /* EA4-19 (24.12.2026): beim Fragewechsel geht der Fokus auf die neue Frage, vorher blieb er am Schalter. */
    expect(document.activeElement?.getAttribute("aria-label")).toMatch(/^Frage 7 von \d+$/);
  });

  it("breit: Übersicht offen wie bisher, Blättern rollt nicht", async () => {
    await starte(false);
    const knopf = screen.getByRole("button", { name: "Frage 7" });
    const rolle = knopf.closest<HTMLElement>(".overflow-auto")!;
    rolle.scrollTop = 300;
    await userEvent.click(knopf);
    expect(rolle.scrollTop).toBe(300);
    expect(screen.queryByRole("button", { name: /Alle Fragen/ })).toBeNull();
  });

  it("Abgeben fragt nach, nennt offene und markierte Fragen; Abbrechen lässt alles stehen", async () => {
    await starte(true);
    await userEvent.click(screen.getByRole("button", { name: "Später prüfen" }));
    await userEvent.click(screen.getByRole("button", { name: "Abgeben" }));
    const dialog = screen.getByRole("dialog", { name: "Prüfung abgeben?" });
    expect(dialog.textContent).toMatch(/(\d+) von \1 Fragen sind noch offen\. 1 ist zum späteren Prüfen markiert\./);
    await userEvent.click(within(dialog).getByRole("button", { name: "Weiter bearbeiten" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(historie()).toBe(0);
    await userEvent.click(screen.getByRole("button", { name: "Abgeben" }));
    await userEvent.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    expect(historie()).toBe(1);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("die abgelaufene Uhr gibt auch bei offener Rückfrage ab", async () => {
    await starte(true);
    await userEvent.click(screen.getByRole("button", { name: "Abgeben" }));
    const jetzt = Date.now();
    vi.spyOn(Date, "now").mockReturnValue(jetzt + 91 * 60_000);
    await act(async () => { await new Promise((r) => { setTimeout(r, 1200); }); });
    vi.restoreAllMocks();
    expect(historie()).toBe(1);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("Untere Leiste", () => {
  it("„Mehr“ beginnt mit der Suche, kein Bereich fehlt oder doppelt", async () => {
    breite(true);
    oeffne("#start");
    await userEvent.click(screen.getByRole("button", { name: "Mehr Bereiche" }));
    const alle = within(screen.getByRole("dialog")).getAllByRole("button").map((b) => b.textContent!);
    expect(alle, "KE1: Schließknopf auf Deutsch").toContain("Schließen");
    const namen = alle.filter((t) => t !== "Schließen");
    expect(namen[0]).toBe("Suche");
    expect(new Set(namen).size).toBe(namen.length);
    expect(namen).toContain("Kurs");
  });
});
