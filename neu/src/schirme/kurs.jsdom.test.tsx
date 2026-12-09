// @vitest-environment jsdom
/* A67 T4: der Kurs-Bereich – Sprung auf den Abschnitt, Hinweis bei ungueltigem Ziel, Uebersicht. */
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Kurs } from "./Kurs";

afterEach(cleanup);

describe("Kurs", () => {
  it("#kurs=3.1: Ueberschrift 3.1 steht im Dokument und hat den Fokus", async () => {
    render(<Kurs ziel="3.1" geheZu={() => {}} />);
    const h = document.getElementById("kurs-3-1");
    expect(h).toBeTruthy();
    expect(document.activeElement).toBe(h);
  });
  it("#kurs=9.9: sagt es selbst, zeigt die Uebersicht, keine Ueberschrift 9.9", () => {
    render(<Kurs ziel="9.9" geheZu={() => {}} />);
    expect(screen.getByRole("alert").textContent).toContain("Abschnitt 9.9 gibt es nicht");
    expect(document.getElementById("kurs-9-9")).toBeNull();
    expect(screen.getByRole("navigation", { name: "Module" })).toBeTruthy();
  });
  it("ohne Ziel: acht Module, ein Klick auf einen Abschnitt ruft geheZu mit der Nummer", async () => {
    const geheZu = vi.fn();
    render(<Kurs ziel={null} geheZu={geheZu} />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(8);
    await userEvent.click(screen.getAllByRole("button", { name: /^3\.1 / })[0]!);
    expect(geheZu).toHaveBeenCalledWith("kurs", null, "3.1");
  });
  it("Zielwechsel im selben Bereich springt erneut (Fokus wandert)", () => {
    const { rerender } = render(<Kurs ziel="3.1" geheZu={() => {}} />);
    rerender(<Kurs ziel="3.2" geheZu={() => {}} />);
    expect(document.activeElement).toBe(document.getElementById("kurs-3-2"));
  });
});
