// @vitest-environment jsdom
/* KE2 (24.12.2026): Funde aus EF1, EA4, EP1 und EP2 an Schirmen und Huelle (docs/befunde/pruefung_2026-12/fuer_c.md), jeder vorher rot.
   EP1-1 steht in `huelle/faul.jsdom.test.tsx`. Hoehen und Breiten (EA4-1, EA4-2, EP2-1, EP2-3) sind im Browser gemessen, jsdom rechnet kein Layout. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { useReducer, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { Progress } from "@/components/ui/progress";
import { FRAGEN, frageMitId } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { useLernstand } from "@/huelle/useLernstand";
import { leererStand, LS_SCHLUESSEL, sichere, sicherungen } from "@/kern/stand";
import type { Zufallsaufgabe } from "@/kern/generator";
import { SIM_LAUF_SCHLUESSEL } from "@/kern/simmerker";
import { UEBEN_START, uebenSchritt, wartetAufPruefung, type UebenZustand } from "@/kern/uebenablauf";
import { GRENZEN } from "@/server/regeln";
import { ohnePunkt } from "@/testhilfe/ohnepunkt";
import { Einstieg } from "./Einstieg";
import { Karteikarte } from "./Karteikarte";
import { Kurstext } from "./Kurstext";
import { Sicherungsliste } from "./LernstandDatei";
import { Rundenlauf } from "./Rundenlauf";
import { Simulation } from "./Simulation";
import { Tagesserie, type SerienLauf } from "./Tagesserie";
import { Fussleiste, UebenKarte } from "./Ueben";

/* Neuladen auf #ueben uebt weiter (der 2-h-Timer steht in einstieg.jsdom.test.tsx). */
ohnePunkt(() => true);
vi.mock("@/kern/einstieg", async (orig) => ({ ...(await orig<typeof import("@/kern/einstieg")>()), weiterUeben: () => true }));

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const knopf = (n: string | RegExp) => screen.getByRole("button", { name: n });
const fokus = () => document.activeElement;
const schreibeStand = (extra: object) => localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), ...extra }));
const oeffne = (hash: string) => { history.replaceState(null, "", hash); return render(<App />); };
const MC = FRAGEN.filter((f) => f.typ === "mc" && f.pruefungsteil !== "AP2" && f.modul === "M05").slice(0, 3);
const FREI = FRAGEN.find((f) => f.typ === "freitext" && !("punkteliste" in f && f.punkteliste))!;   // mit den drei Knoepfen
const TEXT = FRAGEN.find((f) => f.typ === "freitext" && f.pruefungsteil !== "AP2" && !f.punkteliste?.nennungen)!;

function MitStand({ zeichne }: { zeichne: (l: ReturnType<typeof useLernstand>) => React.ReactNode }) {
  return <>{zeichne(useLernstand())}</>;
}
function SimBuehne() { return <Simulation lernstand={useLernstand()} />; }
const gibAb = () => { fireEvent.click(knopf("Abgeben")); fireEvent.click(knopf("Jetzt abgeben")); };

describe("Üben: Eingabe, Fokus und Weg vorwärts", () => {
  const offen: UebenZustand = { ...UEBEN_START, idx: 0, poolLive: true, verlauf: [{ id: MC[0]!.id, antwort: 1 }] };
  const leiste = (ablauf: UebenZustand, naechste = vi.fn()) => {
    render(<><div data-teil="antwort" tabIndex={-1} /><Fussleiste ablauf={ablauf} stand={leererStand()} schritt={() => {}} naechste={naechste} /></>);
    return naechste;
  };

  it("EA4-4: eine eingetragene, ungeprüfte Antwort fragt nach; leere Felder und Geprüftes nicht", () => {
    expect(wartetAufPruefung(offen)).toBe(true);
    expect(wartetAufPruefung({ ...offen, verlauf: [{ id: "x", antwort: ["", ""] }] })).toBe(false);
    expect(wartetAufPruefung({ ...offen, verlauf: [{ id: "x", antwort: 1, geprueft: true }] })).toBe(false);
    const naechste = leiste(offen);
    fireEvent.click(knopf("Nächste Frage →"));
    expect(naechste).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("noch nicht geprüft und zählt so nicht");
    fireEvent.click(knopf("Zur Antwort"));
    expect(fokus()?.getAttribute("data-teil")).toBe("antwort");
  });

  it("EA4-4: im Verlauf steht, dass die ungeprüfte Antwort nicht zählt – eine gebuchte zählt", () => {
    const karte = (bewertet: boolean) => {
      const z = uebenSchritt(bewertet ? uebenSchritt(offen, { art: "beantwortet" }) : offen,
        { art: "gezogen", ergebnis: { art: "pool", id: MC[1]!.id, herkunft: "deck", thema: undefined }, serieVerbraucht: false });
      return <MitStand zeichne={(l) => <UebenKarte ablauf={uebenSchritt(z, { art: "zurueck" })} schritt={() => {}} lernstand={l} aufErgebnis={() => {}} />} />;
    };
    const { unmount } = render(karte(false));
    expect(screen.getByText(/^Diese Antwort zählt nicht/)).toBeTruthy();
    unmount();
    render(karte(true));
    expect(screen.queryByText(/^Diese Antwort zählt nicht/)).toBeNull();
    expect(screen.getByText(/schon beantwortet/)).toBeTruthy();
  });

  it("EA4-5: die Rückfrage gibt „Zur Bewertung“ den Fokus und den Platz rechts", () => {
    leiste({ ...offen, verlauf: [{ id: "x", antwort: { text: "a" }, geprueft: true }] });
    fireEvent.click(knopf("Nächste Frage →"));
    expect(fokus()).toBe(knopf("Zur Bewertung"));
    expect(within(screen.getByRole("alert")).getAllByRole("button").map((b) => b.textContent)).toEqual(["Trotzdem weiter", "Zur Bewertung"]);
  });

  it("EA4-5, EA4-23: der zweite Klick eines Doppelklicks zieht nicht noch einmal", () => {
    const naechste = leiste({ ...offen, beantwortet: true });
    fireEvent.click(knopf("Nächste Frage →"), { detail: 1 });
    fireEvent.click(knopf("Nächste Frage →"), { detail: 2 });
    expect(naechste).toHaveBeenCalledTimes(1);
  });

  it("EA4-6, EA4-7: „Zurück“ von der Zufallsaufgabe behält sie samt Eingabe; sie trägt keine Kartennummer", () => {
    const aufgabe = {
      id: "GEN-test", generatorArt: "test", modul: "M03", thema: "Rechnen", schwierigkeit: 1, typ: "generator", frage: "6 mal 7?", antwort: ["42"], weg: [],
    } as unknown as Zufallsaufgabe;
    function Buehne() {
      const l = useLernstand();
      const [ablauf, schritt] = useReducer(uebenSchritt, { ...offen, poolLive: false, zufall: aufgabe });
      return (
        <>
          <UebenKarte ablauf={ablauf} schritt={schritt} lernstand={l} aufErgebnis={() => {}} />
          <Fussleiste ablauf={ablauf} stand={l.stand} schritt={schritt} naechste={() => {}} />
        </>
      );
    }
    render(<Buehne />);
    expect(screen.queryByText(/^Karte \d/)).toBeNull();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "41" } });
    fireEvent.click(knopf("← Zurück"));
    expect(screen.queryByText("6 mal 7?")).toBeNull();
    fireEvent.click(knopf("Zur aktuellen →"));
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("41");
    fireEvent.click(knopf("Lösung prüfen"));
    expect(fokus()?.getAttribute("data-teil")).toBe("antwort");
    fireEvent.click(knopf("← Zurück"));
    fireEvent.click(knopf("Zur aktuellen →"));
    expect(screen.getByText("Nicht richtig.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Lösung prüfen" })).toBeNull();
  });

  it("EA4-22, EA4-19: eine begonnene Antwort übersteht den Bereichswechsel; die nächste Frage nimmt den Fokus", async () => {
    schreibeStand({ abrufAn: false, uebenZaehler: 4, fehlerDeck: { [TEXT.id]: { streak: 0, due: Date.now() - 86_400_000 } }, gebiete: [] });
    oeffne("#ueben");
    const feld = await screen.findByRole("textbox", { name: "Deine Antwort" });
    expect(fokus()).toBe(document.body);
    fireEvent.change(feld, { target: { value: "angefangen" } });
    fireEvent.click(knopf("Glossar"));
    expect(await screen.findByRole("heading", { level: 1, name: "Glossar" })).toBeTruthy();
    fireEvent.click(knopf("Üben"));
    fireEvent.click(document.querySelector<HTMLElement>('[data-teil="start"]')!);
    expect((await screen.findByRole<HTMLTextAreaElement>("textbox", { name: "Deine Antwort" })).value).toBe("angefangen");
    expect(fokus()?.tagName).toBe("H1");
    fireEvent.click(knopf("Nächste Frage →"));
    fireEvent.click(knopf("Trotzdem weiter"));
    expect(fokus()?.tagName).toBe("P");
    expect(document.querySelector('[data-slot="card"]')!.contains(fokus())).toBe(true);
  });
});

describe("Gegenprüfung KE2", () => {
  it("Rückfrage in Üben: Leeren erledigt sie, beim Weitertippen kommt sie nicht von selbst wieder", async () => {
    schreibeStand({ abrufAn: false, uebenZaehler: 4, fehlerDeck: { [TEXT.id]: { streak: 0, due: Date.now() - 86_400_000 } }, gebiete: [] });
    oeffne("#ueben");
    const feld = await screen.findByRole("textbox", { name: "Deine Antwort" });
    fireEvent.change(feld, { target: { value: "x" } });
    fireEvent.click(knopf("Nächste Frage →"));
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.change(feld, { target: { value: "" } });
    fireEvent.change(feld, { target: { value: "h" } });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("button", { name: "Nächste Frage →" })).toBeTruthy();
  });
});

describe("Karteikarte: Fokus und Aufklappen", () => {
  const karte = (f: Frage, extra: object = {}) =>
    render(<MitStand zeichne={(l) => <Karteikarte frage={f} nummer={1} merk={l} buche={() => {}} {...extra} />} />);

  it("EA4-9: nach „Lösung prüfen“ und „Aufgeben“ liegt der Fokus auf dem Urteil", () => {
    karte(MC[0]!);
    fireEvent.click(screen.getAllByRole("radio")[0]!);
    fireEvent.click(knopf("Lösung prüfen"));
    expect(fokus()?.textContent).toMatch(/^(Nicht richtig|Richtig)\.$/);
    cleanup();
    karte(MC[0]!);
    fireEvent.click(knopf("Aufgeben"));
    expect(fokus()?.textContent).toBe("Nicht richtig.");
  });

  it("EP1-7: ein Typ mit eigenem Urteil rollt seine Bewertung ins Bild", async () => {
    const rolle = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value(this: HTMLElement) { rolle(this.dataset.teil); } });
    try {
      karte(FRAGEN.find((f) => f.typ === "felder")!);
      await waitFor(() => { expect(screen.queryByText("Wird geladen …")).toBeNull(); });
      fireEvent.click(knopf("Aufgeben"));
      expect(rolle).toHaveBeenCalledWith("bewertung");
      expect(fokus()?.getAttribute("data-teil")).toBe("bewertung");
    } finally { Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView"); }
  });

  it("EP1-19: „Wusste ich nicht“ klappt die ausführliche Erklärung auf, „Wusste ich“ nicht", () => {
    for (const [wahl, auf] of [[/^Wusste ich nicht/, "open"], [/^Wusste ich$/, "closed"]] as const) {
      karte(FREI);
      fireEvent.click(knopf("Aufgeben"));
      fireEvent.click(knopf(wahl));
      expect(document.querySelector('[data-teil="lang"]')?.getAttribute("data-state")).toBe(auf);
      cleanup();
    }
  });

  it("EP1-20: nach „Optionen zeigen“ liegt der Fokus bei den Antworten", () => {
    karte(MC[0]!, { abruf: true });
    fireEvent.click(knopf(/Optionen zeigen/));
    expect(fokus()?.getAttribute("data-teil")).toBe("antwort");
    expect(fokus()?.querySelector('[role="radio"]')).toBeTruthy();
  });

  it("EF1: das Meldefeld nimmt so viel, wie der Server annimmt", () => {
    karte(MC[0]!);
    fireEvent.click(knopf(/Frage melden/));
    expect(screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Details zur Meldung" }).maxLength).toBe(GRENZEN.text);
  });
});

describe("Runden und Tagesserie", () => {
  it("EA4-10, EA4-19: Fokus bei Start, nächster Frage, Ende und auf dem Weg zurück", () => {
    const karten = MC.slice(0, 2).map((f) => ({ id: f.id }));
    render(<><h1 tabIndex={-1}>Titel</h1><MitStand zeichne={(l) => (
      <Rundenlauf lernstand={l} karten={karten as never} name="Karte" weiterText="Weiter" fertigText={() => "Fertig."} beenden={() => {}} />
    )} /></>);
    const frage = () => document.querySelector('[data-teil="fragetext"]');
    expect(fokus()).toBe(frage());
    for (let i = 0; i < 2; i++) {
      const auf = screen.queryByRole("button", { name: /Optionen zeigen/ });
      if (auf) fireEvent.click(auf);
      fireEvent.click(knopf("Aufgeben"));
      fireEvent.click(knopf("Weiter"));
      expect(fokus()).toBe(i === 0 ? frage() : screen.getByText("Fertig."));
    }
    fireEvent.click(knopf("Zur Übersicht"));
    expect(fokus()?.tagName).toBe("H1");
  });

  const lauf = (extra: Partial<SerienLauf>): SerienLauf =>
    ({ gebiet: "A1", ids: MC.map((f) => f.id), pos: 0, richtig: 0, beantwortet: false, versuch: 1, fertig: false, ...extra });
  it.each([[3, "Stark"], [2, "Dranbleiben"]])("EF1: %i von 3 heißt „%s“", (richtig, wort) => {
    render(<MitStand zeichne={(l) => <Tagesserie lernstand={l} lauf={lauf({ fertig: true, richtig })} setzeLauf={() => {}} zumUeben={() => {}} />} />);
    expect(document.querySelector('[data-teil="serie-ergebnis"]')!.textContent).toContain(wort);
  });

  it("EP1-13: Neuladen setzt die Serie fort, eine beantwortete Karte zählt nicht noch einmal", async () => {
    oeffne("#serie");
    const id = (await screen.findByText(/^M\d\d-\d+$/)).textContent;
    const auf = screen.queryByRole("button", { name: /Optionen zeigen/ });
    if (auf) fireEvent.click(auf);
    fireEvent.click(knopf("Aufgeben"));
    cleanup();
    oeffne("#serie");
    expect((await screen.findByText(/^M\d\d-\d+$/)).textContent).toBe(id);
    expect(screen.queryByRole("button", { name: "Lösung prüfen" })).toBeNull();
    expect(fokus()).toBe(document.body);
    /* Eine Kopie, deren Fragen es nicht mehr gibt, zaehlt nicht. */
    sessionStorage.setItem("fisi_ap1_serie", JSON.stringify(lauf({ ids: ["M99-999"] })));
    cleanup();
    oeffne("#serie");
    expect((await screen.findByText(/^M\d\d-\d+$/)).textContent).not.toBe("M99-999");
  });
});

describe("Prüfungssimulation", () => {
  it("EF1, EA4-10, EA4-19, EA4-23: Zustand im Namen, Fokus auf der Frage, Doppelklick blättert einmal", () => {
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    expect(fokus()?.getAttribute("aria-label")).toMatch(/^Frage 1 von \d+$/);
    expect(knopf("Frage 1").getAttribute("aria-current")).toBe("step");
    fireEvent.click(knopf("Später prüfen"));
    expect(knopf("Frage 1, später prüfen")).toBeTruthy();
    fireEvent.click(knopf("Weiter →"), { detail: 1 });
    fireEvent.click(knopf("Weiter →"), { detail: 2 });
    expect(fokus()?.getAttribute("aria-label")).toMatch(/^Frage 2 von \d+$/);
    expect(knopf("Frage 1, später prüfen").getAttribute("aria-current")).toBeNull();
    for (let i = 3; i < 40 && screen.queryAllByRole("radio").length === 0; i++) fireEvent.click(knopf(`Frage ${i}`));
    fireEvent.click(screen.getAllByRole("radio")[0]!);
    expect(screen.getAllByRole("button", { name: /^Frage \d+, beantwortet$/ })).toHaveLength(1);
  });

  it("EA4-3: die Durchsicht zeigt Ausgangssituation und Bild", () => {
    render(<SimBuehne />);
    fireEvent.click(knopf("Übungsprüfung 3 starten"));
    gibAb();
    const pruefung = [...document.querySelectorAll<HTMLElement>('[data-slot="accordion-item"]')];
    for (const i of pruefung) fireEvent.click(within(i).getAllByRole("button")[0]!);
    const bildfrage = pruefung.find((i) => i.textContent!.includes(frageMitId("M01-485")!.frage.slice(0, 40)))!;
    expect(within(bildfrage).getAllByRole("img").length).toBeGreaterThan(0);
    expect(pruefung.filter((i) => i.textContent!.includes("Fallaufgabe")).length).toBeGreaterThan(3);
  });

  it("EA4-10, EA4-14, EA4-16: Fokus aufs Ergebnis, Zeit in einem Absatz, Hinweis auf das Nachholen (U2); S1: vorläufig steht nicht im Verlauf", () => {
    render(<><h1 tabIndex={-1}>Titel</h1><SimBuehne /></>);
    fireEvent.click(knopf("Übungsprüfung 1 starten"));
    /* Eine offene Aufgabe wartet nur, wenn etwas dasteht. */
    const feld = () => screen.queryByRole("textbox", { name: /^(Deine Antwort|Nennung 1)$/ });
    for (let i = 2; i < 42 && !feld(); i++) fireEvent.click(knopf(`Frage ${i}`));
    fireEvent.change(feld()!, { target: { value: "ein Versuch" } });
    gibAb();
    expect(fokus()?.getAttribute("aria-label")).toBe("Ergebnis");
    expect(screen.queryByText(/automatisch abgegeben/)).toBeNull();
    expect(screen.getByText(/^Benötigte Zeit:/).tagName).toBe("P");
    expect(screen.getByText(/geht auch später: Die Auswertung bleibt in der Simulation und in der Statistik/)).toBeTruthy();
    fireEvent.click(knopf("Zurück zum Start"));
    expect(fokus()?.tagName).toBe("H1");
    expect(screen.getByText(/Eine Prüfung ist nicht fertig bewertet und zählt deshalb/)).toBeTruthy();
    expect(screen.queryByText(/\(Note \d/)).toBeNull();
    expect(screen.queryByLabelText("Verlauf der Ergebnisse")).toBeNull();
    expect(screen.getByText(/\(vorläufig, 1 Aufgabe ist noch nicht bewertet\)/)).toBeTruthy();
  });

  it("EA4-12: „Verwerfen“ fragt nach, Abbrechen lässt die Prüfung stehen", async () => {
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    cleanup();
    render(<><h1 tabIndex={-1}>Titel</h1><SimBuehne /></>);
    fireEvent.click(knopf("Verwerfen"));
    fireEvent.click(within(screen.getByRole("dialog", { name: "Prüfung verwerfen?" })).getByRole("button", { name: "Abbrechen" }));
    expect(knopf("Weitermachen")).toBeTruthy();
    fireEvent.click(knopf("Verwerfen"));
    fireEvent.click(knopf("Prüfung verwerfen"));
    expect(sessionStorage.getItem(SIM_LAUF_SCHLUESSEL)).toBeNull();
    expect(screen.queryByRole("button", { name: "Weitermachen" })).toBeNull();
    await waitFor(() => { expect(fokus()?.tagName).toBe("H1"); });
  });

  it("EP1-9: eine Prüfung, deren Zeit um ist, wird genannt, bis der Hinweis geschlossen ist", () => {
    vi.useFakeTimers({ now: new Date(2026, 9, 17, 9), toFake: ["Date"] });
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    cleanup();
    vi.setSystemTime(new Date(2026, 9, 17, 12));
    const { unmount } = render(<SimBuehne />);
    expect(screen.queryByRole("button", { name: "Weitermachen" })).toBeNull();
    expect(screen.getByText("Die Zeit deiner angefangenen Prüfung ist um.")).toBeTruthy();
    fireEvent.click(knopf("Hinweis schließen"));
    unmount();
    render(<SimBuehne />);
    expect(screen.queryByText(/Zeit deiner angefangenen Prüfung/)).toBeNull();
  });

  it("EP1-9: eine neue Prüfung erledigt den Hinweis (Gegenprüfung)", () => {
    vi.useFakeTimers({ now: new Date(2026, 9, 17, 9), toFake: ["Date"] });
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    cleanup();
    vi.setSystemTime(new Date(2026, 9, 17, 12));
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    fireEvent.click(knopf(/^(Prüfung )?abgeben/i));
    for (const b of within(document.body).queryAllByRole("button", { name: "Jetzt abgeben" })) fireEvent.click(b);
    fireEvent.click(knopf("Zurück zum Start"));
    expect(screen.queryByText(/Zeit deiner angefangenen Prüfung/)).toBeNull();
  });

  it("EP1-9: auch wenn die Zeit abläuft, während „Weitermachen“ dasteht", () => {
    vi.useFakeTimers({ now: new Date(2026, 9, 17, 9), toFake: ["Date"] });
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    cleanup();
    render(<SimBuehne />);
    vi.setSystemTime(new Date(2026, 9, 17, 12));
    fireEvent.click(knopf("Weitermachen"));
    expect(screen.getByText("Die Zeit deiner angefangenen Prüfung ist um.")).toBeTruthy();
  });

  it("EP1-10: gibt die Uhr ab, sagt die Auswertung es", () => {
    vi.useFakeTimers({ now: new Date(2026, 9, 17, 9), toFake: ["Date", "setInterval", "clearInterval"] });
    schreibeStand({ simDauerMin: 1 });
    render(<SimBuehne />);
    fireEvent.click(knopf("Prüfung starten"));
    act(() => { vi.advanceTimersByTime(61_000); });
    expect(within(screen.getByRole("region", { name: "Ergebnis" })).getByRole("status").textContent).toMatch(/^Die Zeit ist um\..*automatisch abgegeben/);
  });
});

describe("Hülle", () => {
  it("EA4-8: nach dem Prüfungstag stehen im Kopf keine Tage mehr, am Tag selbst „0“", () => {
    const kopf = (tag: Date) => {
      const zwei = (n: number) => String(n).padStart(2, "0");
      schreibeStand({ pruefungsdatum: `${tag.getFullYear()}-${zwei(tag.getMonth() + 1)}-${zwei(tag.getDate())}` });
      oeffne("#stat");
      const text = screen.getByRole("banner").textContent!;
      cleanup();
      return text;
    };
    const h = new Date();
    expect(kopf(h)).toContain("0Tage bis zur Prüfung");
    expect(kopf(new Date(h.getFullYear(), h.getMonth(), h.getDate() - 4))).not.toContain("Tage bis zur Prüfung");
  });

  it("EA4-20: der erste Halt der Tastatur springt zum Inhalt", () => {
    oeffne("#stat");
    const erster = document.querySelector("button")!;
    expect(erster.textContent).toBe("Zum Inhalt springen");
    fireEvent.click(erster);
    expect(fokus()?.tagName).toBe("H1");
    expect(window.location.hash).toBe("#stat");
  });

  it("EP1-14: nach dem Nachsenden steht die Meldung nicht mehr auf „wartet“", async () => {
    let netz = false;
    vi.stubGlobal("fetch", vi.fn(() => (netz ? Promise.resolve(new Response("{}", { status: 201 })) : Promise.reject(new Error("offline")))));
    oeffne(`#frage=${MC[0]!.id}`);
    fireEvent.click(await screen.findByRole("button", { name: /Frage melden/ }));
    fireEvent.click(knopf("Melden"));
    await screen.findByText(/wartet auf Verbindung/);
    netz = true;
    await act(async () => { await Promise.resolve(); });
    fireEvent(window, new Event("online"));
    expect(await screen.findByText(/an den Betreiber übermittelt/)).toBeTruthy();
  });

  it("EP1-22: der Balken nennt seinen Wert", () => {
    render(<Progress value={37} aria-label="B" />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("37");
  });

  it("EP2-4: das Startbild sagt nach einer Weile, was zu tun ist", () => {
    const html = readFileSync("index.html", "utf8");
    const start = new DOMParser().parseFromString(html, "text/html").querySelector("#root")!;
    expect(start.querySelector("a")?.textContent).toBe("Seite neu laden");
    expect(html).toMatch(/visibility: hidden; animation: hinweis 0s 10s forwards/);
  });
});

it("EP1-21: nach Mitternacht rechnet die Startseite mit dem neuen Tag", () => {
  vi.useFakeTimers({ now: new Date(2026, 11, 23, 23, 58) });
  const jetzt = vi.fn(() => Date.now());
  render(<MitStand zeichne={(l) => <Einstieg lernstand={l} starte={() => {}} zurSimulation={() => {}} jetzt={jetzt} />} />);
  jetzt.mockClear();
  act(() => { vi.advanceTimersByTime(60_000); });
  expect(jetzt).not.toHaveBeenCalled();
  act(() => { vi.advanceTimersByTime(120_000); });
  expect(new Date(jetzt.mock.results.at(-1)!.value as number).getDate()).toBe(24);
});

it("EP1-23: im Kursabschnitt folgt auf die h2 eine h3", () => {
  render(<Kurstext text={"## 3.1 Titel {#31-titel}\n\n### Unterpunkt\n\nText"} abschnitte={["3.1"]} />);
  expect(screen.getAllByRole("heading").map((h) => h.tagName)).toEqual(["H2", "H3"]);
});

it("EP1-26: nach dem Löschen der letzten Sicherung bleibt der Fokus im Feld", () => {
  expect(sichere(localStorage, "{}", "Test", Date.now())).toBeTruthy();
  function Buehne() {
    const [liste, setListe] = useState(() => sicherungen());
    return <Sicherungsliste lernstand={useLernstand()} liste={liste} neuLesen={() => setListe(sicherungen())} />;
  }
  render(<Buehne />);
  fireEvent.click(knopf(/^Sicherung löschen/));
  fireEvent.click(knopf("Endgültig löschen"));
  expect(sicherungen()).toHaveLength(0);
  expect(screen.getByText("Sicherung gelöscht.")).toBeTruthy();
  expect(fokus()?.getAttribute("data-teil")).toBe("sicherungen");
});
