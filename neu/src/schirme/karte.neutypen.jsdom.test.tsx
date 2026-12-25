// @vitest-environment jsdom
/* G1 (16.12.2026, PLAN_IHK_TYPEN 2.7): die Beispielfragen `felder` aus `tools/batches/neu_felder.json` an der ECHTEN
   Karte bis zur Buchung – Pruefen, Bestaetigen und Abschliessen per Tastatur (Tab + Enter, WCAG 2.1.1). Dazu
   Aufgeben (F9) und die Karte aus dem Verlauf (keine Haekchen nach dem Aufgeben). */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Frage, FrageVon } from "@/daten/typen";
import { FELDER_STICHPROBE } from "@/testhilfe/neutypen/felder.stichprobe";
import { Karteikarte } from "./Karteikarte";

const BATCH = JSON.parse(readFileSync(resolve(__dirname, "../../../tools/batches/neu_felder.json"), "utf8")) as Frage[];
const FELDER = BATCH.filter((f): f is FrageVon<"felder"> => f.typ === "felder");
afterEach(cleanup);
/** Wie viele Batch-Fragen den Weg ueber die Bestaetigung nahmen – mindestens eine muss es sein (sonst prueft der Zweig nichts). */
let mitBestaetigung = 0;

type Nutzer = ReturnType<typeof userEvent.setup>;
/** Tab, bis der Knopf mit diesem Namen den Fokus hat (hoechstens 60 Schritte), dann Enter. */
async function perTastatur(n: Nutzer, name: string) {
  const knopf = screen.getByRole("button", { name });
  for (let i = 0; i < 60 && document.activeElement !== knopf; i++) await n.tab();
  expect(document.activeElement).toBe(knopf);
  await n.keyboard("{Enter}");
}
const lang = () => document.querySelector('[data-teil="lang"]')?.getAttribute("data-state");

describe("felder an der Karte: die Batch-Fragen laufen bis zur Buchung", () => {
  it("es gibt Beispielfragen", () => { expect(FELDER.length).toBeGreaterThanOrEqual(3); });

  it.each(FELDER.map((f) => [f.id, f] as const))("%s: Musterantwort → Pruefen → (Bestaetigen) → genau eine Buchung richtig", async (_id, frage) => {
    const n = userEvent.setup({ delay: null });
    const buche = vi.fn();
    const aufErgebnis = vi.fn();
    render(<Karteikarte frage={frage} nummer={1} buche={buche} aufErgebnis={aufErgebnis} />);
    await FELDER_STICHPROBE.bediene(frage, n);
    await perTastatur(n, "Antwort prüfen");
    if (screen.queryByRole("button", { name: "Bewertung abschließen" })) {
      expect(buche).not.toHaveBeenCalled();          // ⛔ unsichere Elemente: erst nach der Bestaetigung
      for (const k of screen.getAllByRole("button", { name: /: trifft zu$/ })) await perTastatur(n, k.getAttribute("aria-label")!);
      expect(buche).not.toHaveBeenCalled();
      await perTastatur(n, "Bewertung abschließen");
      mitBestaetigung++;
    }
    expect(buche).toHaveBeenCalledTimes(1);
    expect(buche).toHaveBeenCalledWith(expect.objectContaining({ id: frage.id }), true, { keinFehlerDeck: false });
    expect(aufErgebnis).toHaveBeenCalledWith(expect.objectContaining({ id: frage.id }), true);
    expect(lang()).toBe("closed");                    // richtig: die Erklaerung bleibt zu
  });

  it("⛔ mindestens eine Batch-Frage lief ueber die Bestaetigung (laeuft nach den Fragen oben)", () => {
    expect(mitBestaetigung).toBeGreaterThanOrEqual(1);
  });

  it("⛔ Aufgeben per Tastatur: falsch, Fehler-Deck, keine Haekchen, Erklaerung offen, Verlauf merkt `aufgegeben`", async () => {
    const frage = FELDER[0]!;
    const n = userEvent.setup({ delay: null });
    const buche = vi.fn();
    const gemerkt = vi.fn();
    render(<Karteikarte frage={frage} nummer={1} buche={buche} aufAntwortGemerkt={gemerkt} />);
    await FELDER_STICHPROBE.bediene(frage, n);
    await perTastatur(n, "Aufgeben");
    expect(buche).toHaveBeenCalledTimes(1);
    expect(buche).toHaveBeenCalledWith(expect.anything(), false, { keinFehlerDeck: false });
    expect(screen.getByText("Aufgegeben – zählt als nicht gelöst.")).toBeTruthy();
    expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
    expect(lang()).toBe("open");
    expect(gemerkt).toHaveBeenLastCalledWith(expect.objectContaining({ aufgegeben: true }));
  });

  it("⛔ die Karte aus dem Verlauf zeigt nach dem Aufgeben weiter kein Ergebnis mit Haekchen", () => {
    const frage = FELDER[0]!;
    render(<Karteikarte frage={frage} nummer={1} herkunft="verlauf" antwortAusVerlauf={{ aufgegeben: true }} />);
    expect(screen.getByText("Aufgegeben – zählt als nicht gelöst.")).toBeTruthy();
    expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    expect(lang()).toBe("open");
    expect(screen.getByText(/nichts eingetragen/)).toBeTruthy();
  });

  it("falsch (leer bis auf ein Feld) bucht beim Pruefen sofort falsch und klappt die Erklaerung auf", async () => {
    const frage = FELDER.find((f) => f.zeilen.flat().some((z) => "art" in z && z.art === "zahl"))!;
    const n = userEvent.setup({ delay: null });
    const buche = vi.fn();
    render(<Karteikarte frage={frage} nummer={1} buche={buche} />);
    const zahl = frage.zeilen.flatMap((z, r) => z.flatMap((c, i) => ("art" in c && c.art === "zahl" ? [`${frage.spalten[i]}, Zeile ${r + 1}`] : [])))[0]!;
    await n.type(screen.getByLabelText(zahl), "999");
    await perTastatur(n, "Antwort prüfen");
    expect(buche).toHaveBeenCalledWith(expect.anything(), false, { keinFehlerDeck: false });
    expect(lang()).toBe("open");
  });
});
