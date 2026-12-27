/* N9 (26.12.2026): Tests gegen ueberlebende Mutanten in `suche.ts` – Verhalten an kleinen Texten:
   Suchwoerter, Fundstellen, Klartext, Zwischenueberschriften, Eintraege, Rang und Ausschnitt. */
import { describe, expect, it } from "vitest";
import type { Frage } from "@/daten/typen";
import {
  ausschnitt, bereite, finde, frageKurz, fundstellen, glossarEintraege, klartext, kurzEintraege, kursEintraege,
  spickzettelEintraege, suchworte, type Eintrag,
} from "./suche";

const eintrag = (titel: string, text = ""): Eintrag => ({ quelle: "glossar", key: titel, titel, text, ziel: "", marke: "" });
const titel = (l: Eintrag[], suche: string) => finde(bereite(l), suche).map((e) => e.titel);
const gefunden = (text: string, suche: string) => titel([eintrag("x", text)], suche).length === 1;
const marken = (text: string, suche: string) => fundstellen(text, suchworte(suche)).map(([a, b]) => text.slice(a, b));
const teile = (md: string) => spickzettelEintraege(md).map((e) => [e.titel, e.text]);
const fr = (f: object) => f as unknown as Frage;

describe("Suchwoerter und Treffer", () => {
  it("ein Wort nur aus Satzzeichen faellt weg", () => {
    expect(suchworte("backup - ?")).toEqual(["backup"]);
  });
  it("ab acht Zeichen zaehlt die Beugung nicht", () => {
    expect(gefunden("Rechner", "rechnern")).toBe(true);
  });
  it("ein kurzes Wort findet den Wortanfang auch ueber den Bindestrich", () => {
    expect(gefunden("W-LAN", "wl")).toBe(true);
  });
});

describe("Fundstellen", () => {
  it("ein einzelnes Zeichen wird nur als ganzes Wort markiert", () => {
    expect(marken("Cloud C", "c")).toEqual(["C"]);
  });
  it("ueber den Bindestrich nur am Wortanfang: RAID markiert nicht „Computer-Aided“", () => {
    expect(marken("Computer-Aided RAID", "raid")).toEqual(["RAID"]);
  });
  it("mitten im Wort wird markiert", () => {
    expect(marken("ohneBackup", "backup")).toEqual(["Backup"]);
  });
  it("steht das ganze Wort mit Trennstrich da, wird es ganz markiert", () => {
    expect(marken("Berech-nen", "berechnen")).toEqual(["Berech-nen"]);
  });
  it("ein Fund innerhalb eines anderen geht in ihm auf", () => {
    expect(marken("Datensicherung", "sich datensicherung")).toEqual(["Datensicherung"]);
  });
  it("direkt aneinander stossende Funde werden einer", () => {
    expect(marken("Datensicher", "daten sicher")).toEqual(["Datensicher"]);
  });
});

describe("klartext", () => {
  it.each([
    ["Zaun mitten in der Zeile ist kein Codeblock", "Tippe ``` ein\n**fett**", "Tippe  ein\nfett"],
    ["eingerueckter Codeblock bleibt roh", "  ```\n**x**\n  ```", "**x**"],
    ["Codezeilen ohne Einrueckung", "```\n   a | b  \n```", "a | b"],
    ["Striche am Zeilenende bleiben", "Ende ---", "Ende ---"],
    ["eingerueckte Trennlinie", "  ---", ""],
    ["Trennlinie mit Leerzeichen danach", "---   ", ""],
    ["Tabellentrenner mit Leerzeichen", "| --- | --- |", ""],
    ["Text hinter <details> bleibt", "<details> Text", "Text"],
    ["<br /> wird Leerzeichen", "a<br />b", "a b"],
    ["Tag mit Attribut", '<summary class="a">Frage</summary>', "Frage"],
    ["Anker am Ende", "Titel {#anker}", "Titel"],
    ["Anker ohne Leerzeichen davor", "Titel{#anker}", "Titel"],
    ["Anker mit Leerzeichen dahinter", "Titel {#anker}  ", "Titel"],
    ["Anker mitten in der Zeile bleibt", "a {#x} b", "a {#x} b"],
    ["eingerueckter Listenpunkt", "  - x", "x"],
    ["zweistellige Nummer", "12. x", "x"],
    ["Ueberschrift mit mehreren Rauten", "## Titel", "Titel"],
    ["eingerueckte Tabellenzeile", "  | a | b |", "a · b"],
    ["Tabellenzeile mit Leerzeichen dahinter", "| a | b |  ", "a · b"],
    ["Schraegschrift am Zeilenanfang", "*neu* hier", "neu hier"],
    ["Strich ohne Leerzeichen", "a|b", "a · b"],
    ["Stern nach Buchstabe ist keine Schraegschrift", "a*b*", "a*b*"],
  ])("%s", (_name, md, soll) => { expect(klartext(md)).toBe(soll); });
});

describe("Zwischenueberschriften", () => {
  it("jede ### gibt einen Eintrag, der Text bleibt zeilenweise", () => {
    expect(teile("## S\na\nb\n### T\nc")).toEqual([["S", "a\nb"], ["S › T", "c"]]);
  });
  it("leerer Vorspann gibt keinen eigenen Eintrag", () => {
    expect(teile("## S\n### T\nx")).toEqual([["S › T", "x"]]);
    expect(teile("## S\n\n\n### T\nx")).toEqual([["S › T", "x"]]);
  });
  it.each(["```", "  ```"])("im Codeblock (%s) trennt ### nicht", (zaun) => {
    expect(teile(`## S\n${zaun}\n### kein\n${zaun}\n### T\nx`).map((t) => t[0])).toEqual(["S", "S › T"]);
  });
  it("``` mitten in der Zeile oeffnet keinen Codeblock", () => {
    expect(teile("## S\nTippe ``` ein\n### T\nx").map((t) => t[0])).toEqual(["S", "S › T"]);
  });
  it("### mitten in der Zeile trennt nicht", () => {
    expect(teile("## S\nSiehe ### oben")).toEqual([["S", "Siehe ### oben"]]);
  });
});

describe("Eintraege", () => {
  it("Spickzettel tragen keine Marke", () => {
    expect(spickzettelEintraege("## S\na")[0]!.marke).toBe("");
  });
  it("Kurs in der Reihenfolge der Module, auch wenn die Tabelle anders sortiert ist", () => {
    expect(kursEintraege({ M02: "## 2.1 B\nb", M01: "## 1.1 A\na" }).map((e) => e.ziel)).toEqual(["1.1", "2.1"]);
  });
  it("Kurzseiten: Vorspann und Themen mit Quelle, Ziel und Name", () => {
    const e = kurzEintraege([{ id: "03", titel: "Seite", name: "Kurzseite 03", kopf: "vor", abschnitte: [{ id: "netz", titel: "Netz", koerper: "n" }] }]);
    expect(e.map((x) => [x.quelle, x.ziel, x.marke])).toEqual([["kurz", "03", "Kurzseite 03"], ["kurz", "03/netz", "Kurzseite 03"]]);
  });
  it("Glossar: Schluessel unterscheiden Begriff und Abkuerzung, ohne Ziel", () => {
    const g = glossarEintraege([{ term: "NAS", def: "d", modul: "M01" }], [{ kurz: "NAS", lang: "Network Attached Storage", def: "e", kat: "Netz" }]);
    expect(g.map((e) => [e.key, e.ziel])).toEqual([["b:NAS", ""], ["a:NAS", ""]]);
  });
  it("frageKurz: ohne Text leer, Raender weg, Platzhalter bei Varianten als Auslassung", () => {
    expect(frageKurz(fr({}))).toBe("");
    expect(frageKurz(fr({ frage: "  a  " }))).toBe("a");
    expect(frageKurz(fr({ frage: "{x} GB", varianten: [] }))).toBe("… GB");
  });
});

describe("Rang", () => {
  it("steht das Wort als erstes im Titel, kommt der Eintrag zuerst – auch mit Bindestrich", () => {
    expect(titel([eintrag("Die IP"), eintrag("IP-Adresse")], "ip")).toEqual(["IP-Adresse", "Die IP"]);
    expect(titel([eintrag("Das WLAN"), eintrag("W-LAN Netz")], "wlan")).toEqual(["W-LAN Netz", "Das WLAN"]);
  });
  it("ganzes Wort im Titel vor blossem Wortanfang", () => {
    expect(titel([eintrag("Neuer Backupplan"), eintrag("Neues Backup")], "backup")).toEqual(["Neues Backup", "Neuer Backupplan"]);
  });
  const notiz = (e: Eintrag) => (e.titel === "B" ? "Backup morgen" : e.titel === "C" ? "Onlinebackup" : e.titel === "D" ? "ganz anderes" : "");
  it("Wortanfang in der Notiz zaehlt wie Wortanfang im Text", () => {
    const b = bereite([eintrag("A", "Onlinebackup"), eintrag("B")]);
    expect(finde(b, "backup", notiz).map((e) => e.titel)).toEqual(["B", "A"]);
  });
  it("auch ein Wortteil in der Notiz findet; eine Notiz ohne das Wort nicht", () => {
    expect(finde(bereite([eintrag("C"), eintrag("D")]), "backup", notiz).map((e) => e.titel)).toEqual(["C"]);
  });
});

describe("ausschnitt", () => {
  it("was passt, bleibt wie es ist", () => {
    const t = "Netzplan " + "x ".repeat(40);
    expect(ausschnitt(t, ["netzplan"], 100)).toBe(t);
    expect(ausschnitt(" abc ", ["abc"], 5)).toBe(" abc ");
  });
  it("schneidet vorn und hinten an Wortgrenzen", () => {
    const t = "eins zwei drei vier fuenf Netzplan sechs sieben acht neun zehn elf zwoelf";
    expect(ausschnitt(t, ["netzplan"], 30)).toBe("… fuenf Netzplan sechs …");
  });
  it("doppelte Leerzeichen an der Schnittstelle fallen weg", () => {
    const t = "eins zwei drei vier  fuenf Netzplan sechs sieben acht neun zehn elf zwoelf";
    expect(ausschnitt(t, ["netzplan"], 30)).toBe("… fuenf Netzplan sechs …");
  });
  it("Fund nah am Anfang: der Anfang bleibt", () => {
    expect(ausschnitt("Der Netzplan zeigt alle Vorgaenge und ihre Dauer im Projekt", ["netzplan"], 30)).toBe("Der Netzplan zeigt alle …");
  });
  it("Fund kurz vor dem Ende: die Woerter dahinter bleiben alle", () => {
    const ende = "Netzplan und noch mehr Woerter bis Ende";
    const t = "wort ".repeat(40) + ende;
    const a = ausschnitt(t, ["netzplan"], 60);
    expect(a.endsWith(ende)).toBe(true);
  });
  it("steht der Fund ganz hinten, fuellt der Text davor die Laenge", () => {
    const a = ausschnitt("wort ".repeat(40) + "Netzplan am Ende", ["netzplan"], 60);
    expect(a.endsWith("Netzplan am Ende")).toBe(true);
    expect(a.length).toBeGreaterThan(52);
  });
  it("ohne Leerzeichen wird hart um den Fund geschnitten", () => {
    const t = "a".repeat(100) + "Netzplan" + "b".repeat(100);
    expect(ausschnitt(t, ["netzplan"], 30)).toBe("… " + t.slice(90, 120) + " …");
  });
  it("liegt das naechste Leerzeichen erst hinter dem Fund, bleibt der Fund sichtbar", () => {
    const t = "a".repeat(100) + "Netzplan " + "b".repeat(100);
    expect(ausschnitt(t, ["netzplan"], 30)).toContain("Netzplan");
  });
});
