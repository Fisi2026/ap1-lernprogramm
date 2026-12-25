// @vitest-environment jsdom
/* EF1 (24.12.2026): Der eingepflanzte Fehler „neuer Eintrag behaelt die alte Tiefe“ blieb in allen Pruefungen unentdeckt.
   Gemessen wird das Verhalten: „Zurueck“ fuehrt zur vorigen Ansicht, nicht auf die Startseite. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { useRoute, zurueck } from "./useRoute";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const stand = () => window.history.state as { tiefe?: number } | null;

describe("Zurueck nach einer von Hand geaenderten Adresse", () => {
  it("direkt geoeffnet: Start; danach ein neuer Eintrag: eine Ansicht zurueck", async () => {
    window.history.replaceState(null, "", "#glossar");
    const { result } = renderHook(() => useRoute(vi.fn(), vi.fn()));
    const geheZu = vi.fn();
    const back = vi.spyOn(window.history, "back").mockImplementation(() => undefined);

    zurueck(geheZu);
    expect(geheZu).toHaveBeenCalledWith("start");
    expect(back).not.toHaveBeenCalled();

    window.location.hash = "#kurs";   // wie von Hand: der neue Eintrag traegt keine Tiefe
    await waitFor(() => expect(stand()?.tiefe).toBe(1));
    zurueck(geheZu);
    expect(back).toHaveBeenCalledTimes(1);
    expect(geheZu).toHaveBeenCalledTimes(1);

    result.current("stat");
    expect(stand()?.tiefe).toBe(2);
  });
});
