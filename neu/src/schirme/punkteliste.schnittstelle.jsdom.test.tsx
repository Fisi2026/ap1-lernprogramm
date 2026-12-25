// @vitest-environment jsdom
/* Zusammenfuehrung Stufe 1 (16.12.2026): die Stellen, an denen Punkteliste (T1), Karte (G1) und Simulation (G2) aufeinandertreffen.
   1. Nutzer-Entscheid „Ja, nur Anzeige“: die Karte aus dem Verlauf zeigt die Bestaetigung ohne Haken und ohne Knopf.
   2. Dieselbe Antwort ergibt auf der Karte und in der Simulation denselben Anteil („nennen Sie n“: hoechstens n Kernpunkte).
   3. Die Simulation speichert `bestaetigt`/`fertig` aus der Meldung von `Freitext`. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Frage, FrageVon } from "@/daten/typen";
import { Freitext } from "@/fragetypen/Freitext";
import { mitBestaetigt } from "@/kern/simablauf";
import { bewerte, ergebnis } from "@/kern/simulation";
import { anteil } from "@/kern/neutypen/vorschlag";
import { offenNeu, teilPunkte } from "@/kern/teilpunkte";
import { Karteikarte } from "./Karteikarte";

const BASIS = { pruefungsteil: "AP1", modul: "M06", thema: "RAID", gebiet: "B2", schwierigkeit: 2, erklaerungKurz: "Kurz." } as const;
const LISTE: FrageVon<"freitext"> = {
  ...BASIS, id: "M06-999", typ: "freitext", frage: "Nenne zwei Eigenschaften.", musterloesung: "Alpha, Beta, Gamma, Delta.",
  punkteliste: { nennungen: 2, punkte: [
    { id: "p1", text: "Alpha", punkte: 2, begriffe: ["Alpha"] }, { id: "p2", text: "Beta", punkte: 1, begriffe: ["Beta"] },
    { id: "p3", text: "Gamma", punkte: 1, begriffe: ["Gamma"] }, { id: "p4", text: "Delta", punkte: 1, begriffe: ["Delta"] },
  ] },
};
const FELDER: FrageVon<"felder"> = {
  ...BASIS, id: "M06-998", typ: "felder", frage: "Tabelle", spalten: ["Verfahren", "Vorteil"],
  zeilen: [[{ fest: "RAID 1" }, { id: "t", art: "text", punkte: 2, begriffe: ["Spiegelung"], muster: "Spiegelung" }]],
};
const haken = () => screen.queryAllByRole("checkbox");
const abschluss = () => screen.queryByRole("button", { name: "Bewertung abschließen" });
afterEach(cleanup);

describe("Karte aus dem Verlauf: Bestaetigung nur als Anzeige", () => {
  const faelle: Array<[string, Frage, unknown]> = [
    ["felder", FELDER, { werte: { t: "Spiegelung" } }],
    ["Punkteliste", LISTE, { text: "Beta\nGamma", nennungen: ["Beta", "Gamma"] }],
  ];
  it.each(faelle)("%s unfertig: weder Haken noch Knopf, aber ein Hinweis; live ist beides da", async (_n, frage, antwort) => {
    render(<Karteikarte frage={frage} nummer={1} herkunft="verlauf" antwortAusVerlauf={antwort} />);
    /* `felder` laedt seine Eingabe bei Bedarf (`fauleingabe.ts`). */
    expect(await screen.findByRole("region", { name: "Bewertung" }, { timeout: 15000 })).toBeTruthy();
    expect(haken()).toHaveLength(0);
    expect(abschluss()).toBeNull();
    expect(screen.queryByRole("button", { name: /trifft/ })).toBeNull();
    expect(screen.getByText("Die Bewertung wurde nicht abgeschlossen.")).toBeTruthy();
    expect(screen.getAllByText(/– nicht bestätigt$/).length).toBeGreaterThan(0);
  });
  it("fertig bestaetigt: Ergebnis ohne den Hinweis", async () => {
    render(<Karteikarte frage={FELDER} nummer={1} herkunft="verlauf" antwortAusVerlauf={{ werte: { t: "Spiegelung" }, bestaetigt: { t: true }, fertig: true }} />);
    expect(await screen.findByText("2 von 2 Punkten", {}, { timeout: 15000 })).toBeTruthy();
    expect(screen.queryByText("Die Bewertung wurde nicht abgeschlossen.")).toBeNull();
  });
  it("leere Punkteliste-Antwort: auch der Abschluss ohne Haken fehlt in der Anzeige", () => {
    const { rerender } = render(<Freitext frage={LISTE} antwort={undefined} gesperrt aufAntwort={() => {}} />);
    expect(abschluss()).toBeTruthy();
    rerender(<Freitext frage={LISTE} antwort={undefined} gesperrt nurAnzeige aufAntwort={() => {}} />);
    expect(abschluss()).toBeNull();
  });
});

describe("Punkteliste: Karte und Simulation rechnen gleich", () => {
  it("drei kleine Punkte bestätigt bei „nennen Sie 2“ → 2 von 3 Punkten, hier wie dort; die Simulation speichert den Abschluss", async () => {
    const n = userEvent.setup({ delay: null });
    const abgegeben = { text: "Beta\nGamma", nennungen: ["Beta", "Gamma"] };
    const fragen = [LISTE];
    const teil = bewerte(fragen, { 0: abgegeben });
    let a = { fragen, antworten: { 0: abgegeben } as Record<number, unknown>, selbst: {}, teil, punkte: [100], erg: ergebnis(fragen, teil, [100]) } as unknown as Parameters<typeof mitBestaetigt>[0];
    const gemeldet = vi.fn();
    const zeichne = () => <Freitext frage={LISTE} antwort={a.antworten[0]} gesperrt aufAntwort={(x) => { gemeldet(x); a = mitBestaetigt(a, 0, x); }} />;
    const { rerender } = render(zeichne());
    for (const k of ["Kernpunkt 2", "Kernpunkt 3"]) { await n.click(screen.getByRole("button", { name: `${k}: trifft zu` })); rerender(zeichne()); }
    await n.click(screen.getByRole("checkbox", { name: /Kernpunkt 4/ })); rerender(zeichne());
    expect(screen.getByText("2 von 3 Punkten")).toBeTruthy();
    expect(a.teil[0]).toBeCloseTo(2 / 3, 9);         // S1: in der Simulation gilt die Entscheidung sofort
    await n.click(abschluss()!);
    expect(a.antworten[0]).toEqual({ ...abgegeben, bestaetigt: { p2: true, p3: true, p4: true }, fertig: true });
    expect(a.teil[0]).toBeCloseTo(2 / 3, 9);
    expect(gemeldet).toHaveBeenLastCalledWith(expect.objectContaining({ selbst: null }));   // Karte: 2/3 → „Teilweise“
    expect(offenNeu(LISTE, a.antworten[0])).toBe(false);
  });
  it("eine ausgefuellte Nennung traegt hoechstens einen Kernpunkt, auch mit drei Haken (pruefer-Fund 3)", () => {
    const a = { text: "Beta", nennungen: ["Beta", " "], bestaetigt: { p2: true, p3: true, p4: true }, fertig: true };
    expect(teilPunkte(LISTE, a)).toBeCloseTo(1 / 3, 9);
    render(<Freitext frage={LISTE} antwort={a} gesperrt aufAntwort={() => {}} />);
    expect(screen.getByText("1 von 3 Punkten")).toBeTruthy();
  });
  it("genau die halbe Punktzahl ist ½, auch als Summe von Sechsteln (pruefer-Fund 2)", () => {
    const u = Array.from({ length: 12 }, (_, i) => ({ id: String(i), punkte: 1 / 6, vorschlag: i < 6, sicher: true }));
    expect(anteil(u, {}, 2)).toBe(0.5);
  });
  it("kaputte Punkteliste: 0 Punkte, nichts offen, kein Wurf", () => {
    const f = { typ: "freitext", punkteliste: { punkte: "x" } };
    expect(teilPunkte(f, { text: "a", fertig: true })).toBe(0);
    expect(offenNeu(f, { text: "a" })).toBe(false);
  });
});
