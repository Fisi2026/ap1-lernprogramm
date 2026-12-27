// @vitest-environment jsdom
/* CR3 (23.12.2026): zwei Mängel der Auswertung – die benötigte Zeit nach einem Ruhezustand und die Nachbuchung,
   wenn inzwischen in einem anderen Tab eine zweite Prüfung dazugekommen ist. */
import { useEffect } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Simulation } from "./Simulation";
import { useLernstand, type StandHaken } from "@/huelle/useLernstand";
import type { Frage } from "@/daten/typen";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";

let haken: StandHaken;
function Buehne({ pool }: { pool: readonly Frage[] }) {
  const lernstand = useLernstand();
  useEffect(() => { haken = lernstand; });
  return <Simulation lernstand={lernstand} pool={pool} />;
}
const offenPool = () => ["M01", "M02", "M03", "M04", "M05", "M06", "M07"].flatMap((modul, m) =>
  Array.from({ length: 6 }, (_, i) => ({
    id: `${modul}-T${i}`, typ: "freitext", modul, thema: `T${m}${i}`, frage: `Erklären Sie ${m}${i}.`,
    musterloesung: "Muster.", schwierigkeit: 2, gebiet: "G", pruefungsteil: "AP1",
  }) as unknown as Frage));
const verlauf = () => (JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as { simHistorie: { punkte: number; zeitSek: number }[] }).simHistorie;

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simAnzahl: 12, simDauerMin: 90 })); });
afterEach(() => { vi.useRealTimers(); cleanup(); });

describe("CR3: Auswertung der Simulation", () => {
  it("nach einem Ruhezustand steht die ganze Prüfungszeit da, nicht die Zeit beim letzten Tick", async () => {
    const n = userEvent.setup({ delay: null });
    vi.useFakeTimers({ now: new Date(2026, 9, 17, 9, 0, 0), toFake: ["Date", "setInterval", "clearInterval"] });
    render(<Buehne pool={offenPool()} />);
    await n.click(screen.getByRole("button", { name: "Prüfung starten" }));
    await act(() => vi.advanceTimersByTimeAsync(60_000));
    vi.setSystemTime(new Date(2026, 9, 17, 14, 0, 0));   // Deckel zu, fünf Stunden später wieder auf
    await act(() => vi.advanceTimersByTimeAsync(1000));
    expect(await screen.findByText("Ergebnis je Aufgabe")).toBeTruthy();
    expect(verlauf()[0]!.zeitSek).toBe(5400);
  });

  it("die Selbstbewertung ändert den eigenen Eintrag, nicht den einer später dazugekommenen Prüfung", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Buehne pool={offenPool()} />);
    await n.click(screen.getByRole("button", { name: "Prüfung starten" }));
    await n.click(screen.getByRole("button", { name: "Abgeben" }));
    await n.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    act(() => haken.aendere((s) => ({
      ...s, simHistorie: [...s.simHistorie, { datum: "2026-12-23", prozent: 77, note: "3", punkte: 77, gesamt: 100, zeitSek: s.simHistorie[0]!.zeitSek }],
    })));
    const klappe = [...document.querySelectorAll<HTMLElement>('[data-slot="accordion-trigger"]')]
      .find((k) => /— T\d\d$/.test(k.textContent ?? ""))!;   // N1: leer abgegeben, trotzdem noch bewertbar
    await n.click(klappe);
    await n.click(await screen.findByRole("button", { name: /^Wusste ich$/ }, { timeout: 5000 }));
    expect(verlauf()[1]).toMatchObject({ punkte: 77 });
    expect(verlauf()[0]!.punkte).toBeGreaterThan(0);
  });
});
