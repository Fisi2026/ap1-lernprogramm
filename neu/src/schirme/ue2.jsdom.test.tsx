// @vitest-environment jsdom
/* UE2: die vier Übungswege durch die echte App – was der Lerner sieht und was danach im Speicher steht. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN, frageMitId } from "@/daten/laden";
import { abkuerzungen } from "@/kern/glossar";
import { leererStand, LS_SCHLUESSEL, type Lernstand } from "@/kern/stand";
import { dayKey } from "@/kern/lernen";
import { distraktoren } from "./distraktoren";
vi.mock("@/kern/einstieg", async (orig) => ({ ...(await orig<typeof import("@/kern/einstieg")>()), weiterUeben: () => true }));

const TAG = 86_400_000;
/* Ein Wissenspunkt mit drei mc-Fragen, alle im Kern, alle im selben Thema. */
const PUNKT = ["M05-105", "M05-121", "M05-312"];
const THEMA = "Audit & Prüfverfahren";
const FREI: Partial<Lernstand> = { statistik: { M01: { richtig: 31, gesamt: 31 } } };

const lege = (s: Partial<Lernstand>) => localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, ...s }));
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Lernstand;
const faellig = (...ids: string[]) => Object.fromEntries(ids.map((id) => [id, { streak: 0, due: Date.now() - TAG }]));
const knopf = (name: string | RegExp) => screen.getByRole("button", { name });
const kennung = () => screen.getByText(/^M\d\d-\d+$/).textContent!;
const start = (adresse: string) => { history.replaceState(null, "", adresse); render(<App />); return userEvent.setup({ delay: null }); };
async function antworte(n: ReturnType<typeof userEvent.setup>, richtig: boolean) {
  const f = frageMitId(kennung())!;
  if (f.typ !== "mc") throw new Error("Testfrage ist nicht mc: " + f.id);
  await n.click(screen.getByRole("radio", { name: f.optionen[richtig ? f.loesungIndex : (f.loesungIndex + 1) % 4]! }));
  await n.click(knopf("Lösung prüfen"));
}

beforeEach(() => { localStorage.clear(); });
afterEach(cleanup);

describe("Fehler-Deck nach Thema", () => {
  it("stellt eine andere Frage zum Wissenspunkt und schreibt der Karte gut", async () => {
    lege({ fehlerDeck: faellig("M05-105") });
    const n = start("#fd");
    await n.click(knopf(`${THEMA} wiederholen`));
    expect(PUNKT.slice(1)).toContain(kennung());
    expect(screen.getByText("Wiederholung (Fehler-Deck)")).toBeTruthy();
    expect(screen.getByText("Wiederholung 1 von 1")).toBeTruthy();
    const gestellt = kennung();
    expect(knopf("Nächste Wiederholung").hasAttribute("disabled")).toBe(true);
    await antworte(n, true);
    expect(stand().fehlerDeck["M05-105"]!.gut).toBe(1);
    expect(stand().fehlerDeck["M05-105"]!.streak, "die Karte rückt weiter, nicht nur die Gutschrift").toBe(1);
    expect(stand().fehlerDeck["M05-105"]!.due).toBeGreaterThan(Date.now());
    expect(stand().lastShown.at(-1)).toBe(gestellt);
    await n.click(knopf("Nächste Wiederholung"));
    expect(screen.getByText("Fertig – 1 von 1 richtig.")).toBeTruthy();
    await n.click(knopf("Zur Übersicht"));
    expect(screen.getByRole("heading", { name: /Jetzt fällig/ })).toBeTruthy();
  });
  it("sagt es, wenn keine andere Frage frei ist, statt eine leere Runde zu starten", async () => {
    lege({ fehlerDeck: faellig("M05-105"), lastShown: PUNKT.slice(1) });
    const n = start("#fd");
    await n.click(knopf(`${THEMA} wiederholen`));
    expect(screen.getByText(/Gerade nicht möglich/)).toBeTruthy();
    expect(screen.queryByText(/Wiederholung 1 von/)).toBeNull();
  });
  it("nennt die Karten, die noch warten", async () => {
    lege({ fehlerDeck: faellig("M05-105", "M05-121", "M05-312"), lastShown: ["M05-312"] });
    const n = start("#fd");
    await n.click(knopf(`${THEMA} wiederholen`));
    const von = Number(/1 von (\d)/.exec(screen.getByText(/^Wiederholung 1 von/).textContent!)![1]);
    expect(von).toBeLessThan(3);
    expect(screen.getByText(/wartet noch|warten noch/)).toBeTruthy();
  });
  it("ohne fällige Karte kein Abschnitt", () => {
    lege({ fehlerDeck: { "M05-105": { streak: 0, due: Date.now() + 3 * TAG } } });
    start("#fd");
    expect(screen.queryByText("Nach Thema wiederholen")).toBeNull();
  });
});

describe("Ähnliche Aufgabe beim Üben", () => {
  /* Deck-Takt: die fünfte Ziehung stellt ein Gegenstück zu M05-105 (M05-121 oder M05-312). */
  const deckZug: Partial<Lernstand> = { uebenZaehler: 4, fehlerDeck: faellig("M05-105") };
  it("erscheint erst nach der Antwort, stellt eine andere Frage zum selben Punkt und bucht sie", async () => {
    lege(deckZug);
    const n = start("#ueben");
    const erste = kennung();
    const zweite = PUNKT.slice(1).find((x) => x !== erste)!;
    expect(PUNKT.slice(1)).toContain(erste);
    expect(screen.queryByRole("button", { name: "Ähnliche Aufgabe" })).toBeNull();
    await antworte(n, false);
    await n.click(knopf("Ähnliche Aufgabe"));
    expect(kennung(), "nie die Deck-Karte selbst").toBe(zweite);
    expect(stand().lastShown.at(-1)).toBe(zweite);
    expect(screen.queryByRole("button", { name: "Ähnliche Aufgabe" })).toBeNull();
    await antworte(n, true);
    expect(stand().antworten).toHaveLength(2);
    await n.click(knopf("← Zurück"));
    expect(screen.queryByRole("button", { name: "Ähnliche Aufgabe" }), "alte Karte: kein Angebot").toBeNull();
  });
});

describe("Kurzübung", () => {
  it("startet von der Startseite, bucht und endet mit dem Ergebnis", async () => {
    lege({ uebenAP: "ap1" });
    const n = start("#start");
    await n.click(knopf("Kurzübung (5 Minuten)"));
    const von = Number(/1 von (\d+)/.exec(screen.getByText(/^Kurzübung: Frage 1 von/).textContent!)![1]);
    expect(von).toBeGreaterThan(2);
    const erste = kennung();
    for (let i = 0; i < von; i++) {
      await n.click(knopf(/^Kann ich schon/));
    }
    expect(screen.getByText(`Kurzübung fertig – ${von} von ${von} richtig.`)).toBeTruthy();
    expect(stand().lastShown).toContain(erste);
    expect(new Set(stand().lastShown).size).toBe(von);
    await n.click(knopf("Zur Übersicht"));
    expect(knopf("Kurzübung (5 Minuten)")).toBeTruthy();
  });
});

describe("Abkürzungen trainieren", () => {
  const liste = abkuerzungen();
  const lang = () => screen.queryByLabelText("Wofür steht die Abkürzung?");
  const eintrag = () => liste.find((a) => a.kurz === lang()!.closest("form")!.querySelector(".font-mono")!.textContent)!;
  const tag = () => stand().dailyCounts[dayKey(Date.now())] ?? 0;

  it("liegt hinter dem Tor", () => {
    lege({});
    start("#glossar");
    expect(screen.queryByRole("button", { name: "Abkürzungen trainieren" })).toBeNull();
    expect(screen.getByText(/bis zur Freischaltung/)).toBeTruthy();
  });

  it("richtige Langform: gebucht als gewusst; die Lösung steht erst danach da", async () => {
    lege(FREI);
    const n = start("#glossar");
    await n.click(knopf("Abkürzungen trainieren"));
    expect(screen.queryByRole("searchbox")).toBeNull();
    const a = eintrag();
    expect(screen.queryByText(a.def)).toBeNull();
    await n.type(lang()!, a.lang.split(" · ")[0]! + "{Enter}");
    expect(screen.getByText("Richtig.")).toBeTruthy();
    expect(screen.getByText(a.def)).toBeTruthy();
    expect(stand().statistik["ABK:" + a.kurz]).toEqual({ richtig: 1, gesamt: 1 });
    expect(tag()).toBe(1);
    expect(document.activeElement).toBe(knopf("Nächste Abkürzung"));
  });

  it("Unbekanntes heißt nie falsch: erst das eigene Urteil bucht", async () => {
    lege(FREI);
    const n = start("#glossar");
    await n.click(knopf("Abkürzungen trainieren"));
    const a = eintrag();
    await n.type(lang()!, "etwas ganz anderes{Enter}{Enter}");
    expect(screen.getByText(/Vergleiche selbst/)).toBeTruthy();
    expect(screen.queryByText(/Nicht richtig|Noch nicht gewusst/)).toBeNull();
    expect(stand().statistik["ABK:" + a.kurz]).toBeUndefined();
    await n.click(knopf("Ja, dasselbe"));
    expect(stand().statistik["ABK:" + a.kurz]).toEqual({ richtig: 1, gesamt: 1 });
  });

  it("eine ganze Runde: jede Aufgabe bucht genau einmal, am Ende steht die Summe", async () => {
    lege(FREI);
    const n = start("#glossar");
    await n.click(knopf("Abkürzungen trainieren"));
    let gewusst = 0;
    for (let i = 0; i < 10; i++) {
      if (lang()) await n.click(knopf("Weiß ich nicht"));
      else {
        const wahl = within(screen.getByRole("group", { name: "Welche Abkürzung ist gemeint?" })).getAllByRole("button");
        const erklaerung = document.querySelector('[data-teil="abk-training"]')!.textContent!;
        const richtig = wahl.find((b) => erklaerung.includes(liste.find((a) => a.kurz === b.textContent)!.def))!;
        await n.click(richtig);
        gewusst++;
        expect(screen.getByText("Richtig.")).toBeTruthy();
      }
      expect(tag()).toBe(i + 1);
      await n.click(knopf(i === 9 ? "Runde abschließen" : "Nächste Abkürzung"));
    }
    expect(gewusst).toBeGreaterThan(0);
    expect(screen.getByText(`Fertig – ${gewusst} von 10 Abkürzungen gewusst.`)).toBeTruthy();
    expect(Object.keys(stand().fehlerDeck)).toEqual([]);
  });
});

describe("Fehlererklärung je Antwort (mehrfach, bild)", () => {
  it("jede falsche Option mit hinterlegter Erklärung wird genannt, nie eine richtige", () => {
    let n = 0;
    for (const f of FRAGEN) {
      if (f.typ !== "mehrfach" && f.typ !== "bild") continue;
      const loesung = new Set(f.typ === "mehrfach" ? f.loesungIndizes.map((i) => f.optionen[i]) : "optionen" in f ? [f.optionen[f.loesungIndex]] : []);
      const d = distraktoren(f);
      if (!("distraktorErklaerungen" in f && f.distraktorErklaerungen)) { expect(d).toEqual([]); continue; }
      expect(d.length, f.id).toBe("optionen" in f ? f.optionen.length - loesung.size : 0);
      for (const x of d) expect(loesung.has(x.option), f.id).toBe(false);
      n++;
    }
    expect(n).toBeGreaterThan(100);
  });
});
