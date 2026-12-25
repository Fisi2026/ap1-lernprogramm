/* Z317 (Nutzer-Entscheid 23.12.2026): In Konsolenfragen zaehlen fachlich gleichwertige Schreibweisen, auch mit `sudo` davor.
   Ausnahme: Befehle, die mit `sudo` etwas anderes tun oder gar nicht laufen. Dazu Z012: bei `nbtstat` ist `-A` nicht `-a`. */
import { describe, it, expect } from "vitest";
import { befehlSchluessel } from "./befehl";
import { gradeKonsole } from "./bewertung";

const konsole = (loesung: string, eingabe: string) => gradeKonsole({ aufgaben: [{ akzeptiert: [loesung] }] }, [eingabe]);

describe("Z317: `sudo` davor zaehlt nicht mit", () => {
  it.each([
    ["rm -r /tmp/altdaten", "sudo rm -r /tmp/altdaten"],
    ["kill -9 4532", "sudo kill -9 4532"],
    ["kill 4321", "  SUDO  kill -15 4321"],
    ["systemctl status ssh", "sudo systemctl status ssh.service"],
    ["ss -tulpn", "sudo ss -lntup"],
    ["ping -c 4 8.8.8.8", "sudo ping -c 4 8.8.8.8"],
    ["ps aux|grep ssh", "ps aux | sudo grep ssh"],
    ["sudo apt update", "apt update"],
    ["sudo apt update", "sudo apt update"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(true);
  });
});

describe("Z317: falsch bleibt falsch", () => {
  it.each([
    ["rm -r /tmp/altdaten", "sudo"],
    ["rm -r /tmp/altdaten", "sudo rm /tmp/altdaten"],
    ["rm -r /tmp/altdaten", "sudorm -r /tmp/altdaten"],
    ["rm -r /tmp/altdaten", "rm sudo -r /tmp/altdaten"],
    ["rm -r /tmp/altdaten", "sudo -u gast rm -r /tmp/altdaten"],
    ["rm -r /tmp/altdaten", "sudo sudo"],
    /* Shell-eigene Befehle, anderer Benutzer, reine Windows-Befehle */
    ["cd /var/log", "sudo cd /var/log"],
    ["alias", "sudo alias"],
    ["unalias ll", "sudo unalias ll"],
    ["whoami", "sudo whoami"],
    ["ipconfig /all", "sudo ipconfig /all"],
    ["ipconfig /all", "sudo ipconfig.exe/all"],
    ["tasklist", "sudo tasklist"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
  it("`sudo` allein ist kein leerer Befehl", () => { expect(befehlSchluessel("sudo")).toBe("sudo"); });
});

describe("Z012: `nbtstat` unterscheidet grosse und kleine Schalter", () => {
  it.each([
    ["nbtstat -a pc01", "nbtstat -a PC01"],
    ["nbtstat -a pc01", "NBTSTAT.EXE /a PC-A"],
    ["nbtstat -A 192.168.1.5", "nbtstat /A 192.168.1.5"],
    ["nbtstat -RR", "nbtstat/RR"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung.replace("pc01", ein.endsWith("PC-A") ? "pc-a" : "pc01"), ein)).toBe(true);
  });
  it.each([
    ["nbtstat -a pc01", "nbtstat -A PC01"],
    ["nbtstat -a pc01", "nbtstat/A PC01"],
    ["nbtstat -a pc01", "nbtstat.exe /A pc01"],
    ["nbtstat -r", "nbtstat -R"],
    ["nbtstat -R", "nbtstat -RR"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
  it("andere Befehle vergleichen weiter ohne Gross und Klein", () => { expect(konsole("arp -a", "ARP -A")).toBe(true); });
});
