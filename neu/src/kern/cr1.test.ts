/* CR1 (23.12.2026): Luecken aus dem Nachtlauf 51022223153 – eingebaute Fehler, die kein Test sah. Die Erwartung steht als fester Wert da,
   nachgerechnet von Hand oder abgelesen an der Regel (Nutzer-Entscheid, Kommentar der Funktion), nicht aus der Funktion geholt. */
import { describe, it, expect } from "vitest";
import type { Frage } from "@/daten/typen";
import { FRAGEN } from "@/daten/laden";
import { auswahlAus, themenJeGebiet, umschalten, vorschlaege, weiterUeben } from "./einstieg";
import { leererStand, type Lernstand } from "./stand";
import { verbuche, urteilAus, type VerbuchbareFrage } from "./verbuchen";
import { deckStand } from "./fehlerdeck";
import { herkunftHinweis, vorWann } from "./herkunfthinweis";
import { naechstesTeile, alsNaechstes, type AlsNaechstes } from "./startseite";
import { bereitschaft, tageBis } from "./kennzahlen";
import { leerWegenTeil, uebenBestand } from "./auswahl";
import { evalFormel, formatZahl, fuelleText, tausender, zieheWert } from "./rechenaufgabe";
import { gradeLuecke, gradeLueckeTolerant, gradeZuordnung, distanzEins, zahlMitEinheit } from "./bewertung";
import { zahlAusText, toleranzFuer, zahlFuerSoll } from "./zahlen";
import { verraetLoesung } from "./tipverrat";
import { falte, kommtVor } from "./suchform";
import { TAG_MS } from "./tabellen/konfig.ts";

const JETZT = new Date(2027, 1, 1, 10).getTime();
const stand = (teil: Partial<Lernstand>): Lernstand => ({ ...leererStand(), ...teil });

describe("Suchfeld im Einstieg", () => {
  /* Nur diese Einträge haben ziehbare Fragen – neue Themen im Bestand ändern die Erwartung nicht. */
  const DA = new Set(["M01|Netzplan & Puffer", "M03|Netzwerkkomponenten & Medien", "M04|DHCP & Netzwerkdienste", "M03|Datenmengen & Präfixe",
    "M06|DSGVO & Datenschutz", "M03|Berechnungen: Daten & Übertragung", "M06|Schutzziele (CIA)", "M06|Phishing & Social Engineering",
    "M04|WLAN & VPN", "M06|RAID-Systeme", "A1", "A4", "wirtschaft"]);
  const zahl = (_art: string, key: string) => (DA.has(key) ? 3 : 0);
  const namen = (q: string, teil: "ap1" | "ap2" | "beide" = "ap1", max?: number) => vorschlaege(q, teil, zahl, max).map((v) => v.name);
  it("Namensanfang vor Wortanfang, darin nach dem Alphabet; Rand-Leerraum zählt nicht", () => {
    const soll = ["Netzplan & Puffer", "Netzwerkkomponenten & Medien", "DHCP & Netzwerkdienste"];
    expect(namen("netz")).toEqual(soll);
    expect(namen("  NETZ ")).toEqual(soll);
    expect(namen("daten")).toEqual(["Datenmengen & Präfixe", "Berechnungen: Daten & Übertragung", "DSGVO & Datenschutz"]);
  });
  it("Wortanfang vor Wortmitte, und was nicht passt, fehlt", () => {
    expect(namen("cia")).toEqual(["Schutzziele (CIA)", "Phishing & Social Engineering"]);
    expect(namen("xyz")).toEqual([]);
  });
  it("ohne ziehbare Fragen kein Vorschlag, höchstens so viele wie erlaubt", () => {
    expect(vorschlaege("netz", "ap1", () => 0)).toEqual([]);
    expect(namen("netz", "ap1", 2)).toEqual(["Netzplan & Puffer", "Netzwerkkomponenten & Medien"]);
    expect(vorschlaege("e", "beide", () => 1)).toHaveLength(8);
  });
  it("Wirtschaft (AP1) ist über Name und Zusatz findbar und trägt den Schlüssel, den `umschalten` erwartet", () => {
    expect(vorschlaege("wirt", "ap1", zahl)).toEqual([{ art: "wirtschaft", key: "wirtschaft", name: "Wirtschaft (AP1)", zusatz: "quer" }]);
    expect(namen("quer")).toEqual(["Wirtschaft (AP1)"]);
  });
  it("ein Thema nennt Gebiet und Modul, fremde Teile fehlen", () => {
    expect(vorschlaege("vpn", "ap1", zahl)).toEqual([{ art: "thema", key: "M04|WLAN & VPN", name: "WLAN & VPN", zusatz: "A3 · M04" }]);
    expect(namen("raid", "ap1")).toEqual([]);
    expect(namen("raid", "ap2")).toEqual(["RAID-Systeme"]);
  });
  it("Themen je Gebiet: alphabetisch, gleicher Name nach Modul, ohne Klausurvorbereitung", () => {
    const t = themenJeGebiet();
    for (const l of Object.values(t)) expect(l.map((x) => x.thema)).toEqual(l.map((x) => x.thema).toSorted((a, b) => a.localeCompare(b, "de")));
    expect(t.B2!.filter((x) => x.thema === "Netzwerktopologien").map((x) => x.modul)).toEqual(["M03", "M04"]);
    expect(t.M9).toBeUndefined();
  });
  it("Abwählen nimmt nur den einen Eintrag heraus", () => {
    const a = auswahlAus(stand({ gebiete: ["A1", "A2", "A3"], themen: ["M01|X", "M01|Y"] }));
    expect(umschalten(a, "gebiet", "A2").gebiete).toEqual(["A1", "A3"]);
    expect(umschalten(a, "thema", "M01|X").themen).toEqual(["M01|Y"]);
  });
  it("eine kaputte oder fehlende Startzeit übt nicht weiter", () => {
    expect(weiterUeben(0, 0)).toBe(false);
    expect(weiterUeben(0, 1000)).toBe(false);
    expect(weiterUeben(-1000, 0)).toBe(false);
    expect(weiterUeben(Number.NaN, 1000)).toBe(false);
  });
});

describe("Verbuchen mit Wissenspunkt", () => {
  const punkt = { id: "P", naehe: "kern" as const };
  const f = (id: string, mehr: Partial<VerbuchbareFrage> = {}): VerbuchbareFrage => ({ id, modul: "M05", thema: "T", typ: "mc", wissenspunkt: punkt, ...mehr });
  const deck = (...ids: string[]) => stand({ fehlerDeck: Object.fromEntries(ids.map((id) => [id, { streak: 0, due: JETZT - 1, seit: JETZT }])) });
  const buche = (s: Lernstand, frage: VerbuchbareFrage, korrekt: boolean, bestand: VerbuchbareFrage[], deckFuer?: string) =>
    verbuche(s, frage, korrekt, { heute: JETZT, deckFuer, frageZu: (id) => bestand.find((x) => x.id === id) }).fehlerDeck;

  it("Gegenstück mit anderem oder fehlendem Punkt lässt die Karte, wie sie ist", () => {
    const vorher = deck("K").fehlerDeck.K;
    for (const andere of [f("G", { wissenspunkt: { id: "Q", naehe: "kern" } }), f("G", { wissenspunkt: undefined })])
      for (const korrekt of [true, false]) expect(buche(deck("K"), andere, korrekt, [f("K"), andere], "K").K).toEqual(vorher);
    expect(buche(deck("K"), f("G"), true, [f("K", { wissenspunkt: undefined })], "K").K).toEqual(vorher);
    expect(buche(deck("K"), f("G"), true, [], "K").K).toEqual(vorher);
  });
  it("der Punkt wird im Bestand nachgeschlagen, wenn die Frage ihn nicht selbst trägt", () => {
    expect(buche(deck("K"), f("G", { wissenspunkt: undefined }), true, [f("K"), f("G")], "K").K).toMatchObject({ gut: 1, gez: ["G"], streak: 1 });
  });
  it("die Frage als ihr eigenes Gegenstück bucht nur einmal", () => {
    expect(buche(deck("K"), f("K"), true, [f("K")], "K").K).toEqual({ streak: 1, due: JETZT + 3 * TAG_MS, seit: JETZT });
  });
  it("Treffer schreibt Geschwistern gut, ohne ihren Rhythmus; fremde Punkte und Karten ohne Frage bleiben", () => {
    const d = buche(deck("A", "B", "WEG"), f("G"), true, [f("A"), f("B", { wissenspunkt: { id: "Q", naehe: "kern" } }), f("G")]);
    expect(d.A).toEqual({ streak: 0, due: JETZT - 1, seit: JETZT, gut: 1, gez: ["G"] });
    expect(d.B).toEqual({ streak: 0, due: JETZT - 1, seit: JETZT });
    expect(d.WEG).toEqual({ streak: 0, due: JETZT - 1, seit: JETZT });
  });
  it("auch für Geschwister und die eigene Karte wird der Punkt im Bestand nachgeschlagen", () => {
    const ohne = f("G", { wissenspunkt: undefined });
    expect(buche(deck("A"), ohne, true, [f("A"), f("G")]).A).toMatchObject({ gut: 1, gez: ["G"] });
    /* Mit Punkt tritt das Original auch nach drei Treffern nicht aus (Entscheid 08.12.2026), ohne Punkt schon. */
    const alt = stand({ fehlerDeck: { G: { streak: 2, due: JETZT - 1, seit: JETZT - 8 * TAG_MS } } });
    expect(buche(alt, ohne, true, [f("G")]).G).toMatchObject({ streak: 3 });
    expect(buche(alt, ohne, true, []).G).toBeUndefined();
  });
  it("ohne Bestand bleibt die gezogene Karte unberührt", () => {
    const vorher = { streak: 0, due: JETZT - 1, seit: JETZT }, ohne = f("G", { wissenspunkt: undefined });
    for (const g of [f("G"), ohne]) expect(verbuche(deck("K"), g, true, { heute: JETZT, deckFuer: "K" }).fehlerDeck.K).toEqual(vorher);
    expect(buche(deck("K"), ohne, true, [f("K")], "K").K).toEqual(vorher);
  });
  it("eine Frage ohne Punkt schreibt niemandem gut", () => {
    expect(buche(deck("A"), f("G", { wissenspunkt: undefined }), true, [f("A")]).A).toEqual({ streak: 0, due: JETZT - 1, seit: JETZT });
  });
  it("eine ausdrücklich als Fehler geführte Karte verhält sich wie eine ohne Art", () => {
    const s = stand({ fehlerDeck: { K: { streak: 0, due: JETZT - 1, seit: JETZT, art: "fehler" } } });
    expect(buche(s, f("G"), true, [f("K"), f("G")], "K").K).toMatchObject({ gut: 1, streak: 1 });
  });
  it("Nachprüfung nach dem ersten Treffer nur bei Auswahlfragen", () => {
    const art = (typ: string) => (buche(leererStand(), f("N", { typ, wissenspunkt: undefined }), true, []).N as { art?: string } | undefined)?.art;
    expect(["mc", "mehrfach", "mtf"].map(art)).toEqual(["pruefung", "pruefung", "pruefung"]);
    expect(["lueckentext", "freitext", "netzplan"].map(art)).toEqual([undefined, undefined, undefined]);
  });
  it("neuer Typ: ein kaputtes Urteil bucht nicht, statt als falsch zu gelten", () => {
    for (const kaputt of [{ anteil: "1", offen: false }, { anteil: Number.NaN, offen: false }, { anteil: 1 }, null]) expect(urteilAus("rechenweg", {}, kaputt)).toBeNull();
  });
});

describe("Fehler-Deck-Liste", () => {
  const frage = (id: string, teil = "AP1") => ({ id, modul: "M99", thema: "T", typ: "mc", pruefungsteil: teil, frage: id }) as unknown as Frage;
  const bestand = new Map([frage("a"), frage("b"), frage("c"), frage("d"), frage("x", "AP2"), frage("y", "AP2")].map((f) => [f.id, f]));
  const e = (due: number, mehr = {}) => ({ streak: 2, due: JETZT + due, ...mehr });
  const s = stand({ uebenAP: "ap1", fehlerDeck: {
    a: e(-1), b: e(-9), c: e(90), d: e(50), x: e(-3), y: e(70), weg: e(5), wegP: e(-20, { art: "pruefung" }), wegQ: e(0, { art: "pruefung" }), dP: e(9, { art: "pruefung" }) } });
  const d = deckStand(s, (id) => bestand.get(id), JETZT);
  const ids = (l: { id: string }[]) => l.map((x) => x.id);
  it("jede Liste beginnt mit der ältesten Fälligkeit", () => {
    expect(ids(d.faellig)).toEqual(["b", "a"]);
    expect(ids(d.spaeter)).toEqual(["d", "c"]);
    expect(ids(d.ausserhalb)).toEqual(["x"]);
    expect(d.spaeterFremd).toBe(1);
  });
  it("Karten ohne Frage stehen unter „verwaist“, auch Nachprüfungen, mit Serie und Fälligkeit", () => {
    expect(d.verwaist).toEqual([
      { id: "wegP", frage: null, streak: 2, faelligAb: JETZT - 20, faellig: true },
      { id: "wegQ", frage: null, streak: 2, faelligAb: JETZT, faellig: true },
      { id: "weg", frage: null, streak: 2, faelligAb: JETZT + 5, faellig: false },
      { id: "dP", frage: null, streak: 2, faelligAb: JETZT + 9, faellig: false },
    ]);
  });
  it("eine Nachprüfung mit Frage ist nicht verwaist; genau jetzt fällig zählt als fällig", () => {
    const n = (due: number) => deckStand(stand({ uebenAP: "ap1", fehlerDeck: { a: e(due, { art: "pruefung" }) } }), (id) => bestand.get(id), JETZT);
    expect(n(0).verwaist).toEqual([]);
    expect([n(-1), n(0), n(1)].map((x) => x.nachpruefung)).toEqual([{ faellig: 1, spaeter: 0 }, { faellig: 1, spaeter: 0 }, { faellig: 0, spaeter: 1 }]);
  });
});

describe("Woher eine Deck-Ziehung kommt", () => {
  const ohne = () => undefined;
  const pruef = (e: object | undefined) => herkunftHinweis(stand({ fehlerDeck: (e ? { a: e } : {}) as Lernstand["fehlerDeck"] }), "pruefung", "a", undefined, ohne, JETZT);
  it("Nachprüfung: 21 Tage hinter dem Treffer ist „richtig“, 7 Tage „früh“, die Mitte (14) schon „richtig“", () => {
    const n = (tage: number) => pruef({ streak: 0, due: JETZT, seit: JETZT - tage * TAG_MS, art: "pruefung" });
    expect(n(21)).toEqual({ art: "pruefung", anlass: "richtig", seit: JETZT - 21 * TAG_MS, jetzt: JETZT });
    expect(n(7)).toEqual({ art: "pruefung", anlass: "frueh", seit: JETZT - 7 * TAG_MS, jetzt: JETZT });
    expect(n(14)).toMatchObject({ anlass: "richtig" });
  });
  it("ohne brauchbares Datum bleibt die Zeit weg, ohne Eintrag der ganze Hinweis", () => {
    for (const seit of [undefined, Number.NaN, "gestern"]) expect(pruef({ streak: 0, due: JETZT, seit, art: "pruefung" })).toEqual({ art: "pruefung", anlass: "richtig", jetzt: JETZT });
    expect(pruef(undefined)).toBeUndefined();
  });
  it("Karte ohne Punkt zählt Treffer in Folge, auch wenn die Frage fehlt", () => {
    const h = herkunftHinweis(stand({ fehlerDeck: { a: { streak: 2, due: 0 } } }), "fehlerdeck", "g", "a", ohne, JETZT);
    expect(h).toEqual({ art: "fehler", stand: 2, ziel: 3, zaehlt: "treffer" });
    expect(herkunftHinweis(leererStand(), "neu", "a", undefined, ohne, JETZT)).toBeUndefined();
  });
  it.each([[-1, "heute"], [0, "heute"], [1, "gestern"], [2, "vor 2 Tagen"], [13, "vor 13 Tagen"], [14, "vor 2 Wochen"], [27, "vor 3 Wochen"]])("%i Tage: %s", (tage, text) => {
    expect(vorWann(JETZT - tage * TAG_MS, JETZT)).toBe(text);
  });
});

describe("Startseite und Kennzahlen", () => {
  const n = (mehr: Partial<AlsNaechstes>): AlsNaechstes => ({ faellig: null, gebiet: null, heute: 0, tagesziel: 0, tage: null, ...mehr });
  it("Fehlendes steht nicht da, Mehrzahl stimmt", () => {
    expect(naechstesTeile(n({}))).toEqual([]);
    expect(naechstesTeile(n({ faellig: 0, tage: -1 }))).toEqual([]);
    expect(naechstesTeile(n({ faellig: 2, tagesziel: 1, tage: 2 }))).toEqual(["2 Karten fällig", "heute 0 von 1", "2 Tage bis AP1"]);
    expect(naechstesTeile(n({ gebiet: { code: "A1", name: "N", art: "schwach", quote: null } }))).toEqual(["schwächstes Gebiet: A1 N"]);
    expect(naechstesTeile(n({ gebiet: { code: "A1", name: "N", art: "ungeuebt", quote: null } }))).toEqual(["noch ungeübt: A1 N"]);
  });
  it("Einzahl und Prüfungstag", () => {
    expect(naechstesTeile(n({ faellig: 1, tage: 1 }))).toEqual(["1 Karte fällig", "1 Tag bis AP1"]);
    expect(naechstesTeile(n({ tage: 0 }))).toEqual(["AP1 ist heute"]);
  });
  it("ein leerer Bestand gilt wie keiner", () => expect(alsNaechstes(leererStand(), [], JETZT)).toMatchObject({ faellig: null, gebiet: null }));
  it("fällige Karten kommen aus dem Bestand; geübtes Gebiet heißt „schwach“ und trägt genau seine Quote", () => {
    const f = { ...FRAGEN[0]!, id: "X-1", modul: "M05", thema: "Testprotokoll", gebiet: "A3", wichtigkeit: { ap1: 2, ap2: 0, grund: "x" } } as Frage;
    const r = alsNaechstes(stand({
      uebenAP: "ap1", statistik: { "T:M05:Testprotokoll": { richtig: 3, gesamt: 10 } },
      fehlerDeck: { "X-1": { streak: 0, due: JETZT - 1 }, FEHLT: { streak: 0, due: JETZT - 1 } },
    }), [f], JETZT);
    expect(r).toMatchObject({ faellig: 1, gebiet: { code: "A3", art: "schwach", quote: 30 } });
  });
  it("Tage bis zum Datum: ab Mitternacht gezählt, leer oder kaputt keine Zahl", () => {
    expect(tageBis("2027-02-02", JETZT)).toBe(1);
    expect(Object.is(tageBis("2027-02-01", JETZT), 0)).toBe(true);
    expect(tageBis("2027-01-31", JETZT)).toBe(-1);
    for (const leer of [undefined, "", "   ", "bald"]) expect(tageBis(leer, JETZT)).toBeNull();
  });
  it("Bereitschaft: Gebiete in fester Folge, gleich in welcher Reihenfolge geübt wurde", () => {
    const t = (m: string, th: string) => ({ [`T:${m}:${th}`]: { richtig: 5, gesamt: 10 } });
    const b = bereitschaft(stand({ statistik: { ...t("M08", "Kündigung"), ...t("M07", "Vertragsarten"), ...t("M06", "Schutzziele (CIA)"), ...t("M01", "SMART-Ziele") } }));
    expect(b.gebiete.map((g) => g.code)).toEqual(["A1", "A3", "A5", "B3"]);
    expect(b.gesamt.code).toBe("gesamt");
  });
  it("Bereitschaft: ein wichtiges Thema wiegt mehr als ein seltenes", () => {
    const score = (th: string) => bereitschaft(stand({ statistik: { [`T:M07:${th}`]: { richtig: 10, gesamt: 10 } } })).gebiete[0]!.score!;
    expect(score("Abnahme & Übergabe")).toBeGreaterThan(score("Change Management"));   // Relevanz 3 gegen 2, beide A4
  });
});

describe("Auswahl außerhalb des Prüfungsteils", () => {
  const frage = (gebiet: string, ap1: number, ap2: number) => ({ ...FRAGEN[0]!, gebiet, wichtigkeit: { ap1, ap2, grund: "x" } }) as Frage;
  const b3 = stand({ uebenAP: "ap1", gebiete: ["B3"] });
  it("nennt den Teil, in dem die Fragen stehen", () => {
    expect(leerWegenTeil(b3, [frage("B3", 0, 2), frage("A1", 2, 0)])).toBe("ap2");
    expect(leerWegenTeil(stand({ uebenAP: "ap2", gebiete: ["A1"] }), [frage("A1", 2, 0)])).toBe("ap1");
  });
  it("schweigt, wenn es dort auch nichts gibt, etwas da ist oder kein Teil gewählt ist", () => {
    expect(leerWegenTeil(b3, [frage("A1", 2, 2)])).toBeNull();
    expect(leerWegenTeil(b3, [frage("B3", 0, 2), frage("B3", 1, 2)])).toBeNull();
    expect(leerWegenTeil(stand({ uebenAP: "beide", gebiete: ["B3"] }), [frage("B3", 0, 2)])).toBeNull();
  });
  it("der Bestand zählt das Gebiet, das an der Frage steht", () => {
    const f = { ...FRAGEN.find((x) => x.wichtigkeit?.ap1)!, gebiet: "A4" } as Frage;
    expect(uebenBestand(stand({ uebenAP: "ap1" }), [f]).gebiete).toEqual({ A4: 1 });
  });
});

describe("Rechenaufgaben: Formel und Schreibweise", () => {
  it("Minus vor Klammer und Zahl", () => {
    expect(evalFormel("-(2 + 3) * 2")).toBe(-10);
    expect(evalFormel("4 - -1")).toBe(5);
  });
  it("Fremdes Zeichen wird mit dem Ausdruck gemeldet, auch am Ende", () => {
    expect(() => evalFormel("1 + 2 €")).toThrow("Formel: unerlaubtes Zeichen in '1 + 2 €'");
    expect(() => evalFormel("1 € + 2")).toThrow("Formel: unerlaubtes Zeichen in '1 € + 2'");
    expect(() => evalFormel("a * a", { a: 1e200 })).toThrow("Formel: kein endliches Ergebnis in 'a * a'");
  });
  it("Tausenderpunkte ab vier Stellen, Vorzeichen und Nachkommastellen bleiben", () => {
    expect(["999", "1000", "-1234567,891", "-100"].map(tausender)).toEqual(["999", "1.000", "-1.234.567,891", "-100"]);
    expect([formatZahl(12), formatZahl(1234.5), formatZahl(2, 2)]).toEqual(["12", "1.234,5", "2,00"]);
  });
  it("Platzhalter: Ausdruck, feste Stellen, Unbekanntes bleibt stehen", () => {
    expect(fuelleText("{ a / 100 | 2} € für {a} Stück, {b}", { a: 1250 })).toBe("12,50 € für 1.250 Stück, {b}");
    expect(fuelleText(undefined)).toBe("");
  });
  it("Schrittweite unter null oder vertauschte Grenzen ergeben keine Zahl; kein Schritt heißt eins", () => {
    expect(zieheWert({ min: 1, max: 5, schritt: -1 })).toBeNaN();
    expect(zieheWert({ min: 5, max: 1, schritt: 1 })).toBeNaN();
    expect(zieheWert({ min: 1, max: 5 } as Parameters<typeof zieheWert>[0], () => 0.99)).toBe(5);
  });
});

describe("Getippte Zahlen und Wörter", () => {
  it("genau ein Tippfehler: vertauschte Länge, Anfang, Mitte, Ende", () => {
    for (const [a, b] of [["server", "servr"], ["server", "erver"], ["server", "serve"], ["servr", "server"], ["server", "servus"]] as const)
      expect(distanzEins(a, b), `${a}/${b}`).toBe(b !== "servus");
    expect(distanzEins("server", "server")).toBe(false);
    expect(distanzEins("server", "sarvar")).toBe(false);
    expect(distanzEins("server", "sreve")).toBe(false);
    expect(gradeLueckeTolerant(["Datensicherung"], "Datensicherng")).toBe(true);
    expect(gradeLueckeTolerant(["Datensicherung"], "Datensichrng")).toBe(false);
  });
  it("Zahl mit Einheit: Leerraum, Schlusszeichen, Vorzeichen, unbekannte Einheit", () => {
    expect(zahlMitEinheit(" 1.500 \u00a0 GB. ")).toEqual({ wert: 1500, einheit: "gb" });
    expect(zahlMitEinheit("-2,5 %")).toEqual({ wert: -2.5, einheit: "%" });
    expect(zahlMitEinheit("5 Äpfel")).toBeNull();
    expect(zahlMitEinheit("192.168.1.10")).toBeNull();
    expect([undefined, null, ""].map((x) => zahlMitEinheit(x))).toEqual([null, null, null]);
  });
  it("„1.019.60“ ist 1.019,60, „577.5“ ist 577,5, „1,024“ ist nicht 1.024", () => {
    expect(gradeLuecke(["1.019,60"], "1.019.60")).toBe(true);
    expect(gradeLuecke(["577,5"], "577.5")).toBe(true);
    expect(gradeLuecke(["1.024"], "1,024")).toBe(false);
    expect(gradeLuecke(["-1.500"], "-1500")).toBe(true);
    expect(gradeLuecke(["1500"], "-1.500")).toBe(false);
  });
  it("Zuordnung: eine offene Zeile ist nie richtig", () => {
    const frage = { paare: [["a", "1"], ["b", "2"]] } as unknown as Parameters<typeof gradeZuordnung>[0];
    expect(gradeZuordnung(frage, { 0: 0, 1: 1 })).toBe(true);
    for (const leer of [{ 0: 0 }, { 0: 0, 1: null }, { 0: 0, 1: "" }, { 0: 0, 1: 7 }]) expect(gradeZuordnung(frage, leer)).toBe(false);
  });
  it("Zahl aus Text: Euro, Tausender, führende Null, nichts", () => {
    expect(["12 Euro", "12 Eur", "$ 5", "1.234.567", "0.500", "-3.000", " 7 "].map(zahlAusText)).toEqual([12, 12, 5, 1234567, 0.5, -3000, 7]);
    expect(zahlAusText("")).toBeNaN();
    expect(zahlAusText(undefined)).toBeNaN();
  });
  it("Toleranz: halbe letzte Stelle bei einer Dezimale, sonst ein Cent", () => {
    expect([0, 1, 2, 3, -1, undefined].map(toleranzFuer)).toEqual([0.01, 0.05, 0.01, 0.01, 0.01, 0.01]);
  });
  it("„25 %“ zählt nur bei einem Anteil unter eins als 0,25", () => {
    expect([zahlFuerSoll(" 25 % ", 0.25), zahlFuerSoll("25 %", 1), zahlFuerSoll("-5 %", -0.05)]).toEqual([0.25, 25, -0.05]);
  });
});

describe("Tooltip darf die Lösung nicht nennen", () => {
  const bau = (f: object) => ({ id: "X", modul: "M01", typ: "mc", frage: "Wer erstellt es?", ...f }) as unknown as Frage;
  const mc = bau({ optionen: ["Der Auftraggeber", "Der Lieferant", "Der Notar"], loesungIndex: 0 });
  it("auch gebeugt; ein Wort aus Frage oder falscher Antwort verrät nichts", () => {
    expect(verraetLoesung(mc, "Forderungen des Auftraggebers")).toBe(true);
    expect(verraetLoesung(mc, "geht an Lieferanten")).toBe(false);
    expect(verraetLoesung({ ...mc, frage: "Was will der Auftraggeber?" } as Frage, "Forderungen des Auftraggebers")).toBe(false);
  });
  it("mehrere richtige, Lücken zum Tippen und Lücken mit Auswahl", () => {
    expect(verraetLoesung(bau({ optionen: ["Router", "Switch", "Drucker"], loesungIndizes: [0, 1] }), "Ein Switch verbindet")).toBe(true);
    expect(verraetLoesung(bau({ luecken: [["Prozessor", 7]] }), "ein Prozessor rechnet")).toBe(true);
    expect(verraetLoesung(bau({ luecken: [{ optionen: ["ROM", "RAM"], loesung: 1 }] }), "flüchtiger Speicher (RAM)")).toBe(true);
    expect(verraetLoesung(bau({ luecken: [{ optionen: ["ROM", "RAM"], loesung: 1 }] }), "Programm mit ROM")).toBe(false);
  });
  it("ohne Antwortliste verrät nichts", () => expect(verraetLoesung(bau({}), "irgendein Text")).toBe(false));
});

describe("Vergleichsform der Suche", () => {
  it("je Zeichen der Form die Stelle im Original", () => {
    const karte: number[] = [];
    expect(falte("Öl-Maß", "", karte)).toBe(" oelmass ");
    expect(karte).toEqual([0, 0, 0, 1, 3, 4, 5, 5, 6]);
  });
  it("Leerzeichen fallen zusammen, C# und C++ bleiben unterscheidbar, + nach Leerzeichen nicht", () => {
    expect(falte("  a -  b ", " ")).toBe(" a b ");
    expect(falte("C# C++ a + b", "")).toBe(" csharp cplusplus a b ");
    expect(falte("", "")).toBe(" ");
  });
  it("Suchfeld: wörtlich, ohne Bindestrich, mit Leerzeichen statt Bindestrich; nur Zeichen findet nur sich selbst", () => {
    expect([kommtVor("W-LAN", "wlan"), kommtVor("IT-Sicherheit", "it sicherheit"), kommtVor("Größe", " GROESSE "), kommtVor("abc", "?"), kommtVor("Was?", "?")]).toEqual([true, true, true, false, true]);
  });
});
