// @vitest-environment jsdom
/* FB1 (23.12.2026): Stolperstellen, die zwei Pruefer ohne Vorwissen in der App fanden (docs/befunde/pruefung_2026-12/funde/FB1.md). */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { Fussleiste } from "./Ueben";
import { RechenGenerator } from "./RechenGenerator";
import { Simulation } from "./Simulation";
import { Bestaetigung } from "@/fragetypen/Bestaetigung";
import { Mtf, Szenario2 } from "@/fragetypen/Einfach";
import { Kreuztabelle } from "@/fragetypen/Tabellen";
import { kbloecke } from "@/kern/kursmd";
import { Kurstext } from "./Kurstext";
import { hatEtwasEingetragen } from "@/kern/simmerker";
import type { EingabeProps } from "@/fragetypen/vertrag";
import { FRAGEN } from "@/daten/laden";
import { useLernstand } from "@/huelle/useLernstand";
import { LS_SCHLUESSEL, leererStand } from "@/kern/stand";
import { UEBEN_START, uebenSchritt, wartetAufBewertung, type UebenZustand } from "@/kern/uebenablauf";
import type { ElementUrteil, NeuAntwort } from "@/kern/neutypen/vertrag";
import { ohnePunkt } from "@/testhilfe/ohnepunkt";
import { TYP_HILFE } from "@/kern/typhilfe";

/* wie in ueben.jsdom.test.tsx: Neuladen auf #ueben uebt weiter, und kein Punkt-Deck tauscht die Frage. */
vi.mock("@/kern/einstieg", async (orig) => ({ ...(await orig<typeof import("@/kern/einstieg")>()), weiterUeben: () => true }));
ohnePunkt(() => true);

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });
afterEach(cleanup);
const knopf = (name: string | RegExp) => screen.getByRole("button", { name });

describe("Üben: eine geprüfte, noch nicht bewertete Antwort geht nicht still verloren", () => {
  const offen: UebenZustand = { ...UEBEN_START, idx: 0, poolLive: true, verlauf: [{ id: "x", antwort: { text: "a" }, geprueft: true }] };
  it("wartetAufBewertung: nur geprüft, live und nicht gebucht", () => {
    expect(wartetAufBewertung(offen)).toBe(true);
    expect(wartetAufBewertung(uebenSchritt(offen, { art: "beantwortet" }))).toBe(false);
    expect(wartetAufBewertung({ ...offen, verlauf: [{ id: "x", antwort: { text: "a" } }] })).toBe(false);
    expect(wartetAufBewertung({ ...offen, poolLive: false })).toBe(false);
  });
  it("der erste Klick fragt nach, „Trotzdem weiter“ zieht", async () => {
    const n = userEvent.setup({ delay: null }); const naechste = vi.fn();
    render(<><section data-teil="bewertung" tabIndex={-1} aria-label="B" /><Fussleiste ablauf={offen} stand={leererStand()} schritt={() => {}} naechste={naechste} /></>);
    await n.click(knopf("Nächste Frage →"));
    expect(naechste).not.toHaveBeenCalled();
    await n.click(knopf("Zur Bewertung"));
    expect(document.activeElement).toBe(screen.getByRole("region", { name: "B" }));
    await n.click(knopf("Nächste Frage →"));
    await n.click(knopf("Trotzdem weiter"));
    expect(naechste).toHaveBeenCalledTimes(1);
  });
  it("ist sie gebucht, geht es ohne Rückfrage weiter", async () => {
    const naechste = vi.fn();
    render(<Fussleiste ablauf={{ ...offen, beantwortet: true }} stand={leererStand()} schritt={() => {}} naechste={naechste} />);
    await userEvent.setup({ delay: null }).click(knopf("Nächste Frage →"));
    expect(naechste).toHaveBeenCalledTimes(1);
  });
  it("in der App: Freitext prüfen und weiterklicken fragt nach", async () => {
    const f = FRAGEN.find((x) => x.typ === "freitext" && "punkteliste" in x && x.punkteliste && x.pruefungsteil !== "AP2")!;
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ version: 1, abrufAn: false, uebenZaehler: 4, fehlerDeck: { [f.id]: { streak: 0, due: Date.now() - 86400000 } } }));
    history.replaceState(null, "", "#ueben");
    const n = userEvent.setup({ delay: null });
    render(<App />);
    await n.type((await screen.findAllByRole("textbox", {}, { timeout: 8000 }))[0]!, "irgendetwas");
    await n.click(knopf("Antwort prüfen"));
    await n.click(knopf("Nächste Frage →"));
    expect(screen.getByText(/noch nicht bewertet/)).toBeTruthy();
  });
});

describe("Bestätigung", () => {
  const u = (id: string, vorschlag: boolean, sicher = false): ElementUrteil => ({ id, punkte: 1, sicher, vorschlag, ...(sicher ? { richtig: vorschlag } : {}) }) as ElementUrteil;
  const texte = new Map(["a", "b", "c"].map((id) => [id, { name: id.toUpperCase(), loesung: id }]));
  const leer: NeuAntwort = { werte: "x", bestaetigt: {}, fertig: false };
  it("nichts erkannt: „Nichts davon trifft zu“ öffnet den Abschluss, vorher steht der Grund da", async () => {
    const auf = vi.fn();
    const { rerender } = render(<Bestaetigung urteile={[u("a", false), u("b", false)]} texte={texte} maximum={2} antwort={leer} aufAntwort={auf} />);
    expect(screen.queryByRole("button", { name: "Vorschläge übernehmen" })).toBeNull();
    expect(screen.getByText(/^Abschließen kannst du, sobald/)).toBeTruthy();
    await userEvent.setup({ delay: null }).click(knopf("Nichts davon trifft zu"));
    expect(auf).toHaveBeenCalledWith({ ...leer, bestaetigt: { a: false, b: false } });
    rerender(<Bestaetigung urteile={[u("a", false), u("b", false)]} texte={texte} maximum={2} antwort={auf.mock.calls[0]![0]} aufAntwort={auf} />);
    expect((knopf("Bewertung abschließen") as HTMLButtonElement).disabled).toBe(false);
    expect(screen.queryByRole("button", { name: "Nichts davon trifft zu" })).toBeNull();
  });
  it("gibt es schon sichere Treffer, heißt der Knopf „Sonst trifft nichts zu“", () => {
    render(<Bestaetigung urteile={[u("a", true, true), u("b", false)]} texte={texte} maximum={2} antwort={leer} aufAntwort={() => {}} />);
    expect(knopf("Sonst trifft nichts zu")).toBeTruthy();
  });
  it("Z400: kein Sammelknopf bei Vorschlägen; abschließen erst, wenn jeder Vorschlag entschieden ist", async () => {
    const n = userEvent.setup({ delay: null }), auf = vi.fn();
    const zeige = (antwort: NeuAntwort) => <Bestaetigung urteile={[u("a", true), u("b", true), u("c", false)]} texte={texte} maximum={3} antwort={antwort} aufAntwort={auf} />;
    const { rerender } = render(zeige(leer));
    const ende = () => (knopf("Bewertung abschließen") as HTMLButtonElement).disabled;
    expect(screen.queryByRole("button", { name: /übernehmen/ })).toBeNull();
    expect(screen.queryByText(/Vorschlag: richtig/)).toBeNull();
    expect(screen.getAllByText(/Wörter erkannt, prüfe selbst/)).toHaveLength(2);
    expect(screen.getByText(/noch bei 2 Punkten/)).toBeTruthy();
    /* Tastatur: der Knopf nimmt Fokus und Enter, der Name nennt den Punkt. */
    knopf("A: trifft zu").focus();
    await n.keyboard("{Enter}");
    expect(auf).toHaveBeenLastCalledWith({ ...leer, bestaetigt: { a: true } });
    rerender(zeige({ ...leer, bestaetigt: { a: true } }));
    expect(knopf("A: trifft zu").getAttribute("aria-pressed")).toBe("true");
    expect(knopf("A: trifft nicht zu").getAttribute("aria-pressed")).toBe("false");
    expect(ende()).toBe(true);
    await n.click(knopf("B: trifft nicht zu"));
    expect(auf).toHaveBeenLastCalledWith({ ...leer, bestaetigt: { a: true, b: false } });
    rerender(zeige({ ...leer, bestaetigt: { a: true, b: false } }));
    expect(ende()).toBe(false);
  });
  it("Z400: „Sonst trifft nichts zu“ verneint nur, was noch offen ist", async () => {
    const auf = vi.fn();
    render(<Bestaetigung urteile={[u("a", true), u("b", true)]} texte={texte} maximum={2} antwort={{ ...leer, bestaetigt: { a: true } }} aufAntwort={auf} />);
    await userEvent.setup({ delay: null }).click(knopf("Sonst trifft nichts zu"));
    expect(auf).toHaveBeenCalledWith({ ...leer, bestaetigt: { a: true, b: false } });
  });
  it("Z400: ein Haken bei einem nicht erkannten Punkt ersetzt die Entscheidung über Vorschläge nicht", () => {
    render(<Bestaetigung urteile={[u("a", true), u("c", false)]} texte={texte} maximum={2} antwort={{ ...leer, bestaetigt: { c: true } }} aufAntwort={() => {}} />);
    expect((knopf("Bewertung abschließen") as HTMLButtonElement).disabled).toBe(true);
  });
  it("volle Punktzahl erreicht: die übrige Lösung ist „auch möglich“, sonst „nicht richtig“", () => {
    const urteile = [u("a", true), u("b", true), u("c", false)];
    const { rerender } = render(<Bestaetigung urteile={urteile} texte={texte} maximum={2} hoechstens={2} antwort={{ ...leer, bestaetigt: { a: true, b: true, c: false }, fertig: true }} aufAntwort={() => {}} />);
    expect(screen.getByText("○ C (1 P.) – auch möglich")).toBeTruthy();
    rerender(<Bestaetigung urteile={urteile} texte={texte} maximum={2} hoechstens={2} antwort={{ ...leer, bestaetigt: { a: true }, fertig: true }} aufAntwort={() => {}} />);
    expect(screen.getByText("✗ C (1 P.) – nicht richtig")).toBeTruthy();
  });
});

it("Mtf und Szenario: in der Prüfung steht, dass es Teilpunkte gibt", () => {
  const m = FRAGEN.find((f) => f.typ === "mtf"); const s = FRAGEN.find((f) => f.typ === "szenario2");
  const rest = { antwort: undefined, aufAntwort: () => {}, gesperrt: false, teilpunkte: true };
  render(<><Mtf frage={m as EingabeProps<"mtf">["frage"]} {...rest} /><Szenario2 frage={s as EingabeProps<"szenario2">["frage"]} {...rest} /></>);
  expect(screen.getByText("Wahr oder falsch? Jede richtige Antwort zählt plus, jede falsche minus, nie unter 0 Punkte. Ein zweiter Klick nimmt die Wahl zurück.")).toBeTruthy();
  expect(screen.getByText("Jeder richtige Schritt gibt Teilpunkte.")).toBeTruthy();
  /* K2: In der Auswertung laesst sich nichts mehr waehlen. */
  render(<Mtf frage={m as EingabeProps<"mtf">["frage"]} {...rest} gesperrt />);
  expect(screen.getByText("Wahr oder falsch? Jede richtige Antwort zählt plus, jede falsche minus, nie unter 0 Punkte.")).toBeTruthy();
  /* S2: vorher stand auch in der Prüfung „nur, wenn die ganze Tabelle stimmt“. */
  const k = FRAGEN.find((f) => f.typ === "kreuztabelle");
  render(<Kreuztabelle frage={k as EingabeProps<"kreuztabelle">["frage"]} {...rest} />);
  expect(screen.getByText("Kreuz an, was zutrifft. Jedes richtige Kreuz zählt plus, jedes falsche minus. Das gilt je Zeile, keine Zeile fällt unter 0 Punkte.")).toBeTruthy();
  expect(screen.queryByText(/Nur alles richtig|müssen stimmen|ganze Tabelle/)).toBeNull();
});

describe("Prüfungssimulation", () => {
  function Buehne({ zeig }: { zeig: boolean }) {
    const l = useLernstand();
    return <><button type="button" onClick={() => l.aendere((s) => ({ ...s, simHistorie: [] }))}>leeren</button>{zeig && <Simulation lernstand={l} />}</>;
  }
  it("Zahl außerhalb 12 bis 80 sagt, womit gestartet wird", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Buehne zeig />);
    expect(screen.queryByText(/Möglich sind/)).toBeNull();
    const feld = screen.getByLabelText("Fragen insgesamt");
    await n.clear(feld); await n.type(feld, "8");
    expect(screen.getByText(/Möglich sind 12 bis 80 Fragen. Die Prüfung startet mit etwa 12 Fragen/)).toBeTruthy();
  });
  it("Marke sichtbar; die Auswertung lässt sich nach dem Verlassen wieder öffnen, nicht aber zu einem anderen Lernstand", async () => {
    const n = userEvent.setup({ delay: null });
    const { rerender } = render(<Buehne zeig />);
    await n.click(knopf("Prüfung starten"));
    await n.click(knopf("Später prüfen"));
    const erste = knopf("Frage 1, später prüfen");   // EF1: der Zustand steht im Namen
    expect(erste.title).toBe("Später prüfen");
    expect(erste.querySelector("svg")).toBeTruthy();
    await n.click(knopf("Abgeben")); await n.click(knopf("Jetzt abgeben"));
    expect(screen.getAllByText("nicht beantwortet, 0 Punkte").length).toBeGreaterThan(0);
    expect(screen.queryByText("falsch")).toBeNull();
    expect(screen.getByText(/Teilaufgaben einer Fallaufgabe nicht/)).toBeTruthy();
    rerender(<Buehne zeig={false} />); rerender(<Buehne zeig />);
    await n.click(within(document.querySelector<HTMLElement>('[data-teil="letztes-ergebnis"]')!).getByRole("button", { name: "Auswertung öffnen" }));
    expect(screen.getByText("Alle Fragen im Überblick")).toBeTruthy();
    await n.click(knopf("Zurück zum Start"));
    expect(knopf("Auswertung öffnen")).toBeTruthy();
    await n.click(knopf("leeren"));
    expect(screen.queryByRole("button", { name: "Auswertung öffnen" })).toBeNull();
  });
});

it("hatEtwasEingetragen: halb ausgefüllt ist eine Antwort, leere Felder sind keine", () => {
  for (const a of [[null, false], ["", "x"], { s1: 0 }, { werte: { a: "1" } }, 0]) expect(hatEtwasEingetragen(a), JSON.stringify(a)).toBe(true);
  for (const a of [undefined, null, "", " ", [], ["", null], {}, { text: "", nennungen: [""] }]) expect(hatEtwasEingetragen(a), JSON.stringify(a)).toBe(false);
});

it("Rechen-Generator ohne passende Art: zwei Knöpfe führen weiter", async () => {
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), gebiete: ["A1"] }));
  const a = vi.fn(); const b = vi.fn();
  function Buehne() { return <RechenGenerator lernstand={useLernstand()} zurAuswahl={a} zuEinstellungen={b} />; }
  render(<Buehne />);
  const n = userEvent.setup({ delay: null });
  await n.click(knopf("Gebiete ändern")); await n.click(knopf("Prüfungsteil ändern"));
  expect([a.mock.calls.length, b.mock.calls.length]).toEqual([1, 1]);
});

it("Bedienhilfe Netzplan und Gantt verlangt nichts, was nicht in jeder Aufgabe vorkommt", () => {
  expect(TYP_HILFE.netzplan).toMatch(/Fragt die Aufgabe nach dem kritischen Weg/);
  expect(TYP_HILFE.gantt).not.toMatch(/Vorgänger/);
});

it("Kurs: Striche unter einer Nummer tragen keine Nummer, die nächste Nummer stimmt", () => {
  const text = "1. eins\n   - a\n   - b\n2. zwei";
  const l = kbloecke(text)[0]!;
  expect(l.art === "liste" && l.punkte.map((p) => p.nummer)).toEqual([1, null, null, 2]);
  const rein = kbloecke("1. eins\n2. zwei")[0]!;
  expect(rein.art === "liste" && rein.punkte.some((p) => "nummer" in p)).toBe(false);
  render(<Kurstext text={text} />);
  const li = [...document.querySelectorAll("li")];
  expect(li.map((x) => (x.classList.contains("list-disc") ? "•" : x.value))).toEqual([1, "•", "•", 2]);
});
