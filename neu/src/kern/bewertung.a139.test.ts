/* A139 (15.12.2026, Nutzer-Entscheid „Beheben“): ein Schraegstrich am Ende eines Schalters zaehlt in Konsolenfragen.
   „ipconfig /all/“ ist falsch; Ziel-Ordner mit End-Schraegstrich („find /var/log/ …“) und Schalter/Wert-Paare bleiben. */
import { describe, it, expect } from "vitest";
import { gradeKonsole } from "./bewertung";

const konsole = (loesung: string, eingabe: string) => gradeKonsole({ aufgaben: [{ akzeptiert: [loesung] }] }, [eingabe]);

describe("A139: Schraegstrich hinter einem Schalter ist falsch", () => {
  it.each([
    ["ipconfig /all", "ipconfig /all/"],
    ["ipconfig /all", "ipconfig/all/"],
    ["ipconfig /all", "ipconfig -all/"],
    ["ipconfig /all", "ipconfig /all//"],
    ["chkdsk c: /f", "chkdsk c: /f/"],
    ["netstat -an", "netstat -an/"],
    ["ls -l /etc", "ls -l/ /etc"],
    ["find /var/log -name x", "find /var/log -name/ x"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
});

describe("A139: gilt weiter", () => {
  it.each([
    ["ipconfig /all", "ipconfig /all"],
    ["ipconfig /all", "ipconfig -all"],
    ["find /var/log -name '*.log'", "find /var/log/ -name '*.log'"],
    ["find /var/log/ -name '*.log'", "find /var/log -name '*.log'"],
    ["cd /var/log", "cd /var/log/"],
    ["rm -r /tmp/altdaten", "rm -r /tmp/altdaten//"],
    ["ls -l /etc", "ls -l /etc/"],
    ["cd /", "cd /"],
    ["ip addr add 192.168.1.5/24", "ip addr add 192.168.1.5 / 24"],
    ["taskkill /pid 4532 /f", "taskkill /pid 4532 /f"],
    ["taskkill /f /pid 4532", "taskkill /pid /f 4532"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(true);
  });
});
