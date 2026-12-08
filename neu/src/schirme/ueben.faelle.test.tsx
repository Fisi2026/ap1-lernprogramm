// @vitest-environment jsdom
/* Ueben: die kleinen Teile einzeln (Warnungen, Serienzeile, Fussleiste) und der Schirm mit Fachreitern,
   gebautem Stand und leerer Auswahl. Ziehen, Buchen und Serie ueber die ganze App pruefen
   ueben.jsdom.test.tsx und die Dateien daneben. */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Ueben, Warnungen, Serienzeile, Fussleiste } from "./Ueben";
import { useLernstand, type StandHaken } from "@/huelle/useLernstand";
import { FRAGEN } from "@/daten/laden";
import { LS_SCHLUESSEL, leererStand, type Lernstand } from "@/kern/stand";
import { UEBEN_START, type UebenZustand } from "@/kern/uebenablauf";
import { uebenPasst, istWirtschaft } from "@/kern/auswahl";
import { frageMitId } from "@/daten/laden";

afterEach(cleanup);
beforeEach(() => localStorage.clear());

const nutzer = () => userEvent.setup({ delay: null });
const NICHTS = () => {};
const haken = (extra: Partial<StandHaken>) => extra as StandHaken;
const zustand = (extra: Partial<UebenZustand>): UebenZustand => ({ ...UEBEN_START, ...extra });
const eintrag = (id: string) => ({ id, antwort: undefined });

describe("Warnungen", () => {
  it("ohne Fehler steht nichts da", () => {
    const { container } = render(<Warnungen lernstand={haken({ speicherFehler: false, befund: "ok" as never })} />);
    expect(container.textContent).toBe("");
  });
  it("Speicherfehler: sagt, dass nicht gespeichert wird", () => {
    render(<Warnungen lernstand={haken({ speicherFehler: true, befund: "ok" as never })} />);
    expect(screen.getByText(/nicht gespeichert/).parentElement!.textContent).toContain("Was du jetzt übst, geht beim Schließen verloren.");
    expect(screen.queryByText(/nicht lesbar/)).toBeNull();
  });
  it("unlesbarer Stand: sagt, dass mit leerem Stand weitergearbeitet wird", () => {
    render(<Warnungen lernstand={haken({ speicherFehler: false, befund: "unlesbar" })} />);
    expect(screen.getByText(/nicht lesbar/).parentElement!.textContent).toContain("es wird mit einem leeren Stand weitergearbeitet");
    expect(screen.queryByText(/nicht gespeichert/)).toBeNull();
  });
  it("beide Fehler: beide Hinweise", () => {
    render(<Warnungen lernstand={haken({ speicherFehler: true, befund: "unlesbar" })} />);
    expect(screen.getByText(/nicht gespeichert/)).toBeTruthy();
    expect(screen.getByText(/nicht lesbar/)).toBeTruthy();
  });
});

describe("Serienzeile", () => {
  it("laeuft eine Serie: Zahl der Restfragen, Einzahl bei einer", () => {
    const { rerender } = render(<Serienzeile ablauf={zustand({ serie: ["a", "b", "c"] })} schritt={() => {}} />);
    expect(screen.getByText("Themen-Serie läuft — noch 3 Fragen zu diesem Thema.")).toBeTruthy();
    rerender(<Serienzeile ablauf={zustand({ serie: ["a"] })} schritt={() => {}} />);
    expect(screen.getByText("Themen-Serie läuft — noch 1 Frage zu diesem Thema.")).toBeTruthy();
  });

  it("ein Angebot zeigt das Thema und startet auf Klick eine Serie aus den Kandidaten", async () => {
    const schritt = vi.fn();
    const frage = FRAGEN.find((f) => f.thema)!;
    const ids = FRAGEN.filter((f) => f.thema === frage.thema).slice(0, 4).map((f) => f.id);
    render(<Serienzeile ablauf={zustand({ angebot: { frage, ids } })} schritt={schritt} />);
    const knopf = screen.getByRole("button", { name: new RegExp(`Mehr zu diesem Thema üben \\(${frage.thema}\\)`) });
    await nutzer().click(knopf);
    expect(schritt).toHaveBeenCalledTimes(1);
    const aktion = schritt.mock.calls[0]![0] as { art: string; ids: string[] };
    expect(aktion.art).toBe("serieStarten");
    expect([...aktion.ids].sort()).toEqual([...ids].sort());
  });

  it("weder Serie noch Angebot: nichts zu sehen", () => {
    const { container } = render(<Serienzeile ablauf={zustand({})} schritt={() => {}} />);
    expect(container.textContent).toBe("");
  });
});

describe("Fussleiste", () => {
  const stand = (extra: Partial<Lernstand> = {}) => ({ ...leererStand(), ...extra }) as Lernstand;

  it("zaehlt Geuebtes; das Fehler-Deck nur, wenn es nicht leer ist", () => {
    const { rerender } = render(<Fussleiste ablauf={zustand({})} stand={stand({ uebenZaehler: 7 })} schritt={() => {}} naechste={() => {}} />);
    expect(screen.getByText("7 geübt")).toBeTruthy();
    expect(screen.queryByText(/im Fehler-Deck/)).toBeNull();
    rerender(<Fussleiste ablauf={zustand({})}
      stand={stand({ uebenZaehler: 7, fehlerDeck: { a: { streak: 0, due: 0 }, b: { streak: 0, due: 0 } } })}
      schritt={() => {}} naechste={() => {}} />);
    expect(screen.getByText(/7 geübt\s*·\s*2 im Fehler-Deck/)).toBeTruthy();
  });

  it("am Ende: 'Nächste Frage' ruft naechste; 'Zurück' nur, wenn es etwas davor gibt", async () => {
    const naechste = vi.fn();
    const schritt = vi.fn();
    const n = nutzer();
    const { rerender } = render(<Fussleiste ablauf={zustand({ verlauf: [eintrag("a")], idx: 0 })} stand={stand()} schritt={schritt} naechste={naechste} />);
    expect((screen.getByRole("button", { name: "← Zurück" }) as HTMLButtonElement).disabled).toBe(true);
    await n.click(screen.getByRole("button", { name: "Nächste Frage →" }));
    expect(naechste).toHaveBeenCalledTimes(1);
    rerender(<Fussleiste ablauf={zustand({ verlauf: [eintrag("a"), eintrag("b")], idx: 1 })} stand={stand()} schritt={schritt} naechste={naechste} />);
    await n.click(screen.getByRole("button", { name: "← Zurück" }));
    expect(schritt).toHaveBeenCalledWith({ art: "zurueck" });
  });

  it("mitten im Verlauf: 'Zur aktuellen' statt 'Nächste Frage', und der Klick springt ans Ende", async () => {
    const naechste = vi.fn();
    const schritt = vi.fn();
    render(<Fussleiste ablauf={zustand({ verlauf: [eintrag("a"), eintrag("b"), eintrag("c")], idx: 1 })}
                       stand={stand()} schritt={schritt} naechste={naechste} />);
    expect(screen.queryByRole("button", { name: "Nächste Frage →" })).toBeNull();
    await nutzer().click(screen.getByRole("button", { name: "Zur aktuellen →" }));
    expect(schritt).toHaveBeenCalledWith({ art: "zurAktuellen" });
    expect(naechste).not.toHaveBeenCalled();
  });
});

describe("Der Schirm", () => {
  /* E1 (07.12.2026): die Fachreiter sind weg – gewählt wird im Einstieg (`einstieg.jsdom.test.tsx`).
     Üben zeigt die Auswahl als Zeile und „Auswahl ändern“; gezogen wird nur aus der Auswahl (ODER). */
  function Buehne({ aendere = NICHTS }: { aendere?: () => void }) {
    return <Ueben lernstand={useLernstand()} aendereAuswahl={aendere} />;
  }
  const legeStand = (extra: Record<string, unknown> = {}) =>
    localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), abrufAn: false, ...extra }));
  const gespeichert = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Record<string, unknown>;
  const zuletzt = () => frageMitId((gespeichert().lastShown as string[]).at(-1)!)!;

  it("keine Reiter mehr; die Zeile nennt Teil und Auswahl, „Auswahl ändern“ ruft zurück in den Einstieg", async () => {
    legeStand({ uebenAP: "ap1", gebiete: ["A1"], wirtschaftNur: true });
    const aendere = vi.fn();
    render(<Buehne aendere={aendere} />);
    expect(screen.queryAllByRole("tab")).toEqual([]);
    expect(document.querySelector('[data-teil="auswahl"]')!.textContent).toBe("AP1 · Bedarfe, Wirtschaft (AP1)");
    await nutzer().click(screen.getByRole("button", { name: "Auswahl ändern" }));
    expect(aendere).toHaveBeenCalledTimes(1);
  });

  it("ohne Auswahl: „alles im Teil“", () => {
    legeStand({ uebenAP: "beide" });
    render(<Buehne />);
    expect(document.querySelector('[data-teil="auswahl"]')!.textContent).toBe("AP1 + AP2 · alles im Teil");
  });

  it("gezogen wird nur aus der Auswahl: gewähltes Gebiet", () => {
    legeStand({ uebenAP: "beide", gebiete: ["A2"], lastTyp: "generator" });
    render(<Buehne />);
    expect(zuletzt().gebiet).toBe("A2");
  });

  it("gibt es zur Auswahl keine Frage, sagt es das (und stuerzt nicht ab)", () => {
    legeStand({ themen: ["gibt es nicht"] });
    render(<Buehne />);
    expect(screen.getByText("Zu dieser Auswahl gibt es keine Frage. Wähle ein anderes Fach.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Aufgeben" })).toBeNull();
  });

  /* WiSo-Befund 07.12.2026 (v2.14.21): bei Pruefungsteil AP1 haben alle B3-Fragen wichtigkeit.ap1 = 0. */
  const zahlIm = (teil: string, gebiet: string) =>
    FRAGEN.filter((f) => f.gebiet === gebiet && uebenPasst({ uebenAP: teil }, f)).length;

  it("AP1 + WiSo: statt 'Wähle ein anderes Fach' der Teil-Hinweis; 'Auf „Beide“ umstellen' stellt um und zieht eine WiSo-Frage", async () => {
    legeStand({ uebenAP: "ap1", gebiete: ["B3"], lastTyp: "generator" });
    render(<Buehne />);
    expect(screen.getByText("Diese Auswahl gehört zu Teil 2 (AP2). Dein Prüfungsteil steht auf AP1.")).toBeTruthy();
    expect(screen.queryByText(/Wähle ein anderes Fach/)).toBeNull();
    await nutzer().click(screen.getByRole("button", { name: "Auf „Beide“ umstellen" }));
    expect(gespeichert().uebenAP).toBe("beide");
    expect(gespeichert().gebiete).toEqual(["B3"]);
    expect(screen.queryByText(/gehört zu Teil 2/)).toBeNull();
    expect(zuletzt().gebiet).toBe("B3");
  });

  it("AP1: alle drei B-Gebiete (B1, B2, B3) haben dort 0 Fragen und sagen, dass sie zu Teil 2 gehoeren", () => {
    for (const id of ["B1", "B2", "B3"] as const) {
      expect(zahlIm("ap1", id), id).toBe(0);    // gemessen 07.12.2026: B1 10, B2 113, B3 91 Fragen, alle ap1 = 0
      legeStand({ uebenAP: "ap1", gebiete: [id] });
      render(<Buehne />);
      expect(screen.getByText("Diese Auswahl gehört zu Teil 2 (AP2). Dein Prüfungsteil steht auf AP1.")).toBeTruthy();
      expect(screen.getByRole("button", { name: "Auf „Beide“ umstellen" })).toBeTruthy();
      cleanup();
    }
  });

  it("AP2 + A1: der Hinweis nennt die Gegenrichtung (Teil 1), falls A1 dort leer ist", () => {
    legeStand({ uebenAP: "ap2", gebiete: ["A1"] });
    render(<Buehne />);
    if (zahlIm("ap2", "A1") === 0) {
      expect(screen.getByText("Diese Auswahl gehört zu Teil 1 (AP1). Dein Prüfungsteil steht auf AP2.")).toBeTruthy();
    } else {
      expect(screen.queryByText(/gehört zu Teil/)).toBeNull();
    }
  });

  it("wirklich leere Auswahl (kein Teil-Problem): weiter der allgemeine Text, kein Umstell-Knopf", () => {
    legeStand({ uebenAP: "ap1", themen: ["gibt es nicht"] });
    render(<Buehne />);
    expect(screen.getByText("Zu dieser Auswahl gibt es keine Frage. Wähle ein anderes Fach.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Auf „Beide“ umstellen" })).toBeNull();
  });

  it("gespeichertes wirtschaftNur: gezogen wird nur aus WIRTSCHAFT_THEMEN", () => {
    legeStand({ wirtschaftNur: true, lastTyp: "generator" });
    render(<Buehne />);
    expect(istWirtschaft(zuletzt())).toBe(true);
  });
});
