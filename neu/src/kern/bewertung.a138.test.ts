/* A138 (14.12.2026, Nutzer-Entscheid „Ja, ganz beheben“): Leerzeichen um „/“ zaehlen in Konsolenfragen.
   Vorher entfernte `normBefehl` sie vor dem Vergleich – „rm -rf / tmp/alt“ (loescht ab der Wurzel) galt als
   „rm -rf /tmp/alt“. Was das echte Windows ohne Leerzeichen annimmt, gilt weiter (gemessen 14.12.2026). */
import { describe, it, expect } from "vitest";
import { befehlSchluessel } from "./befehl";
import { gradeKonsole } from "./bewertung";

const konsole = (loesung: string, eingabe: string) => gradeKonsole({ aufgaben: [{ akzeptiert: [loesung] }] }, [eingabe]);

describe("A138: ein fehlendes oder zusaetzliches Leerzeichen am „/“ ist falsch", () => {
  it.each([
    ["rm -rf /tmp/altdaten", "rm -rf / tmp/altdaten"],
    ["rm -rf /tmp/altdaten", "rm -rf /tmp /altdaten"],
    ["rm -rf /tmp/altdaten", "rm -rf/tmp/altdaten"],
    ["cp -r /daten /daten_sicherung", "cp -r /daten/daten_sicherung"],
    ["cd /var/log", "cd /var /log"],
    ["cd /var/log", "cd /var/ log"],
    ["cd /var/log", "cd / var/log"],
    ["cd /var/log", "cd/var/log"],
    ["cat /etc/hosts", "cat/etc/hosts"],
    ["mv bericht.txt /home/user", "mv bericht.txt/home/user"],
    ["cp /backup2 /2024", "cp /backup2/2024"],
    ["cp /backup2/2024 /x", "cp /backup2 / 2024 /x"],
    ["cp 1.2.3 /4 x", "cp 1.2.3/4 x"],
    /* Windows lehnt ab: „/“ allein, zwei Schalter ohne Leerzeichen (ausser chkdsk) */
    ["ipconfig /all", "ipconfig / all"],
    ["ipconfig /all", "ipconfigx/all"],
    ["taskkill /pid 4532 /f", "taskkill /pid 4532/f"],
    ["taskkill /f /pid 4532", "taskkill /f/pid 4532"],
    ["sfc c:/f", "sfc c: /f"],
    ["chkdsk c: /f", "chkdsk c: / f"],
    ["chkdskx c: /f", "chkdskx c:/f"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
});

describe("A138: gilt weiter", () => {
  it.each([
    ["ipconfig /all", "ipconfig/all"],
    ["ipconfig /all", "ipconfig.exe/all"],
    ["ipconfig /all", "  IPCONFIG   /ALL "],
    ["dir | ipconfig /all", "dir|ipconfig/all"],
    ["chkdsk c: /f", "chkdsk c:/f"],
    ["chkdsk c: /f /r", "chkdsk.exe C:/f /r"],
    ["chkdsk c: /f /r", "chkdsk c: /f/r"],
    ["chkdsk c: /f /r", "chkdsk c:/f/r"],
    ["chkdsk c: /f", "chkdsk/f c:"],
    ["chkdsk c: /f", "chkdsk c:/ /f"],
    ["cd /", "cd/"],
    ["cd /var/log", "cd   /var/log/"],
    ["ls -l /etc | grep x", "ls -l /etc|grep x"],
    ["ip addr add 192.168.1.5/24", "ip addr add 192.168.1.5 / 24"],
    ["ip addr add 192.168.1.5/24", "ip addr add 192.168.1.5 /24"],
    ["ip addr add 192.168.1.5/24 dev eth0", "ip addr add 192.168.1.5/ 24 dev eth0"],
    ["ip route add 10.0.0.0/8 via 10.1.1.1/32", "ip route add 10.0.0.0 / 8 via 10.1.1.1 / 32"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(true);
  });
});

describe("A138: Schluessel", () => {
  it.each([
    ["cat/etc/hosts", "cat/etc/hosts"],
    ["cd/var/log", "cd/var/log"],
    ["cd/", "cd /"],
    ["ls/", "ls/"],
    ["cat /", "cat /"],
    ["echo ipconfig/all", "echo ipconfig/all"],
    ["echo chkdsk c:/f", "echo chkdsk c:/f"],
    ["chkdsk c:/f", "chkdsk -f c:"],
    ["ip a 192.168.10.250 / 24", "ip a 192.168.10.250/24"],
    ["ipconfig.exex/all", "ipconfig.exex/all"],
    ["ip a 10.0.0.1 /24x", "ip a 10.0.0.1 /24x"],
    ["ip a 10.0.0.1 /x24", "ip a 10.0.0.1 /x24"],
  ])("„%s“ → „%s“", (ein, soll) => {
    expect(befehlSchluessel(ein)).toBe(soll);
  });
});
