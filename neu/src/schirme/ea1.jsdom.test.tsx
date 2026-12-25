// @vitest-environment jsdom
/* EA1 (24.12.2026): Funde der frischen Pruefer an der Oberflaeche, jeder vorher rot. */
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import { Felder } from "@/fragetypen/Felder";
import { neuLoesung, neuUrteile } from "@/kern/neutypen/register";
import type { NeuFrage } from "@/kern/neutypen/vertrag";
import { UntereLeiste } from "@/huelle/UntereLeiste";
import { Bestaetigung } from "@/fragetypen/Bestaetigung";
import { useJetzt } from "@/huelle/useTageswechsel";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";
import type { StandHaken } from "@/huelle/useLernstand";
import { useState } from "react";
import type { NeuAntwort } from "@/kern/neutypen/vertrag";
import { KannIchSchon } from "./KannIchSchon";
import { Netzplan } from "./Netzplan";

afterEach(() => { cleanup(); vi.useRealTimers(); localStorage.clear(); sessionStorage.clear(); });
const knopf = (n: string | RegExp) => screen.getByRole("button", { name: n });

it("Doppelklick auf „Kann ich schon“ zählt einmal", () => {
  const f = vi.fn();
  render(<KannIchSchon onClick={f} />);
  fireEvent.click(knopf("Kann ich schon"), { detail: 1 });
  fireEvent.click(knopf("Kann ich schon"), { detail: 2 });
  expect(f).toHaveBeenCalledTimes(1);
});

const simulation = (extra: object = {}) => {
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), simDauerMin: 1, ...extra }));
  history.replaceState(null, "", "#sim");
  render(<App />);
  fireEvent.click(knopf("Prüfung starten"));
};

it("die Prüfungsuhr läuft weiter, während getippt wird", () => {
  vi.useFakeTimers({ now: new Date(2026, 9, 17, 9), toFake: ["Date", "setInterval", "clearInterval"] });
  simulation();
  /* Jeder Klick auf die Marke ersetzt den Lauf wie ein Tastendruck. */
  for (let i = 0; i < 40; i++) {
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.click(screen.getByRole("button", { name: /^(Später prüfen|Markierung entfernen)$/ }));
  }
  expect(screen.getByLabelText("Restzeit").textContent).toBe("0:40");
});

it("„Prüfung starten“ fragt nach, solange eine angefangene Prüfung wartet", async () => {
  simulation({ simDauerMin: 90 });
  const alt = sessionStorage.getItem("fisi_ap1_simlauf");
  cleanup();
  render(<App />);
  knopf("Prüfung starten").focus();
  fireEvent.click(knopf("Prüfung starten"));
  expect(sessionStorage.getItem("fisi_ap1_simlauf")).toBe(alt);
  fireEvent.click(knopf("Abbrechen"));
  expect(knopf("Weitermachen")).toBeTruthy();
  await vi.waitFor(() => { expect(document.activeElement).toBe(knopf("Prüfung starten")); });
  fireEvent.click(knopf("Prüfung starten"));
  fireEvent.click(knopf("Neue Prüfung starten"));
  expect(screen.getByLabelText("Restzeit")).toBeTruthy();
  expect(sessionStorage.getItem("fisi_ap1_simlauf")).not.toBe(alt);
});

it("useJetzt erneuert sich nach Mitternacht, nicht vorher", () => {
  vi.useFakeTimers({ now: new Date(2026, 11, 23, 23, 58) });
  const { result } = renderHook(() => useJetzt());
  const erst = result.current;
  act(() => { vi.advanceTimersByTime(30_000); document.dispatchEvent(new Event("visibilitychange")); });
  expect(result.current).toBe(erst);
  act(() => { vi.advanceTimersByTime(120_000); });
  expect(new Date(result.current).getDate()).toBe(24);
});

it("Netzplan: nach dem Prüfen steht der Fokus auf dem Ergebnis", () => {
  render(<Netzplan lernstand={{ stand: leererStand(), aendere: () => {} } as unknown as StandHaken} />);
  fireEvent.change(screen.getAllByRole("textbox")[0]!, { target: { value: "x" } });   // EA4-13: leer ist der Knopf gesperrt
  fireEvent.click(knopf("Netzplan prüfen"));
  expect(document.activeElement?.textContent).toMatch(/Feldern richtig/);
  fireEvent.click(knopf(/Neue Aufgabe/));
  expect(document.activeElement).not.toBe(document.body);
});

it("Felder mit freien Zeilen: die nicht verlangte dritte Lösung heißt „auch möglich“", () => {
  const f = FRAGEN.find((x) => x.id === "M06-997")!;
  const alle = neuLoesung(f as unknown as NeuFrage) as { werte: { zeilen: unknown[] } };
  const antwort = { ...alle, werte: { zeilen: alle.werte.zeilen.slice(0, 2) } };
  const bestaetigt = Object.fromEntries(neuUrteile(f as unknown as NeuFrage, antwort).filter((u) => u.vorschlag).map((u) => [u.id, true]));
  render(<Felder frage={f as never} antwort={{ ...antwort, bestaetigt, fertig: true }} aufAntwort={() => {}} gesperrt />);
  const text = document.querySelector('[data-teil="bewertung"]')!.textContent;
  expect(text).toContain("auch möglich");
  expect(text).not.toContain("nicht richtig");
});

it("Bestätigung: der Fokus bleibt nach beiden Knöpfen bei der Bewertung", () => {
  function Huelle() {
    const [a, setA] = useState<NeuAntwort>({ werte: {}, bestaetigt: {}, fertig: false } as unknown as NeuAntwort);
    return <Bestaetigung urteile={[{ id: "a", punkte: 1, sicher: false, vorschlag: false } as never]} texte={new Map()} maximum={1} antwort={a} aufAntwort={setA} />;
  }
  render(<Huelle />);
  fireEvent.click(knopf("Nichts davon trifft zu"));
  expect(document.activeElement).toBe(knopf("Bewertung abschließen"));
  fireEvent.click(knopf("Bewertung abschließen"));
  expect(document.activeElement?.getAttribute("data-teil")).toBe("bewertung");
});

it("„Mehr“: derselbe Bereich nochmal gibt den Fokus zurück", async () => {
  render(<UntereLeiste aktiv="glossar" aufBereich={() => {}} />);
  fireEvent.click(knopf("Mehr Bereiche"));
  fireEvent.click(knopf(/Glossar|Lexikon/));
  await vi.waitFor(() => { expect(document.activeElement?.getAttribute("aria-label")).toBe("Mehr Bereiche"); });
});
