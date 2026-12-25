// @vitest-environment jsdom
/* TI0 (22.12.2026): der Tipp auf der Karteikarte – erst auf Klick, nur vor dem Pruefen, nie in der Simulation. */
import { describe, it, expect, afterEach, vi } from "vitest";
import { createRequire } from "node:module";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { Karteikarte } from "./Karteikarte";

/* wie in simulation.jsdom.test.tsx: #ueben oeffnet gleich die Karte statt der Auswahl */
vi.mock("@/kern/einstieg", async (orig) => ({ ...(await orig<typeof import("@/kern/einstieg")>()), weiterUeben: () => true }));

const TEXT = "Gehe die Angaben der Reihe nach durch.";
const ohne = { ...FRAGEN.find((f) => f.typ === "mc")!, tipp: undefined } as unknown as Frage;
const MC = { ...ohne, tipp: TEXT } as Frage;
const knopf = (name = "Tipp zeigen") => screen.queryByRole("button", { name });

afterEach(() => { cleanup(); localStorage.clear(); sessionStorage.clear(); });

describe("Tipp auf der Karte", () => {
  it("ohne Tipp gibt es keinen Knopf, auch nicht bei leerem Text", () => {
    render(<Karteikarte frage={ohne} nummer={1} />);
    expect(knopf()).toBeNull();
    cleanup();
    render(<Karteikarte frage={{ ...MC, tipp: "  " } as Frage} nummer={1} />);
    expect(knopf()).toBeNull();
  });

  it("steht erst nach dem Klick da, laesst sich ausblenden und wird angesagt", async () => {
    const nutzer = userEvent.setup({ delay: null });
    render(<Karteikarte frage={MC} nummer={1} />);
    expect(screen.queryByText(TEXT)).toBeNull();
    expect(knopf()!.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector('[data-teil="tipp"] output')).not.toBeNull();   // steht vorher da, sonst keine Ansage
    await nutzer.click(knopf()!);
    expect(screen.getByText(TEXT).closest("output")).toBeTruthy();
    expect(knopf("Tipp ausblenden")!.getAttribute("aria-expanded")).toBe("true");
    await nutzer.click(knopf("Tipp ausblenden")!);
    expect(screen.queryByText(TEXT)).toBeNull();
  });

  it("bleibt in der Abruf-Übung nach dem Aufdecken offen", async () => {
    const nutzer = userEvent.setup({ delay: null });
    render(<Karteikarte frage={MC} nummer={1} abruf />);
    await nutzer.click(knopf()!);
    await nutzer.click(screen.getByRole("button", { name: /Optionen zeigen/ }));
    expect(screen.getByText(TEXT)).toBeTruthy();
  });

  it("verschwindet nach dem Pruefen und fehlt im Verlauf; gebucht wird wie ohne Tipp", async () => {
    const nutzer = userEvent.setup({ delay: null });
    const buche = vi.fn();
    render(<Karteikarte frage={MC} nummer={1} buche={buche} />);
    await nutzer.click(knopf()!);
    expect(buche).not.toHaveBeenCalled();
    await nutzer.click(screen.getByRole("button", { name: "Aufgeben" }));
    expect(buche).toHaveBeenCalledTimes(1);
    expect(document.querySelector('[data-teil="tipp"]')).toBeNull();
    cleanup();
    render(<Karteikarte frage={MC} nummer={1} herkunft="verlauf" />);
    expect(knopf()).toBeNull();
  });
});

it("Simulation: kein Tipp, auch wenn jede Frage einen hat", async () => {
  const alt = FRAGEN.map((f) => f.tipp);
  try {
    for (const f of FRAGEN) f.tipp = TEXT;
    history.replaceState(null, "", "#ueben");
    const nutzer = userEvent.setup({ delay: null });
    render(<App />);
    expect(knopf()).not.toBeNull();   // Gegenprobe: die Uebungskarte zeigt ihn
    await nutzer.click(screen.getByRole("button", { name: "Prüfungssimulation" }));
    await nutzer.click(screen.getByRole("button", { name: "Prüfung starten" }));
    for (const b of screen.getAllByRole("button", { name: /^Frage \d+$/ }).slice(0, 12)) {
      await nutzer.click(b);
      expect(document.querySelector('[data-teil="tipp"]')).toBeNull();
      expect(document.body.textContent).not.toContain(TEXT);
    }
  } finally {
    FRAGEN.forEach((f, i) => { const t = alt[i]; if (t === undefined) delete f.tipp; else f.tipp = t; });
  }
});

it("Tipp-Regeln: Gegenprobe gruen, kein Tipp im Pool verraet die Loesung (tools/tipp_regeln.js)", () => {
  const regeln = createRequire(import.meta.url)("../../../tools/tipp_regeln.js") as { probe: () => number; fehler: (f: Frage) => string[] };
  expect(regeln.probe()).toBe(0);
  expect(FRAGEN.flatMap((f) => regeln.fehler(f).map((t) => `${f.id}: ${t}`))).toEqual([]);
});
