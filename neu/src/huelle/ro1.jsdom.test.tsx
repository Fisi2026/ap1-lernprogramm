// @vitest-environment jsdom
/* RO1 (22.12.2026): was passiert, wenn der Browser-Speicher gesperrt, voll oder beschaedigt ist und wenn die
   Huelle selbst abstuerzt. Vorher: weisse Seite, stiller Verlust ausserhalb von „Üben“, „Lernstand übernommen“
   ohne Speichern, Sicherungen ohne Weg zurueck. */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import App from "@/App";
import { Speicherwarnung } from "@/huelle/Speicherwarnung";
import { Wurzelgrenze } from "@/huelle/Wurzelgrenze";
import { DEFEKT_SCHLUESSEL, leererStand, loescheSicherung, LS_SCHLUESSEL, sicherungen } from "@/kern/stand";
import { alsDatei, ausDatei, rohAlsDatei } from "@/kern/lernstanddatei";

vi.mock("@/lib/download", () => ({ bieteDateiAn: vi.fn(() => null) }));
import { bieteDateiAn } from "@/lib/download";
const biete = vi.mocked(bieteDateiAn);
vi.mock("@/schirme/Statistik", () => ({ Statistik: () => { throw new Error("Sabotage"); } }));

const STAND = { ...leererStand(), tagesziel: 33 };
const platte = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as { tagesziel?: number };
const teil = (n: string) => document.querySelector(`[data-teil="${n}"]`) as HTMLElement;
let sende: ReturnType<typeof vi.fn>;

beforeEach(() => {
  localStorage.clear(); biete.mockClear(); biete.mockReturnValue(null);
  localStorage.setItem(LS_SCHLUESSEL, JSON.stringify(STAND));
  sende = vi.fn(async () => new Response("{}", { status: 201 }));
  vi.stubGlobal("fetch", sende);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

async function zeichne(hash: string) {
  history.replaceState(null, "", hash);
  render(<App />);
  await act(async () => {});
  await vi.waitFor(() => expect(screen.queryByText("Wird geladen …")).toBeNull());
}
/** Das Schreiben scheitert fuer die genannten Schluessel – wie bei vollem Speicher. */
function voll(...schluessel: string[]) {
  const echt = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, k: string, v: string) {
    if (schluessel.includes(k)) throw new DOMException("voll", "QuotaExceededError");
    echt.call(this, k, v);
  });
}
async function ladeDatei(inhalt: string) {
  const feld = screen.getByLabelText("Lernstand-Datei wählen");
  await act(async () => { fireEvent.change(feld, { target: { files: [new File([inhalt], "s.json")] } }); });
  await screen.findByRole("group", { name: "Lernstand ersetzen?" });
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Ersetzen" })); });
}
const datei = (ziel: number) => alsDatei({ ...leererStand(), tagesziel: ziel }, 1_700_000_000_000, "t");

describe("Speicher gesperrt (alle Websitedaten blockiert)", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", undefined);
    Object.defineProperty(globalThis, "localStorage", { configurable: true, get() { throw new DOMException("denied", "SecurityError"); } });
  });
  it("die App zeichnet und sagt, dass nicht gespeichert wird", async () => {
    await zeichne("#einst");
    expect(screen.getByRole("navigation", { name: "Bereiche" })).toBeTruthy();
    expect(screen.getAllByRole("alert")[0]!.textContent).toContain("nicht gespeichert");
  });
  it("ein abgestürzter Bereich reißt den Rest nicht mit, der Bericht geht trotzdem hinaus", async () => {
    await zeichne("#stat");
    expect(screen.getByText("Dieser Bereich ist abgestürzt")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Bereiche" })).toBeTruthy();
    expect(sende.mock.calls.filter((c) => c[0] === "/api/fehler")).toHaveLength(1);
  });
});

describe("Die Warnung steht in jedem Bereich", () => {
  it("Speicher voll: in der Simulation, sobald etwas geschrieben werden soll", async () => {
    voll(LS_SCHLUESSEL);
    await zeichne("#einst");
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.change(screen.getByLabelText("Fragen pro Tag"), { target: { value: "12" } });
    await act(async () => { history.replaceState(null, "", "#sim"); window.dispatchEvent(new HashChangeEvent("hashchange")); });
    expect(screen.getByRole("alert").textContent).toContain("nicht gespeichert");
  });
  it("Texte: nichts ohne Fehler, sonst je Fehler ein Kasten; „Original“ nur, wenn es gesichert ist", () => {
    const { container, rerender } = render(<Speicherwarnung lernstand={{ ohnePruefung: false, speicherFehler: false, befund: "gelesen", gesichert: true }} />);
    expect(container.textContent).toBe("");
    rerender(<Speicherwarnung lernstand={{ ohnePruefung: false, speicherFehler: true, befund: "gelesen", gesichert: false }} />);
    expect(container.textContent).toContain("Was du jetzt übst, geht beim Schließen verloren.");
    expect(container.textContent).not.toContain("nicht lesbar");
    rerender(<Speicherwarnung lernstand={{ ohnePruefung: false, speicherFehler: false, befund: "unlesbar", gesichert: false }} />);
    expect(container.textContent).toContain("die App hat mit einem leeren Stand begonnen");
    expect(container.textContent).not.toContain("nicht gespeichert");
    expect(container.textContent).not.toContain("Original");
    rerender(<Speicherwarnung lernstand={{ ohnePruefung: false, speicherFehler: true, befund: "unlesbar", gesichert: true }} />);
    expect(screen.getAllByRole("alert")).toHaveLength(2);
    expect(container.textContent).toContain("Das Original liegt unter Einstellungen → Speicher.");
  });
});

describe("Lernstand laden sagt, was wirklich gilt", () => {
  it("alles frei: übernommen, auf der Platte, alter Stand in der Liste", async () => {
    await zeichne("#einst");
    await ladeDatei(datei(44));
    expect(teil("lernstanddatei").textContent).toContain("Lernstand übernommen.");
    expect(platte().tagesziel).toBe(44);
    expect(within(teil("sicherungen")).getAllByRole("listitem")).toHaveLength(1);
  });
  it("das Zahlenfeld zeigt danach den neuen Wert, und ein späterer Schreibfehler ändert die Meldung nicht", async () => {
    await zeichne("#einst");
    await ladeDatei(datei(44));
    const feld = screen.getByLabelText("Fragen pro Tag") as HTMLInputElement;
    expect(feld.value).toBe("44");
    voll(LS_SCHLUESSEL);
    fireEvent.change(feld, { target: { value: "45" } });
    expect(teil("lernstanddatei").textContent).toContain("Lernstand übernommen.");
    expect(screen.getByRole("alert").textContent).toContain("nicht gespeichert");
  });
  it("Tastatur: die Rückfrage bekommt den Fokus, nach dem Abbrechen das Feld", async () => {
    await zeichne("#einst");
    await act(async () => { fireEvent.change(screen.getByLabelText("Lernstand-Datei wählen"), { target: { files: [new File([datei(44)], "s.json")] } }); });
    expect(document.activeElement).toBe(await screen.findByRole("group", { name: "Lernstand ersetzen?" }));
    fireEvent.click(screen.getByRole("button", { name: "Abbrechen" }));
    expect(document.activeElement).toBe(teil("lernstanddatei"));
  });
  it("ohne Browser-Speicher verspricht die Rückfrage keine Sicherung", async () => {
    vi.stubGlobal("localStorage", undefined);
    await zeichne("#einst");
    await act(async () => { fireEvent.change(screen.getByLabelText("Lernstand-Datei wählen"), { target: { files: [new File([datei(44)], "s.json")] } }); });
    const text = (await screen.findByRole("group", { name: "Lernstand ersetzen?" })).textContent;
    expect(text).toContain("kann hier nicht gesichert werden");
    expect(text).not.toContain("vorher auf diesem Gerät gesichert");
  });
  it("Speicher voll beim Schreiben: „nicht gespeichert“, nicht „übernommen“", async () => {
    await zeichne("#einst"); voll(LS_SCHLUESSEL);
    await ladeDatei(datei(44));
    expect(teil("lernstanddatei").textContent).toContain("Geladen, aber nicht gespeichert");
    expect(teil("lernstanddatei").textContent).not.toContain("übernommen");
    expect(platte().tagesziel).toBe(33);
  });
  it("die Sicherung scheitert: nichts wird ersetzt", async () => {
    await zeichne("#einst"); voll(DEFEKT_SCHLUESSEL);
    await ladeDatei(datei(44));
    expect(teil("lernstanddatei").textContent).toContain("Nichts geändert");
    expect(platte().tagesziel).toBe(33);
    expect((screen.getByLabelText("Fragen pro Tag") as HTMLInputElement).value).toBe("33");
  });
  it("ein anderer Tab war schneller: „Nicht übernommen“", async () => {
    await zeichne("#einst");
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...STAND, tagesziel: 55, rev: 9 }));
    await ladeDatei(datei(44));
    expect(teil("lernstanddatei").textContent).toContain("Nicht übernommen");
    expect(platte().tagesziel).toBe(55);
  });
  it("die Datei lässt sich nicht lesen: Satz statt Stille", async () => {
    await zeichne("#einst");
    const f = new File(["x"], "s.json");
    Object.defineProperty(f, "text", { value: () => Promise.reject(new DOMException("weg", "NotReadableError")) });
    await act(async () => { fireEvent.change(screen.getByLabelText("Lernstand-Datei wählen"), { target: { files: [f] } }); });
    expect(teil("lernstanddatei").textContent).toContain("Die Datei ließ sich nicht lesen.");
  });
});

describe("Sicherungen auf diesem Gerät", () => {
  const LISTE = [
    { zeit: "2026-12-01T10:00:00.000Z", grund: "repariert", roh: JSON.stringify({ ...leererStand(), tagesziel: 77 }) },
    { zeit: "", grund: "unlesbar", roh: "{kaputt" },
  ];
  beforeEach(() => localStorage.setItem(DEFEKT_SCHLUESSEL, JSON.stringify(LISTE)));
  const zeile = (i: number) => within(within(teil("sicherungen")).getAllByRole("listitem")[i]!);

  it("zurückholen: erst fragen, dann gilt der alte Stand", async () => {
    await zeichne("#einst");
    fireEvent.click(zeile(0).getByRole("button", { name: /zurückholen/ }));
    expect(platte().tagesziel).toBe(33);
    expect(screen.getByRole("group", { name: "Lernstand ersetzen?" }).textContent).toContain("durch diese Sicherung ersetzen");
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Ersetzen" })); });
    expect(platte().tagesziel).toBe(77);
    expect(sicherungen()).toHaveLength(3);
  });
  it("Unlesbares: nicht zurückholbar, aber als Textdatei unverändert zu haben", async () => {
    await zeichne("#einst");
    fireEvent.click(zeile(1).getByRole("button", { name: /zurückholen/ }));
    expect(teil("sicherungen").textContent).toContain("Diese Sicherung ist nicht lesbar.");
    fireEvent.click(zeile(1).getByRole("button", { name: /als Datei/ }));
    expect(biete).toHaveBeenLastCalledWith("ap1-sicherung-ohne-datum.txt", "{kaputt", "text/plain;charset=utf-8");
  });
  it("löschen: erst nach der Rückfrage und nur die eine", async () => {
    await zeichne("#einst");
    fireEvent.click(zeile(0).getByRole("button", { name: /löschen/ }));
    expect(sicherungen()).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Endgültig löschen" }));
    expect(sicherungen().map((s) => s.grund)).toEqual(["unlesbar"]);
    expect(within(teil("sicherungen")).getAllByRole("listitem")).toHaveLength(1);
    expect(platte().tagesziel).toBe(33);
  });
  it("loescheSicherung: Unbekanntes löscht nichts, die letzte räumt den Schlüssel weg", () => {
    expect(loescheSicherung({ zeit: "x", grund: "repariert", roh: LISTE[0]!.roh })).toBe(false);
    expect(sicherungen()).toHaveLength(2);
    expect(loescheSicherung(LISTE[0]!)).toBe(true);
    expect(loescheSicherung(LISTE[1]!)).toBe(true);
    expect(localStorage.getItem(DEFEKT_SCHLUESSEL)).toBeNull();
  });
});

describe("rohAlsDatei und ausDatei", () => {
  it("ein lesbarer Rohtext kommt über „Lernstand laden“ wieder herein, mit Zeitpunkt", () => {
    const d = rohAlsDatei(JSON.stringify(STAND), "2026-12-01T10:00:00.000Z", "t");
    expect(d.name).toBe("ap1-sicherung-2026-12-01.json");
    expect(ausDatei(d.text)).toMatchObject({ ok: true, exportiert: "2026-12-01T10:00:00.000Z", stand: { tagesziel: 33 } });
  });
  it("ein unsinniger Zeitpunkt in der Datei wird nicht angezeigt", () => {
    const o = { ...(JSON.parse(datei(3)) as object), exportiert: "gestern" };
    expect(ausDatei(JSON.stringify(o))).toMatchObject({ ok: true, exportiert: null });
  });
});

describe("Wurzelgrenze: die Hülle selbst stürzt ab", () => {
  const Wurf = () => { throw new Error("Hülle"); };
  it("statt weißer Seite: Kasten, Bericht, Neuladen und der Lernstand als Datei", async () => {
    history.replaceState(null, "", "#sim");
    const neuLaden = vi.fn();
    render(<Wurzelgrenze neuLaden={neuLaden}><Wurf /></Wurzelgrenze>);
    await act(async () => {});
    expect(screen.getByRole("alert").textContent).toContain("Die App ist abgestürzt");
    expect(screen.getByRole("alert").textContent).toContain("Ein Fehlerbericht wurde gesendet");
    expect(sende).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Neu laden" }));
    expect(neuLaden).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Lernstand als Datei sichern" }));
    expect(ausDatei(biete.mock.lastCall![1])).toMatchObject({ ok: true, stand: { tagesziel: 33 } });
    localStorage.clear();
    fireEvent.click(screen.getByRole("button", { name: "Lernstand als Datei sichern" }));
    expect(screen.getByRole("alert").textContent).toContain("kein gespeicherter Lernstand");
  });
  it("ohne Absturz zeichnet sie nur ihren Inhalt", () => {
    const { container } = render(<Wurzelgrenze><i>da</i></Wurzelgrenze>);
    expect(container.innerHTML).toBe("<i>da</i>");
  });
});
