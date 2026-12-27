/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `diagramm_vergleich.ts`
   Geprueft wird, was der Lerner merkt: welche Verbindung als richtig vorgeschlagen wird, mit welcher Begruendung,
   und was als „nicht zugeordnet“ aufgelistet wird.
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { vergleiche } from "./diagramm_vergleich.ts";

type F = Record<string, unknown>;
const frage = (palette: string, knoten: unknown[], kanten: unknown[] = [], vorgabe?: F): F =>
  ({ typ: "diagramm", palette, soll: { knoten, kanten }, vorgabe });
const s = (id: string, art: string, ...name: string[]) => ({ id, art, name, punkte: 1 });
const sk = (id: string, art: string, von: string, nach: string, mehr: F = {}) => ({ id, art, von, nach, punkte: 1, ...mehr });
const k = (id: string, art: string, name = "") => ({ id, art, name });
const v = (von: string, nach: string, art: string, mehr: F = {}) => ({ von, nach, art, ...mehr });
function lauf(f: F, knoten: unknown[], kanten: unknown[] = []) {
  const { urteile, offen } = vergleiche(f, { knoten, kanten });
  const u = new Map(urteile.map((x) => [x.id, x]));
  return { offen, u: (id: string) => u.get(id), z: (id: string) => (u.get(id)?.vorschlag ? "✓" : "✗") + (u.get(id)?.sicher ? "" : "?") };
}

describe("Aktivitaetsdiagramm: Bedingung am Pfeil weicht ab oder sagt das Gegenteil", () => {
  const knoten = [k("p", "aktion", "Prüfen"), k("r", "aktion", "Rabatt"), k("n", "aktion", "Normalpreis")];
  const soll = [s("a1", "aktion", "Prüfen"), s("a2", "aktion", "Rabatt"), s("a3", "aktion", "Normalpreis")];
  const WEICHT_AB = "Verbindung stimmt, dein Name weicht ab: ";
  const GEGENTEIL = " gehört an eine andere Verbindung oder sagt das Gegenteil.";
  /* Loesung am Weg „Rabatt“, Eingabe des Lerners, Urteil, gehoert es zum Gegenteil? */
  it.each<[string, string, string, boolean]>([
    ["[Betrag > 500]", "[Summe > 500]", "✓?", false],
    ["[Betrag > 500]", "Betrag über 500", "✓?", false],
    ["[Betrag > 500]", "[Betrag < 500]", "✗?", true],
  ])("Loesung „%s“, getippt „%s“: %s", (loesung, getippt, urteil, gegenteil) => {
    const r = lauf(frage("aktivitaet", soll, [sk("f1", "fluss", "a1", "a2", { name: [loesung] })]), knoten,
      [v("p", "r", "fluss", { name: getippt })]);
    expect(r.z("f1")).toBe(urteil);
    expect(r.u("f1")?.grund).toBe(gegenteil ? `„${getippt}“${GEGENTEIL}` : `${WEICHT_AB}„${getippt}“.`);
  });

  const zwei = frage("aktivitaet", soll,
    [sk("f1", "fluss", "a1", "a2", { name: ["Stammkunde"] }), sk("f2", "fluss", "a1", "a3", { name: ["sonst"] })]);
  it("„sonst“ am falschen Weg gehoert an die andere Verbindung", () => {
    const r = lauf(zwei, knoten, [v("p", "r", "fluss", { name: "sonst" })]);
    expect(r.u("f1")?.grund).toBe(`„sonst“${GEGENTEIL}`);
  });
  it("eine eigene Formulierung bleibt trotz zweiter Verbindung nur abweichend", () => {
    const r = lauf(zwei, knoten, [v("p", "r", "fluss", { name: "treuer Kunde" })]);
    expect(r.z("f1")).toBe("✓?");
    expect(r.u("f1")?.grund).toBe(`${WEICHT_AB}„treuer Kunde“.`);
  });
  it("die Bedingung eines Pfeils aus einem anderen Knoten zaehlt nicht als Vertauschung", () => {
    const f = frage("aktivitaet", soll,
      [sk("f1", "fluss", "a1", "a2", { name: ["Stammkunde"] }), sk("f2", "fluss", "a2", "a3", { name: ["fertig"] })]);
    const r = lauf(f, knoten, [v("p", "r", "fluss", { name: "fertig" })]);
    expect(r.u("f1")?.grund).toBe(`${WEICHT_AB}„fertig“.`);
  });
});

describe("ER-Modell: „N“ und „0..n“ bleiben verschieden", () => {
  const f = frage("er", [s("k1", "entitaet", "Kunde"), s("k2", "entitaet", "Auftrag")],
    [sk("r1", "beziehung", "k1", "k2", { kard: ["1", "n"], kardPunkte: 1 })]);
  it.each<[string, string]>([["n", "✓"], ["*", "✓"], ["0..n", "✗?"]])("„%s“: %s", (nach, urteil) => {
    const r = lauf(f, [k("a", "entitaet", "Kunde"), k("b", "entitaet", "Auftrag")], [v("a", "b", "beziehung", { kard: ["1", nach] })]);
    expect(r.z("r1.kard")).toBe(urteil);
  });
});

describe("Knoten ohne Namen (Entscheidung, Start)", () => {
  const E = (id: string, name: string) => k(id, "entscheidung", name);
  it("ein nur mit Leerzeichen gefuelltes Feld steht ohne Anfuehrungszeichen in der Liste", () => {
    expect(lauf(frage("aktivitaet", []), [E("x", "  ")]).offen).toEqual(["Entscheidung"]);
  });
  it("die Beschriftung allein ordnet eine Entscheidung nicht zu: ohne Pfeile bleibt beides zu pruefen", () => {
    const f = frage("aktivitaet", [s("e1", "entscheidung", "lieferbar?"), s("e2", "entscheidung", "bezahlt?")]);
    const r = lauf(f, [E("x", "lieferbar?")]);
    expect([r.z("e1"), r.z("e2")]).toEqual(["✗?", "✗?"]);
  });
  it("ein ueberzaehliger Pfeil nennt die Beschriftung der schon zugeordneten Entscheidung", () => {
    const f = frage("aktivitaet", [s("a1", "aktion", "Prüfen"), s("e1", "entscheidung")], [sk("f1", "fluss", "a1", "e1")]);
    const r = lauf(f, [k("p", "aktion", "Prüfen"), E("x", "ok?"), k("q", "aktion", "Mahnen")],
      [v("p", "x", "fluss"), v("x", "q", "fluss")]);
    expect(r.offen).toEqual(["Aktion „Mahnen“", "Kontrollfluss ok? – Mahnen"]);
  });
});

describe("Hinweis zu einer ueberzaehligen Verbindung", () => {
  it("nennt die Knoten ohne Randleerzeichen", () => {
    const r = lauf(frage("er", [s("k1", "entitaet", "Kunde"), s("k2", "entitaet", "Auftrag")]),
      [k("a", "entitaet", " Kunde "), k("b", "entitaet", "Auftrag  ")], [v("a", "b", "beziehung")]);
    expect(r.offen).toEqual(["Beziehung Kunde – Auftrag"]);
  });
});
