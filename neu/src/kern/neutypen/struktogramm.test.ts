import { describe, expect, it } from "vitest";
import BATCH from "../../../../tools/batches/neu_struktogramm.json";
import type { StruktBlock, StruktFall, StruktFolge } from "../../daten/frage.generiert.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { STRUKTOGRAMM, ueberzaehlige } from "./struktogramm.ts";
import { leseBaum, leseSoll, norm, type Knoten } from "./struktogramm_baum.ts";
import {
  behaelter, einfuegen, entfernen, mitNummer, neuerBlock, nummern, schieben, setzeText, startBaum, versetzen, ziele,
} from "./struktogramm_bearbeiten.ts";
import { anteil } from "./vorschlag.ts";

const anw = (text: string, id?: string, punkte = 1) => ({ art: "anweisung", text, ...(id ? { id, punkte } : {}) });
const folge = (...kinder: unknown[]) => ({ art: "folge", kinder });
const SCHLEIFE = { art: "solange", bed: "i <= n", id: "s", punkte: 2, rumpf: [anw("x := x + i", "r"), anw("i := i + 1", "i")] };
const WENN = { art: "wenn", bed: "x > 9", id: "w", punkte: 1, ja: [anw("Ausgabe x", "j")], nein: [] };
const FRAGE = {
  typ: "struktogramm",
  bausteine: ["x := 0", "Eingabe n", "i <= n", "x := x + i", "i := i + 1", "x > 9", "Ausgabe x", "i < n"],
  vorgabe: folge(anw("x := 0")),
  soll: folge(anw("x := 0"), anw("Eingabe n", "e"), SCHLEIFE, WENN),
  alternativ: [folge(anw("x := 0"), SCHLEIFE, anw("Eingabe n", "e"), WENN)],
};

/** Ein Block der Eingabe. */
const b = (art: string, text: string, ...zweige: Knoten[][]): Knoten => ({ art, text, zweige });
const a = (text: string) => b("anweisung", text);
const schleife = (bed = "i <= n", rumpf = [a("x := x + i"), a("i := i + 1")]) => b("solange", bed, rumpf);
const wenn = (ja = [a("Ausgabe x")], nein: Knoten[] = []) => b("wenn", "x > 9", ja, nein);
const urteile = (baum: Knoten[]) => Object.fromEntries(neuUrteile(FRAGE, { werte: { baum } }).map((u) => [u.id, u]));
const treffer = (baum: Knoten[]) => neuUrteile(FRAGE, { werte: { baum } }).filter((u) => u.vorschlag).map((u) => u.id);
const befunde = (f: Record<string, unknown>): string[] => {
  const aus: string[] = [];
  STRUKTOGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const BAUM = [a("x := 0"), a("Eingabe n"), schleife(), wenn()];

describe("struktogramm – bewerten", () => {
  it("Musterantwort erreicht das Maximum, falsche nicht, Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(FRAGE);
    expect(befunde(FRAGE)).toEqual([]);
    expect(neuMaximum(FRAGE)).toBe(7);
    expect(neuGrade(FRAGE, neuLoesung(FRAGE))).toBe(true);
    expect(neuGrade(FRAGE, neuFalsch(FRAGE))).toBe(false);
    expect(JSON.stringify(FRAGE)).toBe(vorher);
  });
  it("Bausteine sind sicher, die Reihenfolge der Elemente folgt soll", () => {
    const u = neuUrteile(FRAGE, { werte: { baum: BAUM } });
    expect(u.map((x) => [x.id, x.punkte, x.vorschlag, x.sicher, x.grund])).toEqual(
      [["e", 1], ["s", 2], ["r", 1], ["i", 1], ["w", 1], ["j", 1]].map(([id, p]) => [id, p, true, true, undefined]));
  });
  it("alternativ: vertauschte, unabhaengige Bloecke zaehlen voll", () => {
    expect(treffer([a("x := 0"), schleife(), a("Eingabe n"), wenn()])).toEqual(["e", "s", "r", "i", "w", "j"]);
  });
  it("vertauschte, abhaengige Geschwister kosten eines", () => {
    expect(treffer([a("x := 0"), a("Eingabe n"), schleife("i <= n", [a("i := i + 1"), a("x := x + i")]), wenn()]))
      .toHaveLength(5);
  });
  /* BR3 (22.12.2026, BEWERTUNG.md Regel 4): vorher war mit der Schleife auch ihr ganzer Inhalt sicher falsch. */
  it("falsche Schleifenart: die Schleife ist falsch, ihr Inhalt bleibt zu bestaetigen", () => {
    const baum = [a("x := 0"), a("Eingabe n"), b("wiederhole", "i <= n", [a("x := x + i"), a("i := i + 1")]), wenn()];
    expect(treffer(baum)).toEqual(["e", "r", "i", "w", "j"]);
    const u = urteile(baum);
    expect([u.s?.sicher, u.s?.vorschlag, u.r?.sicher, u.r?.vorschlag]).toEqual([true, false, false, true]);
    expect(treffer([a("x := 0"), a("Eingabe n"), b("wenn", "i <= n", [a("x := x + i"), a("i := i + 1")], []), wenn()])).toEqual(["e", "w", "j"]);
  });
  it("falscher Elternblock zaehlt nicht: Anweisung neben statt in der Schleife", () => {
    expect(treffer([a("Eingabe n"), schleife("i <= n", [a("i := i + 1")]), a("x := x + i"), wenn()])).toEqual(["e", "s", "i", "w", "j"]);
    expect(treffer([a("Eingabe n"), schleife(), wenn([], [a("Ausgabe x")])])).toEqual(["e", "s", "r", "i", "w"]);
  });
  it("falsche Blockart (Verzweigung statt Schleife) nimmt alles darunter mit", () => {
    const u = urteile([a("Eingabe n"), b("wenn", "i <= n", [a("x := x + i"), a("i := i + 1")], [])]);
    for (const id of ["s", "r", "i"]) expect(u[id]).toMatchObject({ vorschlag: false, sicher: true, grund: "Kein passender Block an dieser Stelle." });
  });
  it("falscher Baustein ist sicher falsch, der Rumpf zaehlt trotzdem", () => {
    const u = urteile([schleife("i < n")]);
    expect(u.s).toMatchObject({ vorschlag: false, sicher: true, grund: "Dein Text: „i < n“" });
    expect(u.r).toMatchObject({ vorschlag: true, sicher: true });
  });
  it("freier Text bleibt zu bestaetigen – am richtigen Platz, auch neben Bausteinen", () => {
    const u = urteile([a("n einlesen"), schleife("solange i höchstens n")]);
    expect(u.e).toMatchObject({ vorschlag: false, sicher: false, grund: "Dein Text: „n einlesen“" });
    expect(u.s).toMatchObject({ vorschlag: false, sicher: false });
    expect(anteil(Object.values(u), { e: true }, 7)).toBeCloseTo(3 / 7);
  });
  it("freier Text verdraengt keine sichere richtige Zuordnung", () => {
    const soll = folge(anw("p", "p", 1), anw("q", "q", 3));
    const u = neuUrteile({ typ: "struktogramm", bausteine: ["p", "q"], soll }, { werte: { baum: [a("foo"), a("p")] } });
    expect(u.map((x) => [x.id, x.vorschlag])).toEqual([["p", true], ["q", false]]);
  });
  it("ueberzaehliger Block: Treffer sind zu bestaetigen, nicht mehr sicher", () => {
    const u = Object.values(urteile([...BAUM, a("x := 0")]));
    expect(u.every((x) => x.vorschlag && !x.sicher && x.grund !== undefined)).toBe(true);
    expect(anteil(u, {}, neuMaximum(FRAGE))).toBe(0);
    expect(Object.values(urteile(BAUM)).every((x) => x.vorschlag && x.sicher)).toBe(true);
  });
  it("Musterfragen: Vorbelegung `rabatt := 0` ist gleichwertig; Ueberzahl und Urteil stammen aus demselben Baum", () => {
    const rabatt = BATCH.find((f) => f.id === "M04-974")!, fehler = BATCH.find((f) => f.id === "M05-973")!;
    const wenn2 = (bed: string, ja: unknown[], nein: unknown[]) => ({ art: "wenn", text: bed, zweige: [ja, nein] });
    const aus = a("Ausgabe betrag * (100 - rabatt) / 100"), null0 = a("rabatt := 0"), ein = a("Eingabe betrag");
    const kette = wenn2("betrag >= 500", [a("rabatt := 10")], [wenn2("betrag >= 100", [a("rabatt := 5")], [])]);
    const innen = wenn2("betrag >= 100", [wenn2("betrag >= 500", [a("rabatt := 10")], [a("rabatt := 5")])], []);
    for (const baum of [[ein, null0, kette, aus], [null0, ein, kette, aus], [ein, null0, innen, aus], [null0, ein, innen, aus]]) {
      expect(neuUrteile(rabatt, { werte: { baum } }).every((u) => u.vorschlag && u.sicher)).toBe(true);
    }
    const verkehrt = { baum: [a("fehler := 0"), { art: "zaehle", text: "i von 1 bis 5", zweige: [[a("Testfall i ausführen"), wenn2("ist <> soll", [], [a("fehler := fehler + 1")])]] }, a("Ausgabe fehler")] };
    const u = neuUrteile(fehler, { werte: verkehrt });
    expect(u.every((x) => x.vorschlag)).toBe(false);
    expect(u.some((x) => x.grund === "Kein passender Block an dieser Stelle.") ).toBe(ueberzaehlige(fehler, verkehrt) > 0);
  });
  it("pruefe: Vorgabe ausserhalb des soll faellt auf", () => {
    const befunde = (f: Record<string, unknown>) => { const aus: string[] = []; STRUKTOGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); }); return aus; };
    expect(befunde(FRAGE)).toEqual([]);
    expect(befunde({ ...FRAGE, vorgabe: folge(anw("y := 0")) })).toHaveLength(1);
  });
  it("ueberzaehlige Bloecke: gezaehlt gegen den passendsten Baum", () => {
    const zuviel = (baum: unknown[]) => ueberzaehlige(FRAGE, { baum });
    expect(zuviel([a("x := 0"), schleife(), a("Eingabe n"), wenn()])).toBe(0);
    expect(zuviel([...BAUM, a("x := 0")])).toBe(1);
    expect(zuviel([])).toBe(0);
  });
  it("Schreibweise: Leerzeichen, Gross/Klein und Zuweisungszeichen sind gleich", () => {
    expect(norm("X  := x+I")).toBe(norm("x ← x + i"));
    expect(urteile([schleife("I<=N", [a("x = x+i")])]).r).toMatchObject({ vorschlag: true, sicher: true });
  });
  it("Block ohne Text und nur Vorgegebenes: sicher falsch", () => {
    expect(urteile([a("")]).e).toMatchObject({ vorschlag: false, sicher: true, grund: "Der Block hat keinen Text." });
    expect(treffer(startBaum(FRAGE.vorgabe))).toEqual([]);
  });
  it("leer und kaputt: alles sicher falsch, Anteil 0, kein Wurf", () => {
    let tief: unknown = [];
    for (let n = 0; n < 40; n++) tief = [{ art: "solange", text: "x", zweige: [tief] }];
    for (const w of [undefined, null, 5, {}, { baum: 3 }, { baum: [null, 1, { art: "?" }, { art: "fall", text: "a" }] }, { baum: tief }]) {
      const u = neuUrteile(FRAGE, { werte: w });
      expect(u.filter((x) => x.vorschlag)).toEqual([]);
      expect(anteil(u, {}, 7)).toBe(0);
    }
    for (const f of [{ typ: "struktogramm" }, { typ: "struktogramm", soll: folge(null) }]) {
      expect(neuUrteile(f, {})).toEqual([]);
      expect(neuMaximum(f)).toBe(0);
      expect(befunde(f).length).toBeGreaterThan(0);
    }
  });
});

describe("struktogramm – pruefen", () => {
  const mit = (x: Record<string, unknown>) => befunde({ ...FRAGE, alternativ: undefined, ...x });
  it("meldet Bausteine, Elemente, Baeume und geschenkte Punkte", () => {
    for (const bausteine of [undefined, [], ["a", "a "], [" "], [1]]) expect(mit({ bausteine })).toHaveLength(1);
    expect(mit({ vorgabe: undefined, soll: folge(anw("x")) })).toHaveLength(2);
    expect(mit({ vorgabe: undefined, soll: folge(anw("x", "a"), anw("y", "a")) })).toHaveLength(1);
    expect(mit({ vorgabe: undefined, soll: folge(anw("x", "a", 0.3)) })).toHaveLength(1);
    expect(mit({ vorgabe: undefined, soll: folge({ art: "anweisung", text: "x", id: "a" }, anw("y", "b")) })).toHaveLength(1);
    expect(mit({ vorgabe: undefined, soll: folge({ art: "fall", fall: "1", kinder: [] }) })).toHaveLength(1);
    expect(mit({ vorgabe: folge(anw("")) })).toHaveLength(1);
    expect(mit({ vorgabe: folge(anw("Eingabe n")) })).toHaveLength(1);
    expect(mit({ alternativ: [folge(anw("x", "e"))] })).toHaveLength(1);
    expect(mit({ alternativ: {} })).toHaveLength(1);
  });
  it("Fallauswahl: Faelle sind Bloecke ohne eigene Art", () => {
    const fall: StruktFall = { fall: "1", id: "f", punkte: 1, kinder: [{ art: "anweisung", text: "gut", id: "g", punkte: 1 }] };
    const auswahl: StruktBlock = { art: "auswahl", bed: "note", id: "a", punkte: 1, faelle: [fall] };
    const soll: StruktFolge = { art: "folge", kinder: [auswahl] };
    const f = { typ: "struktogramm", bausteine: ["note"], soll };
    expect(befunde(f)).toEqual([]);
    expect(neuGrade(f, neuLoesung(f))).toBe(true);
    expect(leseSoll(soll)?.[0]?.zweige[0]?.[0]).toMatchObject({ art: "fall", text: "1", id: "f" });
  });
});

describe("struktogramm – bearbeiten", () => {
  const start = () => startBaum(folge(anw("x := 0")));
  const texte = (l: readonly Knoten[]) => l.map((k) => k.text);
  it("Vorgabe ist fest und nummeriert", () => {
    expect(start()).toEqual([{ art: "anweisung", text: "x := 0", k: 1, fest: true, zweige: [] }]);
    expect(startBaum(undefined)).toEqual([]);
  });
  it("einfuegen, Text setzen, schieben, versetzen, entfernen", () => {
    let baum = start();
    baum = einfuegen(baum, baum, neuerBlock(baum, "wenn"));
    const [, w] = baum;
    expect(w).toMatchObject({ k: 2, zweige: [[], []] });
    if (!w) return;
    const nein = behaelter(baum)[2];
    expect(behaelter(baum).map((o) => o.name)).toEqual(["Oberste Ebene", "Block 2: ja", "Block 2: nein"]);
    if (!nein) return;
    baum = einfuegen(baum, nein.liste, neuerBlock(baum, "anweisung"));
    const innen = baum[1]?.zweige[1]?.[0];
    if (!innen) return;
    expect([...nummern(baum).values()]).toEqual(["1", "2", "2-nein.1"]);
    baum = setzeText(baum, innen, "neu");
    expect(texte(baum[1]?.zweige[1] ?? [])).toEqual(["neu"]);
    const jetzt = baum[1]?.zweige[1]?.[0];
    if (!jetzt) return;
    baum = versetzen(baum, jetzt, baum);
    expect(texte(baum)).toEqual(["x := 0", "", "neu"]);
    const letzter = baum[2];
    if (!letzter) return;
    baum = schieben(baum, letzter, -1);
    expect(texte(baum)).toEqual(["x := 0", "neu", ""]);
    expect(schieben(baum, baum[0] ?? letzter, -1)).toEqual(baum);
    expect(texte(entfernen(baum, baum[1] ?? letzter))).toEqual(["x := 0", ""]);
  });
  it("Ziele: nie in sich selbst, nie dorthin, wo er steht; Faelle nur zu Faellen", () => {
    const baum = mitNummer([b("solange", "a", [b("wenn", "b", [], [])]), b("auswahl", "c", [b("fall", "1", [])])]);
    const [s, auswahl] = baum;
    if (!s || !auswahl) return;
    expect(ziele(baum, s).map((o) => o.name)).toEqual(["Block 2.1: Inhalt"]);
    const fall = auswahl.zweige[0]?.[0];
    if (!fall) return;
    expect(ziele(baum, fall)).toEqual([]);
  });
  it("mitNummer behaelt vorhandene Nummern, leseBaum behaelt k und fest", () => {
    expect(mitNummer([{ ...a("q"), k: 7 }, a("r")]).map((k) => k.k)).toEqual([7, 8]);
    expect(leseBaum([{ ...a("q"), k: 3, fest: true, fremd: 1 }])).toEqual([{ art: "anweisung", text: "q", k: 3, fest: true, zweige: [] }]);
  });
});
