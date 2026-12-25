// @vitest-environment jsdom
/* T1 (PLAN_IHK_TYPEN 4.1/2.7): Freitext mit Punkteliste – Nennungsfelder, Bestaetigung der Kernpunkte, `selbst` aus dem
   Anteil. Bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { hatGeantwortet } from "./vertrag";
import { PUNKTELISTE_STICHPROBE } from "@/testhilfe/neutypen/punkteliste.stichprobe";
import { Freitext } from "./Freitext";

const PUNKTE = [
  { id: "p1", text: "Daten bleiben beim Plattenausfall erhalten", punkte: 2, begriffe: [["Ausfall", "ausfällt", "Plattenausfall"]] },
  { id: "p2", text: "Lesezugriffe werden schneller", punkte: 1, begriffe: [["schneller", "Geschwindigkeit"]] },
  { id: "p3", text: "Kapazität halbiert sich", punkte: 1, begriffe: [["Kapazität", "Speicherplatz"]] },
];
const FRAGE: FrageVon<"freitext"> = {
  id: "M06-999", pruefungsteil: "AP1", modul: "M06", thema: "RAID", gebiet: "B2", typ: "freitext", schwierigkeit: 2,
  frage: "Nenne zwei Eigenschaften von RAID 1.", musterloesung: "Plattenausfall ohne Datenverlust; Lesen schneller.",
  punkteliste: { nennungen: 2, punkte: PUNKTE }, erklaerungKurz: "RAID 1 spiegelt.",
};
const FREI: FrageVon<"freitext"> = { ...FRAGE, punkteliste: { punkte: PUNKTE } };

let letzte: unknown;
function Stand({ gesperrt, start, frage = FRAGE }: { gesperrt: boolean; start?: unknown; frage?: FrageVon<"freitext"> }) {
  const [a, setze] = useState<unknown>(start);
  return <Freitext frage={frage} antwort={a} gesperrt={gesperrt} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const status = () => screen.getByRole("status").textContent;
afterEach(() => { cleanup(); letzte = undefined; });

describe("Freitext mit Punkteliste", () => {
  it("die Stichprobe fuellt die Nennungsfelder mit der Musterantwort", async () => {
    render(<Stand gesperrt={false} />);
    await PUNKTELISTE_STICHPROBE.bediene(FRAGE, userEvent.setup({ delay: null }));
    expect(letzte).toEqual({
      text: "Daten bleiben beim Plattenausfall erhalten\nLesezugriffe werden schneller",
      nennungen: ["Daten bleiben beim Plattenausfall erhalten", "Lesezugriffe werden schneller"],
    });
  });
  it("Tastaturweg: Tab fuehrt von Nennung zu Nennung; alles wieder geleert meldet undefined", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt={false} />);
    expect(screen.getByRole("group").textContent).toContain("Nenne 2 Punkte");
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Nennung 1"));
    await n.tab(); expect(document.activeElement).toBe(screen.getByLabelText("Nennung 2"));
    await n.keyboard("x");
    expect(letzte).toEqual({ text: "x", nennungen: ["", "x"] });
    expect(hatGeantwortet(letzte)).toBe(true);
    await n.keyboard("{Backspace}");
    expect(letzte).toBeUndefined();
  });
  it("ohne nennungen bleibt das eine Textfeld", () => {
    render(<Stand gesperrt={false} frage={FREI} />);
    expect(screen.getByRole("textbox", { name: "Deine Antwort" })).toBeTruthy();
    expect(screen.queryByLabelText("Nennung 1")).toBeNull();
  });
  it("nach dem Pruefen: Kernpunkte statt drei Knoepfe; Vorschlaege einzeln bestaetigen und abschliessen setzt selbst = true", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand gesperrt start={{ text: "Plattenausfall\nschneller", nennungen: ["Plattenausfall", "schneller"] }} />);
    expect(screen.queryByRole("button", { name: /^Wusste ich/ })).toBeNull();
    expect(screen.queryByText(/Automatische Einschätzung/)).toBeNull();
    expect(screen.getByText("Musterlösung")).toBeTruthy();
    expect(status()).toBe("0 von 3 Punkten");
    expect(screen.getByText("erkannt in Nennung 1")).toBeTruthy();
    expect(screen.getByText("Lösung: Kapazität halbiert sich")).toBeTruthy();
    for (const k of screen.getAllByRole("button", { name: /: trifft zu$/ })) await n.click(k);
    expect(status()).toBe("3 von 3 Punkten");
    await n.click(screen.getByRole("button", { name: "Bewertung abschließen" }));
    expect(letzte).toEqual({ text: "Plattenausfall\nschneller", nennungen: ["Plattenausfall", "schneller"],
      bestaetigt: { p1: true, p2: true }, fertig: true, selbst: true });
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
  it("Teilpunkte: 2 von 3 → Mitte (null), 1 von 3 → false; gedrehter Kernpunkt zaehlt", async () => {
    const faelle: Array<[string[], boolean | null]> = [[["Kernpunkt 1"], null], [["Kernpunkt 2"], false], [["Kernpunkt 1", "Kernpunkt 2"], true]];
    for (const [klick, selbst] of faelle) {
      const n = userEvent.setup({ delay: null });
      const { unmount } = render(<Stand gesperrt start={{ text: "etwas\nanderes", nennungen: ["etwas", "anderes"] }} />);
      /* Tastatur: Haken per Leertaste, Abschluss per Enter. */
      for (const k of klick) { screen.getByRole("checkbox", { name: new RegExp(k) }).focus(); await n.keyboard(" "); }
      screen.getByRole("button", { name: "Bewertung abschließen" }).focus();
      await n.keyboard("{Enter}");
      expect(letzte).toMatchObject({ fertig: true, selbst });
      unmount();
    }
  });
  it("leere Antwort (auch nach Aufgeben): nichts anzuhaken, aber abschliessbar → selbst = false", async () => {
    for (const start of [undefined, { text: "  " }, { text: "", nennungen: ["", " "] }]) {
      const n = userEvent.setup({ delay: null });
      const { unmount } = render(<Stand gesperrt start={start} />);
      expect(status()).toBe("0 von 3 Punkten");
      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(screen.queryByRole("button", { name: /trifft/ })).toBeNull();
      await n.click(screen.getByRole("button", { name: "Bewertung abschließen" }));
      expect(letzte).toMatchObject({ fertig: true, selbst: false });
      expect(screen.queryByRole("button", { name: "Bewertung abschließen" })).toBeNull();
      unmount();
    }
  });
  it("Zeichnen und Bestaetigen aendern die Frage nicht; kaputte Kernpunkte fallen ohne Luecke in der Zaehlung weg", async () => {
    const kaputt: FrageVon<"freitext"> = { ...FRAGE, punkteliste: { nennungen: 2, punkte: [PUNKTE[0], { ...PUNKTE[1], begriffe: [] }, PUNKTE[2]] } };
    const vorher = JSON.stringify(kaputt);
    render(<Stand gesperrt frage={kaputt} start={{ text: "x", nennungen: ["Plattenausfall", "Kapazität"] }} />);
    expect(screen.getByText(/^Kernpunkt 2 /).textContent).toContain("Wörter erkannt, prüfe selbst");
    expect(screen.queryByText(/^Kernpunkt 3 /)).toBeNull();
    await userEvent.setup({ delay: null }).click(screen.getByRole("button", { name: "Kernpunkt 2: trifft zu" }));
    expect(JSON.stringify(kaputt)).toBe(vorher);
  });
  it("ohne nennungen: der Text wird gegen alle Kernpunkte gelesen (Maximum 4)", () => {
    render(<Stand gesperrt frage={FREI} start={{ text: "Plattenausfall, schneller und weniger Kapazität" }} />);
    expect(status()).toBe("0 von 4 Punkten");
    expect(screen.getAllByText(/Wörter erkannt, prüfe selbst/)).toHaveLength(3);
  });
  it("eine abgeschlossene Bewertung bleibt beim erneuten Zeichnen stehen", () => {
    render(<Stand gesperrt start={{ text: "x", nennungen: ["Plattenausfall", ""], bestaetigt: { p1: true, p9: "ja" }, fertig: true, selbst: true }} />);
    expect(status()).toBe("2 von 3 Punkten");
    expect(screen.queryByRole("checkbox")).toBeNull();
  });
});
