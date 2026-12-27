/* U4 (Folgeplan 25.12.2026, Nutzer-Entscheid 13): „Geraten“ – eine richtige, aber geratene Antwort kommt nach drei Tagen wieder. */
import { describe, expect, it } from "vitest";
import { FRAGEN, frageMitId } from "@/daten/laden";
import { herkunftHinweis } from "./herkunfthinweis";
import { leererStand, MIGRATIONEN, type Lernstand } from "./stand";
import { TAG_MS } from "./tabellen/konfig";
import { UNTERRICHT_MODUL, verbuche } from "./verbuchen";

const T = new Date(2026, 11, 26, 9).getTime();
const MC = FRAGEN.filter((f) => f.typ === "mc" && f.modul !== UNTERRICHT_MODUL);
const F = MC[0]!;
const mit = (deck: Lernstand["fehlerDeck"]): Lernstand => ({ ...leererStand(), fehlerDeck: deck });
const rate = (s: Lernstand, f = F, opt = {}) => verbuche(s, f, true, { heute: T, geraten: true, frageZu: frageMitId, ...opt });
const IN3 = { streak: 0, due: T + 3 * TAG_MS, art: "pruefung", seit: T };

describe("U4: geraten und richtig", () => {
  it("die Frage kommt nach 3 statt 21 Tagen wieder; gezählt wird sie wie jede richtige", () => {
    const s = rate(leererStand());
    expect(s.fehlerDeck[F.id]).toEqual(IN3);
    expect(s.antworten).toEqual([{ richtig: true }]);
    expect(verbuche(leererStand(), F, true, { heute: T }).fehlerDeck[F.id]!.due).toBe(T + 21 * TAG_MS);
  });

  it("beim Wiederkommen: gewusst nimmt die Karte weg, wieder geraten verschiebt sie, falsch macht eine Fehler-Karte", () => {
    const s = rate(leererStand());
    const dann = T + 3 * TAG_MS;
    expect(verbuche(s, F, true, { heute: dann }).fehlerDeck[F.id]).toBeUndefined();
    expect(rate(s, F, { heute: dann }).fehlerDeck[F.id]).toEqual({ ...IN3, due: dann + 3 * TAG_MS, seit: dann });
    expect(verbuche(s, F, false, { heute: dann }).fehlerDeck[F.id]!.art).toBeUndefined();
  });

  it("nach dem Raten gilt der nächste sichere Treffer als erster (Nachprüfung in 21 Tagen)", () => {
    const s = verbuche(rate(leererStand()), F, true, { heute: T + 3 * TAG_MS });
    const jetzt = T + 4 * TAG_MS;
    expect(verbuche(s, F, true, { heute: jetzt }).fehlerDeck[F.id]!.due).toBe(jetzt + 21 * TAG_MS);
  });

  it("eine spätere Nachprüfung rückt vor, eine frühere bleibt", () => {
    const karte = (tage: number) => ({ streak: 0, due: T + tage * TAG_MS, art: "pruefung" as const, seit: T - 5 * TAG_MS });
    expect(rate(mit({ [F.id]: karte(16) })).fehlerDeck[F.id]).toEqual(IN3);
    expect(rate(mit({ [F.id]: karte(2) })).fehlerDeck[F.id]).toEqual(karte(2));
  });

  it("eine Fehler-Karte bekommt keinen Treffer gutgeschrieben, sie wartet drei Tage", () => {
    const karte = { streak: 1, due: T - 1, seit: T - 9 * TAG_MS };
    expect(rate(mit({ [F.id]: karte })).fehlerDeck[F.id]).toEqual({ ...karte, due: T + 3 * TAG_MS });
    expect(rate(mit({ [F.id]: { ...karte, due: T + 5 * TAG_MS } })).fehlerDeck[F.id]!.due).toBe(T + 5 * TAG_MS);
  });

  it("auch Karten desselben Wissenspunkts bekommen nichts gutgeschrieben", () => {
    const gruppe = MC.filter((f) => f.wissenspunkt?.naehe === "kern");
    const a = gruppe.find((f) => gruppe.some((g) => g !== f && g.wissenspunkt!.id === f.wissenspunkt!.id))!;
    const [k, l] = [a, gruppe.find((g) => g !== a && g.wissenspunkt!.id === a.wissenspunkt!.id)!];
    const karte = { streak: 0, due: T - 1, gut: 0, gez: [], seit: T - 9 * TAG_MS };
    const s = mit({ [k.id]: karte });
    expect(rate(s, l).fehlerDeck[k.id]).toEqual(karte);
    /* Als Gegenstück gezogen: ohne Gutschrift, aber erst in drei Tagen wieder. */
    expect(rate(s, l, { deckFuer: k.id }).fehlerDeck[k.id]).toEqual({ ...karte, due: T + 3 * TAG_MS });
  });

  it("falsch und geraten bucht wie falsch; die Klausurvorbereitung kennt kein Raten", () => {
    const falsch = (geraten: boolean) => verbuche(leererStand(), F, false, { heute: T, geraten });
    expect(falsch(true)).toEqual(falsch(false));
    const m09 = { ...F, modul: UNTERRICHT_MODUL };
    expect(rate(leererStand(), m09).fehlerDeck).toEqual({});
  });

  it("die Merkmalzeile weiß, warum die Frage wiederkommt", () => {
    const s = rate(leererStand());
    expect(herkunftHinweis(s, "pruefung", F.id, undefined, frageMitId, T + 3 * TAG_MS)).toMatchObject({ art: "pruefung", anlass: "geraten" });
  });
});

it("U4: der Schalter ist aus, auch für alte Lernstände", () => {
  expect(leererStand().sicherheitAn).toBe(false);
  expect(MIGRATIONEN[5]!({ version: 5 }).sicherheitAn).toBe(false);
  expect(MIGRATIONEN[5]!({ version: 5, sicherheitAn: true }).sicherheitAn).toBe(true);
});
