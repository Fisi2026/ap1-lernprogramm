/* Zugprobe Fragenqualitaet (10.12.2026, Nutzer-Entscheid „alle frage-nutzer-Funde umsetzen“), Teil Code A:
   Bewertung, Freitext, Generatoren. Je Fund aus docs/befunde/zugprobe_2026-12/befund_P3*.md ein Test, wo moeglich
   an der ECHTEN Pool-Frage (instanziiert). Liste Fund → Codestelle → Test: docs/befunde/zugprobe_2026-12/umsetzung_code_a.md. */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { instanziiere } from "./instanz";
import { grade, gradeLuecke, gradeKonsole, gradeKalkulation, gradeRechenassistent, gradeTrace, gradeDropdownText, zahlMitEinheit } from "./bewertung";
import { gradeTeilpunkte, einschaetzen } from "./freitext";
import { zahlAusText } from "./zahlen";
import { genDatenmengen, genRaid, genUebertragung, genZahlensysteme, type Generatoraufgabe } from "./generatoren";
import { bewerteZufall, type Zufallsaufgabe } from "./generator";
/** Wie `aufgabeDerArt`: die Generator-Form plus Kopf-Felder, die die Bewertung nicht liest. */
const als = (g: Generatoraufgabe) => ({ ...g, id: "T", modul: "M", thema: "T", pruefungsteil: "AP1", schwierigkeit: 1, generatorArt: "T" }) as Zufallsaufgabe;

function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Testzugriff auf Pool-Felder je Typ
type Roh = any;
const frage = (id: string): Roh => {
  const f = FRAGEN.find((x) => x.id === id);
  if (!f) throw new Error("Frage fehlt: " + id);
  return instanziiere(f);
};
const konsole = (...akz: string[][]) => ({ aufgaben: akz.map((akzeptiert) => ({ prompt: "x", akzeptiert })) });

describe("P3: Zahl ohne Tausenderpunkt (M03-315, M03-224, M03-722, M08-302)", () => {
  it("„35000“ ist 35.000, „35“ bleibt falsch (Entscheid BUILD_LOG 405)", () => {
    expect(gradeLuecke(["35.000"], "35000")).toBe(true);
    expect(gradeLuecke(["35.000"], "35.000,00")).toBe(true);
    expect(gradeLuecke(["35.000"], "35 000")).toBe(true);
    expect(gradeLuecke(["35.000"], "35")).toBe(false);
    expect(gradeLuecke(["1.000"], "1")).toBe(false);
    expect(gradeLuecke(["35000"], "35.000")).toBe(true);
  });
  it("„1,500“ ist 1,5 und nicht 1.500; IP-Adressen und Versionen sind keine Zahl", () => {
    expect(gradeLuecke(["1500"], "1,500")).toBe(false);
    expect(gradeLuecke(["1,5"], "1.500")).toBe(false);
    expect(zahlMitEinheit("192.168.100.0")).toBeNull();
    expect(zahlMitEinheit("7.1")).toBeNull();
    expect(gradeLuecke(["0,931", "0.931"], "931")).toBe(false);   /* pruefer 10.12.: „0.931“ ist keine Tausendergruppe */
    expect(gradeLuecke(["19216810"], "192.168.1.0")).toBe(false);
  });
  it("M03-315 (trace): Werte ohne Tausenderpunkt", () => {
    const f = frage("M03-315");
    const ein = (f.zeilen as string[][]).map((z) => z.map((c) => c.replace(/\./g, "")));
    expect(gradeTrace(f, ein)).toBe(true);
    expect(gradeTrace(f, ein.map((z) => z.map((c) => c.replace(/000$/, ""))))).toBe(false);
  });
  it("M03-224, M03-722, M08-302 (dropdown im Freitext-Modus)", () => {
    expect(gradeDropdownText(frage("M03-224"), ["1000", "11000"])).toBe(true);
    expect(gradeDropdownText(frage("M03-722"), ["1024", "1000", "Gibi", "Tebi"])).toBe(true);
    expect(gradeDropdownText(frage("M08-302"), ["unbeschränkte", "unbeschränkte", "50000"])).toBe(true);
    expect(gradeDropdownText(frage("M08-302"), ["unbeschränkte", "unbeschränkte", "50"])).toBe(false);
  });
});

describe("P3: Prozentsatz mit %-Zeichen (M07-536 s2, M07-543 s2)", () => {
  for (const id of ["M07-536", "M07-543"]) {
    it(id + ": „0,05 %“ gilt wie „0,05“", () => {
      const f = frage(id);
      const werte = (f.schritte as Array<{ wert: number }>).map((s) => String(s.wert).replace(".", ","));
      expect(gradeRechenassistent(f, werte)).toBe(true);
      const mitProzent = [...werte]; mitProzent[1] = werte[1] + " %";
      expect(gradeRechenassistent(f, mitProzent)).toBe(true);
      const hundertstel = [...werte]; hundertstel[1] = String(Number(werte[1]!.replace(",", ".")) / 100).replace(".", ",");
      expect(gradeRechenassistent(f, hundertstel)).toBe(false);
    });
  }
  it("Schritt ohne Einheit „%“ und Soll < 1: „25 %“ bleibt 0,25 (A130 FT V8)", () => {
    expect(gradeRechenassistent({ schritte: [{ wert: 0.25 }] }, ["25 %"])).toBe(true);
  });
});

describe("P3: Strich-Zelle und Minus", () => {
  it("M01-514: „-“, „—“, „keine“ fuer „–“; leer bleibt falsch", () => {
    const f = frage("M01-514");
    const z = f.zeilen as string[][];
    for (const strich of ["-", "—", "keine", "kein"]) expect(gradeTrace(f, z.map((r) => r.map((c) => (c === "–" ? strich : c)))), strich).toBe(true);
    expect(gradeTrace(f, z.map((r) => r.map((c) => (c === "–" ? "" : c))))).toBe(false);
    expect(gradeLuecke(["A"], "-")).toBe(false);
    expect(gradeLuecke(["kein"], "-")).toBe(false);
  });
  it("kalkulation: „−200“, „–200“, „- 200 €“, „+800“", () => {
    const f = { zeilen: [[{ loesung: ["-200"] }, { loesung: ["800"] }]] };
    for (const m of ["−200", "–200", "- 200 €", "-200"]) expect(gradeKalkulation(f, { "0,0": m, "0,1": "+800" }), m).toBe(true);
    expect(gradeKalkulation(f, { "0,0": "200", "0,1": "800" })).toBe(false);
  });
  it("M07-941: „7,50“ und „7,50 %“ fuer „7,5 %“", () => {
    const f = frage("M07-941");
    expect(gradeKalkulation(f, { "2,1": "1500", "3,1": "7,50" })).toBe(true);
    expect(gradeKalkulation(f, { "2,1": "1500", "3,1": "7,50 %" })).toBe(true);
    expect(gradeKalkulation(f, { "2,1": "1500", "3,1": "7,6" })).toBe(false);
  });
  it("rechenassistent: Minus-Varianten", () => {
    expect(gradeRechenassistent({ schritte: [{ wert: -2000 }] }, ["−2.000"])).toBe(true);
    expect(gradeRechenassistent({ schritte: [{ wert: -2000 }] }, ["– 2000"])).toBe(true);
    expect(gradeRechenassistent({ schritte: [{ wert: 800 }] }, ["+800"])).toBe(true);
    expect(gradeRechenassistent({ schritte: [{ wert: -2000 }] }, ["2000"])).toBe(false);
  });
});

describe("P3-Rest: Lueckentext Zahl + Einheit (M04-058, M06-552, M06-092, M06-045, M06-551, M06-028)", () => {
  /* M03-783 ist seit Runde 426 rechenweg; im Pool gibt es keine lueckentext-Frage mit Zahl >= 1000 mehr (gemessen 17.12.).
     Den Tausenderpunkt-mit-Einheit-Fall prueft deshalb gradeLuecke an den frueheren M03-783-Luecken (Stand cf31626). */
  const usv = [["1200", "1200 W", "1.200"], ["1500", "1500 W", "1.500"], ["1875", "1875 VA", "1.875"]];
  it("Einheit nach der Zahl, Tausenderpunkt UND Einheit zusammen", () => {
    expect(grade(frage("M04-058"), ["4 Bits", "28", "240", "14 Hosts", "96"])).toBe(true);
    usv.forEach((l, i) => expect(gradeLuecke(l, ["1.200 W", "1.500 W", "1.875 VA"][i])).toBe(true));
    expect(grade(frage("M06-552"), ["18 TB", "15 Terabyte", "12", "9 TB"])).toBe(true);
    expect(grade(frage("M06-092"), ["4", "6", "2 Platten", "240 €"])).toBe(true);
    expect(grade(frage("M06-092"), ["4", "6", "2", "240 Euro"])).toBe(true);
    expect(grade(frage("M06-045"), ["16 TB", "2 Platten"])).toBe(true);
    expect(grade(frage("M06-028"), ["6 Terabyte", "4 TB"])).toBe(true);
    expect(grade(frage("M06-551"), ["12 Terabyte", "8", "2"])).toBe(true);
  });
  it("falsche Einheit, wenn die Loesung eine traegt, bleibt falsch; falsche Zahl auch", () => {
    expect(grade(frage("M06-028"), ["6 GB", "4"])).toBe(false);
    expect(gradeLuecke(usv[0], "1.200 VA")).toBe(false);
    expect(gradeLuecke(usv[0], "1.300 W")).toBe(false);
    expect(grade(frage("M06-552"), ["18 GB", "15", "12", "9"])).toBe(false);
    expect(grade(frage("M06-552"), ["19 TB", "15", "12", "9"])).toBe(false);
    expect(gradeLuecke(["240"], "240 Äpfel")).toBe(false);
  });
});

describe("P3-Rest: Norm-Jahr (M04-030, M05-113)", () => {
  it("„ISO 9001:2015“ = „ISO 9001“", () => {
    expect(grade(frage("M05-113"), ["DIN EN ISO 9000:2015", "ISO 9001:2015", "KVP"])).toBe(true);
    expect(gradeLuecke(["ISO 9001"], "ISO 9000:2015")).toBe(false);
    expect(gradeLuecke(["Stufe 1"], "Stufe 1:2015")).toBe(false);
    expect(gradeLuecke(["Stufen 1"], "Stufen 1:2015")).toBe(false);   /* pruefer 10.12.: Wortgrenze vor „en“ */
  });
});

describe("P3-Rest: Konsole (M04-231, M04-915, M04-982..987, M04-916, M04-914)", () => {
  const ok = (loesung: string, eingabe: string) => gradeKonsole(konsole([loesung]), [eingabe]);
  it("' und \" gleich, ohne Anfuehrungszeichen bleibt *.log falsch", () => {
    expect(ok("alias ll='ls -l'", 'alias ll="ls -l"')).toBe(true);
    expect(ok('grep "ERROR" /var/log/syslog', "grep 'ERROR' /var/log/syslog")).toBe(true);
    expect(ok('find /var/log -type f -name "*.log"', "find /var/log -type f -name *.log")).toBe(false);
  });
  it("Schraegstrich am Pfadende", () => {
    expect(ok("cd /var/log", "cd /var/log/")).toBe(true);
    expect(ok("mkdir -p /home/azubi/projekt", "mkdir -p /home/azubi/projekt/")).toBe(true);
    expect(ok("rm -r /tmp/altdaten", "rm -r /tmp/altdaten/")).toBe(true);
    expect(ok("cp -r /daten /backup", "cp -r /daten/ /backup/")).toBe(true);
    expect(ok("cd /", "cd /")).toBe(true);
    expect(ok("cd /var/log", "cd /var")).toBe(false);
  });
  it("kombinierte Schalter, chmod 0755, .service, kill-Standardsignal", () => {
    expect(ok("ls -l -a", "ls -la")).toBe(true);
    expect(ok("rm -rf /tmp/x", "rm -fr /tmp/x")).toBe(true);
    expect(ok("chmod 755 skript.sh", "chmod 0755 skript.sh")).toBe(true);
    expect(ok("systemctl status sshd", "systemctl status sshd.service")).toBe(true);
    expect(ok("kill 4321", "kill -15 4321")).toBe(true);
    expect(ok("kill 4321", "kill -term 4321")).toBe(true);
    expect(ok("kill 4321", "kill -9 4321")).toBe(false);
    expect(ok("chmod 755 skript.sh", "chmod 0644 skript.sh")).toBe(false);
    expect(ok("ipconfig /all", "ipconfig -all")).toBe(true);
  });
  it("nmcli: Langform = Kurzform", () => {
    expect(ok("nmcli d", "nmcli device")).toBe(true);
    expect(ok("nmcli c", "nmcli connection")).toBe(true);
    expect(ok("nmcli device status", "nmcli d status")).toBe(true);
    expect(ok("nmcli d", "nmcli c")).toBe(false);
  });
  it("M04-914: „genau 4 Pakete“ – Anzahl Pflicht, wenn die Loesung eine traegt", () => {
    const f = frage("M04-914");
    const mit = (ping: string) => gradeKonsole(f, ["ip a", ping, "ip r"]);
    expect(mit("ping -c 4 8.8.8.8")).toBe(true);
    expect(mit("ping 8.8.8.8 -c 4")).toBe(true);
    expect(mit("ping -c4 8.8.8.8")).toBe(true);
    expect(mit("ping 8.8.8.8")).toBe(false);
    expect(mit("ping -c 5 8.8.8.8")).toBe(false);
    expect(mit("ping -n 4 8.8.8.8")).toBe(false);   /* Linux: -n ist „numerisch“, nicht die Anzahl */
  });
  it("ohne Anzahl in der Loesung bleibt sie optional (A130 FT V5)", () => {
    expect(ok("ping 127.0.0.1", "ping -n 4 127.0.0.1")).toBe(true);
  });
});

describe("P3-Rest: Verneinung, deren richtige Aussage die Verneinung ist (M08-325)", () => {
  it("„Hoffmann ist kein Istkaufmann …“ trifft „Istkaufmann“, ohne „§ 1 HGB“ zu nennen", () => {
    const f = frage("M08-325");
    const a = "Hoffmann ist kein Istkaufmann, weil sein Betrieb keinen kaufmännisch eingerichteten Geschäftsbetrieb braucht. "
      + "Er ist Kleingewerbetreibender und kann sich als Kannkaufmann ins Handelsregister eintragen lassen.";
    const b = einschaetzen(a, f) as ReturnType<typeof gradeTeilpunkte>;
    expect(b.fehlendPflicht).toEqual([]);
    expect(b.stufe).toBe("richtig");
  });
  it("FT V1 gilt weiter, wo die Musterloesung den Begriff bejaht", () => {
    const f = { musterloesung: "Die Verschlüsselung schützt die Vertraulichkeit.", schluesselbegriffe: { pflicht: ["Verschlüsselung", "Vertraulichkeit"], kuer: [] } };
    expect(gradeTeilpunkte("Keine Verschlüsselung, die Vertraulichkeit ist egal.", f).pflichtTreffer).toBe(1);
    expect(gradeTeilpunkte("Verschlüsselung sichert Vertraulichkeit.", f).stufe).toBe("richtig");
  });
  it("ohne Musterloesung unveraendert", () => {
    expect(gradeTeilpunkte("kein Istkaufmann", { schluesselbegriffe: { pflicht: ["Istkaufmann"], kuer: [] } }).pflichtTreffer).toBe(0);
  });
});

describe("P3-Rest2: Generatoren", () => {
  it("zahlensysteme Binaer: 8 Bit mit fuehrenden Nullen, Vierergruppen von rechts (alle Ziehungen)", () => {
    let binaer = 0;
    for (let s = 1; s <= 1000; s++) {
      const f = als(genZahlensysteme(seed(s)));
      if (f.einheit !== "Binär" && !/bin/i.test(String(f.einheit))) continue;
      binaer++;
      const ziel = f.antwort![0]!;
      const byte = ziel.padStart(8, "0");
      const rechts = (b: string) => b.replace(/\B(?=(?:[01]{4})+$)/g, " ");
      for (const e of [ziel, byte, rechts(ziel), rechts(byte)]) expect(bewerteZufall(f, [e]), s + " " + e).toEqual([true]);
      expect(bewerteZufall(f, ["1" + byte]), s + " 9 Bit").toEqual([false]);
    }
    expect(binaer).toBeGreaterThan(100);
  });
  it("zahlensysteme Hex: Suffix „h“", () => {
    let hex = 0;
    for (let s = 1; s <= 1000; s++) {
      const f = als(genZahlensysteme(seed(s)));
      if (!/hex/i.test(String(f.einheit))) continue;
      hex++;
      const ziel = f.antwort![0]!;
      expect(bewerteZufall(f, [ziel + "h"])).toEqual([true]);
      expect(bewerteZufall(f, [ziel.toLowerCase() + "h"])).toEqual([true]);
      expect(bewerteZufall(f, [ziel + "hh"])).toEqual([false]);
    }
    expect(hex).toBeGreaterThan(100);
  });
  it("uebertragung, raid, datenmengen: Zahl + gefragte Einheit", () => {
    for (let s = 1; s <= 500; s++) {
      const u = als(genUebertragung(seed(s)));
      const sek = u.antwort![0]!;
      for (const e of [sek, sek + " s", sek + "s", sek + " Sekunden"]) expect(bewerteZufall(u, [e]), "u" + s + e).toEqual([true]);
      expect(bewerteZufall(u, [sek + " min"])).toEqual([false]);
      const r = als(genRaid(seed(s)));
      const gb = r.antwort![0]!;
      expect(bewerteZufall(r, [gb + " GB"]), "r" + s).toEqual([true]);
      expect(bewerteZufall(r, [gb + " TB"]), "r" + s).toEqual([false]);   /* 2000 TB ist nicht 2000 GB */
      const d = als(genDatenmengen(seed(s)));
      const z = d.antwort![0]!;
      expect(bewerteZufall(d, [z + " " + String(d.einheit)]), "d" + s + " " + z + " " + d.einheit).toEqual([true]);
    }
  });
});

/* Zugprobe-Rest (11.12.2026, S3): pruefer-„Sollte“ aus Code A – traegt die Loesung eine Einheit, die nicht in
   `EINHEITEN` steht (GiB, KiB, Mbit, Gibit, Sekunden), galt eine Zahl mit JEDER bekannten Einheit („7,45 GB“). */
describe("Zugprobe-Rest: Zahl mit falscher Einheit (pruefer Code A, Sollte)", () => {
  const FALSCH: Record<string, string[]> = { GB: ["MB", "TB"], GiB: ["GB", "MB"], KiB: ["KB", "MB"], Mbit: ["MB", "Bit"], "Gibit/s": ["GB", "Bit"] };
  it("datenmengen: falsche Einheit falsch, ohne Einheit und mit gefragter Einheit richtig (alle Varianten)", () => {
    const gesehen = new Set<string>();
    for (let s = 1; s <= 500; s++) {
      const d = als(genDatenmengen(seed(s)));
      const e = String(d.einheit);
      gesehen.add(e);
      for (const z of d.antwort!.filter((a) => /^[0-9.,]+$/.test(a))) {
        expect(bewerteZufall(d, [z]), s + " " + z).toEqual([true]);
        expect(bewerteZufall(d, [z + " " + e]), s + " " + z + " " + e).toEqual([true]);
        for (const f of FALSCH[e]!) expect(bewerteZufall(d, [z + " " + f]), s + " " + z + " " + f).toEqual([false]);
      }
    }
    expect([...gesehen].sort()).toEqual(Object.keys(FALSCH).sort());
  });
  it("uebertragung: Sekunden gefragt, „64 GB“ ist falsch", () => {
    for (let s = 1; s <= 200; s++) {
      const u = als(genUebertragung(seed(s)));
      const sek = u.antwort![0]!;
      expect(bewerteZufall(u, [sek + " GB"]), "u" + s).toEqual([false]);
      expect(bewerteZufall(u, [sek + " %"]), "u" + s).toEqual([false]);
    }
  });
  it("direkt an gradeLuecke; unbekannte Loesungseinheit gibt keinen Weg zu richtig", () => {
    expect(gradeLuecke(["7,45", "7,45 gib"], "7,45 GB")).toBe(false);
    expect(gradeLuecke(["7,45", "7,45 gib"], "7,45")).toBe(true);
    expect(gradeLuecke(["7,45", "7,45 gib"], "7,45 GiB")).toBe(true);
    expect(gradeLuecke(["100BaseT"], "100")).toBe(false);
    /* Loesung ganz ohne Einheit: weiter jede bekannte Einheit (M04-058 „4 Bits“) – die gefragte ist hier unbekannt */
    expect(gradeLuecke(["4"], "4 Bits")).toBe(true);
  });
  it("IPv4-artige Gruppen sind keine Zahl (pruefer Code A, Kann)", () => {
    expect(zahlMitEinheit("192.168.100.128")).toBeNull();
    expect(zahlMitEinheit("255.255.255.255")).toBeNull();
    expect(gradeLuecke(["192.168.100.128"], "192168100128")).toBe(false);
    expect(gradeLuecke(["255.255.255.255"], "255255255255")).toBe(false);
    expect(zahlMitEinheit("1.000.000.000")).toEqual({ wert: 1e9, einheit: "" });
    expect(gradeLuecke(["1.000.000.000"], "1000000000")).toBe(true);
  });
});

/* Nutzer-Entscheid 11.12.2026 (Fund S2/S3, befund_rechnen_alle.md): „Komma ≠ Tausender“ und „Zahlengleich zaehlt“. */
describe("Nutzer-Entscheid 11.12.2026: Komma und Tausenderpunkt", () => {
  it("Komma ≠ Tausender: „1,024“ ist falsch fuer 1.024; „1024“ und „1.024“ bleiben richtig", () => {
    expect(gradeLuecke(["1.024"], "1,024")).toBe(false);
    expect(gradeLuecke(["1.024"], "1024")).toBe(true);
    expect(gradeLuecke(["1.024"], "1.024")).toBe(true);
    expect(gradeLuecke(["35.000"], "35,000")).toBe(false);
    expect(gradeLuecke(["1,024"], "1.024")).toBe(false);   /* dieselbe Regel andersherum */
    expect(gradeLuecke(["1,024"], "1,024")).toBe(true);
    expect(gradeLuecke(["192.168.1.1"], "192,168,1,1")).toBe(true);   /* keine Zahl: wie bisher */
    const f = frage("M03-722");
    const l = f.luecken.findIndex((x: Roh) => JSON.stringify(x).includes("1.024"));
    expect(l).toBeGreaterThanOrEqual(0);
    const akz = Array.isArray(f.luecken[l].optionen) ? [f.luecken[l].optionen[f.luecken[l].loesung]] : f.luecken[l];
    expect(gradeLuecke(akz, "1,024")).toBe(false);
    expect(gradeLuecke(akz, "1024")).toBe(true);
  });
  it("Zahlengleich: „577.5“, „577,5“, „577,50“ gelten gleich, solange keine Tausendergruppe", () => {
    for (const e of ["577.5", "577,5", "577,50", "577.50", "577,500"]) expect(gradeLuecke(["577,50"], e), e).toBe(true);
    expect(gradeLuecke(["577,50"], "577.500")).toBe(false);   /* Tausendergruppe = 577500 */
    expect(gradeLuecke(["0,931"], "0.931")).toBe(true);
    expect(gradeLuecke(["460,80"], "460.8 €")).toBe(true);
    expect(gradeLuecke(["1.10"], "1.1")).toBe(false);   /* Loesungen lesen streng (Version) */
    expect(zahlMitEinheit("7.1")).toBeNull();
    expect(zahlMitEinheit("7.1", true)).toEqual({ wert: 7.1, einheit: "" });
  });
  it("Nutzer-Entscheid 14.12.2026: „1.019.60“ zaehlt als 1.019,60 (Punkt statt Komma vor den Cent)", () => {
    for (const e of ["1.019.60 €", "1.019.60", "1.019.6", "1.019,60 €", "1019.60"]) expect(gradeLuecke(["1.019,60 €"], e), e).toBe(true);
    expect(gradeLuecke(["−1.019,60"], "-1.019.60")).toBe(true);
    expect(gradeLuecke(["1.234.567,80"], "1.234.567.8")).toBe(true);
    for (const e of ["1.019.600", "1.019.61", "101960", "1.019.60 GB", "1.19.60", "0.019.60", "1,019.60"]) expect(gradeLuecke(["1.019,60 €"], e), e).toBe(false);
    expect(gradeLuecke(["192.168.100.64"], "192.168.100.65")).toBe(false);   /* Adresse bleibt Text */
    expect(gradeLuecke(["192.168.100.64"], "192.168.100.64")).toBe(true);
    expect(zahlMitEinheit("1.019.60")).toBeNull();   /* Loesungen lesen streng */
  });
  it.each([["1.019.60", 1019.6], ["-1.019.6", -1019.6], ["1.234.567.89", 1234567.89], ["1.019.600", 1019600], ["1.019,60", 1019.6], ["5.812.50 Euro", 5812.5], ["5.812.50.", 5812.5], ["5.812.50 euro", 5812.5], ["5.812.50 EURO", 5812.5], ["3.000 Euro", 3000], ["5.812.500 Euro", 5812500]])(
    "zahlAusText (Rechenassistent, Kalkulation): „%s“ = %d", (ein, soll) => { expect(zahlAusText(ein)).toBeCloseTo(soll, 9); });
  it("Kalkulation: Zelle 1.019,60 nimmt „1.019.60“, nicht „1.019.61“", () => {
    const f = { zeilen: [[{ loesung: ["1.019,60"] }]] } as unknown as Parameters<typeof gradeKalkulation>[0];
    expect(gradeKalkulation(f, { "0,0": "1.019.60" })).toBe(true);
    expect(gradeKalkulation(f, { "0,0": "1.019.65" })).toBe(false);
  });
});

/* Zugprobe-Rest (11.12.2026): die Kann-Punkte aus docs/befunde/zugprobe_2026-12/umsetzung_code_rest.md. */
describe("Zugprobe-Rest: Kann-Punkte", () => {
  it("gbit2gibit: „1863“ und „1.863“ sind nicht 1,863; „1,863“ und „0.931“ bleiben richtig", () => {
    const gesehen = new Set<string>();
    for (let s = 1; s <= 500; s++) {
      const d = als(genDatenmengen(seed(s)));
      if (d.einheit !== "Gibit/s") continue;
      const komma = d.antwort![0]!;
      gesehen.add(komma);
      expect(bewerteZufall(d, [komma]), komma).toEqual([true]);
      expect(bewerteZufall(d, [komma + " Gibit/s"]), komma).toEqual([true]);
      const punkt = komma.replace(",", "."), ohne = komma.replace(",", "");
      const tausender = !komma.startsWith("0,");
      expect(bewerteZufall(d, [punkt]), punkt).toEqual([!tausender]);
      expect(bewerteZufall(d, [punkt + " Gibit/s"]), punkt).toEqual([!tausender]);
      expect(bewerteZufall(d, [ohne]), ohne).toEqual([false]);
    }
    expect([...gesehen].sort()).toEqual(["0,931", "1,863", "3,725", "7,451"]);
  });
  it("IP-Form mit Einheit ist eine Menge, ohne Einheit eine Adresse", () => {
    expect(zahlMitEinheit("1.200.150.100 €")).toEqual({ wert: 1200150100, einheit: "eur" });
    expect(gradeLuecke(["1.200.150.100 €"], "1200150100")).toBe(true);
    expect(gradeLuecke(["1.200.150.100 €"], "1200150100 €")).toBe(true);
    expect(zahlMitEinheit("192.168.100.128")).toBeNull();
    expect(gradeLuecke(["192.168.100.128"], "192168100128")).toBe(false);
  });
});
