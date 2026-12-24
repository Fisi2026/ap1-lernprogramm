/* Z480 (23.12.2026, Nutzer-Auftrag): Ein Schreibfehler des Lerners kostet keine Punkte, aber nie zaehlt dadurch etwas Falsches.
   Gegen den Stand davor geprueft: mit ausgeschalteter Regel (`schalteSchreibregel(false)`) sind die Faelle unten falsch bewertet. */
import { afterEach, describe, expect, it } from "vitest";
import { gradeDropdownText, gradeLueckeTolerant } from "./bewertung";
import { befehlSchluessel } from "./befehl";
import { gradeTeilpunkte } from "./freitext";
import { FRAGEN } from "@/daten/laden";
import { enthaeltTippfehler, istDreher, istTippfehler, istVerneinungstippfehler, lueckeMitTippfehler, ohneArtikel, schalteSchreibregel } from "./tippfehler";
import { VERWECHSLUNG } from "./verwechslung";

const trifft = (antwort: string, ...pflicht: Array<string | string[]>) => {
  const b = gradeTeilpunkte(antwort, { schluesselbegriffe: { pflicht }, musterloesung: "" });
  return b.pflichtTreffer === b.pflichtGesamt;
};
afterEach(() => { schalteSchreibregel(true); });

describe("Buchstabenvergleich", () => {
  it.each([["vergleich", "vergliech"], ["vergleich", "vergleihc"], ["vergleich", "evrgleich"], ["verschluesselung", "verschluesslung"],
    ["verschluesselung", "verschluessselung"], ["firewall", "firewqll"], ["gebuehren", "gebhueren"], ["gebuehren", "gebhren"],
    ["dauer", "duaer"], ["dauer", "daer"], ["dauer", "dauuer"]])("%s = %s", (soll, ist) => {
    expect(istTippfehler(soll, ist)).toBe(true);
  });
  it.each([["wartung", "warnung"], ["ipconfig", "ifconfig"], ["anmeldung", "abmeldung"], ["aufnahme", "ausnahme"], ["annahme", "abnahme"], ["import", "export"],
    ["inkrementell", "differenziell"], ["raid5", "raid6"], ["ipv4adresse", "ipv6adresse"], ["dauer", "dater"], ["router", "routen"], ["https", "http"], ["raid", "riad"], ["smtp", "smpt"],
    ["nichts", "nicht"], ["einer", "keiner"], ["vergleich", "vregliech"], ["vergleich", "vergleich"], ["vergleich", "xvergleichx"]])("%s ist nicht %s", (soll, ist) => {
    expect(istTippfehler(soll, ist)).toBe(false);
  });
  it("Dreher nur bei zwei Nachbarn und gleichem Rest", () => {
    expect([istDreher("abcd", "abdc"), istDreher("abcd", "bacd"), istDreher("abcd", "abcd"), istDreher("abcd", "acbx"), istDreher("abcd", "abc"), istDreher("abcd", "abcx")])
      .toEqual([true, true, false, false, false, false]);
  });
  it("Beugung und Zusammensetzung", () => {
    expect(enthaeltTippfehler("kuenftig", "kuenfitgen")).toBe(true);
    expect(enthaeltTippfehler("verschluesselung", "verschlusselungsverfahren")).toBe(true);
    expect(enthaeltTippfehler("projekt", "porjektes")).toBe(true);
    expect(enthaeltTippfehler("projekt", "porjektleitungsteam")).toBe(false);   // unter 8 Buchstaben nur Beugung
    for (const [soll, wort] of [["verschluesseln", "unverschluesselt"], ["kompetenz", "inkompetent"], ["symmetrisch", "asymetrisch"], ["verschluesselt", "serverschluessel"],
      ["emulation", "simulation"], ["paritaet", "batteriekapazitaet"], ["verbindung", "herstellerbindung"], ["ergebnis", "zwischenergebins"]] as const) expect(enthaeltTippfehler(soll, wort), wort).toBe(false);
    expect(enthaeltTippfehler("dauer", "duaerhaft")).toBe(false);
  });
});

describe("offene Antworten", () => {
  it("ein Schreibfehler kostet nichts, vorher schon", () => {
    const faelle: Array<[string, string]> = [["Die Daten werden vershclüsselt übertragen", "verschlüsselt"], ["Der Meilenstein hat die Duaer null", "Dauer"],
      ["feste Ansprechpatrner im Betrieb", "Ansprechpartner"], ["schützt vor Dateverlsut und Datenevrlust", "Datenverlust"], ["Das ist ein Datenschutz Grundvreordnung Verstoß", "DSGVO"]];
    for (const [a, b] of faelle) expect(trifft(a, b), a).toBe(true);
    schalteSchreibregel(false);
    expect(faelle.filter(([a, b]) => trifft(a, b)).length).toBe(0);
  });
  it("andere Woerter zaehlen nicht mehr mit", () => {
    const faelle: Array<[string, string]> = [["Es gibt eine Warnung", "Wartung"], ["Das Routing und die Routen", "Router"], ["ein guter Service", "Server"], ["HTTP reicht", "HTTPS"], ["asymmetrisch", "symmetrisch"],
      ["Die Rechner sehen neu aus", "Berechtigungen"], ["Die Rechnung ist bezahlt", "Rechte"], ["Rechte vergeben", "Rechner"]];
    for (const [a, b] of faelle) expect(trifft(a, b), a).toBe(false);
    schalteSchreibregel(false);
    expect(faelle.filter(([a, b]) => trifft(a, b)).length).toBe(faelle.length);
  });
  it("das Fachwort selbst trifft weiter", () => {
    for (const [a, b] of [["http ok", "http"], ["Router tauschen", "Router"], ["zwei Servern", "Server"], ["symmetrische Verfahren", "symmetrisch"], ["HTTPS", "https"], ["die Rechte stimmen", "Berechtigungen"], ["zwei Rechnern", "Rechner"]] as const) expect(trifft(a, b), a).toBe(true);
  });
  it("„nicht“ am Ende eines Satzes oder Teilsatzes verneint nicht das naechste Wort", () => {
    for (const s of ["Sonst klappt es nicht. Werkzeug muss er bezahlen", "Allein geht es nicht, Werkzeug braucht man auch", "Geht das nicht? Werkzeug hilft"]) expect(trifft(s, "Werkzeug"), s).toBe(true);
    for (const s of ["nicht Werkzeug", "nicht.Werkzeug", "Das ist kein Werkzeug", "Man braucht keine Werkzeuge. Hammer reicht"]) expect(trifft(s, "Werkzeug"), s).toBe(false);
    schalteSchreibregel(false);
    expect(trifft("Sonst klappt es nicht. Werkzeug muss er bezahlen", "Werkzeug")).toBe(false);
  });
  it("eine verschriebene Verneinung bleibt eine Verneinung", () => {
    for (const n of ["nicht", "nciht", "nihct", "nich", "keine", "kiene", "keien", "ohne", "ohen", "nichr", "kene", "ohme"]) expect(trifft(`Die Daten sind ${n} Verschlüsselung`, "Verschlüsselung"), n).toBe(false);
    for (const w of ["nicht", "keine", "ohne", "sicht", "klein", "eine", "seine"]) expect(istVerneinungstippfehler(w), w).toBe(false);
    expect(trifft("nciht Verschlsselung", "Verschlüsselung")).toBe(false);
  });
});

describe("Luecken", () => {
  it("Dreher und Artikel zaehlen, andere Woerter und Ziffern nicht", () => {
    expect(gradeLueckeTolerant(["Agenda"], "Agneda")).toBe(true);
    expect(gradeLueckeTolerant(["Agenda"], "Ageda")).toBe(true);
    expect(gradeLueckeTolerant(["Artvollmacht"], "die Artvollmacht")).toBe(true);
    expect(gradeLueckeTolerant(["Artvollmacht"], "eine Atrvollmacht")).toBe(true);
    expect(gradeLueckeTolerant(["Kontinuierliche Verbesserung"], "kontinuierliche Verbedserung")).toBe(true);
    expect(gradeLueckeTolerant(["Wartung"], "Warnung")).toBe(false);
    expect(gradeLueckeTolerant(["die Analyse"], "nie Analyse")).toBe(false);
    expect(gradeLueckeTolerant(["ISO 27001"], "IOS 27001")).toBe(false);
    expect(gradeLueckeTolerant(["Agenda"], "")).toBe(false);
    expect(lueckeMitTippfehler("plan do check act", "plan do chekc")).toBe(false);
    expect([ohneArtikel("die usv"), ohneArtikel("die"), ohneArtikel("dienst")]).toEqual(["usv", "die", "dienst"]);
  });
  it("Auswahl als Text: eine falsche Option gewinnt nie", () => {
    const f = { luecken: [{ optionen: ["Verwaltungen", "Verwaltunger"], loesung: 0 }] };
    expect(gradeDropdownText(f, ["Verwaltugnen"])).toBe(true);
    expect(gradeDropdownText(f, ["Verwaltunger"])).toBe(false);
    expect(gradeDropdownText({ luecken: [{ loesung: 0, optionen: ["Firewall"] }] }, ["Firewlal"])).toBe(true);
  });
  it("Befehle bleiben streng", () => { expect(befehlSchluessel("ipcnofig /all")).not.toBe(befehlSchluessel("ipconfig /all")); });
});

it("im Pool: keine Loesung einer Luecke gilt mit Toleranz fuer eine andere Luecke derselben Frage", () => {
  const ab: string[] = [];
  for (const f of FRAGEN as unknown as Array<{ id: string; typ: string; luecken?: string[][] }>) {
    if (f.typ !== "lueckentext" || !f.luecken) continue;
    f.luecken.forEach((l, i) => f.luecken!.forEach((m, j) => { if (i !== j && !l.some((a) => m.includes(a)) && m.some((a) => l.some((s) => lueckeMitTippfehler(s.toLowerCase(), a.toLowerCase()) && !a.toLowerCase().startsWith(s.toLowerCase()) && !s.toLowerCase().startsWith(a.toLowerCase())))) ab.push(`${f.id} ${i}/${j}`); }));
  }
  expect(ab).toEqual([]);
  expect(VERWECHSLUNG.size).toBeGreaterThan(3000);
});
