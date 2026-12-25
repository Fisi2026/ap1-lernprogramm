/* Z489 (24.12.2026; gemeldet in Z484, Z483): Wer mit einem falschen Zwischenwert weiterrechnet, bekam den richtigen Wert
   desselben Schritts trotzdem vorgeschlagen, sobald er irgendwo stand – das falsche Ergebnis zaehlte dann voll. */
import { describe, expect, it } from "vitest";
import { RECHENWEG } from "./rechenweg.ts";
import type { NeuFrage } from "./vertrag.ts";

const strom = {
  id: "X-1", typ: "rechenweg", einheit: "€", frage: "Ein Server spart im Jahr Strom. Berechne die Ersparnis in vier Jahren in kWh und in Euro (0,38 € je kWh).",
  zwischen: [
    { id: "jahr", name: "Ersparnis je Jahr", wert: 372.6, punkte: 1 },
    { id: "ges", name: "Ersparnis in vier Jahren", wert: 1490.4, punkte: 1, folge: "jahr*4" },
  ],
  ergebnis: { id: "e", name: "Kosten", wert: 566.35, punkte: 1, folge: "ges*0.38" },
} as unknown as NeuFrage;
const backup = {
  id: "X-2", typ: "rechenweg", einheit: "TB", frage: "Sonntags 200 GB, sechs Tage je 15 GB, vier Wochen.",
  zwischen: [
    { id: "inkr", name: "je Woche", wert: 90, punkte: 1 },
    { id: "woche", name: "alle je Woche", wert: 290, punkte: 1, folge: "inkr+200" },
    { id: "gesamt", name: "vier Wochen", wert: 1160, punkte: 1, folge: "woche*4" },
  ],
  ergebnis: { id: "e", name: "Bedarf", wert: 1.16, punkte: 1, folge: "gesamt/1000" },
} as unknown as NeuFrage;
const urteil = (f: NeuFrage, zeilen: string[], ergebnis: string) =>
  Object.fromEntries(RECHENWEG.bewerte(f, { zeilen, ergebnis }).map((u) => [u.id, u]));

describe("Z489: der Schritt, dessen falscher Wert Quelle eines Folgefehlers ist", () => {
  it("bekommt den richtigen Wert nicht mehr vorgeschlagen (Inkrementelle aufsummiert statt mal sechs)", () => {
    const u = urteil(backup, ["15 + 30 + 45 + 60 + 75 + 90 = 315 GB", "315 + 200 = 515 GB", "4 * 515 = 2.060 GB"], "2,06 TB");
    expect(u.inkr!.vorschlag).toBe(false);
    expect([u.woche, u.gesamt, u.e].map((x) => x!.vorschlag)).toEqual([true, true, true]);   // Folgefehler zaehlen weiter
  });
  it("vergessene Stufe: Ergebnis nur fuer ein Jahr zaehlt nicht voll", () => {
    const u = urteil(strom, ["Jahr: 0,18 kW * 9 h * 230 = 372,6 kWh", "4 Jahre: 1.490,4 kWh", "Kosten: 372,6 kWh * 0,38 € = 141,59 €"], "141,59 €");
    expect(Object.values(u).every((x) => x.vorschlag)).toBe(false);
  });
  it("trifft das Ergebnis den Sollwert, bleibt der Vorschlag", () => {
    const u = urteil(backup, ["Je Woche 90 GB, mit Voll 290 GB", "4 * 290 = 1.160 GB"], "1,16 TB");
    expect(Object.values(u).every((x) => x.vorschlag)).toBe(true);
  });
  it("ohne lesbares Ergebnis bleibt der Vorschlag (richtige Zeilen, um einen Schritt verrutscht zugeordnet)", () => {
    const usv = { id: "X-3", typ: "rechenweg", einheit: "VA", frage: "Drei Geräte zu je 400 W, 25 % Zuschlag, Leistungsfaktor 0,8.",
      zwischen: [{ id: "ges", name: "Summe", wert: 1200, punkte: 1 }, { id: "res", name: "mit Zuschlag", wert: 1500, punkte: 1, folge: "ges*1.25" }],
      ergebnis: { id: "e", name: "Scheinleistung", wert: 1875, punkte: 1, folge: "res/0.8" } } as unknown as NeuFrage;
    for (const ergebnis of ["", "1.875 VA, also eine 2.000-VA-USV"])
      expect(urteil(usv, ["1.200 W * 1,25 = 1.500 W", "1.500 W / 0,8 = 1.875 VA"], ergebnis).ges!.vorschlag).toBe(true);
  });
});
