// @vitest-environment jsdom
/* A3 (Große Prüfung, 23.12.2026): Aussehen bei 390, 768 und 1280 px und Handy quer. Größen misst nur der Browser
   (`funde/A3.md`); hier steht, was sich am Baum festhalten lässt. */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, cleanup, act, renderHook } from "@testing-library/react";
import { Kopf } from "@/huelle/Kopf";
import { FLACH_ABFRAGE, SCHMAL_ABFRAGE } from "@/huelle/useSchmal";
import { useTageswechsel } from "@/huelle/useTageswechsel";
import { spaltenbreiten } from "@/kern/kursmd";
import { Kurstext } from "./Kurstext";

const treffer = (...fragen: string[]) => vi.stubGlobal("matchMedia", (q: string) => ({
  matches: fragen.includes(q), media: q, addEventListener: () => {}, removeEventListener: () => {},
}));
const zeigeKopf = () => render(
  <Kopf titel="Üben" untertitel="Karteikasten" messwerte={[{ wert: "3/20", bezeichnung: "heute" }]} faelligeKarten={4} />);
const steht = (a: Element, b: Element) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

beforeEach(() => { cleanup(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Kopf", () => {
  it("am Handy steht das Fehler-Deck neben dem Titel, sonst hinter den Zahlen – immer genau einmal", () => {
    treffer(SCHMAL_ABFRAGE);
    zeigeKopf();
    expect(steht(screen.getByText(/Fehler-Deck fällig/), screen.getByText("heute"))).toBe(true);
    cleanup();
    treffer();
    zeigeKopf();
    expect(steht(screen.getByText("heute"), screen.getByText(/Fehler-Deck fällig/))).toBe(true);
  });

  it("Handy quer: kompakt ohne Untertitel; am PC mit Untertitel", () => {
    treffer(FLACH_ABFRAGE);
    zeigeKopf();
    expect(screen.queryByText("Karteikasten")).toBeNull();
    cleanup();
    treffer();
    zeigeKopf();
    expect(screen.getByText("Karteikasten")).toBeTruthy();
  });
});

describe("useTageswechsel", () => {
  it("zeichnet um Mitternacht neu, auch am zweiten Tag", () => {
    vi.useFakeTimers({ now: new Date(2026, 11, 23, 23, 59, 0) });
    const { result } = renderHook(() => useTageswechsel());
    expect(result.current).toContain("23 2026");
    act(() => { vi.advanceTimersByTime(62_000); });
    expect(result.current).toContain("24 2026");
    act(() => { vi.advanceTimersByTime(86_400_000); });
    expect(result.current).toContain("25 2026");
  });

  it("holt den Tag nach, wenn das Gerät geschlafen hat", () => {
    vi.useFakeTimers({ now: new Date(2026, 11, 23, 20) });
    const { result } = renderHook(() => useTageswechsel());
    vi.setSystemTime(new Date(2026, 11, 24, 7));
    act(() => { document.dispatchEvent(new Event("visibilitychange")); });
    expect(result.current).toContain("24 2026");
  });
});

describe("Tabellen im Lehrtext", () => {
  it("lange Zellen brechen um, kurze Spalten bleiben so breit wie ihr Text", () => {
    const t = (text: string) => [{ art: "text" as const, text }];
    expect(spaltenbreiten([t("Nr."), t("Text")], [[t("1"), t("Ein ganzer Satz, der nicht in eine Zeile passt.")]])).toEqual(["3ch", "16ch"]);
    render(<Kurstext text={"| Nr. | Text |\n|---|---|\n| 1 | Ein ganzer Satz, der nicht in eine Zeile passt. |"} />);
    for (const z of [...screen.getAllByRole("cell"), ...screen.getAllByRole("columnheader")]) {
      expect(z.className).toContain("whitespace-normal");
      expect(z.className).not.toContain("whitespace-nowrap");
    }
  });
});
