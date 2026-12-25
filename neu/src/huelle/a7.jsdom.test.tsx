// @vitest-environment jsdom
/* A7 (23.12.2026): Start bei schlechtem Netz – der Service Worker wartet auf die Fragen und versucht es erneut,
   die Fragen laden nach, sobald das Netz wieder da ist. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, screen } from "@testing-library/react";
import { createRoot } from "react-dom/client";
import { erstWenn, erzeugeAktualisierung } from "./aktualisierung";
import { starte } from "./start";

afterEach(() => { vi.restoreAllMocks(); });

describe("A7: Service Worker und schlechtes Netz", () => {
  it("beim ersten Besuch wartet er auf die Fragen, danach nicht mehr", async () => {
    let fertig!: () => void;
    const fragen = new Promise<void>((j) => { fertig = j; });
    const erst = vi.fn(), spaeter = vi.fn();
    void erstWenn(false, fragen).then(erst);
    void erstWenn(true, fragen).then(spaeter);
    await new Promise((r) => { setTimeout(r, 0); });
    expect(spaeter).toHaveBeenCalledTimes(1);
    expect(erst).not.toHaveBeenCalled();
    fertig();
    await new Promise((r) => { setTimeout(r, 0); });
    expect(erst).toHaveBeenCalledTimes(1);
  });

  it.each([[2, true], [4, false]])("reißt das Laden %i-mal ab: registriert %s, höchstens vier Versuche", async (abrisse, klappt) => {
    const reg = Object.assign(new EventTarget(), { waiting: null, installing: null, update: vi.fn() });
    let n = 0;
    const register = vi.fn(async () => { if (n++ < abrisse) throw new Error("Abriss"); return reg; });
    const container = Object.assign(new EventTarget(), { controller: null, register });
    const warte = vi.fn(async () => undefined);
    const a = erzeugeAktualisierung({ container: container as unknown as ServiceWorkerContainer, neuLaden: vi.fn(), beiSichtbar: vi.fn(), warte });
    expect(await a.registriere("/app-sw.js", "/").then(() => true, () => false)).toBe(klappt);
    expect(register).toHaveBeenCalledTimes(klappt ? 3 : 4);
    expect(warte.mock.calls).toEqual([[3000], [15_000], [60_000]].slice(0, klappt ? 2 : 3));
  });

  it("die Fragen laden ohne Knopfdruck nach, wenn das Netz zurück ist – und nur dann", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    history.replaceState(null, "", "#fd");
    const behaelter = document.body.appendChild(document.createElement("div"));
    const wurzel = createRoot(behaelter);
    const laden = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue(undefined);
    await act(async () => { await starte(wurzel, laden); });
    expect(screen.getByRole("alert").textContent).toContain("konnten nicht geladen werden");
    await act(async () => { window.dispatchEvent(new Event("online")); });
    expect(laden).toHaveBeenCalledTimes(2);
    expect(screen.queryByText(/konnten nicht geladen werden/)).toBeNull();
    await act(async () => { window.dispatchEvent(new Event("online")); });
    expect(laden).toHaveBeenCalledTimes(2);
    act(() => wurzel.unmount());
    behaelter.remove();
  });

  it("kommt das Netz zurück, während die alte Anfrage noch hängt, lädt er nach deren Scheitern einmal neu", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    history.replaceState(null, "", "#fd");
    const behaelter = document.body.appendChild(document.createElement("div"));
    const wurzel = createRoot(behaelter);
    let scheitere!: (e: Error) => void;
    const laden = vi.fn().mockReturnValueOnce(new Promise((_, n) => { scheitere = n; })).mockRejectedValue(new Error("offline"));
    let lauf!: Promise<void>;
    await act(async () => { lauf = starte(wurzel, laden); });
    await act(async () => { window.dispatchEvent(new Event("online")); });
    expect(laden).toHaveBeenCalledTimes(1);
    await act(async () => { scheitere(new Error("Abriss")); await lauf; });
    expect(laden).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("alert").textContent).toContain("konnten nicht geladen werden");
    act(() => wurzel.unmount());
    behaelter.remove();
  });
});
