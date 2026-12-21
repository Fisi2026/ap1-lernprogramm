// @vitest-environment jsdom
/* A160 (Nutzer-Entscheid 18.12.2026, Issue 127): fehlt nach einem Release ein nachgeladener Teil, laedt die
   Grenze EINMAL selbst neu (nicht waehrend eines Durchgangs), schickt keinen Fehlerbericht und zeigt
   „Neue Fassung – bitte neu laden“ statt „abgestürzt“. Ein anderer Wurf bleibt ein Absturz mit Bericht. */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, cleanup, act, screen, fireEvent } from "@testing-library/react";
import { Bereichsgrenze } from "./Bereichsgrenze";
import { NEU_GELADEN_SCHLUESSEL } from "@/kern/ladefehler";

function Wirft({ text }: { text: string }): never { throw new Error(text); }
const LADE = "Failed to fetch dynamically imported module: https://x/assets/Simulation-abc.js";

let sende: ReturnType<typeof vi.fn>;
beforeEach(() => {
  cleanup();
  sessionStorage.clear();
  sende = vi.fn(async () => new Response("{}", { status: 201 }));
  vi.stubGlobal("fetch", sende);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

async function zeichne(text: string, laeuft = false) {
  const neuLaden = vi.fn();
  render(<Bereichsgrenze bereich="sim" zurStart={() => {}} laeuft={laeuft} neuLaden={neuLaden}><Wirft text={text} /></Bereichsgrenze>);
  await act(async () => {});
  return neuLaden;
}

describe("Bereichsgrenze bei Ladefehler", () => {
  it("laedt einmal selbst neu, ohne Bericht, und sagt „Neue Fassung“", async () => {
    const neuLaden = await zeichne(LADE);
    expect(neuLaden).toHaveBeenCalledTimes(1);
    expect(sende).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("Neue Fassung – bitte neu laden");
    expect(screen.getByRole("alert").textContent).not.toContain("abgestürzt");
    expect(sessionStorage.getItem(NEU_GELADEN_SCHLUESSEL)).toBe(__APP_VERSION__);
  });

  it("schon einmal fuer diese Fassung neu geladen: kein zweites Mal, der Knopf laedt", async () => {
    sessionStorage.setItem(NEU_GELADEN_SCHLUESSEL, __APP_VERSION__);
    const neuLaden = await zeichne(LADE);
    expect(neuLaden).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Neu laden" }));
    expect(neuLaden).toHaveBeenCalledTimes(1);
  });

  it("waehrend eines Durchgangs nie selbst neu laden", async () => {
    const neuLaden = await zeichne(LADE, true);
    expect(neuLaden).not.toHaveBeenCalled();
    expect(sessionStorage.getItem(NEU_GELADEN_SCHLUESSEL)).toBeNull();
    expect(screen.getByRole("alert").textContent).toContain("Neue Fassung");
  });

  it("ein anderer Wurf bleibt ein Absturz mit Bericht und ohne Selbst-Neuladen", async () => {
    const neuLaden = await zeichne("Sabotage in Frage M03-907");
    expect(neuLaden).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("Dieser Bereich ist abgestürzt");
    expect(sende.mock.calls.filter((c) => c[0] === "/api/fehler")).toHaveLength(1);
  });
});
