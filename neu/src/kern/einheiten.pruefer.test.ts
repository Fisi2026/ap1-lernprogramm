/* 28.12.2026: Funde der Gegenpruefung zu „GByte“, „Arbeitstage“ und `grep` (BUILD_LOG 449). */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { gradeLuecke, gradeLueckentext, gradeRechenassistent, kalkulationsZelle, konsoleZeilen, traceZelle, type BewertbareFrage } from "./bewertung.ts";
import { tabellenTreffer, zellenZahl } from "./folgewerte.ts";
import { RECHENWEG } from "./neutypen/rechenweg.ts";
import type { NeuFrage } from "./neutypen/vertrag.ts";

const frage = (id: string): BewertbareFrage => FRAGEN.find((x) => x.id === id) as unknown as BewertbareFrage;
const schritt = (einheit: string, e: string): boolean =>
  gradeRechenassistent({ schritte: [{ wert: 5, einheit }] } as unknown as BewertbareFrage, [e]);

describe("Einheit der Zeile in der Kalkulation (M03-050)", () => {
  type Zeile = Array<{ v?: string; loesung?: string[] }>;
  const zeilen = (frage("M03-050") as unknown as { zeilen: Zeile[] }).zeilen;
  const r = zeilen.findIndex((z) => z.some((c) => /Tagesmenge in Mbit/.test(c.v ?? "")));
  const c = zeilen[r]!.findIndex((x) => x.loesung !== undefined);
  const wert = zeilen[r]![c]!.loesung![0]!;
  const zelle = (e: string): boolean => kalkulationsZelle(frage("M03-050"), r, c, e);
  it.each(["", " Mbit", " Mb", " Megabit", " Mbits"])("„<Wert>%s“ zählt", (e) => { expect(zelle(wert + e)).toBe(true); });
  it.each([" MByte", " MB", " GiB", " GByte", " Gigabit", " €", " %"])("„<Wert>%s“ in der Mbit-Zeile ist falsch", (e) => { expect(zelle(wert + e)).toBe(false); });
  it("Leerzeichen als Tausendertrenner: mit Mbit richtig, mit MB falsch", () => {
    const luft = wert.replace(/\D/g, "").replace(/\B(?=(\d{3})+$)/g, " ");
    expect(luft).toContain(" ");
    for (const e of ["", " Mbit", " Mb"]) expect(zelle(luft + e), e).toBe(true);
    for (const e of [" MB", " GiB"]) expect(zelle(luft + e), e).toBe(false);
  });
});

describe("Binär- und Dezimaleinheiten in jeder Schreibweise", () => {
  const formen = ["K", "M", "G", "T"].flatMap((p) => {
    const lang = { K: ["Kilo", "Kibi"], M: ["Mega", "Mebi"], G: ["Giga", "Gibi"], T: ["Tera", "Tebi"] }[p]!;
    return [[`${p}B`, `${p}Byte`, `${p}Bytes`, `${lang[0]}byte`, `${lang[0]}bytes`], [`${p}iB`, `${p}iByte`, `${p}iBytes`, `${lang[1]}byte`, `${lang[1]}bytes`]];
  });
  it("trifft nur sich selbst", () => {
    formen.forEach((soll, i) => formen.forEach((ist, j) => soll.forEach((a) => ist.forEach((b) => {
      expect(gradeLuecke([`6 ${a}`], `6 ${b}`), `Lücke ${a}, Eingabe ${b}`).toBe(i === j);
      expect(schritt(a, `5 ${b}`), `Schritt ${a}, Eingabe ${b}`).toBe(i === j);
    }))));
  });
});

it("ausgeschriebene Bit-Einheiten und „=“ davor", () => {
  for (const e of ["5 Mbit", "5 Megabit", "5 Mbits", "= 5 Mb"]) { expect(schritt("Mbit", e), e).toBe(true); expect(schritt("MB", e), e).toBe(false); }
  for (const e of ["5 MB/s", "5 MByte/s", "5 Megabyte/s"]) { expect(schritt("Mbit/s", e), e).toBe(false); expect(schritt("MB/s", e), e).toBe(true); }
  for (const e of ["5 Mbit/s", "5 Mb/s", "5 Megabit/s"]) { expect(schritt("Mbit/s", e), e).toBe(true); expect(schritt("MB/s", e), e).toBe(false); }
  for (const e of ["5 Bit", "5 Bits"]) expect(schritt("Bit", e), e).toBe(true);
  const f = frage("M03-050");
  expect(kalkulationsZelle(f, 1, 1, "= 480.000 Mbit")).toBe(true);
  expect(kalkulationsZelle(f, 1, 1, "= 480.000 MB")).toBe(false);
  expect(kalkulationsZelle(f, 1, 1, "+480.000 Mbit")).toBe(true);
  expect(kalkulationsZelle(f, 1, 1, "+480.000 MB")).toBe(false);
});

it.each(["pro Sekunde", "je Sekunde", "pro s", "/ s", "/Sek."])("Datenrate ausgeschrieben: „%s“", (rate) => {
  for (const e of ["MB", "MByte", "Megabyte", "GB", "Gbit"]) expect(schritt("Mbit/s", `5 ${e} ${rate}`), e).toBe(false);
  for (const e of ["Mbit", "Mb", "Megabit"]) expect(schritt("Mbit/s", `5 ${e} ${rate}`), e).toBe(true);
  expect(schritt("MB/s", `5 MB ${rate}`)).toBe(true);
});
it("„Mbps“ ist Mbit/s, „MBps“ nicht", () => {
  for (const e of ["5 Mbps", "5 mbps", "5mbps", "5 MBPS"]) expect(schritt("Mbit/s", e), e).toBe(true);
  expect(schritt("Mbit/s", "5 gbps")).toBe(false);
  expect(schritt("MB/s", "5 MBps")).toBe(true);
  expect(schritt("Mbit/s", "5 MBps")).toBe(false);
});

it("M07-922: „Abweichung (Ist − Soll, EUR)“ verlangt Euro", () => {
  const f = frage("M07-922"), zeilen = (f as unknown as { zeilen: Array<Array<{ v?: string; loesung?: string[] }>> }).zeilen;
  const r = zeilen.findIndex((z) => /Ist − Soll, EUR/.test(z[0]?.v ?? "")), c = zeilen[r]!.findIndex((x) => x.loesung !== undefined), wert = zeilen[r]![c]!.loesung![0]!;
  for (const e of ["", " €", " EUR", " Euro"]) expect(kalkulationsZelle(f, r, c, wert + e), e).toBe(true);
  for (const e of [" %", " GB"]) expect(kalkulationsZelle(f, r, c, wert + e), e).toBe(false);
});

describe("Arten von Tagen", () => {
  it("M06-989: „28 Tage = 20 Arbeitstage“ ist eine Umrechnung, kein Rechenfehler", () => {
    const f = frage("M06-989") as unknown as NeuFrage, muster = RECHENWEG.loesung(f) as { zeilen: string[]; ergebnis: string };
    const zeilen = muster.zeilen.map((z) => (/Anzahl/.test(z) ? "28 Tage = 20 Arbeitstage" : z));
    expect(zeilen).not.toEqual(muster.zeilen);
    const u = RECHENWEG.bewerte(f, { ...muster, zeilen });
    expect(u.filter((x) => !x.vorschlag)).toEqual([]);
  });
  it("Rechenschritt in Tagen: Arbeitstage zählen, Werk- und Kalendertage nicht", () => {
    for (const e of ["5", "5 Tage", "5 Arbeitstage"]) expect(schritt("Tage", e), e).toBe(true);
    for (const e of ["5 Werktage", "5 Kalendertage", "5 Stunden"]) expect(schritt("Tage", e), e).toBe(false);
  });
});

describe("Funde der Runden P15 und P16", () => {
  type Zeile = Array<{ v?: string; loesung?: string[] }>;
  it.each([["M07-921", "110"], ["M07-922", "105"], ["M07-941", "7,5"]])("%s: „%s Prozent“ zählt wie mit Prozentzeichen", (id, wert) => {
    const f = frage(id), zeilen = (f as unknown as { zeilen: Zeile[] }).zeilen, r = zeilen.length - 1;
    for (const e of ["", " %", "%", " Prozent", " prozent"]) expect(kalkulationsZelle(f, r, 1, wert + e), e).toBe(true);
    for (const e of [" €", " GB", " Promille"]) expect(kalkulationsZelle(f, r, 1, wert + e), e).toBe(false);
    expect(kalkulationsZelle(f, r - 1, 1, `${zeilen[r - 1]![1]!.loesung![0]!} Prozent`)).toBe(false);
  });
  it("„5 Prozent“ im Rechenschritt: nur bei der Einheit %", () => {
    expect(schritt("%", "5 Prozent")).toBe(true);
    for (const e of ["EUR", "GB", "Stück"]) expect(schritt(e, "5 Prozent"), e).toBe(schritt(e, "5 %"));
  });
  it("„Tag 5“ ist ein Zeitpunkt, keine Dauer", () => {
    for (const e of ["Tag 5", "tag 5", "Tag 5.", "Arbeitstag 5", "am Tag 5", "= am Tag 5", "am 5. Tag", "am 5. Arbeitstag", "5. Tag", "5"]) expect(schritt("Tag", e), e).toBe(true);
    for (const e of ["Tag 6", "Tag 5,5", "Tag 5 nicht", "Werktag 5", "am Werktag 5", "am Tag 6", "am 6. Tag", "Tag 5 6", "Montag 5"]) expect(schritt("Tag", e), e).toBe(false);
    for (const einheit of ["Tage", "Stunden", ""]) expect(schritt(einheit, "Tag 5"), einheit).toBe(false);
  });
  it("M01-487: Arbeitstage zählen, andere Tage nicht", () => {
    const l = (frage("M01-487") as unknown as { luecken: string[][] }).luecken;
    for (const e of ["5", "5 Tage", "5 Arbeitstage", "5 Arbeitstagen"]) expect(gradeLuecke(l[0]!, e), e).toBe(true);
    for (const e of ["22", "Tag 22", "Arbeitstag 22", "22. Arbeitstag"]) expect(gradeLuecke(l[1]!, e), e).toBe(true);
    for (const e of ["5 Werktage", "6 Arbeitstage"]) expect(gradeLuecke(l[0]!, e), e).toBe(false);
  });
});

describe("Altlücken aus der Runde vom 28.12., abends", () => {
  type Zeile = Array<{ v?: string; loesung?: string[] }>;
  const zelle = (id: string, zeile: RegExp, kopf: string, e: string): boolean => {
    const f = frage(id) as unknown as { zeilen: Zeile[]; kopf: string[] };
    const r = f.zeilen.findIndex((z) => zeile.test(z[0]?.v ?? "")), c = f.kopf.indexOf(kopf);
    expect(f.zeilen[r]?.[c]?.loesung, `${id} ${kopf}: vorgegebene Zelle, der Test prüfte nichts`).toBeDefined();
    return kalkulationsZelle(f as unknown as BewertbareFrage, r, c, e);
  };
  const ergebnis = (id: string, e: string): boolean => {
    const f = frage(id) as unknown as NeuFrage, muster = RECHENWEG.loesung(f) as { zeilen: string[]; ergebnis: string };
    return RECHENWEG.bewerte(f, { ...muster, ergebnis: e }).every((x) => x.vorschlag);
  };
  it.each([["M03-919", ["200 Mbps", "200 mbps", "200 Mbit pro Sekunde", "200 Megabit/s", "200 Megabit pro Sekunde"], ["200 MBps", "200 MB pro Sekunde", "200 Gbps", "200 Mbit pro Minute"]],
    ["M03-129", ["5,6 Gbps", "5,6 Gbit pro Sekunde"], ["5,6 GBps", "5,6 Mbps"]],
    ["M03-923", ["2 Ampere", "2 ampere"], ["2 Watt", "2 Volt", "2 mA"]]] as Array<[string, string[], string[]]>)("%s: ausgeschriebene Einheit im Ergebnisfeld", (id, gut, falsch) => {
    for (const e of gut) expect(ergebnis(id, e), e).toBe(true);
    for (const e of falsch) expect(ergebnis(id, e), e).toBe(false);
  });
  it("„=“ vor der Zahl, auch wenn die Lösung eine Einheit nennt", () => {
    for (const e of ["= 110", "=110", "= 110 %", "= 110 Prozent"]) expect(zelle("M07-921", /Kostenerreichungsgrad/, "Wert", e), e).toBe(true);
    for (const e of ["= 111", "== 110", "= 110 €"]) expect(zelle("M07-921", /Kostenerreichungsgrad/, "Wert", e), e).toBe(false);
    expect(zelle("M03-942", /^Energieverbrauch pro Tag/, "Wert", "= 9,6")).toBe(true);
    for (const e of ["= 3 GB", "= 3 %", "= 3 W"]) expect(zelle("M01-503", /^B$/, "FAZ", e), e).toBe(false);
  });
  it.each([["M03-942", /^Stromkosten pro Monat/, "86,40"], ["M03-943", /^Stromkosten/, "140,80"], ["M03-944", /^Stromkosten/, "31,20"], ["M07-941", /^Abweichung \(/, "1.500"]] as Array<[string, RegExp, string]>)("%s: „= Betrag Euro“ zählt", (id, zeile, wert) => {
    for (const e of ["", " €", " EUR", " Euro", " euro"]) for (const vor of ["", "= "]) expect(zelle(id, zeile, "Wert", vor + wert + e), vor + e).toBe(true);
    for (const e of [" GB", " %"]) expect(zelle(id, zeile, "Wert", `= ${wert}${e}`), e).toBe(false);
  });
  it("„= 3 Euro“ bleibt im Netzplan falsch", () => { expect(zelle("M01-503", /^B$/, "FAZ", "= 3 Euro")).toBe(false); });
  it("M01-503: „Tag 3“ ist ein Zeitpunkt, kein Puffer", () => {
    for (const e of ["Tag 3", "tag 3", "Arbeitstag 3", "am Tag 3", "am 3. Tag", "3. Tag", "3 Tage", "= 3"]) expect(zelle("M01-503", /^B$/, "FAZ", e), e).toBe(true);
    for (const e of ["Tag 4", "Werktag 3", "3 Stunden", "Tag"]) expect(zelle("M01-503", /^B$/, "FAZ", e), e).toBe(false);
    expect(zelle("M01-503", /^B$/, "GP", "Tag 2")).toBe(false);
    expect(zelle("M01-503", /^B$/, "GP", "2 Tage")).toBe(true);
  });
  it.each(["", "Tag ", "Arbeitstag ", "am Tag "])("M01-503: Folgefehler zählt auch mit „%s“ vor der Zahl", (vor) => {
    const f = frage("M01-503") as unknown as { zeilen: Zeile[]; kopf: string[] }, b = f.zeilen.findIndex((z) => z[0]?.v === "B");
    const faz = f.kopf.indexOf("FAZ"), fez = f.kopf.indexOf("FEZ");
    const t = tabellenTreffer(f as unknown as BewertbareFrage, (r, c) => (r === b && c === faz ? `${vor}4` : r === b && c === fez ? `${vor}8` : ""));
    expect([...t.folge]).toEqual([`${b},${fez}`]);
    expect(t.richtig).toBe(1);
  });
  it("`zellenZahl` liest nur Tage vor der Zahl", () => {
    for (const e of ["Tag 4", "tag 4", "= Tag 4", "am Tag 4", "= am Tag 4", "am 4. Tag", "4. Tag", "4"]) expect(zellenZahl(e), e).toBe(4);
    for (const e of ["Werktag 4", "am Werktag 4", "am Montag 4", "Montag 4", "Tag", "Woche 4"]) expect(zellenZahl(e), e).toBeNaN();
  });
  it("ausgeschriebene Energie in der Tabelle, Punkte in M02-924", () => {
    for (const e of ["9,6 Kilowattstunden", "9,6 kWh", "9,6"]) expect(zelle("M03-942", /^Energieverbrauch pro Tag/, "Wert", e), e).toBe(true);
    for (const e of ["9,6 Wattstunden", "9,6 Kilowatt", "9,6 Wh"]) expect(zelle("M03-942", /^Energieverbrauch pro Tag/, "Wert", e), e).toBe(false);
    const f = frage("M02-924") as unknown as { zeilen: Zeile[] }, wert = f.zeilen[0]!.find((x) => x.loesung)!.loesung![0]!;
    expect(zelle("M02-924", /Bedienbarkeit/, "gewichteter Wert", `${wert} Punkte`)).toBe(true);
  });
  it("M02-943: „12 Punkte“ zählt in der Punktespalte, nicht als Gewicht", () => {
    for (const e of ["12 Punkte", "12 Pkt.", "12"]) expect(zelle("M02-943", /Leistung/, "Gewichtete Punkte", e), e).toBe(true);
    for (const e of ["13 Punkte", "12 €"]) expect(zelle("M02-943", /Leistung/, "Gewichtete Punkte", e), e).toBe(e === "12 €");
    expect(zelle("M02-943", /Summe/, "Gewicht", "10 Punkte")).toBe(false);
  });
});

describe("Schreibtischtest: Einheit und Tage aus dem Spaltenkopf", () => {
  const zelle = (id: string, r: number, c: number, e: string): boolean => traceZelle(frage(id), r, c, e);
  it.each([["M03-315", 0, 1, ["35.000", "35000", "35.000 EUR", "35.000 €", "= 35.000 Euro"], ["35.000 GB", "35.000 %", "35.000 Prozent", "35.001", "20.000"]],
    ["M01-514", 0, 2, ["5", "5 Wochen", "5 Woche", "= 5"], ["5 Tage", "5 GB", "5 %", "4 Wochen"]],
    ["M01-514", 0, 1, ["–", "-", "keine"], ["", "A"]],
    ["M01-050", 1, 1, ["3", "Tag 3", "3 Tage", "3 Arbeitstage", "am Tag 3"], ["Tag 4", "3 Werktage", "3 Stunden", "Woche 3"]],
    ["M03-315", 0, 0, ["Stufe 1", "stufe 1"], ["Stufe 2", "1"]]] as Array<[string, number, number, string[], string[]]>)("%s, Zelle %i,%i", (id, r, c, gut, falsch) => {
    for (const e of gut) expect(zelle(id, r, c, e), e).toBe(true);
    for (const e of falsch) expect(zelle(id, r, c, e), e).toBe(false);
  });
  it("Folgefehler zählt auch mit Einheit (M01-050, M03-315)", () => {
    const folge = (id: string, ein: Record<string, string>): string[] => [...tabellenTreffer(frage(id), (r, c) => ein[`${String(r)},${String(c)}`] ?? "").folge];
    expect(folge("M01-050", { "1,1": "Tag 4", "1,2": "Tag 8" })).toEqual(["1,2"]);
    expect(folge("M03-315", { "0,1": "36.000 €", "0,3": "16.000 €" })).toEqual([]);
    expect(folge("M03-315", { "0,1": "36.000 €", "0,2": "20.000 €", "0,3": "16.000 €" })).toEqual(["0,3"]);
  });
});

describe("M04-985: richtige Suchbefehle", () => {
  const LOG = "/var/log/syslog";
  it.each([`GREP -I ERROR ${LOG.toUpperCase()}`, `grep -in error ${LOG}`, `grep --ignore-case error ${LOG}`, `grep -e ERROR ${LOG}`, `cat ${LOG} | grep -i error`, `cat ${LOG} | grep -in error`, `cat ${LOG} | grep -n -i ERROR`, `grep -rin error ${LOG}`, `grep -n -r -i error ${LOG}`])("%s", (e) => {
    expect(konsoleZeilen(frage("M04-985"), ["", "", e])[2]).toBe(true);
  });
  it("`grep -e error` ohne -i bleibt falsch", () => { expect(konsoleZeilen(frage("M04-985"), ["", "", `grep -e error ${LOG}`])[2]).toBe(false); });
});

describe("Rechenweg: die Einheit des Feldes steht vor dem Gleichheitszeichen", () => {
  const ergebnis = (id: string, e: string): boolean | undefined => {
    const f = frage(id) as unknown as NeuFrage & { ergebnis: { id: string } }, muster = RECHENWEG.loesung(f) as { zeilen: string[]; ergebnis: string };
    return RECHENWEG.bewerte(f, { ...muster, ergebnis: e }).find((x) => x.id === f.ergebnis.id)?.vorschlag;
  };
  it.each([["M07-119", "Arbeitstage = 12"], ["M07-119", "Arbeitstage: 12"], ["M07-119", "Tage = 12"], ["M01-981", "GP in Tagen = 4"], ["M03-935", "Dauer in Minuten = 4"], ["M03-911", "Dauer in s: 192"],
    ["M03-919", "Übertragungsrate in Mbit/s = 200"], ["M03-919", "Rate (Mbit/s): 200"], ["M03-937", "TCO in € = 83.500"], ["M03-937", "TCO in Euro: 83.500 €"], ["M03-783", "Scheinleistung in VA = 1875"], ["M03-938", "Verlustanteil in % = 12"]])("%s: „%s“ wird vorgeschlagen", (id, e) => {
    expect(ergebnis(id, e)).toBe(true);
  });
  it.each([["M07-119", "Stunden = 12"], ["M07-119", "Werktage = 13"], ["M03-935", "Dauer in Sekunden = 4"], ["M03-919", "Rate in MB/s = 200"], ["M03-919", "Datenmenge in Mbit/min = 200"], ["M03-937", "TCO in ct = 83.500"], ["M07-119", "Tage = 12 Stunden"]])("%s: „%s“ wird nicht vorgeschlagen", (id, e) => {
    expect(ergebnis(id, e)).not.toBe(true);
  });
});

describe("Lückentext: Zahlwort und Ziffer sind auch vor der Einheit gleich", () => {
  const trifft = (id: string, i: number, e: string): boolean => {
    const f = frage(id), ein = f.luecken!.map((l) => (l as string[])[0]!);
    ein[i] = e;
    return gradeLueckentext(f, ein);
  };
  it.each([["M01-487", 0, "fünf Tage"], ["M01-487", 0, "Fünf Tagen"], ["M01-487", 0, "fünf Arbeitstage"], ["M06-028", 0, "sechs TB"], ["M06-092", 0, "vier Platten"], ["M06-313", 0, "zweiundsiebzig Stunden"], ["M04-058", 0, "4 Bit"]] as Array<[string, number, string]>)("%s, Lücke %i: „%s“ zählt", (id, i, e) => {
    expect(trifft(id, i, e)).toBe(true);
  });
  it.each([["M01-487", 0, "vier Tage"], ["M01-487", 0, "fünf Werktage"], ["M01-487", 0, "fünf Wochen"], ["M01-487", 0, "fünf 5"], ["M01-487", 1, "zweiundzwanzig Tage"], ["M06-028", 0, "sechs GB"], ["M06-092", 0, "sechs Platten"]] as Array<[string, number, string]>)("%s, Lücke %i: „%s“ zählt nicht", (id, i, e) => {
    expect(trifft(id, i, e)).toBe(false);
  });
});
