/* KZ3 (24.12.2026): gemeldete Luecken der Bewerter aus der vierten Runde, je Fall richtig UND falsch. */
import { describe, expect, it } from "vitest";
import { befehlSchluessel } from "./befehl.ts";
import { konsoleZeilen, type BewertbareFrage } from "./bewertung.ts";
import { gradeTeilpunkte, normFreitext } from "./freitext.ts";
import { codeZeile } from "./neutypen/code_norm.ts";
import { FELDER } from "./neutypen/felder.ts";
import { RECHENWEG } from "./neutypen/rechenweg.ts";
import { FRAGEN } from "@/daten/laden";
import { betragLesbar, einzigeZahl } from "./neutypen/zahlfeld.ts";
import { DIAGRAMM } from "./neutypen/diagramm.ts";
import type { NeuFrage } from "./neutypen/vertrag.ts";

const weg = (wert: number, einheit: string): NeuFrage => ({ typ: "rechenweg", einheit, zwischen: [], ergebnis: { id: "e", wert, punkte: 2 } }) as unknown as NeuFrage;
const urteil = (wert: number, einheit: string, ergebnis: string) => RECHENWEG.bewerte(weg(wert, einheit), { zeilen: [], ergebnis })[0]!;

describe("Ergebnisfeld des Rechenwegs", () => {
  it.each([
    [18, "Tage", "Tag 18"], [18, "Tage", "SEZ = Tag 18"], [3360, "€", "Angebot netto 3.360 Euro"], [3360, "€", "macht 3.360 € ohne Steuer"],
    [4508, "€", "4.508 Eruo"], [4, "Tage", "Gesamtpuffer 4 Tage"], [8.76, "Std.", "max. 8,76 Std."], [4.4, "GB", "so 4,4 GB braucht man"],
    [24.49, "%", "ca 24,49%"],
  ])("%d %s: „%s“ wird zum Bestätigen vorgeschlagen", (w, e, t) => {
    expect(urteil(w, e, t)).toMatchObject({ vorschlag: true, sicher: false });
  });
  it.each([[1530, "€", "1.530,- €"], [14000, "€", "14 T€"], [2400, "€", "2,4 T€"], [120, "%", "120 v. H."], [2400, "€", "€ 2.400,-"]])("%d %s: „%s“ zählt", (w, e, t) => {
    expect(urteil(w, e, t).vorschlag).toBe(true);
  });
  it.each([
    [18, "Tage", "Tag 17"], [18, "Tage", "18 Wochen"], [3360, "€", "nicht 3.360 €"], [3360, "€", "3.360 € statt 4.000 €"], [3360, "€", "mehr als 3.360 €"],
    [4.4, "GB", "macht 4,4 MB"], [4.4, "GB", "das sind 4,4 kVA"], [4, "Tage", "4 oder 5 Tage"], [3360, "€", "3.360 + Steuer"], [8.76, "Std.", "Minuten: 8,76"],
    [14, "€", "14 T€"], [120, "%", "1,2 v. H."], [3360, "€", "3.360 $"], [3360, "€", "macht 3.360 kWh"],
    [3360, "€", "-€ 3.360"], [3360, "€", "− rund 3.360 €"], [3360, "€", "CHF 3.360"], [3360, "€", "$ 3.360"], [3360, "€", "ein Drittel von 3.360 €"], [3360, "€", "zzgl. 3.360 €"], [5, "A", "mA 5"], [3360, "€", "1.529 insgesamt"],
  ])("%d %s: „%s“ zählt nicht", (w, e, t) => {
    expect(urteil(w, e, t).vorschlag).toBe(false);
  });
  it("17,99 Tage sind nicht 18, 1.529,11 € sind nicht 1.529,10 €", () => {
    expect(urteil(18, "Tage", "17,99").vorschlag).toBe(false);
    expect(urteil(1529.1, "€", "1.529,11").vorschlag).toBe(false);
    expect(urteil(18, "Tage", "18,00").vorschlag).toBe(true);
  });
  it("„Prozent“ in der Rechenzeile gilt wie „%“", () => {
    const f = { typ: "rechenweg", einheit: "%", zwischen: [], ergebnis: { id: "e", wert: 2.04, punkte: 2 } } as unknown as NeuFrage;
    for (const e of ["%", "Prozent"]) expect(RECHENWEG.bewerte(f, { zeilen: ["0,02 / 0,98 = 2,04 " + e], ergebnis: "2,04" })[0]).toMatchObject({ vorschlag: true, sicher: true });
  });
  it("Hilfen lassen Unklares unverändert", () => {
    expect(einzigeZahl("keine Zahl", "€")).toBe("keine Zahl");
    expect(einzigeZahl("3 4", "")).toBe("3 4");
    expect(betragLesbar("0,0005 T€")).toBe("0,0005 T€");
  });
});

describe("Konsole", () => {
  const frage = (...akzeptiert: string[]) => ({ aufgaben: [{ akzeptiert }] }) as unknown as BewertbareFrage;
  const zaehlt = (f: BewertbareFrage, e: string) => konsoleZeilen(f, [e])[0];
  it("ping: der Schalter des anderen Systems zählt nicht", () => {
    const win = frage("ping 8.8.8.8", "ping -n 4 8.8.8.8"), linux = frage("ping -c 4 8.8.8.8");
    expect(["ping -c 4 8.8.8.8", "ping 8.8.8.8 -c 4"].map((e) => zaehlt(win, e))).toEqual([false, false]);
    expect(["ping 8.8.8.8", "ping /n 4 8.8.8.8", "PING -N 4 8.8.8.8"].map((e) => zaehlt(win, e))).toEqual([true, true, true]);
    expect(["ping -n 4 8.8.8.8", "sudo ping -c 4 8.8.8.8"].map((e) => zaehlt(linux, e))).toEqual([false, true]);
  });
  it.each([["ls -l", "ls -L"], ["grep -i error x", "grep -I error x"], ["pwd -P", "pwd -p"], ["chmod -R 755 x", "chmod -r 755 x"], ["du --max-depth 1 /var", "du 1 --max-depth /var"], ["ls -l | grep -v x", "ls -l | grep -V x"]])("„%s“ ist nicht „%s“", (a, b) => {
    expect(befehlSchluessel(a)).not.toBe(befehlSchluessel(b));
  });
  it.each([
    ["rm -r /tmp/x", "rm -R /tmp/x"], ["cp -R a b", "cp -r a b"], ["grep -R x y", "grep -r x y"], ["rm -rf x", "RM -fR x"], ["ls -l", "LS -L"], ["kill -TERM 1", "kill -term 1"], ["netstat -an", "netstat -AN"],
    ["rm --recursive --force /tmp/x", "rm --force --recursive /tmp/x"], ["systemctl status sshd --no-pager", "systemctl --no-pager status sshd"],
  ])("„%s“ = „%s“", (a, b) => { expect(befehlSchluessel(a)).toBe(befehlSchluessel(b)); });
  it("Schrägstrich hinter einer Datei bleibt ein Fehler, hinter einem Ordner nicht", () => {
    expect(befehlSchluessel("mv bericht.txt /home/p/bericht.txt/")).not.toBe(befehlSchluessel("mv bericht.txt /home/p/bericht.txt"));
    expect(befehlSchluessel("cd /etc/ssh.d/")).toBe(befehlSchluessel("cd /etc/ssh.d"));
  });
});

describe("Begriffe", () => {
  const f = (b: string) => ({ schluesselbegriffe: { pflicht: [[b, "zzzz"]], kuer: [] } }) as unknown as Parameters<typeof gradeTeilpunkte>[1];
  const treffer = (b: string, t: string) => gradeTeilpunkte(t, f(b)).stufe === "richtig";
  it("„Punkte × Gewichtung“ ist mal, nicht plus", () => {
    for (const t of ["Punkte × Gewichtung", "Punkte mal Gewichtung", "Punkte * Gewichtung"]) expect(treffer("Punkte × Gewichtung", t)).toBe(true);
    for (const t of ["Punkte plus Gewichtung", "Punkte geteilt durch Gewichtung", "Punkte + Gewichtung"]) expect(treffer("Punkte × Gewichtung", t)).toBe(false);
  });
  it("Genderstern ist kein Malzeichen", () => { expect(normFreitext("Mitarbeiter*innen")).toBe("mitarbeiter innen"); });
  it("„Lizenskosten“ ist nur ein Schreibfehler", () => {
    expect(treffer("Lizenzkosten", "keine Lizenskosten")).toBe(treffer("Lizenzkosten", "keine Lizenzkosten"));
    expect(treffer("keine Lizenz", "man braucht keine Lizens")).toBe(true);
  });
  it("„Falschlieferung“ aus der Frage trifft „falsche Ware“ nicht", () => {
    expect(treffer("falsche Ware", "Falschlieferung heißt, die Ware ist beschädigt")).toBe(false);
    expect(treffer("falsche Ware", "Es wird falsche Ware geliefert")).toBe(true);
  });
});

describe("Code, Felder, Diagramm", () => {
  it("Pseudocode: „:=“, „&&“ und „!“ sind Schreibweisen", () => {
    expect(codeZeile("summe := summe + 1;")).toBe(codeZeile("summe = summe + 1"));
    expect(codeZeile("wenn a && !ok dann")).toBe(codeZeile("WENN a and not ok DANN"));
    expect(codeZeile("wenn a := 3 dann")).not.toBe(codeZeile("wenn a = 3 dann"));
    expect(codeZeile("else if x := 5")).not.toBe(codeZeile("else if x = 5"));
    expect(codeZeile("wenn a = 3 dann")).not.toBe(codeZeile("wenn a == 3 dann"));
  });
  it("M04-992: die abgeschriebene Adresse zählt nicht", () => {
    const frage = FRAGEN.find((x) => x.id === "M04-992") as unknown as NeuFrage;
    const zaehlt = (v6: string, mac: string) => Object.fromEntries(FELDER.bewerte(frage, { v6, mac }).map((u) => [u.id, u.vorschlag]));
    expect(zaehlt("2001:0db8:0000:0000:0000:0000:0000:00a1", "00-1B-44-11-3A-B7")).toMatchObject({ v6: false, mac: false });
    expect(zaehlt("2001:DB8::A1", "00:1B:44:11:3A:B7")).toMatchObject({ v6: true, mac: true });
  });
  it("M04-872: vertauschte oder umgedrehte Bedingungen bekommen keinen Vorschlag", () => {
    const frage = FRAGEN.find((x) => x.id === "M04-872") as unknown as NeuFrage;
    const muster = DIAGRAMM.loesung(frage) as { knoten: { id: string; art: string }[]; kanten: { von: string; nach: string; name?: string }[] };
    const e = muster.knoten.find((k) => k.art === "entscheidung")!.id;
    const [ja, sonst] = ["500", "sonst"].map((t) => muster.kanten.findIndex((k) => k.von === e && k.name?.includes(t)));
    const urteile = (namen: Record<number, string>) => {
      const u = DIAGRAMM.bewerte(frage, { ...muster, kanten: muster.kanten.map((k, i) => (namen[i] ? Object.assign({}, k, { name: namen[i] }) : k)) });
      return ["f2", "f3"].map((id) => u.find((x) => x.id === id)!.vorschlag);
    };
    expect(urteile({})).toEqual([true, true]);
    expect(urteile({ [ja!]: "sonst", [sonst!]: "Betrag > 500 €" })).toEqual([false, false]);
    expect(urteile({ [ja!]: "Betrag < 500 €" })).toEqual([false, true]);
    expect(urteile({ [ja!]: "teurer als 500 €" })).toEqual([true, true]);
  });
});
