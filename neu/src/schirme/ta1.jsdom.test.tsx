// @vitest-environment jsdom
/* TA1 (23.12.2026): Stellen der Oberflaeche, an denen ein eingebauter Fehler keinem Test auffiel. Je Test ein Fehler,
   der ihn rot macht (`docs/befunde/pruefung_2026-12/funde/TA1.md`). */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "@/App";
import { FRAGEN, frageMitId, nachPunkt } from "@/daten/laden";
import { Wurzelgrenze } from "@/huelle/Wurzelgrenze";
import { dayKey } from "@/kern/lernen";
import { planKarten, planThemen, tagesvorschlag } from "@/kern/lernplan";
import { alsDatei } from "@/kern/lernstanddatei";
import { schlange, type Ablage, type Sende } from "@/kern/meldeversand";
import { leererStand, LS_SCHLUESSEL, type Lernstand } from "@/kern/stand";
import { Karteikarte } from "./Karteikarte";
import { Kurstext } from "./Kurstext";
import { Melden } from "./Melden";
import { Meldungsliste } from "./Meldungsliste";
import { Statistik } from "./Statistik";
import { useSprung } from "./useSprung";

const TAG = 86_400_000;
const stand = (extra: Partial<Lernstand> = {}): Lernstand => ({ ...leererStand(), ...extra });
const inTagen = (n: number) => dayKey(Date.now() + n * TAG);
const lege = (s: Partial<Lernstand>) => localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(stand(s)));
const start = (adresse: string) => { history.replaceState(null, "", adresse); render(<App />); };

beforeEach(() => { localStorage.clear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("Statistik", () => {
  it("Balken der 14 Tage: Höhe im Verhältnis zum stärksten Tag, ein kleiner Tag bleibt sichtbar, ein leerer ist ein Strich", () => {
    render(<Statistik stand={stand({ dailyCounts: { [inTagen(0)]: 100, [inTagen(-1)]: 50, [inTagen(-2)]: 1 } })} />);
    const hoehe = (n: number) => document.querySelector<HTMLElement>(`[data-tag="${inTagen(n)}"]`)!.style.height;
    expect([hoehe(0), hoehe(-1), hoehe(-2), hoehe(-3)]).toEqual(["100%", "50%", "8%", "4%"]);
  });
  it("Antworten zu einem AP2-Gebiet stehen in dessen Zeile", () => {
    render(<Statistik stand={stand({ statistik: { "T:M08:Tarifrecht": { richtig: 4, gesamt: 5 }, M08: { richtig: 4, gesamt: 5 } } })} />);
    const zeile = screen.getAllByRole("row").find((r) => within(r).queryByText("B3"))!;
    expect(within(zeile).getAllByRole("cell").at(-1)!.textContent).toMatch(/^\d+ % · 5$/);
  });
});

describe("Lernplan", () => {
  it("am Tag vor der Prüfung steht „Morgen“, nicht „Noch 1 Tage“", () => {
    lege({ tagesziel: 20, pruefungsdatum: inTagen(1) });
    start("#start");
    expect(screen.getByText(/^Morgen ist die Prüfung\./)).toBeTruthy();
  });
  it("bei genau einem weiteren Schritt steht die Einzahl", () => {
    /* Vier Schritte, drei davon sichtbar: das Tagesziel dazu haengt am Bestand und wird gesucht. */
    const mitZiel = (tagesziel: number) => stand({ uebenAP: "ap1", tagesziel, pruefungsdatum: inTagen(10) });
    const themen = planThemen(mitZiel(1), FRAGEN);
    const ziel = Array.from({ length: 40 }, (_x, i) => i + 1).find((n) => {
      const st = mitZiel(n);
      return tagesvorschlag(st, themen, planKarten(st, frageMitId, Date.now(), nachPunkt), Date.now()).schritte.length === 4;
    });
    expect(ziel, "Ausgangslage: ein Tagesziel mit vier Schritten").toBeDefined();
    lege(mitZiel(ziel!));
    start("#start");
    const knopf = screen.getByRole("button", { name: "Noch einen Schritt zeigen" });
    const liste = screen.getByRole("list", { name: "Schritte für heute" });
    const vorher = within(liste).getAllByRole("listitem").length;
    fireEvent.click(knopf);
    expect(within(liste).getAllByRole("listitem")).toHaveLength(vorher + 1);
  });
});

describe("Lernstand laden", () => {
  it("zwei Dateien kurz nacheinander: die zuletzt gewählte gilt, auch wenn die erste langsamer ist", async () => {
    start("#einst");
    const feld = screen.getByLabelText("Lernstand-Datei wählen");
    const loese: Array<(t: string) => void> = [];
    const datei = () => Object.assign(new File(["x"], "s.json"), { text: () => new Promise<string>((ok) => { loese.push(ok); }) });
    fireEvent.change(feld, { target: { files: [datei()] } });
    fireEvent.change(feld, { target: { files: [datei()] } });
    const mitZiel = (n: number) => alsDatei(stand({ tagesziel: n }), Date.now(), "t");
    await act(async () => { loese[1]!(mitZiel(22)); });
    await act(async () => { loese[0]!(mitZiel(11)); });
    fireEvent.click(await screen.findByRole("button", { name: "Ersetzen" }));
    await waitFor(() => expect((JSON.parse(localStorage.getItem(LS_SCHLUESSEL)!) as Lernstand).tagesziel).toBe(22));
  });
});

describe("Meldungen", () => {
  it("„Ältere laden“ doppelt geklickt hängt die Seite nur einmal an", async () => {
    const zeile = (nr: number) => ({ nr, frage_id: "M01-001", grund: "Veraltet", text: "", erstellt: 1789600000000, fassung: "neu", version: "1", status: "offen", erledigt: null });
    const sende: Sende = (url) => Promise.resolve(new Response(JSON.stringify(
      url.includes("vor=") ? { meldungen: [zeile(1)], weitere: true } : { meldungen: [zeile(2)], weitere: true })));
    render(<Meldungsliste sende={sende} />);
    fireEvent.change(screen.getByLabelText("Schlüssel"), { target: { value: "schluessel-12345" } });
    fireEvent.click(screen.getByRole("button", { name: "Öffnen" }));
    const mehr = await screen.findByRole("button", { name: "Ältere laden" });
    fireEvent.click(mehr);
    fireEvent.click(mehr);
    await screen.findByText("#1");
    await act(async () => { await new Promise((r) => { setTimeout(r, 20); }); });
    expect(screen.getAllByText(/^#\d$/).map((e) => e.textContent)).toEqual(["#2", "#1"]);
  });
  it("ein Doppelklick auf „Melden“ schickt eine Meldung, eine geänderte geht noch einmal hinaus", () => {
    vi.useFakeTimers({ toFake: ["Date"], now: 1_790_000_000_000 });
    const daten = new Map<string, string>();
    const ablage: Ablage = { getItem: (k) => daten.get(k) ?? null, setItem: (k, v) => { daten.set(k, v); } };
    const nie: Sende = () => new Promise(() => {});
    let s = stand();
    const bild = () => <Melden id="M01-001" merk={{ stand: s, aendere: (fn) => { s = fn(s); } }} ablage={ablage} sende={nie} />;
    const { rerender } = render(bild());
    fireEvent.click(screen.getByText("⚑ Frage melden"));
    const melde = () => { fireEvent.click(screen.getByRole("button", { name: "Melden" })); rerender(bild()); };
    melde();
    const erste = schlange(ablage)[0]!.datum;
    vi.setSystemTime(Date.now() + 300);
    melde();
    expect(schlange(ablage).map((m) => m.datum)).toEqual([erste]);
    fireEvent.change(screen.getByLabelText("Details zur Meldung"), { target: { value: "neu" } });
    melde();
    expect(schlange(ablage).at(-1)).toMatchObject({ text: "neu", datum: erste + 300 });
  });
});

describe("Vorlesen", () => {
  afterEach(() => { Reflect.deleteProperty(window, "speechSynthesis"); Reflect.deleteProperty(window, "SpeechSynthesisUtterance"); });
  it("bricht die Sprachausgabe mit einem Fehler ab, steht wieder „Vorlesen“ da", () => {
    const ansagen: { onerror?: () => void }[] = [];
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
      getVoices: () => [{ lang: "de-DE" }], speak: (a: object) => { ansagen.push(a); }, cancel: () => {}, addEventListener: () => {}, removeEventListener: () => {},
    } });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: function Ansage() { /* nur als Traeger der Felder */ } });
    render(<Karteikarte frage={FRAGEN.find((f) => f.typ === "mc")!} nummer={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Frage vorlesen" }));
    expect(screen.getByRole("button", { name: "Vorlesen beenden" })).toBeTruthy();
    act(() => { ansagen.at(-1)!.onerror!(); });
    expect(screen.getByRole("button", { name: "Frage vorlesen" })).toBeTruthy();
  });
});

describe("Kurstext", () => {
  it("ein Umbruch im Text trennt die Zeilen", () => {
    const { container } = render(<Kurstext text={"Erste Zeile<br>zweite Zeile"} />);
    expect(container.querySelector("p br")).not.toBeNull();
  });
  it("eine Unterliste ist eingerückt, eine Nummerierung beginnt bei ihrer Zahl", () => {
    const { container } = render(<Kurstext text={"- oben\n  - unten\n\nText\n\n3. drei\n4. vier"} />);
    expect([...container.querySelectorAll<HTMLElement>("ul li")].map((l) => l.style.marginLeft)).toEqual(["", "1.25rem"]);
    expect(container.querySelector("ol")!.start).toBe(3);
  });
});

describe("Sprung zu einer Überschrift", () => {
  function Ziel() { useSprung("ziel", true); return <h2 id="ziel" tabIndex={-1}>Ziel</h2>; }
  it.each([[true, "auto"], [false, "smooth"]])("weniger Bewegung gewünscht: %s → %s", (ruhig, wie) => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: ruhig && q.includes("reduced-motion") }));
    const rolle = vi.fn();
    Element.prototype.scrollIntoView = rolle;
    try { render(<Ziel />); } finally { Reflect.deleteProperty(Element.prototype, "scrollIntoView"); }
    expect(rolle).toHaveBeenCalledWith({ behavior: wie, block: "start" });
  });
  it("der Ring um das Ziel verschwindet nach 2,5 Sekunden", () => {
    vi.useFakeTimers();
    render(<Ziel />);
    const h = screen.getByRole("heading", { name: "Ziel" });
    expect(h.className).toContain("ring-2");
    vi.advanceTimersByTime(2500);
    expect(h.className).not.toContain("ring-2");
  });
});

describe("Wurzelgrenze", () => {
  it("meldet React zwei Abstürze an dieselbe Grenze, geht ein Bericht hinaus", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const netz = vi.fn(async () => new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", netz);
    const grenze = new Wurzelgrenze({ children: null });
    grenze.componentDidCatch(new Error("eins"));
    grenze.componentDidCatch(new Error("zwei"));
    await act(async () => { await Promise.resolve(); });
    expect(netz).toHaveBeenCalledTimes(1);
  });
});
