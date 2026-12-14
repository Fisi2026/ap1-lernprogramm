/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `bewertung.ts`, ZEILEN 1–300
   Grundlage: Mutationslauf auf main (184e9c1, 89,64 % bei Schwelle 91). Gehalten wird, was der Lerner
   erlebt: welche Schreibweise als richtig zaehlt und welche nicht (Regeln = Kommentare in bewertung.ts).
   Bewusst nicht abgedeckt (aequivalent): Laufindex- und Abbruchgrenzen in `distanzEins`, das `a === b`
   dort, `j != null` in der Zuordnung, die Vorgabewerte in `trennerKonflikt`, `^` vor `.*?`.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import {
  normAntwort, lueckenSchluessel, gradeLuecke, gradeLueckeTolerant, gradeLueckentext, gradeMehrfach,
  gradeDropdownText, gradeRechenassistent, normVorzeichen, zahlMitEinheit, distanzEins,
} from "./bewertung";

describe("normAntwort und lueckenSchluessel", () => {
  it.each([
    ["35.0", "35"],      /* eine Dezimalnull faellt weg, auch bei mehrstelliger Zahl */
    ["35,00", "35"],
    ["a35.0", "a35.0"],  /* Text mit Zahl (Version, Bezeichnung) bleibt unveraendert */
    ["2.35.0", "2.35.0"],
  ])("normAntwort(%j) ist %j", (ein, soll) => {
    expect(normAntwort(ein)).toBe(soll);
  });
  it("auch ein doppelter Bindestrich zwischen Buchstaben zaehlt nicht", () => {
    expect(lueckenSchluessel("E--Mail")).toBe("email");
  });
  it("Leerzeichen nach dem Komma ist kein Zahlenkonflikt", () => {
    expect(gradeLuecke(["1,5"], "1, 5")).toBe(true);
  });
});

describe("normVorzeichen", () => {
  it.each([
    ["  -5  ", "-5"],
    ["−  5", "-5"],        /* Unicode-Minus und mehrere Leerzeichen nach dem Vorzeichen */
    ["+5", "5"],
    ["10–20", "10–20"],    /* ein Strich MITTEN im Text ist kein Vorzeichen */
    ["10 - 5", "10 - 5"],
    ["1+1", "1+1"],
    ["+a", "+a"],
  ])("%j wird %j", (ein, soll) => {
    expect(normVorzeichen(ein)).toBe(soll);
  });
});

describe("zahlMitEinheit: was eine saubere Zahl ist", () => {
  it.each([
    ["240€", 240, "eur"],
    ["5  W", 5, "w"],
    ["240 €.", 240, "eur"],
    ["5 .", 5, ""],
    ["1.192.168.100.128", 1192168100128, ""],      /* fuenf Gruppen sind keine IPv4-Adresse */
    ["192.168.100.128.000", 192168100128000, ""],
    ["1.200.300.400", 1200300400, ""],             /* Gruppe ueber 255 */
    ["300.168.100.128", 300168100128, ""],         /* erste Gruppe ueber 255 */
    ["1.000.000.200", 1000000200, ""],             /* nur EINE Gruppe saehe nach Adresse aus */
  ])("%j ist eine Zahl", (ein, wert, einheit) => {
    expect(zahlMitEinheit(ein)).toEqual({ wert, einheit });
  });
  it.each(["6 GB RAM", "5 W x", "1 5"])("%j ist keine einzelne Zahl", (ein) => {
    expect(zahlMitEinheit(ein)).toBeNull();
  });
  /* Nutzer-Entscheid 11.12.2026: in der EINGABE darf der Punkt das Dezimaltrennzeichen sein. */
  it.each([
    ["577.55", 577.55],
    ["-5.5", -5.5],
    ["1024.500", 1024.5],  /* vier Stellen vorn: keine Tausendergruppe */
    ["1.0245", 1.0245],
  ])("Dezimalpunkt in der Eingabe: %j", (ein, wert) => {
    expect(zahlMitEinheit(ein, true)).toEqual({ wert, einheit: "" });
  });
  it.each(["v5.5", "5.5.5"])("%j bleibt auch in der Eingabe eine Bezeichnung", (ein) => {
    expect(zahlMitEinheit(ein, true)).toBeNull();
  });
});

describe("gefragte Einheit der Loesung, die nicht in der Einheitenliste steht", () => {
  it.each([
    ["7,45 GiB .", "7,45", "7,45 GB"],
    ["7,45 GiB.", "7,45", "7,45 GB"],
    ["7,45  GiB", "7,45", "7,45 GB"],
    ["1.024 KiB.", "1024", "1024 GB"],
    ["800Mbit", "800", "800 MB"],
    ["12 s", "12", "12 W"],
  ])("Loesung %j / %j: %j ist falsch, die Zahl allein richtig", (mitEinheit, zahl, falsch) => {
    expect(gradeLuecke([mitEinheit, zahl], falsch)).toBe(false);
    expect(gradeLuecke([mitEinheit, zahl], zahl)).toBe(true);
  });
  /* Wie im Lueckenschluessel („1 20“ ≠ „120“): Leerraum zwischen Ziffern klebt nichts zusammen – „2 16 GiB“ ist
     keine Menge von 216 GiB und verlangt darum auch keine Einheit. */
  it("zwei Zahlen nebeneinander sind keine Menge mit Einheit", () => {
    expect(gradeLuecke(["2 16 GiB", "32"], "32 GB")).toBe(true);
  });
  it("ein erklaerender Zusatz ist keine Einheit: „2 Platten“ bleibt richtig", () => {
    expect(gradeLuecke(["2 HDDs (Spiegel)", "2"], "2 Platten")).toBe(true);
  });
});

describe("Komma ist kein Tausenderpunkt (Nutzer-Entscheid 11.12.2026)", () => {
  it.each([
    ["1.000.000", "1,000,000"],
    ["1.000,25", "1,000.25"],
  ])("Loesung %j: %j ist falsch", (loesung, ein) => {
    expect(gradeLuecke([loesung], ein)).toBe(false);
  });
  it("ohne Tausendergruppe gilt Komma wie Punkt", () => {
    expect(gradeLuecke(["1234.567"], "1234,567")).toBe(true);
  });
  it("„0“ trifft nicht einen sehr kleinen Wert", () => {
    expect(gradeLuecke(["0,000000001"], "0")).toBe(false);
  });
});

describe("Strich-Zelle und Norm-Jahr", () => {
  it("der Strich zaehlt auch, wenn die Luecke weitere Loesungen hat", () => {
    expect(gradeLuecke(["–", "nichts"], "-")).toBe(true);
  });
  it("die Wort-Loesung „keine“ wird nicht durch einen Strich ersetzt", () => {
    expect(gradeLuecke(["keine"], "-")).toBe(false);
  });
  it("das Jahr faellt nur am Ende weg: ein Vertipper wird nicht zur richtigen Norm", () => {
    expect(gradeLuecke(["ISO 9001"], "ISO 900:20151")).toBe(false);
  });
});

describe("Tippfehler-Toleranz", () => {
  it.each([
    ["Route", "Router", "Loesung kuerzer als die Mindestlaenge"],
    ["Switch2", "Switch", "Loesung mit Ziffer"],
    ["Firewall", "Monitor", "ganz anderes Wort"],
  ])("Loesung %j, Eingabe %j bleibt falsch (%s)", (loesung, ein) => {
    expect(gradeLueckeTolerant([loesung], ein)).toBe(false);
  });
  it("ein fehlender Buchstabe wird verziehen", () => {
    expect(gradeLueckeTolerant(["Firewall"], "Firewal")).toBe(true);
    expect(distanzEins("firewall", "firewal")).toBe(true);
  });
});

describe("kaputte Daten werden benannt", () => {
  it("Luecke ohne Liste", () => {
    expect(() => gradeLueckentext({ luecken: ["x"] }, ["x"])).toThrow(/keine Liste: Luecke/);
  });
  it("Rechenschritt ohne Loesung", () => {
    expect(() => gradeRechenassistent({ schritte: [{}] }, ["1"])).toThrow(/fehlt: Loesung des Rechenschritts/);
  });
  it("Rechenschritt mit Loesung, die keine Liste ist", () => {
    expect(() => gradeRechenassistent({ schritte: [{ loesung: "abc" }] }, ["1"])).toThrow(/keine Liste: Loesung des Rechenschritts/);
  });
});

describe("gradeMehrfach", () => {
  it("die Reihenfolge ist egal, und weder Frage noch Antwort werden umsortiert", () => {
    const frage = { loesungIndizes: [2, 0] };
    const antwort = [2, 0];
    expect(gradeMehrfach(frage, antwort)).toBe(true);
    expect(gradeMehrfach(frage, [0, 2])).toBe(true);
    expect(antwort).toEqual([2, 0]);
    expect(frage.loesungIndizes).toEqual([2, 0]);
  });
});

describe("gradeDropdownText: falsch geformte Antwort", () => {
  const frage = { luecken: [{ optionen: ["A", "B"], loesung: 0 }] };
  it.each([
    ["eine Eingabe zu viel", ["A", "B"]],
    ["Text statt Liste", "A"],
    ["gar nichts", null],
  ])("%s ist falsch", (_name, antwort) => {
    expect(gradeDropdownText(frage, antwort)).toBe(false);
  });
});

describe("gradeRechenassistent", () => {
  const rechne = (schritt: Record<string, unknown>, eingabe: unknown) => gradeRechenassistent({ schritte: [schritt] }, [eingabe]);
  it("ein Wert als Text ist kein berechneter Schritt – es zaehlen die Schreibweisen", () => {
    expect(rechne({ wert: "5", loesung: ["fuenf"] }, "fuenf")).toBe(true);
  });
  it("eine Zahl als Eingabe wird angenommen, auch bei Prozent", () => {
    expect(rechne({ wert: 5 }, 5)).toBe(true);
    expect(rechne({ wert: 5, einheit: "%" }, 5)).toBe(true);
  });
  it.each([
    [0.05, "0,05%"],
    [0.05, "0,05 %"],
    [1500, "1.500%"],
    [1500, "1.500 %"],
  ])("Prozentschritt %d: %j ist richtig", (wert, ein) => {
    expect(rechne({ wert, einheit: "%" }, ein)).toBe(true);
  });
  it("das Prozentzeichen gehoert HINTER die Zahl", () => {
    expect(rechne({ wert: 1500, einheit: "%" }, "%1.500")).toBe(false);
  });
  it("Text statt Zahl ist falsch", () => {
    expect(rechne({ wert: 5 }, "abc")).toBe(false);
  });
  it("genau 1 Cent daneben gilt noch (Nutzer-Entscheid G2.6)", () => {
    expect(rechne({ wert: 1, dezimalen: 2 }, "1,01")).toBe(true);
    expect(rechne({ wert: 1, dezimalen: 2 }, "1,02")).toBe(false);
  });
});
