/* A137 (14.12.2026, Nutzer-Entscheid „Ja, beheben“): Konsolen-Bewertung nimmt keine vertauschten Buchstaben mehr an.
   Vorher wurde jedes `/wort` und `-wort` in sortierte Buchstaben zerlegt – „ipconfig /lla“ galt als „/all“, einstufige
   Pfade („/daten“) galten als Schalter. Dazu zwei Nebenfunde: `//` am Pfadende, Anzahl nur bei `ping` optional.
   Die erhaltenen Regeln (Kommentar an `befehlSchluessel`) stehen hier als Gegenprobe. */
import { describe, it, expect } from "vitest";
import { befehlSchluessel } from "./befehl";
import { gradeKonsole } from "./bewertung";

const konsole = (loesung: string, eingabe: string) => gradeKonsole({ aufgaben: [{ akzeptiert: [loesung] }] }, [eingabe]);

describe("A137: falsch bleibt falsch", () => {
  it.each([
    /* Wortschalter: Buchstaben vertauscht oder einzeln */
    ["ipconfig /all", "ipconfig /lla"],
    ["ipconfig /all", "ipconfig -lla"],
    ["ipconfig /all", "ipconfig /a /l /l"],
    ["ipconfig /release", "ipconfig /esaeler"],
    ["ipconfig /flushdns", "ipconfig /flushnds"],
    ["sfc /scannow", "sfc /scanwon"],
    ["gpupdate /force", "gpupdate /froce"],
    ["taskkill /pid 4532 /f", "taskkill /dip 4532 /f"],
    ["chkdsk c: /f /r", "chkdsk c: /fr"],
    ['find /var/log -name "*.log"', 'find /var/log -eman "*.log"'],
    ["kill -kill 4532", "kill -llik 4532"],
    /* Pfade: Buchstaben, Reihenfolge und Zeichen zaehlen */
    ["cp -r /daten /daten_sicherung", "cp -r /netad /daten_sicherung"],
    ["cp -r /daten /daten_sicherung", "cp -r /daten_sicherung /daten"],
    ["cp -r /daten /daten_sicherung", "cp -r -daten /daten_sicherung"],
    ["cp /etc /tmp", "cp /tmp /etc"],
    ["cd /etc", "cd /tec"],
    ["cd /etc", "cd -etc"],
    ["ls -l", "ls /l"],
    /* Anzahl: nur `ping` nimmt sie als Beiwerk */
    ["grep error log", "grep -c 404 error log"],
    ["grep error log", "grep -c404 error log"],
    ["arp -a", "arp -a -n 4"],
    /* ... und auch dort nur `-n`/`-c` mit reiner Zahl */
    ["ping", "ping log-c2"],
    ["ping", "ping abc-n 5"],
    ["ping", "ping -n werte2"],
    ["ping", "ping -n 2024.txt"],
    ["ping", "ping -na 5"],
    ["ping", "ping x -n"],
  ])("Loesung „%s“ nimmt „%s“ NICHT", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(false);
  });
});

describe("A137: erhaltene Regeln", () => {
  it.each([
    ["ipconfig /all", "ipconfig -all"],
    ["ipconfig /all", "IPCONFIG.EXE/ALL"],
    ["ls -la", "ls -l -a"],
    ["ls -la", "ls -al"],
    ["rm -rf /tmp/alt", "rm -fr /tmp/alt"],
    ["rm -rf /tmp", "rm /tmp -f -r"],
    ["netstat -an", "netstat -na"],
    ["netstat -an", "netstat -n -a"],
    ["netstat -an", "netstat /a /n"],
    ["ss -tulpen", "ss -nelput"],
    ["taskkill /pid 4532 /f", "taskkill -f -pid 4532"],
    ["chkdsk c: /f /r", "chkdsk /r /f c:"],
    ["cp -r /daten /daten_sicherung", "cp /daten -r /daten_sicherung/"],
    ["cd /var/log", "cd /var/log/"],
    ["cd /var/log", "cd /var/log//"],
    ["cd /etc", "cd /etc///"],
    ["ping host", "ping host -n 4"],
    ["ping host", "ping -c 4 host"],
    ["head -n 4 log", "head -n 4 log"],
    ["chmod 755 start.sh", "chmod 0755 start.sh"],
    ["systemctl status sshd", "systemctl status sshd.service"],
    ["kill 4321", "kill -15 4321"],
    ["kill 4321", "kill -sigterm 4321"],
    ["nmcli device", "nmcli d"],
  ])("Loesung „%s“ nimmt „%s“", (loesung, ein) => {
    expect(konsole(loesung, ein)).toBe(true);
  });
});

describe("A137: `/wort` ist nur bei Windows-Befehlen ein Schalter, und dort ein ganzes Wort", () => {
  it.each([
    "arp", "chkdsk", "dir", "getmac", "gpresult", "gpupdate", "ipconfig", "nbtstat", "nslookup", "pathping", "ping",
    "route", "sfc", "shutdown", "systeminfo", "taskkill", "tasklist", "tracert",
  ])("%s", (befehl) => {
    expect(befehlSchluessel(`${befehl} ziel /xab`)).toBe(`${befehl} -xab ziel`);
    expect(befehlSchluessel(`${befehl} ziel -xab`)).toBe(`${befehl} -xab ziel`);
  });
  it.each([
    ["netstat x /na", "netstat -a -n x"],      /* netstat buendelt auch unter Windows */
    ["ls x -la", "ls -a -l x"],
    ["ls x /la", "ls x /la"],
    ["find x -name", "find -name x"],
    ["kill 1 -kill", "kill -kill 1"],
    ["tracert x -d", "tracert -d x"],
    ["tracert x /?", "tracert -? x"],
    ["ls x -?", "ls -? x"],
    ["ls x -l", "ls -l x"],
    ["prog x -ab1", "prog -ab1 x"],
    ["prog x -read-only", "prog -read-only x"],
    /* kein Schalter: Wert mit `=`, Ziffer vorn, Bindestrich mitten im Wort, mehrstufiger Pfad */
    ["nslookup x -type=mx", "nslookup x -type=mx"],
    ["nslookup x -1a", "nslookup x -1a"],
    ["nslookup x my-server", "nslookup x my-server"],
    ["nslookup x /a/b", "nslookup x /a/b"],
    ["ls x --size=1", "ls x --size=1"],
    ["ls x -l=1", "ls x -l=1"],
    ["ls x -1a", "ls x -1a"],
    ["ls x my-server", "ls x my-server"],
  ])("„%s“ → „%s“", (ein, soll) => {
    expect(befehlSchluessel(ein)).toBe(soll);
  });
});
