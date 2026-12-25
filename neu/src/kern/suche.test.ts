/* SN1: die Suche – Vergleichsform, Rang, Ausschnitt, und was sie nie verraet. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { KURS } from "./tabellen/kurs";
import { SPICKZETTEL } from "./tabellen/spickzettel";
import {
  ausschnitt, bereite, finde, frageKurz, fragenEintraege, fundstellen, glossarEintraege, klartext, kursEintraege,
  spickzettelEintraege, suchworte, type Eintrag,
} from "./suche";

const eintrag = (titel: string, text = ""): Eintrag => ({ quelle: "glossar", key: titel, titel, text, ziel: "", marke: "" });
const titel = (l: Eintrag[], suche: string) => finde(bereite(l), suche).map((e) => e.titel);
const gefunden = (text: string, suche: string) => titel([eintrag("x", text)], suche).length === 1;
const marken = (text: string, suche: string) => fundstellen(text, suchworte(suche)).map(([a, b]) => text.slice(a, b));

describe("Vergleichsform", () => {
  it.each([
    ["Übergabe", "uebergabe"], ["Uebergabe", "Übergabe"], ["Straße", "strasse"], ["Maß", "MASS"],
    ["W-LAN einrichten", "wlan"], ["WLAN", "w-lan"], ["IT-Sicherheit", "it sicherheit"], ["DDR-RAM", "ram"],
    ["Netz 192.168.10.0/24", "192.168.10"], ["Café", "cafe"], ["USB‑C", "usb-c"], ["Soft\u00adware", "software"], ["§ 38 BDSG", "38 bdsg"],
    ["in C# und C++", "c#"], ["in C# und C++", "C++"], ["Berechnung", "berechnen"], ["differenzielle", "differenzielles"], ["DHCP", "was ist DHCP?"],
    ["die Art", "die"],
  ])("„%s“ wird mit „%s“ gefunden", (text, suche) => { expect(gefunden(text, suche)).toBe(true); });
  it.each([["Programm", "ram"], ["Prinzip", "ip"], ["Abc", "b c"], ["Computer-Aided", "raid"], ["Art. 9 C", "c++"], ["Rechnung", "rechner"], ["Netzplan", "netzwerk"], ["Projekt", "projekt risiko"]])(
    "„%s“ wird mit „%s“ nicht gefunden", (text, suche) => { expect(gefunden(text, suche)).toBe(false); });
  it("unter zwei Zeichen oder nur mit Satzzeichen wird nicht gesucht", () => {
    for (const s of ["", " ", "a", "-", "?!", "\\", "(", "[a"]) expect(titel([eintrag("a")], s), s).toEqual([]);
  });
  it("Fundstellen treffen das Original, auch wenn die Vergleichsform länger oder kürzer ist", () => {
    expect(marken("Größe und Übergabe im W-LAN", "uebergabe wlan groesse")).toEqual(["Größe", "Übergabe", "W-LAN"]);
    expect(marken("Programm, RAM und DDR-RAM", "ram")).toEqual(["RAM", "RAM"]);
    expect(marken("Datensicherung", "daten datensich sicher")).toEqual(["Datensicher"]);
    expect(marken("Die Berechnung in C++", "berechnen c++")).toEqual(["Berechn", "C++"]);
    expect(marken("ß", "ss")).toEqual(["ß"]);
    expect(marken("nichts", "ram")).toEqual([]);
  });
});

describe("Reihenfolge", () => {
  it("ganzes Titelwort vor Wortanfang vor Wortteil vor Text; Gleichstand behält die Reihenfolge", () => {
    const l = [eintrag("A", "Backup hier"), eintrag("B", "ohneBackup"), eintrag("Onlinebackup"), eintrag("Backupplan"), eintrag("Backup"), eintrag("C", "Backup da")];
    expect(titel(l, "backup")).toEqual(["Backup", "Backupplan", "Onlinebackup", "A", "C", "B"]);
  });
  it("das Kürzel selbst vor Einträgen, die es nur enthalten", () => {
    expect(titel([eintrag("APIPA – Automatic Private IP Addressing"), eintrag("IP – Internet Protocol")], "ip")[0]).toBe("IP – Internet Protocol");
  });
  it("ein fehlendes Wort schließt aus, auch wenn ein anderes im Titel steht", () => {
    expect(titel([eintrag("Backup", "voll"), eintrag("Backup", "")], "backup voll")).toHaveLength(1);
    expect(titel([eintrag("Backup", "")], "fehlt backup")).toEqual([]);
  });
  it("der Zusatz (eigene Notiz) zählt mit", () => {
    const b = bereite([eintrag("A"), eintrag("B")]);
    const z = (e: Eintrag) => (e.titel === "B" ? "meine Eselsbrücke" : "");
    expect(finde(b, "eselsbruecke", z).map((e) => e.titel)).toEqual(["B"]);
    expect(finde(b, "eselsbruecke")).toEqual([]);
  });
});

describe("ausschnitt", () => {
  it("nimmt die Zeile mit den meisten Suchwörtern", () => {
    expect(ausschnitt("Kosten\nPlan der Kosten\nPlan", ["plan", "kosten"])).toBe("Plan der Kosten");
    expect(ausschnitt("erste\nzweite", ["fehlt"])).toBe("erste");
    expect(ausschnitt("", ["x"])).toBe("");
  });
  it("lange Zeilen: der Fund bleibt sichtbar, Auslassung steht nur wo gekürzt ist", () => {
    const wort = "Lorem ipsum ".repeat(40);
    for (const t of [`Netzplan ${wort}`, `${wort}Netzplan ${wort}`, `${wort}Netzplan`, "x".repeat(400) + " Netzplan", "Netzplan" + "x".repeat(400)]) {
      const a = ausschnitt(t, ["netzplan"], 100);
      expect(a, t.slice(0, 20)).toContain("Netzplan");
      expect(a.length).toBeLessThanOrEqual(104);
      expect(a.startsWith("…")).toBe(!t.startsWith("Netzplan"));
      expect(a.endsWith("…")).toBe(!t.endsWith("Netzplan"));
    }
  });
});

describe("Bestand", () => {
  const kurs = kursEintraege(KURS), spick = spickzettelEintraege(), fragen = fragenEintraege(FRAGEN);
  it("Schlüssel sind je Quelle eindeutig, kein Titel ist leer", () => {
    for (const l of [kurs, spick, fragen]) {
      expect(l.length).toBeGreaterThan(8);
      expect(new Set(l.map((e) => e.key)).size).toBe(l.length);
      expect(l.filter((e) => !e.titel.trim())).toEqual([]);
    }
  });
  it("jeder Kursabschnitt ist über seine Überschrift auffindbar und führt zu seiner Nummer", () => {
    const b = bereite(kurs);
    const ziele = [...new Set(kurs.map((e) => e.ziel))];
    expect(ziele.length).toBeGreaterThan(35);
    for (const z of ziele) {
      const t = kurs.find((e) => e.ziel === z)!.titel.split(" › ")[0]!;
      expect(finde(b, t).some((e) => e.ziel === z), t).toBe(true);
    }
  });
  it("Kurs und Spickzettel zeigen keine Markdown-Reste", () => {
    const ohneCode = (t: string) => t.replace(/^\s*```[\s\S]*?^\s*```\s*$/gm, "");
    const sauber = [...kursEintraege(Object.fromEntries(Object.entries(KURS).map(([k, t]) => [k, ohneCode(t)]))), ...spickzettelEintraege(ohneCode(SPICKZETTEL))];
    expect(sauber.length).toBeGreaterThan(200);
    for (const e of sauber) {
      expect(`${e.titel}\n${e.text}`, e.titel).not.toMatch(/\*\*|<\/?(details|summary|strong|br)\b|\{#|^#{2,6} |^\s*\||```/m);
    }
  });
  it("jede Frage steht unter ihrer Kennung ganz oben, auch ohne Bindestrich", () => {
    const b = bereite(fragen);
    for (const f of FRAGEN.filter((_x, i) => i % 40 === 0)) {
      expect(finde(b, f.id)[0]!.key).toBe(f.id);
      expect(finde(b, f.id.replace("-", "").toLowerCase())[0]!.key).toBe(f.id);
    }
  });
  it("Fragen: nichts aus Antworten, Lösung oder Erklärung – ein Treffer dort verriete die Lösung", () => {
    const f = { id: "M01-001", modul: "M01", thema: "Thema", typ: "mc", frage: "Was gilt?", optionen: ["Geheimwort", "b"], loesungIndex: 0,
                erklaerungKurz: "Geheimwort", erklaerungLang: "Geheimwort", tipp: "Geheimwort", musterloesung: "Geheimwort" } as unknown as Frage;
    expect(JSON.stringify(fragenEintraege([f]))).not.toContain("Geheimwort");
  });
  it("gewürfelte Fragen zeigen keinen Platzhalter, andere behalten ihre Klammern", () => {
    const g = FRAGEN.filter((f) => "variablen" in f || "varianten" in f);
    expect(g.length).toBeGreaterThan(20);
    expect(g.filter((f) => /[{}]/.test(frageKurz(f))).map((f) => f.id)).toEqual([]);
    expect(frageKurz({ frage: "Menge\n {a}  da" } as unknown as Frage)).toBe("Menge {a} da");
  });
  it("Glossar: Begriff und Abkürzung mit Langform", () => {
    const g = glossarEintraege([{ term: "Lastenheft", def: "Wünsche", modul: "M01" }], [{ kurz: "USV", lang: "Unterbrechungsfreie Stromversorgung", def: "d", kat: "Hardware" }]);
    expect(g.map((e) => [e.titel, e.marke])).toEqual([["Lastenheft", "M01"], ["USV – Unterbrechungsfreie Stromversorgung", "Hardware"]]);
  });
});

describe("klartext", () => {
  it("nimmt Auszeichnung weg und lässt Text stehen", () => {
    expect(klartext("> **Merke:** `ls -la` und *kursiv* [3.1](#31-x)<br>neu")).toBe("Merke: ls -la und kursiv 3.1 neu");
    expect(klartext("| a | b |\n|---|:-:|\n| 1 | 2 |")).toBe("a · b\n1 · 2");
    expect(klartext("```c\n#include <stdio.h>\n| x |\n```\n---\n1. eins\n- zwei")).toBe("#include <stdio.h>\n| x |\neins\nzwei");
    expect(klartext("2 * 3 * 4 = 24")).toBe("2 * 3 * 4 = 24");
  });
});
