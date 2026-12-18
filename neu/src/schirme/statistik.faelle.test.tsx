// @vitest-environment jsdom
/* Der Statistik-Schirm allein, mit gebauten Staenden: jede Kachel und jede Gebietszeile.
   (Die Verdrahtung in der App und die Kopfzeile pruefen statistik.jsdom.test.tsx; die Rechnung
   selbst kern/kennzahlen.) Erwartet wird hier, was auf dem Schirm steht, nicht wie es entsteht. */
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import { Statistik } from "./Statistik";
import { leererStand, type Lernstand } from "@/kern/stand";
import { bereitschaftJeTeil, kennzahlen } from "@/kern/kennzahlen";
import { FRAGEN } from "@/daten/laden";
import { THEMA_GEBIET } from "@/kern/tabellen/gebiete";

afterEach(cleanup);

const heute = () => {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
const stand = (extra: Partial<Lernstand> = {}): Lernstand => ({ ...leererStand(), ...extra } as Lernstand);
const kachel = (titel: string) => screen.getByText(titel).closest('[data-slot="card"]') as HTMLElement;
const wertVon = (titel: string) => kachel(titel).querySelector("b") as HTMLElement;
const fussVon = (titel: string) => [...kachel(titel).querySelectorAll("span")].at(-1)!.textContent;

/** Antworten in einem Feinthema von M01: der Anteil richtig steuert die Ampel. */
const mitQuote = (richtig: number, gesamt: number) => stand({
  statistik: { M01: { richtig, gesamt }, "T:M01:Netzplan & Puffer": { richtig, gesamt } },
});

/** A130 G (LS V1): die Bereitschaft rechnet mit Abdeckung – damit eine Ampel gruen/gelb werden kann, muss JEDES Thema
    (der Module in `module`, sonst alle ausser M09) beantwortet sein. */
const mitAllenThemen = (richtig: number, gesamt: number, module?: string[]) => stand({
  statistik: Object.fromEntries(Object.keys(THEMA_GEBIET)
    .filter((k) => (module ? module.includes(k.split("|")[0]!) : !k.startsWith("M09")))
    .map((k) => ["T:" + k.replace("|", ":"), { richtig, gesamt }])),
});

/* A27 (E084, Nutzer-Entscheid 30.11.2026): statt „Bereitschaft gesamt“ je eine Kachel fuer AP1 und AP2. */
describe("Kacheln 'Bereitschaft AP1' und 'Bereitschaft AP2'", () => {
  it.each(["Bereitschaft AP1", "Bereitschaft AP2"])("ohne Antwort: %s zeigt Strich, keine Farbe, 'noch keine Antwort'", (titel) => {
    render(<Statistik stand={stand()} />);
    expect(wertVon(titel).textContent).toBe("—");
    expect(wertVon(titel).className).not.toMatch(/text-(chart|destructive)/);
    expect(fussVon(titel)).toBe("noch keine Antwort");
  });

  it.each([
    /* 18.12.2026 (Nutzer-Entscheid, BUILD_LOG 429): echte Ampelfarben statt chart-1/chart-4 (gelb hatte 1,7 : 1). */
    [10, 10, "gruen", "text-emerald-400"],
    [7, 10, "gelb", "text-amber-400"],
    [1, 10, "rot", "text-destructive"],
  ])("%i von %i richtig: Ampel %s faerbt die Zahl (%s)", (r, g, ampel, klasse) => {
    const s = mitAllenThemen(r, g);
    const b = bereitschaftJeTeil(s, FRAGEN).ap1;
    expect(b.gesamt.ampel, "Ausgangslage des Falls").toBe(ampel);
    render(<Statistik stand={s} />);
    expect(wertVon("Bereitschaft AP1").textContent).toBe(`${b.gesamt.score} %`);
    expect(wertVon("Bereitschaft AP1").className).toContain(klasse);
    expect(fussVon("Bereitschaft AP1")).toBe(`${b.gesamt.themen} von ${b.gesamt.themenGesamt} Themen geübt`);
    expect(b.gesamt.themen).toBe(b.gesamt.themenGesamt);
  });

  /* LS V1, PROBE1: eine einzige richtige Antwort darf NICHT „100 % gruen“ ergeben. */
  it("PROBE1: 1 Antwort (1 von 1) in 1 Thema ist nicht gruen und sagt „1 von n Themen geübt“", () => {
    const s = stand({ statistik: { "T:M04:Konsolenbefehle & Fehlersuche": { richtig: 1, gesamt: 1 } } });
    const b = bereitschaftJeTeil(s, FRAGEN).ap1;
    expect(b.gesamt.ampel).not.toBe("gruen");
    expect(b.gesamt.score!).toBeLessThan(10);
    render(<Statistik stand={s} fragen={FRAGEN} />);
    expect(wertVon("Bereitschaft AP1").className).not.toContain("text-emerald-400");
    expect(fussVon("Bereitschaft AP1")).toMatch(/^1 von \d+ Themen geübt$/);
  });
});

describe("Verlauf (LS V6)", () => {
  it("ohne Daten: „noch keine Simulation“ und 14 Tagesbalken", () => {
    const { container } = render(<Statistik stand={stand()} />);
    expect(screen.getByText("noch keine Simulation")).toBeTruthy();
    expect(container.querySelectorAll("[data-tag]")).toHaveLength(14);
  });
  it("zeigt die letzten fuenf Simulationen und die Antworten von heute", () => {
    const hist = [50, 60, 70, 80, 90, 95].map((prozent, i) => ({ prozent, note: 6 - i * 0.5 }));
    const { container } = render(<Statistik stand={stand({ simHistorie: hist, dailyCounts: { [heute()]: 12 } })} />);
    const lis = within(screen.getByRole("list", { name: "Letzte Simulationen" })).getAllByRole("listitem");
    expect(lis.map((l) => l.textContent)).toEqual(["60 % · Note 5.5", "70 % · Note 5", "80 % · Note 4.5", "90 % · Note 4", "95 % · Note 3.5"]);
    const heutiger = container.querySelector(`[data-tag="${heute()}"]`) as HTMLElement;
    expect(heutiger.getAttribute("title")).toBe(`${heute()}: 12`);
  });
});

describe("A27: bewertete Fragen zaehlen in beiden Teilen – nur mit dem Pool", () => {
  const s = mitAllenThemen(8, 10, ["M05"]);
  it("mit Pool: M05 (ap2 >= 1) fuellt auch die AP2-Kachel", () => {
    render(<Statistik stand={s} fragen={FRAGEN} />);
    expect(wertVon("Bereitschaft AP2").textContent).not.toBe("—");
    expect(fussVon("Bereitschaft AP2")).toMatch(/^\d+ von \d+ Themen geübt$/);
    expect(wertVon("Bereitschaft AP1").textContent).not.toBe("—");
  });
  it("ohne Pool (App vor dem Laden): Rueckfall auf das Gebiet – A3 zaehlt nur in AP1", () => {
    render(<Statistik stand={s} />);
    expect(wertVon("Bereitschaft AP1").textContent).not.toBe("—");
    expect(fussVon("Bereitschaft AP2")).toBe("noch keine Antwort");
  });
});

describe("Kachel 'Heute'", () => {
  it.each([
    [3, 5, "3 / 5", "Tagesziel"],
    [5, 5, "5 / 5", "Tagesziel erreicht"],
    [7, 5, "7 / 5", "Tagesziel erreicht"],
    [0, 5, "0 / 5", "Tagesziel"],
    [0, 0, "0 / 0", "Tagesziel"],
    [4, 0, "4 / 0", "Tagesziel"],
  ])("%i von Ziel %i: '%s', Fuss '%s'", (n, ziel, wert, fuss) => {
    render(<Statistik stand={stand({ dailyCounts: { [heute()]: n }, tagesziel: ziel })} />);
    expect(wertVon("Heute").textContent).toBe(wert);
    expect(fussVon("Heute")).toBe(fuss);
  });
});

describe("Kachel 'Fehler-Deck'", () => {
  it("nichts im Deck: 0, 'nichts fällig', keine Warnfarbe", () => {
    render(<Statistik stand={stand()} fragen={FRAGEN} />);
    expect(wertVon("Fehler-Deck").textContent).toBe("0");
    expect(fussVon("Fehler-Deck")).toBe("nichts fällig");
    expect(wertVon("Fehler-Deck").className).not.toContain("text-destructive");
  });

  it("zwei im Deck, eine davon faellig: '2', '1 jetzt fällig', Warnfarbe", () => {
    const s = stand({ fehlerDeck: {
      "M01-001": { streak: 0, due: Date.now() - 86400000 },
      "M01-002": { streak: 0, due: Date.now() + 5 * 86400000 },
    } });
    expect(kennzahlen(s, Date.now(), (id) => FRAGEN.find((f) => f.id === id)).faellig, "Ausgangslage").toBe(1);
    render(<Statistik stand={s} fragen={FRAGEN} />);
    expect(wertVon("Fehler-Deck").textContent).toBe("2");
    expect(fussVon("Fehler-Deck")).toBe("1 jetzt fällig");
    expect(wertVon("Fehler-Deck").className).toContain("text-destructive");
  });

  it("im Deck, aber noch nichts faellig: keine Warnfarbe", () => {
    render(<Statistik stand={stand({ fehlerDeck: { "M01-002": { streak: 0, due: Date.now() + 5 * 86400000 } } })} fragen={FRAGEN} />);
    expect(wertVon("Fehler-Deck").textContent).toBe("1");
    expect(fussVon("Fehler-Deck")).toBe("nichts fällig");
    expect(wertVon("Fehler-Deck").className).not.toContain("text-destructive");
  });
});

describe("Kachel 'Beantwortet'", () => {
  it("ohne Antwort: 0 und 'noch keine Quote'", () => {
    render(<Statistik stand={stand()} />);
    expect(wertVon("Beantwortet").textContent).toBe("0");
    expect(fussVon("Beantwortet")).toBe("noch keine Quote");
  });

  it("mit Antworten: Anzahl und Quote in Prozent", () => {
    render(<Statistik stand={stand({ statistik: { M01: { richtig: 7, gesamt: 10 } } })} />);
    expect(wertVon("Beantwortet").textContent).toBe("10");
    expect(fussVon("Beantwortet")).toBe("70 % richtig");
  });
});

describe("Gebietstabelle", () => {
  it("ein Gebiet mit Antworten zeigt Balken und 'Quote % · Antworten' in Ampelfarbe, die anderen 'noch nichts geübt' und einen Strich", () => {
    const s = mitQuote(9, 10);
    const g = bereitschaftJeTeil(s, FRAGEN).ap1.gebiete[0]!;   // A27: A-Gebiete kommen aus AP1
    render(<Statistik stand={s} fragen={FRAGEN} />);
    const zeile = screen.getAllByRole("row").find((r) => within(r).queryByText(g.code))!;
    const zellen = within(zeile).getAllByRole("cell");
    expect(zellen[3]!.textContent).toBe(`${g.score} % · ${g.antworten}`);
    expect(zellen[3]!.className).toContain({ gruen: "text-emerald-400", gelb: "text-amber-400", rot: "text-destructive" }[g.ampel]!);
    expect(zellen[3]!.className).not.toContain("text-muted-foreground");
    const balken = zellen[2]!.querySelector('[data-slot="progress-indicator"]') as HTMLElement;
    expect(balken.style.transform).toBe(`translateX(-${100 - g.score!}%)`);
    expect(within(zeile).queryByText("noch nichts geübt")).toBeNull();

    const leer = screen.getAllByRole("row").filter((r) => within(r).queryByText("noch nichts geübt"));
    expect(leer).toHaveLength(7);
    for (const r of leer) {
      const z = within(r).getAllByRole("cell");
      expect(z[3]!.textContent).toBe("—");
      expect(z[3]!.className).toContain("text-muted-foreground");
      expect(z[2]!.querySelector('[data-slot="progress-indicator"]')).toBeNull();
    }
  });

  it("ein Gebiet mit Wert 0 bekommt einen Balken auf 0 (anders als 'ohne Antwort')", () => {
    const s = mitQuote(0, 10);
    const g = bereitschaftJeTeil(s, FRAGEN).ap1.gebiete[0]!;   // A27: A-Gebiete kommen aus AP1
    expect(g.score).toBe(0);
    render(<Statistik stand={s} fragen={FRAGEN} />);
    const zeile = screen.getAllByRole("row").find((r) => within(r).queryByText(g.code))!;
    const balken = within(zeile).getAllByRole("cell")[2]!.querySelector('[data-slot="progress-indicator"]') as HTMLElement;
    expect(balken.style.transform).toBe("translateX(-100%)");
    expect(within(zeile).getAllByRole("cell")[3]!.className).toContain("text-destructive");
  });
});
