// @vitest-environment jsdom
/* A130 Teil H (R6): die Herkunftszeile – Fehler-Deck-Karte und Nachprüfung, Daten beim Ziehen (`herkunfthinweis.ts`). */
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { FRAGEN, frageMitId, punktTitel } from "@/daten/laden";
import { leererStand } from "@/kern/stand";
import { TAG_MS } from "@/kern/tabellen/konfig";
import { herkunftHinweis, vorWann } from "@/kern/herkunfthinweis";
import { Merkmalzeile } from "./Merkmalzeile";

afterEach(cleanup);
const MIT_PUNKT = FRAGEN.find((f) => f.wissenspunkt && f.typ === "mc")!;
/* Nach E4 hat jede Pool-Frage einen Punkt (`testhilfe/ohnepunkt.ts`) – hier eine Kopie ohne. */
const { wissenspunkt: _weg, ...rest } = FRAGEN.find((f) => f.wissenspunkt && f.modul !== "M09")!;
const OHNE_PUNKT = { ...rest, id: "ohne-punkt-test" } as typeof MIT_PUNKT;
const JETZT = new Date(2026, 11, 10, 12).getTime();
const nachId = (id: string) => (id === OHNE_PUNKT.id ? OHNE_PUNKT : frageMitId(id));

function stand(deck: Record<string, object>) {
  return { ...leererStand(), fehlerDeck: deck } as ReturnType<typeof leererStand>;
}

describe("Herkunftszeile R6", () => {
  it("Fehler-Karte mit Punkt: Titel und Gutschrift, kein Fehlerdatum (seit ist nicht der Fehlertag)", () => {
    const seit = new Date(2026, 11, 3, 9).getTime();
    const h = herkunftHinweis(stand({ [MIT_PUNKT.id]: { streak: 0, due: JETZT, gut: 1, seit } }),
      "fehlerdeck", MIT_PUNKT.id, undefined, nachId, JETZT);
    expect(h).toEqual({ art: "fehler", punkt: MIT_PUNKT.wissenspunkt!.id, stand: 1, ziel: 2, zaehlt: "gutschrift" });
    render(<Merkmalzeile frage={MIT_PUNKT} herkunft="fehlerdeck" hinweis={h} />);
    const titel = punktTitel(MIT_PUNKT.wissenspunkt!.id) ?? MIT_PUNKT.wissenspunkt!.id;
    expect(screen.getByText(`Wiederholung zu ${titel} (Gutschrift 1 von 2)`)).toBeTruthy();
  });

  it("Gegenstück liest die Deck-Karte `fuer`, nicht die gezogene Frage", () => {
    const h = herkunftHinweis(stand({ [MIT_PUNKT.id]: { streak: 0, due: JETZT, gut: 0.5 } }),
      "fehlerdeck", "irgendeine-andere", MIT_PUNKT.id, nachId, JETZT);
    expect(h).toMatchObject({ art: "fehler", stand: 0.5, zaehlt: "gutschrift" });
    render(<Merkmalzeile frage={MIT_PUNKT} herkunft="fehlerdeck" hinweis={h} />);
    expect(screen.getByText(/\(Gutschrift 0,5 von 2\)$/)).toBeTruthy();
  });

  it("Fehler-Karte ohne Punkt: Treffer in Folge", () => {
    const h = herkunftHinweis(stand({ [OHNE_PUNKT.id]: { streak: 1, due: JETZT } }), "fehlerdeck", OHNE_PUNKT.id, undefined, nachId, JETZT);
    render(<Merkmalzeile frage={OHNE_PUNKT} herkunft="fehlerdeck" hinweis={h} />);
    expect(screen.getByText("Wiederholung (Fehler-Deck) (Treffer 1 von 3)")).toBeTruthy();
  });

  it("Nachprüfung nach richtiger Antwort: vor N Wochen richtig", () => {
    const seit = JETZT - 21 * TAG_MS;
    const h = herkunftHinweis(stand({ [MIT_PUNKT.id]: { streak: 0, due: seit + 21 * TAG_MS, art: "pruefung", seit } }),
      "pruefung", MIT_PUNKT.id, undefined, nachId, JETZT);
    expect(h).toEqual({ art: "pruefung", anlass: "richtig", seit, jetzt: JETZT });
    render(<Merkmalzeile frage={MIT_PUNKT} herkunft="pruefung" hinweis={h} />);
    expect(screen.getByText("Nachprüfung: vor 3 Wochen richtig")).toBeTruthy();
  });

  it("Nachprüfung nach frühem Austritt (7 Tage): Punkt inzwischen sicher, keine Aussage über die Zeit dazwischen", () => {
    const seit = new Date(2026, 11, 1, 8).getTime();
    const h = herkunftHinweis(stand({ [MIT_PUNKT.id]: { streak: 0, due: seit + 7 * TAG_MS, art: "pruefung", seit } }),
      "pruefung", MIT_PUNKT.id, undefined, nachId, JETZT);
    expect(h).toMatchObject({ art: "pruefung", anlass: "frueh" });
    render(<Merkmalzeile frage={MIT_PUNKT} herkunft="pruefung" hinweis={h} />);
    expect(screen.getByText("Nachprüfung: Punkt inzwischen sicher")).toBeTruthy();
  });

  it("ohne Hinweis bleibt die alte Zeile; andere Herkunft gibt keinen Hinweis", () => {
    render(<Merkmalzeile frage={OHNE_PUNKT} herkunft="fehlerdeck" />);
    expect(screen.getByText("Wiederholung (Fehler-Deck)")).toBeTruthy();
    expect(herkunftHinweis(stand({}), "serie", OHNE_PUNKT.id, undefined, nachId, JETZT)).toBeUndefined();
    expect(herkunftHinweis(stand({}), "fehlerdeck", OHNE_PUNKT.id, undefined, nachId, JETZT)).toBeUndefined();
  });

  it("vorWann", () => {
    expect(vorWann(JETZT, JETZT)).toBe("heute");
    expect(vorWann(JETZT - TAG_MS, JETZT)).toBe("gestern");
    expect(vorWann(JETZT - 5 * TAG_MS, JETZT)).toBe("vor 5 Tagen");
    expect(vorWann(JETZT - 15 * TAG_MS, JETZT)).toBe("vor 2 Wochen");
  });
});
