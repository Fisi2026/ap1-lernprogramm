/* ============================================================================
   A135 (14.12.2026): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `bewertung.ts`, Zeilen 301-533
   Schwerpunkt Befehlsbewertung (`normBefehl`, `befehlSchluessel`, Konsole). Die Erwartungen folgen den Regeln
   im Kommentar an `befehlSchluessel` (A130 FT V5, Zugprobe P3-Rest) und an `zahlZelleTrifft`: je Regel das,
   was gleich gelten MUSS, und der knappe Nachbar, der falsch bleiben MUSS.
   Bewusst nicht abgedeckt (aequivalent, Gruende in der Notiz a135/bew2.md): `trim`/`\s+`/`filter(Boolean)` beim
   Zerlegen, die Fallbacks `?? ""` hinter schon geprueften Werten, `w.length > 1`, `k === ""`.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { befehlSchluessel, normBefehl } from "./befehl";
import {
  grade, gradeKalkulation, gradeKonsole, konsoleZeilen, szenario2Treffer,
} from "./bewertung";

const konsole = (loesung: string, eingabe: string) => gradeKonsole({ aufgaben: [{ akzeptiert: [loesung] }] }, [eingabe]);

describe("normBefehl: Leerzeichen um | und / zaehlen nicht", () => {
  it.each(["dir|more", "dir |more", "dir| more", "dir | more", "  DIR   |   more "])("„%s“", (ein) => {
    expect(normBefehl(ein)).toBe("dir|more");
  });
  it("eine Netzmaske darf mit Leerzeichen um den Schraegstrich getippt werden", () => {
    expect(konsole("ip addr add 192.168.1.5/24", "ip addr add 192.168.1.5 / 24")).toBe(true);
  });
});

describe("befehlSchluessel: Aufbau „Befehl, Schalter sortiert, Argumente in Reihenfolge“", () => {
  it.each([
    ["ping host", "ping host"],
    ["ping a b", "ping a b"],
    ["ping my-server", "ping my-server"],
    ["dir | more", "dir|more"],
    ["ipconfig/all", "ipconfig -all"],              /* „/all“ klebt am Befehl; Wortschalter bleibt ganz (A137) */
    ["dir | ipconfig/all", "dir|ipconfig -all"], /* ... auch hinter einer Pipe */
    ["cd/", "cd /"],
    ["cd /", "cd /"],
    ["cd //", "cd //"],
  ])("„%s“ → „%s“", (ein, soll) => {
    expect(befehlSchluessel(ein)).toBe(soll);
  });
  it.each([undefined, null, "", "   "])("ohne Eingabe (%j) ist der Schluessel leer", (ein) => {
    expect(befehlSchluessel(ein)).toBe("");
  });
});

describe("Konsole: was als derselbe Befehl gilt", () => {
  it.each([
    ["ipconfig /all", "ipconfig/all"],
    ["dir | ipconfig /all", "dir | ipconfig/all"],
    ["cd /", "cd/"],
    ["ping host", "ping -n4 host"],
    ["ping host", "ping -n10 host"],
    ["ping host", "ping -c 10 host"],
    ["ping -n 4 host", "ping -n4 host"],
    ["ping -n 4 host", "ping /n 4 host"],
    ["ping -n4 host", "ping -n 4 host"],
    ["ping -n 10 host", "ping -n10 host"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(true);
  });

  it.each([
    /* Argumente bleiben getrennt und geordnet, Pipe-Teile bleiben getrennt */
    ["ping a b", "ping ab"],
    ["dir | more", "dirmore"],
    ["cp /etc/hosts /tmp/kopie", "cp /tmp/kopie /etc/hosts"],
    /* `.exe` ist nur als Endung optional, `.service` nur bei systemctl am Ende */
    ["setup.bak", "setup.exe.bak"],
    ["systemctl cat sshd.d", "systemctl cat sshd.service.d"],
    /* nur SIGTERM ist der Standard von kill */
    ["kill 4711", "kill -150 4711"],
    ["kill 4711", "kill --15 4711"],
    ["head log", "head -15 log"],
    /* Anzahl: nur `-n`/`-c` mit reiner Zahl, andere Schalter und Dateinamen bleiben */
    ["ping host", "ping -w2 host"],
    ["ping host", "ping -n4x host"],
    ["cat", "cat log-c2"],
    ["type", "type abc-n 5"],
    ["netstat", "netstat -na 5"],
    ["sort", "sort -n werte2"],
    ["sort", "sort -n 2024.txt"],
    ["ping -n 4 host", "ping -n 5 host"],
    /* nur reine Buchstaben-Buendel werden zerlegt */
    ["prog -read-only", "prog -only-read"],
    ["prog -ab1", "prog -ba1"],
    /* fuehrende 0 faellt nur bei einem chmod-Modus weg */
    ["grep 123 datei", "grep 0123 datei"],
    ["chmod 700 a0644", "chmod 700 b0644"],
    ["chmod 600 755.log", "chmod 600 0755.log"],
    /* die nmcli-Kurzform gilt nur fuer das Objekt direkt hinter nmcli */
    ["nmcli con up device", "nmcli con up d"],
    ["cd device", "cd d"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
});

describe("Konsole: fehlende Loesung oder Eingabe ist nie richtig", () => {
  it("eine Aufgabe ohne akzeptierte Befehle nimmt nichts an", () => {
    expect(konsoleZeilen({ aufgaben: [{}] }, ["Stryker was here"])).toEqual([false]);
  });
  it("ohne Eingabeliste ist jede Zeile falsch", () => {
    expect(konsoleZeilen({ aufgaben: [{ akzeptiert: ["Stryker was here"] }] }, undefined)).toEqual([false]);
  });
});

describe("Kalkulation: reine Zahlenzellen wie im Rechenassistenten", () => {
  const zelle = (loesung: string, eingabe: unknown) =>
    gradeKalkulation({ zeilen: [[{ loesung: [loesung] }]] }, { "0,0": eingabe });
  it.each([
    ["300", "EUR 300"],
    ["300", "€ 300"],
    ["300", "299,99"],
    ["300", "300,01"],
    [" 300 ", "299,99"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(zelle(loesung, ein)).toBe(true);
  });
  it.each([
    ["300", "299,98"],
    ["1-3", "1"],     /* Loesung ist ein Bereich, keine Zahl */
    ["1", "1-3"],     /* Eingabe ist keine saubere Zahl */
    ["300", "300abc5"],
    ["300", "9".repeat(400)],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(zelle(loesung, ein)).toBe(false);
  });
});

describe("grade: Verteiler bei unvollstaendigen Fragen", () => {
  it.each([null, undefined])("ohne Frage (%j) gibt es keine Bewertung", (f) => {
    expect(grade(f, 1)).toBeNull();
  });
  it("ein unbekannter Typ wird nicht bewertet", () => {
    expect(grade({ typ: "gibtsnicht" }, 1)).toBeNull();
  });
  it("eine Bildfrage ohne Untertyp wird wie Multiple Choice bewertet", () => {
    expect(grade({ typ: "bild", loesungIndex: 2 }, 2)).toBe(true);
    expect(grade({ typ: "bild", loesungIndex: 2 }, 1)).toBe(false);
  });
  it("eine Antwort in falscher Form bringt im Szenario keine Teilpunkte", () => {
    expect(szenario2Treffer({ schritt1: {}, schritt2: {} }, "abc")).toBe(0);
  });
});
