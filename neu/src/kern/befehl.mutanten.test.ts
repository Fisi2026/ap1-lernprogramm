/* ============================================================================
   N8 (26.12.2026): TESTS GEGEN UEBERLEBENDE MUTANTEN IN `befehl.ts`
   Grundlage: docs/befunde/folge_2026-12/ueberlebende.txt. Geprueft wird, was der Lerner merkt:
   gilt seine Eingabe als derselbe Befehl wie die Loesung?
   ============================================================================ */
import { describe, expect, it } from "vitest";
import { befehlSchluessel } from "./befehl";

describe("gleichwertige Schreibweise zaehlt", () => {
  it.each<[string, string]>([
    ["ipconfig /all", '"ipconfig" /all'],
    ["ls -l", " LS -L"],
    ["cd /opt/alt.bak/daten", "cd /opt/alt.bak/daten/"],
  ])("Loesung „%s“, Eingabe „%s“", (loesung, ein) => {
    expect(befehlSchluessel(ein)).toBe(befehlSchluessel(loesung));
  });
});

describe("anderer Befehl zaehlt nicht", () => {
  it.each<[string, string]>([
    ["tail sudo auth.log", "grep sudo auth.log"],
    ["nbtstat -a 10.0.0.1", "  nbtstat -A 10.0.0.1"],
    ["nbtstat -r", " nbtstat/R"],
    ["nbtstat -rr", "nbtstat -RR"],
    ["grep -i fehler app.log", "sudo grep -I fehler app.log"],
    ["ls -l", "sudo  ls -L"],
    ["grep -i ERROR syslog", "grep -I ERROR syslog"],
    ["ls -la", "ls -lA"],
    ["ls -lh", "ls -lhS"],
    ["cat /etc/resolv.conf", "cat /etc/resolv.conf//"],
    ["cat notiz.txt", "cat notiz.txt/"],
    ["rm alt", "rm --recursive alt"],
  ])("Loesung „%s“, Eingabe „%s“", (loesung, ein) => {
    expect(befehlSchluessel(ein)).not.toBe(befehlSchluessel(loesung));
  });
});
