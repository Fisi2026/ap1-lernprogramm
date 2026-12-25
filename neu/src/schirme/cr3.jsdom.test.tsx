// @vitest-environment jsdom
/* CR3 (23.12.2026): Mängel aus dem Audit der Oberfläche, jeder vorher rot. Der wichtigste: eine beantwortete Karte ließ sich
   beim Üben und in der Tagesserie ein zweites Mal buchen. Simulation: `cr3.simulation.jsdom.test.tsx`. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import { useLernstand } from "@/huelle/useLernstand";
import { instanziiere, istVeraenderlich, neuerVersuch } from "@/kern/instanz";
import { leererStand, LS_SCHLUESSEL } from "@/kern/stand";
import { UEBEN_START, uebenSchritt, type UebenZustand } from "@/kern/uebenablauf";
import type { Sende } from "@/kern/meldeversand";
import { Fragetext } from "./Fragetext";
import { Karteikarte } from "./Karteikarte";
import { Meldungsliste } from "./Meldungsliste";
import { Rechner } from "./Rechner";
vi.mock("@/kern/einstieg", async (orig) => ({ ...(await orig<typeof import("@/kern/einstieg")>()), weiterUeben: () => true }));

const nutzer = () => userEvent.setup({ delay: null });
const knopf = (n: string | RegExp) => screen.getByRole("button", { name: n });
const stand = (): { antworten: unknown[]; fehlerDeck: object } => JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!);
const kennung = () => screen.queryByText(/^M\d\d-\d+$/)?.textContent;
const lege = (extra: object, adresse: string) => {
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, ...extra }));
  history.replaceState(null, "", adresse);
};
async function gibAuf(n: ReturnType<typeof nutzer>) {
  await n.click(knopf("Aufgeben"));
  for (const name of [/^Wusste ich nicht/, "Bewertung abschließen"]) {
    const k = screen.queryByRole("button", { name });
    if (k) await n.click(k);
  }
}

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });
afterEach(cleanup);

describe("Üben mit wenigen Restfragen", () => {
  const thema = "M05|Audit & Prüfverfahren";
  const ids = FRAGEN.filter((f) => `${f.modul}|${f.thema}` === thema).map((f) => f.id);
  const los = (uebrig: number) => {
    lege({ themen: [thema], uebenAP: "beide", uebenZaehler: 2, gekonnt: Object.fromEntries(ids.slice(uebrig).map((i) => [i, 1])) }, "#ueben");
    render(<App />);
    return nutzer();
  };

  it("eine beantwortete Karte ist nach „Zurück“ und „Zur aktuellen“ nicht noch einmal buchbar", async () => {
    const n = los(6);
    await gibAuf(n);
    await n.click(knopf("Nächste Frage →"));
    await gibAuf(n);
    await n.click(knopf("← Zurück"));
    await n.click(knopf("Zur aktuellen →"));
    expect(screen.queryByRole("button", { name: "Aufgeben" })).toBeNull();
    expect(stand().antworten).toHaveLength(2);
  });

  it("ist die Auswahl erschöpft, steht dort der Hinweis und nicht die alte Karte", async () => {
    const n = los(1);
    await n.click(knopf("Kann ich schon"));
    expect(screen.getByText(/gibt es keine Frage/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Kann ich schon" })).toBeNull();
    expect(stand().antworten).toHaveLength(1);
  });

  it("eine eben mit „Kann ich schon“ ausgeblendete Frage kommt nicht sofort wieder", async () => {
    const n = los(2);
    const erste = kennung();
    await n.click(knopf("Kann ich schon"));
    expect(kennung()).toBeTruthy();
    expect(kennung()).not.toBe(erste);
    await n.click(knopf("Kann ich schon"));
    expect(screen.getByText(/gibt es keine Frage/)).toBeTruthy();
    expect(stand().antworten).toHaveLength(2);
  });
});

describe("Der Ablauf des Übens", () => {
  const zieh = (z: UebenZustand, id: string, versuch: number) =>
    uebenSchritt(z, { art: "gezogen", ergebnis: { art: "pool", id, herkunft: "deck", thema: "T" }, serieVerbraucht: false, versuch });
  it("eine noch offene Karte bleibt live und behält Eingabe und Zahlen", () => {
    let z = uebenSchritt(zieh(zieh(UEBEN_START, "a", 7), "b", 8), { art: "antwortGemerkt", antwort: "halb" });
    z = uebenSchritt(uebenSchritt(z, { art: "zurueck" }), { art: "zurAktuellen" });
    expect(z.poolLive).toBe(true);
    expect(z.verlauf[1]).toEqual({ id: "b", antwort: "halb", versuch: 8 });
  });
  it("die nächste Karte nach einer beantworteten ist wieder live", () => {
    const z = zieh(uebenSchritt(zieh(UEBEN_START, "a", 7), { art: "beantwortet" }), "b", 8);
    expect([z.beantwortet, z.poolLive]).toEqual([false, true]);
  });
});

it("Üben: geprüft, aber noch nicht eingeschätzt – nach dem Blättern weiter geprüft und genau einmal buchbar", () => {
  const f = FRAGEN.find((x) => x.typ === "freitext" && !("punkteliste" in x && x.punkteliste))!;
  let z = uebenSchritt(UEBEN_START, { art: "gezogen", ergebnis: { art: "pool", id: "a", herkunft: "deck", thema: "T" }, serieVerbraucht: false });
  z = uebenSchritt(z, { art: "geprueft" });
  expect([z.verlauf[0]!.geprueft, z.poolLive]).toEqual([true, true]);
  const buche = vi.fn();
  render(<Karteikarte frage={f} nummer={1} buche={buche} antwortAusVerlauf={{ text: "Text" }} schonGeprueft />);
  expect(screen.queryByRole("button", { name: "Aufgeben" })).toBeNull();
  fireEvent.click(knopf(/^Wusste ich nicht/));
  expect(buche).toHaveBeenCalledTimes(1);
});

it("Tagesserie: nach einem Bereichswechsel zählt die beantwortete Karte nicht noch einmal", async () => {
  lege({}, "#serie");
  render(<App />);
  const n = nutzer();
  await gibAuf(n);
  await n.click(knopf("Statistik"));
  await n.click(knopf("Tagesserie"));
  expect(screen.queryByRole("button", { name: "Aufgeben" })).toBeNull();
  expect(stand().antworten).toHaveLength(1);
  await n.click(knopf("Nächste Frage"));
  expect(knopf("Aufgeben")).toBeTruthy();
});

it("veränderliche Fragen wechseln die Zahlen je Ziehung, dieselbe Ziehung bleibt gleich", () => {
  const f = FRAGEN.find((x) => istVeraenderlich(x) && "variablen" in x)!;
  const texte = new Set(Array.from({ length: 20 }, () => JSON.stringify(instanziiere(f, neuerVersuch()))));
  expect(texte.size).toBeGreaterThan(1);
  expect(instanziiere(f, 5)).toEqual(instanziiere(f, 5));
});

it("Selbsteinschätzung: nach der Buchung zeigen die Knöpfe weiter das Gebuchte", async () => {
  const f = FRAGEN.find((x) => x.typ === "freitext" && !("punkteliste" in x && x.punkteliste))!;
  const buche = vi.fn();
  render(<Karteikarte frage={f} nummer={1} buche={buche} />);
  const n = nutzer();
  await n.click(knopf("Aufgeben"));
  await n.click(knopf(/^Wusste ich nicht/));
  await n.click(knopf(/^Wusste ich($| \()/));
  expect(buche).toHaveBeenCalledTimes(1);
  expect(knopf(/^Wusste ich nicht/).getAttribute("data-variant")).toBe("default");
  expect(knopf(/^Wusste ich($| \()/).getAttribute("data-variant")).toBe("secondary");
});

it("Fragetext: Zeilenumbrüche und Einrückung bleiben stehen (Pseudocode)", () => {
  const f = FRAGEN.find((x) => x.id === "M04-751")!;
  render(<Fragetext frage={f} tooltips={false} className="x" />);
  expect(document.querySelector('[data-teil="fragetext"]')!.classList.contains("whitespace-pre-wrap")).toBe(true);
});

it("„Kann ich schon“: der zweite Klick eines Doppelklicks zählt nicht", () => {
  function Buehne() {
    return <Karteikarte frage={FRAGEN[0]!} nummer={1} buche={buche} merk={useLernstand()} ueberspringen={weiter} />;
  }
  const buche = vi.fn(), weiter = vi.fn();
  lege({}, "#start");
  render(<Buehne />);
  fireEvent.click(knopf("Kann ich schon"), { detail: 2 });
  expect(weiter).not.toHaveBeenCalled();
  fireEvent.click(knopf("Kann ich schon"), { detail: 1 });
  expect(weiter).toHaveBeenCalledTimes(1);
});

it("Rechner: ein sehr kleines Ergebnis lässt sich weiterrechnen", async () => {
  render(<Rechner />);
  const n = nutzer();
  const feld = screen.getAllByRole<HTMLInputElement>("textbox")[0]!;
  await n.type(feld, "1/10000000{Enter}");
  expect(feld.value).toBe("0.0000001");
});

it("Kurs: „Zurück“ verlässt die App nicht, wenn die Adresse direkt geöffnet war", async () => {
  lege({}, "#kurs=3.1");
  render(<App />);
  const n = nutzer();
  await n.click(knopf("Alle Module"));
  await n.click(knopf("Zurück"));
  await waitFor(() => expect(window.location.hash).toBe("#kurs=3.1"));
  await n.click(knopf("Zurück"));
  await waitFor(() => expect(window.location.hash).toBe("#start"));
});

describe("Meldungsliste", () => {
  const zeile = (nr: number, status: string) => ({ nr, frage_id: FRAGEN[0]!.id, grund: "Veraltet", text: `t${nr}`, erstellt: 1789600000000,
    fassung: "neu", version: "1", status, erledigt: null });
  const json = (d: unknown) => new Response(JSON.stringify(d), { status: 200, headers: { "content-type": "application/json" } });
  it("Statuswechsel und sofort ein anderer Filter: es bleibt beim neuen Filter", async () => {
    let fertig = () => {};
    const sende: Sende = (url, init) => (init?.method === "POST"
      ? new Promise((r) => { fertig = () => r(json({})); })
      : Promise.resolve(json({ meldungen: [url.includes("erledigt") ? zeile(9, "erledigt") : zeile(1, "offen")] })));
    render(<Meldungsliste sende={sende} />);
    fireEvent.change(screen.getByLabelText("Schlüssel"), { target: { value: "schluessel-12345" } });
    fireEvent.click(knopf("Öffnen"));
    fireEvent.click(await screen.findByRole("button", { name: "Meldung 1 erledigt" }));
    fireEvent.click(screen.getByRole("radio", { name: /erledigt/i }));
    const liste = () => within(document.querySelector<HTMLElement>('[data-teil="meldungsliste"]')!);
    await waitFor(() => expect(liste().getByText("#9")).toBeTruthy());
    fertig();
    await new Promise((r) => { setTimeout(r, 30); });
    expect(liste().queryByText("#1")).toBeNull();
    expect(liste().getByText("#9")).toBeTruthy();
  });
});

it("Markierte Fragen: Markierungen im anderen Prüfungsteil werden genannt", () => {
  lege({ uebenAP: "ap1", markiert: { "M03-029": 1 } }, "#markiert");
  render(<App />);
  expect(screen.queryByText("Noch nichts markiert.")).toBeNull();
  expect(screen.getByText(/Eine weitere markierte Frage gehört zum anderen/)).toBeTruthy();
});

it("Einstieg: ein Gebiet des anderen Teils bleibt als abwählbarer Eintrag sichtbar", async () => {
  lege({ uebenAP: "ap2", gebiete: ["A1"] }, "#start");
  render(<App />);
  await nutzer().click(knopf(/^A1 .* abwählen$/));
  expect(screen.queryByRole("button", { name: /^A1 .* abwählen$/ })).toBeNull();
});
