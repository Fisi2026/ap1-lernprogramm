// @vitest-environment jsdom
/* A67 T4: der anklickbare Verweis auf der Rueckseite – Dialog ueber der Karte, Esc, Rueckfrage vor „Ganzes Modul lesen“. */
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Verweistext } from "./Verweistext";

beforeEach(() => { window.location.hash = ""; });
afterEach(cleanup);

const TEXT = "Siehe Modul 03, Abschnitt 3.1 und 3.3 – Titel";

describe("Verweistext", () => {
  it("textContent bleibt zeichengleich, je Nummer ein Knopf", () => {
    const { container } = render(<p><Verweistext text={TEXT} /></p>);
    expect(container.textContent).toBe(TEXT);
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });
  it("Klick oeffnet den Dialog mit Abschnitt 3.1, Esc schliesst und der Fokus kehrt zurueck", async () => {
    render(<p><Verweistext text={TEXT} /></p>);
    const knopf = screen.getAllByRole("button")[0]!;
    await userEvent.click(knopf);
    const d = await screen.findByRole("dialog");
    expect(within(d).getByText(/Abschnitt 3\.1/)).toBeTruthy();
    expect(await within(d).findByRole("heading", { name: /^3\.1 / })).toBeTruthy();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(knopf);
  });
  it("Ganzes Modul lesen fragt erst; Abbrechen aendert die Adresse nicht, Weiter setzt #kurs=3.3", async () => {
    render(<p><Verweistext text={TEXT} /></p>);
    await userEvent.click(screen.getAllByRole("button")[1]!);
    const d = await screen.findByRole("dialog");
    await userEvent.click(within(d).getByRole("button", { name: "Ganzes Modul lesen" }));
    expect(within(d).getByText("Die Karte wird verlassen – weiter?")).toBeTruthy();
    await userEvent.click(within(d).getByRole("button", { name: "Abbrechen" }));
    expect(window.location.hash).toBe("");
    await userEvent.click(within(d).getByRole("button", { name: "Ganzes Modul lesen" }));
    await userEvent.click(within(d).getByRole("button", { name: "Weiter" }));
    expect(window.location.hash).toBe("#kurs=3.3");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("ein Verweis ohne Ziel bleibt reiner Text", () => {
    render(<p><Verweistext text="Siehe Modul 03" /></p>);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
