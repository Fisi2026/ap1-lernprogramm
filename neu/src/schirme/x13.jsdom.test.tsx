// @vitest-environment jsdom
/* X13 (23.12.2026): Funde aus Firefox und WebKit – Datei zum Speichern lebt lange genug, Punkte mit Komma. */
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FAELLE, setzeFaelle } from "@/daten/faelle";
import { FRAGEN } from "@/daten/laden";
import { useLernstand } from "@/huelle/useLernstand";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";
import { bieteDateiAn } from "@/lib/download";
import { punkteText } from "@/lib/punktetext";
import { Simulation } from "./Simulation";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); localStorage.clear(); sessionStorage.clear(); });

describe("Datei speichern", () => {
  it("gibt die Adresse erst nach einer Minute frei, der Link verschwindet sofort", () => {
    vi.useFakeTimers();
    const orig = { c: URL.createObjectURL, r: URL.revokeObjectURL };
    const frei = vi.fn();
    URL.createObjectURL = () => "blob:x";
    URL.revokeObjectURL = frei;
    const klick = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    try {
      expect(bieteDateiAn("stand.json", "{}")).toBeNull();
      expect(klick).toHaveBeenCalledTimes(1);
      expect(document.querySelector("a[download]")).toBeNull();
      vi.advanceTimersByTime(59_000);
      expect(frei).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1_000);
      expect(frei).toHaveBeenCalledExactlyOnceWith("blob:x");
    } finally { URL.createObjectURL = orig.c; URL.revokeObjectURL = orig.r; }
  });
});

describe("Punkte mit Komma", () => {
  it.each([[10.7, "10,7"], [0, "0"], [100, "100"], [2.499999, "2,5"], [33.33, "33,33"]])("%d steht als %s da", (n, t) => {
    expect(punkteText(n)).toBe(t);
  });

  function Buehne() {
    const mc = FRAGEN.filter((f) => f.typ === "mc" && f.modul === "M01").slice(0, 9);
    return <Simulation lernstand={useLernstand()} pool={mc} />;
  }

  it("Verlauf der Simulation: Balkentitel und Zusammenfassung", () => {
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simHistorie: [{ datum: "2026-10-07", prozent: 10.7, note: 6 }] }));
    const { container } = render(<Buehne />);
    expect(screen.getByText("2026-10-07: 10,7 % (Note 6)")).toBeTruthy();
    expect(container.querySelector("[title]")!.getAttribute("title")).toBe("2026-10-07: 10,7 %");
  });

  it("Ergebnis: nirgends ein Punkt als Dezimalzeichen, wenn eine von neun Fragen stimmt", async () => {
    /* Ohne beigemischte Fälle: genau neun Fragen einer Aufgabe. */
    const faelle = FAELLE;
    setzeFaelle([]);
    onTestFinished(() => setzeFaelle(faelle));
    const n = userEvent.setup({ delay: null });
    render(<Buehne />);
    await n.click(screen.getByRole("button", { name: "Prüfung starten" }));
    /* Eine der Auswahlfragen richtig beantworten; die übrigen Fragen bleiben leer. */
    for (let frei = true; frei;) {
      const text = document.body.textContent!;
      const f = FRAGEN.find((x) => x.typ === "mc" && x.modul === "M01" && text.includes(x.frage)) as unknown as { optionen: string[]; loesungIndex: number } | undefined;
      if (f) {
        await n.click(screen.getByText(f.optionen[f.loesungIndex]!));
        break;
      }
      const weiter = screen.getByRole("button", { name: "Weiter →" }) as HTMLButtonElement;
      frei = !weiter.disabled;
      await n.click(weiter);
    }
    await n.click(screen.getByRole("button", { name: "Abgeben" }));
    await n.click(screen.getByRole("button", { name: "Jetzt abgeben" }));
    const text = document.body.textContent!;
    /* Punkte je Aufgabe wechseln (20 bis 30): je nachdem hat der Punktwert, der Prozentwert oder beides ein Komma. */
    const e = (JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as { simHistorie: { prozent: number; punkte: number; gesamt: number }[] }).simHistorie.at(-1)!;
    expect([e.punkte, e.prozent].some((x) => !Number.isInteger(x))).toBe(true);
    expect(text).toContain(`${String(e.punkte).replace(".", ",")} / ${e.gesamt}Punkte${String(e.prozent).replace(".", ",")} %`);
    expect(text).not.toMatch(/\d\.\d+ (\/|%|Punkte)/);
  });
});
