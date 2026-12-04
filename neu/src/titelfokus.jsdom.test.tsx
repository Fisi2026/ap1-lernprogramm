// @vitest-environment jsdom
/* N46-18/19: Tab-Titel je Bereich; beim Bereichswechsel Fokus auf die h1, nicht beim ersten Laden. */
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => { localStorage.clear(); window.location.hash = "#start"; });
afterEach(cleanup);

const h1 = () => screen.getByRole("heading", { level: 1 });

describe("Titel und Fokus je Bereich", () => {
  it("erstes Laden: Titel gesetzt, Fokus bleibt unberührt", () => {
    render(<App />);
    expect(document.title).toBe("Start – AP1-Lernprogramm");
    expect(document.activeElement).toBe(document.body);
  });

  it("Wechsel über die Schiene: neuer Titel, Fokus auf der h1", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Statistik" }));
    await waitFor(() => expect(document.title).toBe("Statistik – AP1-Lernprogramm"));
    expect(document.activeElement).toBe(h1());
    expect(h1().textContent).toBe("Statistik");
    await user.click(screen.getByRole("button", { name: "Startseite" }));
    await waitFor(() => expect(document.title).toBe("Start – AP1-Lernprogramm"));
    expect(document.activeElement).toBe(h1());
  });
});
