// @vitest-environment jsdom
/* A68 (Nutzer-Entscheide 18.12.2026): unter 768 px steht die untere Leiste statt der Schiene, der
   Gebiets-Filter ist zu und die Statistik zeigt je Gebiet zwei Zeilen statt der Tabelle.
   jsdom kennt kein `matchMedia` – hier wird es je Fall gesetzt; ohne Stub gilt „breit" (alle übrigen Tests). */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { SCHMAL_ABFRAGE, istSchmal } from "./useSchmal";

function breite(schmal: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: q === SCHMAL_ABFRAGE && schmal, media: q,
    addEventListener: () => {}, removeEventListener: () => {},
  }));
}

beforeEach(() => { localStorage.clear(); cleanup(); history.replaceState(null, "", "#start"); });
afterEach(() => { vi.unstubAllGlobals(); });

describe("useSchmal", () => {
  it("ohne matchMedia gilt breit; mit Treffer schmal", () => {
    vi.stubGlobal("matchMedia", undefined);
    expect(istSchmal()).toBe(false);
    breite(true);
    expect(istSchmal()).toBe(true);
    breite(false);
    expect(istSchmal()).toBe(false);
  });
});

describe("Navigation", () => {
  it("breit: die Schiene (16 Knöpfe mit Einstellungen vor der Klausur, sonst 15) – keine untere Leiste", () => {
    breite(false);
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Bereiche" });
    expect(within(nav).queryByRole("button", { name: "Mehr Bereiche" })).toBeNull();
    expect(within(nav).getAllByRole("button").length).toBeGreaterThanOrEqual(15);
  });

  it("schmal: genau EINE Navigation mit Start, Üben, Simulation, Statistik und Mehr", () => {
    breite(true);
    render(<App />);
    expect(screen.getAllByRole("navigation", { name: "Bereiche" })).toHaveLength(1);
    const nav = screen.getByRole("navigation", { name: "Bereiche" });
    expect(within(nav).getAllByRole("button").map((b) => b.getAttribute("aria-label")))
      .toEqual(["Startseite", "Üben", "Simulation", "Statistik", "Mehr Bereiche"]);
    /* WCAG 2.5.3: die sichtbare Beschriftung steht im Namen. */
    for (const b of within(nav).getAllByRole("button")) expect(b.getAttribute("aria-label")!).toContain(b.textContent!);
    expect(within(nav).getByRole("button", { name: "Startseite" }).getAttribute("aria-current")).toBe("page");
  });

  it("schmal: „Mehr“ öffnet die übrigen Bereiche samt Einstellungen; ein Klick wechselt und schließt", async () => {
    breite(true);
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Bereiche" });
    await userEvent.click(within(nav).getByRole("button", { name: "Mehr Bereiche" }));
    const blatt = screen.getByRole("dialog", { name: "Mehr Bereiche" });
    const namen = within(blatt).getAllByRole("button").map((b) => b.textContent).filter((t) => t);
    for (const n of ["Tagesserie", "Fehler-Deck", "Markierte Fragen", "Rechen-Generator", "Netzplan", "Gantt",
                     "Suche", "Glossar", "Spickzettel", "Kurzseiten", "Kurs", "Statistik", "Einstellungen"].filter((n) => n !== "Statistik")) {
      expect(namen).toContain(n);
    }
    expect(namen).not.toContain("Üben");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Mehr Bereiche");
    await userEvent.click(within(nav).getByRole("button", { name: "Mehr Bereiche" }));
    await userEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Glossar" }));
    expect(location.hash).toBe("#glossar");
    expect(screen.queryByRole("dialog")).toBeNull();
    /* Der aktive Bereich liegt im Blatt – „Mehr“ ist hervorgehoben, aber keine Seite. */
    const mehr = within(nav).getByRole("button", { name: "Mehr Bereiche" });
    expect(mehr.getAttribute("aria-current")).toBeNull();
    expect(mehr.className).toContain("text-sidebar-foreground");
    /* Nach dem Wechsel liegt der Fokus NICHT auf „Mehr“ (er gehört der Überschrift des Bereichs). */
    expect(document.activeElement).not.toBe(mehr);
  });
});

describe("Gebiets-Filter", () => {
  it("schmal: zu, die Zeile sagt die Wahl und die Zahl; aufgeklappt sind die Gebiete da", async () => {
    breite(true);
    history.replaceState(null, "", "#ueben");
    render(<App />);
    const schalter = await screen.findByText(/Gewählt:/);
    const knopf = schalter.closest("button")!;
    expect(knopf.textContent).toMatch(/Gewählt: alles im Teil · \d+ Fragen/);
    expect(screen.queryByRole("group", { name: "Gebiete" })).toBeNull();
    await userEvent.click(knopf);
    const gebiete = screen.getByRole("group", { name: "Gebiete" });
    await userEvent.click(within(gebiete).getByText("A3").closest("button")!);
    expect(knopf.textContent).toMatch(/Gewählt: A3 · \d+ Fragen/);
    expect(knopf.textContent).toContain("zuklappen");
  });

  it("breit: offen wie bisher, kein Schalter", async () => {
    breite(false);
    history.replaceState(null, "", "#ueben");
    render(<App />);
    expect(await screen.findByRole("group", { name: "Gebiete" })).toBeTruthy();
    expect(screen.queryByText(/Gewählt:/)).toBeNull();
  });
});

describe("Statistik je Gebiet", () => {
  it("schmal: Liste statt Tabelle, jedes Gebiet gleich gebaut (Code, Kurzname, Wert, zweite Zeile)", async () => {
    breite(true);
    history.replaceState(null, "", "#stat");
    render(<App />);
    const liste = await screen.findByRole("list", { name: "Je Prüfungsgebiet" });
    expect(screen.queryByRole("table")).toBeNull();
    const zeilen = within(liste).getAllByRole("listitem");
    expect(zeilen.map((z) => z.getAttribute("data-gebiet"))).toEqual(["A1", "A2", "A3", "A4", "A5", "B1", "B2", "B3"]);
    for (const z of zeilen) {
      expect(z.children).toHaveLength(4);
      expect(z.textContent).toContain("noch nichts geübt");
    }
    expect(zeilen[5]!.children[1]!.textContent).toBe("IT-Systeme");
  });

  it("breit: die Tabelle bleibt", async () => {
    breite(false);
    history.replaceState(null, "", "#stat");
    render(<App />);
    expect(await screen.findByRole("table")).toBeTruthy();
    expect(screen.queryByRole("list", { name: "Je Prüfungsgebiet" })).toBeNull();
  });
});

describe("Kopf (A68-Nachtrag)", () => {
  it("schmal: Titel ohne Untertitel; breit: mit Untertitel", () => {
    breite(true);
    history.replaceState(null, "", "#stat");
    const { unmount } = render(<App />);
    const kopfSchmal = screen.getByRole("banner");
    expect(within(kopfSchmal).getByRole("heading", { level: 1 }).textContent).toBe("Statistik");
    expect(kopfSchmal.querySelector("p")).toBeNull();
    unmount();
    breite(false);
    render(<App />);
    expect(screen.getByRole("banner").querySelector("p")!.textContent).toBe("Bereitschaft je Prüfungsgebiet");
  });
});

describe("Hinweise unten (A68-Proben)", () => {
  it("schmal: „Umgestellt“ sitzt über der Leiste, breit am unteren Rand", () => {
    for (const schmal of [true, false]) {
      cleanup();
      localStorage.setItem("fisi_ap1_stand", JSON.stringify({ version: 1 }));
      breite(schmal);
      render(<App />);
      const s = screen.getByRole("region", { name: "Umgestellt" });
      expect(s.className.includes("bottom-0")).toBe(!schmal);
      expect(s.className.includes("bottom-[calc(3.5rem")).toBe(schmal);
      localStorage.clear();
    }
  });
});
