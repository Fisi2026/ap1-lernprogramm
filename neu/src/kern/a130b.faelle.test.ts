/* A130 Teil B (09.12.2026, E095/E096): Antwortpruefung – FT V1 Verneinung, V5 Konsole, V8 Zahlen, V9 Luecken, V10 Synonyme.
   Die Faelle stammen aus der Probe-Tabelle des Berichts docs/bewertung/2026-12-09_fragetypen.md. */
import { describe, it, expect } from "vitest";
import { gradeTeilpunkte, autoCheckText } from "./freitext";
import { gradeKonsole, konsoleZeilen, gradeLuecke, gradeLueckentext, gradeRechenassistent } from "./bewertung";
import { befehlSchluessel } from "./befehl";
import { zahlAusText, zahlFuerSoll } from "./zahlen";

const sb = (pflicht: string[], kuer: string[] = []) => ({ schluesselbegriffe: { pflicht, kuer } });

describe("FT V1: Verneinung", () => {
  it("„Keine Verschlüsselung, die Vertraulichkeit ist egal“ ist NICHT richtig", () => {
    const b = gradeTeilpunkte("Keine Verschlüsselung, die Vertraulichkeit ist egal.", sb(["Verschlüsselung", "Vertraulichkeit"]));
    expect(b.stufe).not.toBe("richtig");
    expect(b.fehlendPflicht).toEqual(["Verschlüsselung"]);
  });
  it("ohne Verneinung bleibt es richtig", () => {
    expect(gradeTeilpunkte("Verschlüsselung sichert die Vertraulichkeit.", sb(["Verschlüsselung", "Vertraulichkeit"])).stufe).toBe("richtig");
  });
  it("nicht/ohne/kein wirken auf das Wort direkt dahinter – auch im Kompositum", () => {
    for (const a of ["nicht Verschlüsselung", "ohne Verschlüsselung", "kein Verschlüsselung", "keine Datenverschlüsselung"]) {
      expect(gradeTeilpunkte(a, sb(["Verschlüsselung"])).pflichtTreffer, a).toBe(0);
    }
  });
  it("ein zweites, unverneintes Vorkommen genügt", () => {
    expect(gradeTeilpunkte("Keine Verschlüsselung? Doch: Verschlüsselung ist nötig.", sb(["Verschlüsselung"])).pflichtTreffer).toBe(1);
  });
  it("Kuer-Begriffe werden ohne Verneinung gelesen („ohne Kapitalbindung“ ist dort die richtige Aussage)", () => {
    const b = gradeTeilpunkte("Router Switch ohne Kapitalbindung", sb(["Router", "Switch"], ["Kapitalbindung"]));
    expect(b.kuerTreffer).toBe(1);
  });
  it("autoCheckText (ohne Schluesselbegriffe) wertet Verneinung ebenfalls", () => {
    const ref = "Verschluesselung schuetzt Vertraulichkeit sensibler Kundendaten";
    expect(autoCheckText("Verschluesselung schuetzt Vertraulichkeit sensibler Kundendaten", ref).treffer).toBeGreaterThan(
      autoCheckText("keine Verschluesselung schuetzt keine Vertraulichkeit sensibler Kundendaten", ref).treffer);
  });
});

describe("FT V10: Synonyme getrennt", () => {
  it("Ausfallsicherheit ≠ Verfügbarkeit, Gesamtkosten ≠ TCO", () => {
    expect(gradeTeilpunkte("hohe Ausfallsicherheit", sb(["Verfügbarkeit"])).pflichtTreffer).toBe(0);
    expect(gradeTeilpunkte("die Gesamtkosten", sb(["TCO"])).pflichtTreffer).toBe(0);
    expect(gradeTeilpunkte("die Verfügbarkeit", sb(["Hochverfügbarkeit"])).pflichtTreffer).toBe(1);
    expect(gradeTeilpunkte("Total Cost of Ownership", sb(["TCO"])).pflichtTreffer).toBe(1);
  });
});

const konsole = (...akz: string[][]) => ({ aufgaben: akz.map((akzeptiert) => ({ prompt: "x", akzeptiert })) });

describe("FT V5: Konsole", () => {
  it("`ping -n 4 127.0.0.1` ist richtig, wenn `ping 127.0.0.1` akzeptiert ist", () => {
    expect(gradeKonsole(konsole(["ping 127.0.0.1"]), ["ping -n 4 127.0.0.1"])).toBe(true);
  });
  it("Schalterzeichen, .exe, Reihenfolge, Anzahl", () => {
    const f = konsole(["ipconfig /all"], ["ping -n 4 8.8.8.8"]);
    expect(gradeKonsole(f, ["ipconfig -all", "ping 8.8.8.8 -n 4"])).toBe(true);
    /* Zugprobe P3-Rest (10.12.2026, M04-914): traegt die Loesung eine Anzahl, ist sie Pflicht – fehlt oder
       weicht sie ab, ist es falsch. Optional bleibt sie nur, wenn die Loesung keine traegt (Test oben). */
    expect(gradeKonsole(f, ["ipconfig.exe /all", "ping -n 4 8.8.8.8"])).toBe(true);
    expect(gradeKonsole(f, ["ipconfig.exe /all", "ping 8.8.8.8"])).toBe(false);
    expect(gradeKonsole(f, ["IPCONFIG/ALL", "ping -n 10 8.8.8.8"])).toBe(false);
  });
  it("Falsches bleibt falsch", () => {
    const f = konsole(["ping 127.0.0.1"], ["ipconfig /all"]);
    expect(gradeKonsole(f, ["ping 127.0.0.2", "ipconfig /all"])).toBe(false);
    expect(gradeKonsole(f, ["ping 127.0.0.1", "ipconfig /renew"])).toBe(false);
    expect(gradeKonsole(f, ["ping -t 127.0.0.1", "ipconfig /all"])).toBe(false);
    expect(gradeKonsole(f, ["", "ipconfig /all"])).toBe(false);
  });
  it("Pipes: je Teil verglichen", () => {
    expect(gradeKonsole(konsole(["ls -l | grep x"]), ["ls -l|grep x"])).toBe(true);
    expect(gradeKonsole(konsole(["ls -l | grep x"]), ["ls -l | grep y"])).toBe(false);
  });
  it("Markierung je Zeile", () => {
    expect(konsoleZeilen(konsole(["a"], ["b"], ["c"]), ["a", "x", "c"])).toEqual([true, false, true]);
    expect(konsoleZeilen(konsole(["a"], ["b"]), ["a"])).toEqual([true, false]);
  });
  it("Schluessel: leer bleibt leer", () => { expect(befehlSchluessel("   ")).toBe(""); });
});

describe("FT V8: Zahlen", () => {
  it("`%` bei Sollwert < 1 ist /100; bei Sollwert ≥ 1 bleibt die Zahl", () => {
    expect(zahlFuerSoll("25%", 0.25)).toBe(0.25);
    expect(zahlFuerSoll("25 %", 0.25)).toBe(0.25);
    expect(zahlFuerSoll("12,5 %", 0.125)).toBe(0.125);
    expect(zahlFuerSoll("25 %", 25)).toBe(25);
    expect(zahlFuerSoll("0,25", 0.25)).toBe(0.25);
  });
  it("`0.xxx` mit führender 0 ist eine Dezimalzahl; `1.500` bleibt Tausender", () => {
    expect(zahlAusText("0.500")).toBe(0.5);
    expect(zahlAusText("-0.250")).toBe(-0.25);
    expect(zahlAusText("1.500")).toBe(1500);
    expect(zahlAusText("0.5")).toBe(0.5);
  });
  it("Rechenassistent nimmt „25 %“ für 0,25 an, „30 %“ nicht", () => {
    const f = { schritte: [{ wert: 0.25, dezimalen: 2 }] };
    expect(gradeRechenassistent(f, ["25 %"])).toBe(true);
    expect(gradeRechenassistent(f, ["0.250"])).toBe(true);
    expect(gradeRechenassistent(f, ["30 %"])).toBe(false);
  });
});

describe("FT V9: Lücken ohne Leerzeichen und Bindestrich", () => {
  it("RAID5 = RAID 5, Email = E-Mail, 25 % = 25%", () => {
    expect(gradeLuecke(["RAID 5"], "RAID5")).toBe(true);
    expect(gradeLuecke(["E-Mail"], "Email")).toBe(true);
    expect(gradeLuecke(["e mail"], "E-Mail")).toBe(true);
    expect(gradeLuecke(["25%"], "25 %")).toBe(true);
    expect(gradeLueckentext({ luecken: [["RAID 5"]] } as never, ["raid5"])).toBe(true);
  });
  it("Ziffern bleiben getrennt: Stufe 1/3, 1 20/120, -5/5", () => {
    expect(gradeLuecke(["Stufe 1"], "Stufe 3")).toBe(false);
    expect(gradeLuecke(["1 20"], "120")).toBe(false);
    expect(gradeLuecke(["-5"], "5")).toBe(false);
    expect(gradeLuecke(["RAID 5"], "RAID 6")).toBe(false);
  });
});
