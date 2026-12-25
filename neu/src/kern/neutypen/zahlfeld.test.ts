import { describe, expect, it } from "vitest";
import { saubereZahl } from "./zahlfeld.ts";

describe("saubereZahl", () => {
  it.each<[string, string, number | null]>([
    ["12 Std.", "Std.", 12], ["12 Std", "Std.", 12], ["12Std.", "Std.", 12], ["12", "Std.", 12], ["12 Tage", "Std.", null],
    ["1.500 €", "€", 1500], ["1500 Euro", "€", 1500], ["1500 GB", "€", null], ["1500 falsch", "€", null], ["1 € €", "€", null],
    ["1.200.150.100 €", "€", 1200150100], ["10.0.0.0", "", null], ["192.168.100.200", "", null], ["10.0.0.0/8", "", null],
    ["45 KiB", "KiB", 45], ["45 KB", "KiB", null], ["45 KiB", "", 45], ["45 KB", "B", null], ["15 %", "%", 15],
    ["1,125", "", 1.125], ["1125", "", 1125], ["1.125", "", 1125], ["−200", "€", -200], ["- 200 €", "€", -200],
    ["", "€", null], ["€", "€", null],
    ["12 Stunden", "Std.", 12], ["12 h", "Std.", 12], ["12 Std.", "h", 12], ["1 Tag", "Tage", 1], ["12 min", "Std.", null], ["5 Min.", "min", 5], ["3 Stück", "Stk.", 3],
    ["100 MB/s", "MB/s", 100], ["100 mb/s", "MB/s", 100], ["100 Mb/s", "MB/s", null], ["100 mbit/s", "MB/s", null], ["100 Mbit/s", "MB/s", null],
    ["100 MBit/s", "Mbit/s", 100], ["100 Mb/s", "Mbit/s", 100], ["100 MB", "Mbit", null], ["100 Mb", "MB", null], ["45 kb", "KB", 45], ["45 kB", "KB", 45],
    ["5 mW", "MW", null], ["5 mw", "MW", 5], ["8 MITARBEITER", "Mitarbeiter", 8], ["12 m2", "m2", 12], ["12 m3", "m2", null],
  ])("„%s“ im Feld „%s“ → %s", (eingabe, einheit, soll) => expect(saubereZahl(eingabe, einheit)).toBe(soll));
  it("kein Text", () => { expect(saubereZahl(undefined)).toBeNull(); expect(saubereZahl({})).toBeNull(); expect(saubereZahl(12)).toBe(12); });
});

/* KZ1 (23.12.2026): Schreibweisen aus der dritten Pruefung (Z312, Z314), die als falsch galten. */
describe("saubereZahl: uebliche Schreibweisen derselben Einheit", () => {
  it.each<[string, string, number | null]>([
    ["8,33 Prozent", "%", 8.33], ["8,33 %", "Prozent", 8.33], ["192 sec", "s", 192], ["192 sec.", "Sekunden", 192],
    ["42 Mon.", "Monate", 42], ["0,75 Pkt.", "Punkte", 0.75], ["1 Punkt", "Punkte", 1],
    ["8,33 Prozent", "Punkte", null], ["42 Mon.", "min", null], ["5 sec", "min", null], ["5 Pkt.", "%", null],
  ])("%j im Feld %j → %s", (e, u, soll) => expect(saubereZahl(e, u)).toBe(soll));
});
