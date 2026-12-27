// @vitest-environment jsdom
/* KS5: die Kurzseiten durch die echte App – Uebersicht, Seite, Sprung, Aufklapper, Weg in den Kurs, Suche. */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { KURZSEITEN } from "./kurzmodul";
import { merkeSuchtext } from "./suchtext";

const start = (adresse: string) => { history.replaceState(null, "", adresse); render(<App />); return userEvent.setup({ delay: null }); };
beforeEach(() => { localStorage.clear(); merkeSuchtext(""); });
afterEach(cleanup);

describe("Kurzseiten", () => {
  it("Uebersicht: jede Seite ein Knopf; ein Klick oeffnet sie, „Alle Kurzseiten“ fuehrt zurueck", async () => {
    const n = start("#kurz");
    const liste = screen.getByRole("navigation", { name: "Kurzseiten" });
    expect(within(liste).getAllByRole("button").map((b) => b.textContent)).toEqual(KURZSEITEN.map((s) => s.titel));
    await n.click(within(liste).getByRole("button", { name: /^Formelsammlung/ }));
    expect(location.hash).toBe("#kurz=formeln");
    const h = screen.getByRole("heading", { level: 2, name: /^Formelsammlung/ });
    expect(document.activeElement).toBe(h);
    expect(screen.queryByRole("alert")).toBeNull();
    await n.click(screen.getByRole("button", { name: "Alle Kurzseiten" }));
    expect(screen.getByRole("navigation", { name: "Kurzseiten" })).toBeTruthy();
    expect(document.activeElement, "KE1: Fokus auf der Überschrift, nicht verloren").toBe(screen.getByRole("heading", { level: 1 }));
  });

  it("KE1: auch „Alle Module“ im Kurs setzt den Fokus auf die Überschrift, das erste Laden nicht", async () => {
    const n = start("#kurs=3.1");
    await n.click(screen.getByRole("button", { name: "Alle Module" }));
    expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1 }));
    cleanup();
    start("#kurz");
    expect(document.activeElement).toBe(document.body);
  });

  it("zwei Themen mit derselben Kursnummer: der Knopf springt auf das richtige", async () => {
    const n = start("#kurz=03");
    await n.click(within(screen.getByRole("navigation", { name: "Themen dieser Seite" })).getByRole("button", { name: /OSI-Modell/ }));
    expect(location.hash).toBe("#kurz=03/osi-modell-und-protokolle".replaceAll("/", "%2F"));
    const h = document.activeElement!;
    expect(h.textContent).toBe("3.2 OSI-Modell und Protokolle");
    /* Noch einmal derselbe Knopf: die Adresse bleibt, der Sprung kommt trotzdem. */
    await n.click(screen.getByRole("button", { name: /OSI-Modell/ }));
    expect(document.activeElement).toBe(h);
  });

  it("Antworten sind zugeklappt; der Kursverweis oeffnet den Abschnitt im Kurs", async () => {
    const n = start("#kurz=01");
    const auf = [...document.querySelectorAll("details")];
    expect(auf.length).toBeGreaterThan(5);
    expect(auf.every((d) => !d.open)).toBe(true);
    expect(screen.getByRole("link", { name: "Kurs 1.2" }).getAttribute("href")).toBe("#kurs=1.2");
    await n.click(screen.getByRole("link", { name: "Kurs 1.2" }));
    expect(location.hash).toBe("#kurs=1.2");
    expect(document.activeElement?.id).toBe("kurs-1-2");
  });

  it("unbekanntes Ziel sagt es: ohne Seite mit Uebersicht, ohne Thema mit der Seite", () => {
    start("#kurz=44");
    expect(screen.getByRole("alert").textContent).toContain("„44“ gibt es bei den Kurzseiten nicht");
    expect(screen.getByRole("navigation", { name: "Kurzseiten" })).toBeTruthy();
    cleanup();
    start("#kurz=05/nix");
    expect(screen.getByRole("alert").textContent).toContain("05/nix");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(KURZSEITEN[4]!.titel);
  });

  it("Seite 08 zeigt den AP2-Hinweis vor dem ersten Thema", () => {
    start("#kurz=08");
    const hinweis = screen.getAllByText(/AP2/)[0]!;
    const thema = screen.getAllByRole("heading", { level: 3 })[0]!;
    expect(hinweis.compareDocumentPosition(thema) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Suchtreffer nennt die Seite und fuehrt auf das Thema", async () => {
    const n = start("#suche");
    await n.type(screen.getByRole("searchbox", { name: "Überall suchen" }), "Zehnerregel Qualitätskosten");
    const t = within(screen.getByRole("list", { name: "Treffer Kurzseiten" })).getAllByRole("listitem")[0]!;
    expect(t.textContent).toContain("Kurzseite 05");
    await n.click(within(t).getByRole("button"));
    expect(document.activeElement?.textContent).toBe("5.1 Qualitätskosten und Zehnerregel");
  });
});
