// @vitest-environment jsdom
/* A4 (Große Prüfung, 23.12.2026): Aussehen und Bedienung je Fragetyp. Größen misst nur der Browser (`funde/A4.md`);
   hier steht, was sich am Baum festhalten lässt. */
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, act } from "@testing-library/react";
import { FRAGEN } from "@/daten/laden";
import type { Fragetyp, FrageVon } from "@/daten/typen";
import { Zuordnung } from "./Zuordnung";
import { Matrix } from "./Matrix";
import { Dropdown } from "./Dropdown";
import { Baukasten } from "./Bausteine";
import { Trace } from "./Tabellen";
import { WAHL_PASST, wahlRaster } from "./wahlraster";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
const rest = { aufAntwort: () => {}, gesperrt: false };
const frage = <T extends Fragetyp>(typ: T, passt: (f: FrageVon<T>) => boolean = () => true) =>
  FRAGEN.find((f) => f.typ === typ && passt(f as FrageVon<T>)) as FrageVon<T>;
const volle = () => [...document.querySelectorAll("[data-teil=volle-wahl]")].map((e) => e.textContent);

describe("Lange Wahl steht ganz unter dem Feld", () => {
  it("zuordnung: nur gewählte, nur lange, und stumm für den Screenreader", () => {
    const f = frage("zuordnung", (x) => x.paare.some((p) => p[1].length > WAHL_PASST));
    const i = f.paare.findIndex((p) => p[1].length > WAHL_PASST);
    render(<Zuordnung frage={f} antwort={undefined} {...rest} />);
    expect(volle()).toEqual([]);
    cleanup();
    render(<Zuordnung frage={f} antwort={{ 0: i }} {...rest} />);
    expect(volle()).toEqual([f.paare[i]?.[1]]);
    expect(document.querySelector("[data-teil=volle-wahl]")?.getAttribute("aria-hidden")).toBe("true");
  });
  it("matrix und dropdown ebenso", () => {
    const m = frage("matrix", (x) => x.quadranten.some((q) => q.length > WAHL_PASST));
    const q = m.quadranten.findIndex((t) => t.length > WAHL_PASST);
    render(<Matrix frage={m} antwort={{ 0: q }} {...rest} />);
    expect(volle()).toEqual([m.quadranten[q]]);
    cleanup();
    const d = frage("dropdown", (x) => x.luecken.some((l) => l.optionen.some((o) => o.length > WAHL_PASST)));
    const l = d.luecken.findIndex((x) => x.optionen.some((o) => o.length > WAHL_PASST));
    const o = d.luecken[l]?.optionen.findIndex((t) => t.length > WAHL_PASST) ?? -1;
    render(<Dropdown frage={d} antwort={d.luecken.map((_, k) => (k === l ? o : null))} {...rest} />);
    expect(volle()).toEqual([d.luecken[l]?.optionen[o]]);
  });
  it("misst am Feld: dieselbe Antwort im schmalen Feld ganz darunter, im breiten nicht – auch nach dem Drehen", () => {
    let melde = () => {};
    let breite = 80;
    vi.stubGlobal("ResizeObserver", class { constructor(f: () => void) { melde = f; } observe() { melde(); } disconnect() {} });
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(() => breite);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      { measureText: (t: string) => ({ width: t.length * 7 }) } as unknown as RenderingContext);
    const b = frage("baukasten", (x) => x.bausteine.some((e) => e.length > 12 && e.length <= WAHL_PASST));
    const t = b.bausteine.find((x) => x.length > 12 && x.length <= WAHL_PASST) ?? "";
    render(<Baukasten frage={b} antwort={{ 0: t }} {...rest} />);
    expect(volle()).toEqual([t]);
    breite = 2000;
    act(() => melde());
    expect(volle()).toEqual([]);
  });
  it("nebeneinander nur, wenn alle Antworten in das schmale Feld passen, und nie am Handy", () => {
    expect(wahlRaster(["kurz", "x".repeat(24)])).toContain("sm:grid-cols");
    expect(wahlRaster(["kurz", "x".repeat(25)])).not.toContain("grid-cols");
    expect(wahlRaster(["kurz"])).not.toMatch(/(^| )grid-cols/);
  });
});

it("trace: jede Codezeile ist ein eigener Block, leere bleiben stehen, Einrückung bleibt", () => {
  const f = { ...frage("trace"), code: ["solange x", "", "  x = 1", "ende"] };
  render(<Trace frage={f} antwort={undefined} {...rest} />);
  const zeilen = [...(screen.getByRole("region", { name: "Programmcode" }).querySelector("pre")?.children ?? [])];
  expect(zeilen.map((z) => z.textContent)).toEqual(["solange x\n", "\n", "  x = 1\n", "ende"]);
});
