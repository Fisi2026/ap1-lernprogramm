/* T1 (PLAN_IHK_TYPEN 4.1, 2.7, Abschnitt 14 Nr. 9): Bewerter der Punkteliste. */
import { describe, expect, it } from "vitest";
import { PUNKTELISTE, pruefePunkteliste } from "./punkteliste.ts";
import { anteil, brauchtBestaetigung, erreicht, vorlaeufigBestaetigt } from "./vorschlag.ts";

const LISTE = {
  nennungen: 2,
  punkte: [
    { id: "p1", text: "Daten bleiben beim Plattenausfall erhalten", punkte: 2, begriffe: [["Ausfall", "ausfällt", "Plattenausfall"]] },
    { id: "p2", text: "Lesezugriffe werden schneller", punkte: 1, begriffe: [["schneller", "Geschwindigkeit"]] },
    { id: "p3", text: "Kapazität halbiert sich", punkte: 1, begriffe: [["Kapazität", "Speicherplatz"]] },
  ],
};
const MUSTER = "Bei RAID 1 bleiben die Daten bei einem Plattenausfall erhalten; Lesen wird schneller.";
const bewerte = (e: unknown, l: unknown = LISTE) => PUNKTELISTE.bewerte(l, e, MUSTER);
const vorschlaege = (e: unknown, l: unknown = LISTE) => bewerte(e, l).map((u) => u.vorschlag);
const befunde = (l: unknown): string[] => {
  const aus: string[] = [];
  pruefePunkteliste(l, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const alsTabelle = (e: unknown) => Object.fromEntries(bewerte(e).map((u) => [u.id, u.vorschlag]));

describe("Punkteliste – Bewerter", () => {
  it("Musterantwort erreicht das Maximum (n punktstaerkste), die Liste bleibt unveraendert", () => {
    const vorher = JSON.stringify(LISTE);
    expect(befunde(LISTE)).toEqual([]);
    expect(PUNKTELISTE.maximum(LISTE)).toBe(3);
    const l = PUNKTELISTE.loesung(LISTE);
    expect(l).toEqual(["Daten bleiben beim Plattenausfall erhalten", "Lesezugriffe werden schneller"]);
    expect(anteil(bewerte(l), alsTabelle(l), PUNKTELISTE.maximum(LISTE))).toBe(1);
    expect(JSON.stringify(LISTE)).toBe(vorher);
  });
  it("richtig, aber gleichwertig anders: zwei andere Kernpunkte, Anteil nach Punkten", () => {
    const e = ["Speicherplatz geht zur Hälfte verloren", "fällt eine Platte aus, läuft es weiter (Ausfall)"];
    expect(vorschlaege(e)).toEqual([true, false, true]);
    expect(anteil(bewerte(e), alsTabelle(e), 3)).toBe(1);
  });
  it("falsch: nichts erkannt, alle unsicher (der Lerner darf drehen)", () => {
    const u = bewerte(["Es ist bunt", "Es ist billig"]);
    expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([[false, false], [false, false], [false, false]]);
    expect(brauchtBestaetigung(u)).toBe(true);
  });
  it("leer (Nr. 9): alles sicher ✗, Anteil 0, nichts zu bestaetigen", () => {
    for (const e of [undefined, null, "", "  \n ", [], ["", " "], [5, {}], {}]) {
      const u = bewerte(e);
      expect(u.every((x) => x.sicher && !x.vorschlag)).toBe(true);
      expect(brauchtBestaetigung(u)).toBe(false);
      expect(anteil(u, {}, 3)).toBe(0);
    }
  });
  it("eine Nennung zaehlt nur fuer einen Kernpunkt; die staerkere Zuordnung gewinnt", () => {
    /* Nennung 1 trifft p1 und p2, Nennung 2 nur p2: die beste Zuordnung ist 1→p1, 2→p2. */
    const e = ["Ausfall egal und schneller", "schneller"];
    const u = bewerte(e);
    expect(u.map((x) => x.vorschlag)).toEqual([true, true, false]);
    expect(u.map((x) => x.grund)).toEqual(["erkannt in Nennung 1", "erkannt in Nennung 2", undefined]);
    /* Nur eine Nennung, die zwei Kernpunkte trifft: nur einer zaehlt, der punktstaerkere. */
    expect(vorschlaege(["Ausfall egal und schneller", ""])).toEqual([true, false, false]);
  });
  it("erweiternder Weg: eine spaetere Nennung macht den Platz fuer einen staerkeren Kernpunkt frei", () => {
    const liste = { nennungen: 2, punkte: [
      { id: "a", text: "Alpha", punkte: 2, begriffe: ["Alpha"] },
      { id: "b", text: "Beta", punkte: 1, begriffe: ["Beta"] },
    ] };
    /* Nennung 1 trifft a und b, Nennung 2 nur a: a→2, b→1. */
    expect(PUNKTELISTE.bewerte(liste, ["Alpha Beta", "Alpha"], "").map((u) => u.grund))
      .toEqual(["erkannt in Nennung 2", "erkannt in Nennung 1"]);
  });
  it("nur die ersten n Nennungen zaehlen", () => {
    expect(vorschlaege(["nichts", "nichts", "Plattenausfall"])).toEqual([false, false, false]);
  });
  it("Text statt Liste: je Zeile eine Nennung", () => {
    expect(vorschlaege("Plattenausfall\nschneller")).toEqual([true, true, false]);
  });
  it("ohne nennungen: der ganze Text gegen jeden Kernpunkt", () => {
    const frei = { punkte: LISTE.punkte };
    expect(PUNKTELISTE.maximum(frei)).toBe(4);
    expect(vorschlaege("Plattenausfall, schneller, Kapazität", frei)).toEqual([true, true, true]);
    expect(PUNKTELISTE.loesung(frei)).toHaveLength(3);
    expect(bewerte("schneller", frei).map((u) => u.grund)).toEqual([undefined, undefined, undefined]);
  });
  it("Verneinung zaehlt nicht (Regel von gradeTeilpunkte)", () => {
    expect(vorschlaege(["nicht schneller", ""])).toEqual([false, false, false]);
  });
  it("kaputte Daten werfen nicht", () => {
    for (const l of [undefined, null, 5, {}, { punkte: 3 }, { punkte: [null, { id: "x" }] }, { nennungen: "2", punkte: LISTE.punkte }]) {
      expect(() => PUNKTELISTE.bewerte(l, ["a"], undefined)).not.toThrow();
      expect(() => PUNKTELISTE.maximum(l)).not.toThrow();
    }
    expect(PUNKTELISTE.bewerte({ punkte: [null, { id: "x" }] }, ["a"], 3)).toEqual([]);
    expect(PUNKTELISTE.maximum({ nennungen: 0, punkte: LISTE.punkte })).toBe(4);
  });
  it("selbst aus dem Anteil (2.7)", () => {
    expect([1, 0.99, 0.5, 0.49, 0].map(PUNKTELISTE.selbst)).toEqual([true, null, null, false, false]);
  });
});

describe("Punkteliste – Fundstelle im freien Text (BR6)", () => {
  const FREI = { punkte: LISTE.punkte };
  const gruende = (e: string) => bewerte(e, FREI).map((u) => u.grund);
  it("nennt je erkanntem Kernpunkt den eigenen Satz, auch wenn die Aussage falsch ist", () => {
    expect(gruende("RAID 1 spiegelt z. B. zwei Platten. Bei einem Plattenausfall ist alles weg! Lesen geht schneller"))
      .toEqual(["gefunden in: „Bei einem Plattenausfall ist alles weg!“", "gefunden in: „Lesen geht schneller“", undefined]);
  });
  it("Zeilen trennen, Abkuerzungen und Zahlen nicht", () => {
    expect(gruende("Spiegelung\n- ab 1.000 Euro, d. h. teuer, aber schneller")[1]).toBe("gefunden in: „- ab 1.000 Euro, d. h. teuer, aber schneller“");
  });
  it("ein einziger Satz oder ueber Saetze verteilte Begriffe: keine Fundstelle", () => {
    expect(gruende("Bei Plattenausfall bleibt alles da.")).toEqual([undefined, undefined, undefined]);
    const zwei = { punkte: [{ id: "a", text: "Ausfall und Tempo", punkte: 1, begriffe: ["Ausfall", "Tempo"] }] };
    expect(bewerte("Der Ausfall schadet nicht. Das Tempo steigt.", zwei)).toEqual([{ id: "a", punkte: 1, vorschlag: true, sicher: false }]);
  });
  it("trennt nur im klaren Fall: ein zerschnittener Satz koennte das Gegenteil sagen (Gegenpruefung BR6)", () => {
    const b = { punkte: [{ id: "a", text: "Backup und Haftung", punkte: 1, begriffe: [["Backup", "Haftung", "Viren"]] }] };
    const zitat = (e: string) => bewerte(e, b)[0]?.grund;
    for (const satz of ["Das gilt ggf. nicht für die Haftung.", "Sie schützt nicht vor inkl. Viren.", "Das LAN ist sicher bzw. Backup bremst nur.",
      "Ab 5 Mio. Euro und am 10. Mai greift die Haftung.", "Nach § 5 Abs. 2 Nr. 1 greift die Haftung."]) {
      expect(zitat(satz), satz).toBeUndefined();
      expect(zitat(`Kurz gesagt. ${satz} Das war es.`), satz).toBe(`gefunden in: „${satz}“`);
    }
    expect(zitat("Kurz gesagt. Ich mache kein\nBackup. Ein Backup ist trotzdem Pflicht.")).toBe("gefunden in: „Ein Backup ist trotzdem Pflicht.“");
    expect(zitat("(Das ist klar.) Ein Backup fehlt.")).toBe("gefunden in: „Ein Backup fehlt.“");
    expect(zitat("Punkte:\n1. Strom\n2. Backup fehlt")).toBe("gefunden in: „2. Backup fehlt“");
  });
  it("sehr lange Saetze: lieber keine Fundstelle als eine abgeschnittene", () => {
    expect(gruende("Kurz. Schneller " + "x".repeat(300))).toEqual([undefined, undefined, undefined]);
  });
});

describe("Punkteliste – Pruefer", () => {
  it("meldet Kernpunkt-Texte, die ihre eigenen Begriffe nicht treffen", () => {
    expect(befunde({ punkte: [{ id: "a", text: "Etwas anderes", punkte: 1, begriffe: ["Redundanz"] }] }))
      .toEqual(["punkteliste.text (trifft die eigenen begriffe)"]);
  });
  it("Verneinung: Pruefer und Bewerter lesen denselben Muster-Text (pruefer-Fund 2)", () => {
    const liste = { punkte: [{ id: "a", text: "kein Datenverlust bei Plattenausfall", punkte: 1, begriffe: ["Datenverlust"] }] };
    expect(befunde(liste)).toEqual([]);
    expect(PUNKTELISTE.bewerte(liste, PUNKTELISTE.loesung(liste).join("\n"), "Die Platten sind gespiegelt.")[0]?.vorschlag).toBe(true);
    /* Die Musterloesung nennt den Begriff unverneint: dann ist die Verneinung falsch, in Pruefer und Bewerter. */
    const m = "Es droht Datenverlust.";
    const aus: string[] = [];
    pruefePunkteliste(liste, (f, ok) => { if (!ok) aus.push(f); }, m);
    expect(aus).toEqual(["punkteliste.text (trifft die eigenen begriffe)"]);
    expect(PUNKTELISTE.bewerte(liste, PUNKTELISTE.loesung(liste), m)[0]?.vorschlag).toBe(false);
  });
  it("punkte: nur die gueltigen Kernpunkte", () => {
    expect(PUNKTELISTE.punkte({ punkte: [LISTE.punkte[0], { id: "x" }] })).toEqual([{ id: "p1", nr: "1", text: LISTE.punkte[0]?.text }]);
    expect(PUNKTELISTE.punkte(null)).toEqual([]);
  });
  it("meldet die uebrigen Formfehler", () => {
    expect(befunde({ nennungen: 4, punkte: [{ id: "a", text: "", punkte: 0.3, begriffe: [] }, { id: "a" }] })).toEqual([
      "punkteliste.id (Text, eindeutig)", "punkteliste.text", "punkteliste.punkte (> 0, Vielfaches von 0,5)",
      "punkteliste.begriffe (nicht leer)", "punkteliste.nennungen (ganze Zahl ab 1, hoechstens die Zahl der Kernpunkte)",
    ]);
    expect(befunde(null)).toEqual(["punkteliste.punkte (nicht leer)"]);
  });
});

/* I12 (Nutzer-Entscheid 26.12.2026): Paare aus zwei Teilen, je Teil 1 Punkt. */
describe("PUNKTELISTE: Paare", () => {
  const teil = (id: string, paar: string, text: string, ...begriffe: string[]) => ({ id, paar, text, punkte: 1, begriffe: [[...begriffe, text]] });
  const PAARE = { nennungen: 2, punkte: [
    teil("p1a", "p1", "Arbeitsspeicher voll", "RAM"), teil("p1b", "p1", "Arbeitsspeicher aufrüsten", "erweitern", "tauschen"),
    teil("p2a", "p2", "Festplatte langsam", "HDD"), teil("p2b", "p2", "Festplatte ersetzen", "tauschen"),
    teil("p3a", "p3", "Überhitzung", "heiß"), teil("p3b", "p3", "Kühler reinigen", "Staub"),
  ] };
  const erkannt = (e: unknown) => PUNKTELISTE.bewerte(PAARE, e, "").filter((u) => u.vorschlag).map((u) => u.id);
  const summe = (e: unknown, b?: Record<string, boolean>) => {
    const u = PUNKTELISTE.bewerte(PAARE, e, "");
    return erreicht(u, b ?? vorlaeufigBestaetigt(u, {}), PUNKTELISTE.maximum(PAARE), PUNKTELISTE.hoechstens(PAARE, e));
  };
  it("die Teile heißen 1a, 1b, 2a …; Bestätigungen aus der Zeit vor den Paaren stören nicht", () => {
    expect(PUNKTELISTE.punkte(PAARE).map((p) => p.nr)).toEqual(["1a", "1b", "2a", "2b", "3a", "3b"]);
    expect(summe(["RAM erweitern", ""], { p1: true, p1a: true })).toBe(1);
  });
  it("ein Paar gibt 2 Punkte, eine Hälfte 1, das Maximum sind zwei Paare", () => {
    expect(PUNKTELISTE.maximum(PAARE)).toBe(4);
    expect(summe(["RAM zu klein, erweitern", "HDD, tauschen"])).toBe(4);
    expect(summe(["RAM zu klein", "HDD, tauschen"])).toBe(3);
    expect(summe(["RAM zu klein", "HDD"])).toBe(2);
    expect(summe(["Das Netzkabel ist lose", ""])).toBe(0);
  });
  it("der zweite Teil allein wird nicht vorgeschlagen, der Lerner darf ihn anhaken", () => {
    expect(erkannt(["Teil tauschen", ""])).toEqual([]);
    expect(summe(["Teil tauschen", ""], { p1b: true })).toBe(1);
  });
  it("eine Nennung gehört zu einem Paar, dieselbe Ursache zählt nicht zweimal", () => {
    expect(erkannt(["RAM, HDD tauschen", ""])).toEqual(["p1a", "p1b"]);
    expect(summe(["RAM erweitern", "RAM"])).toBe(2);
  });
  it("die Zuordnung sucht die höchste Summe, nicht die erste passende", () => {
    expect(erkannt(["RAM und HDD tauschen", "RAM"])).toEqual(["p1a", "p2a", "p2b"]);
  });
  it("halbe Paare belegen einen ganzen Platz: drei Ursachen in zwei Feldern sind 2 Punkte", () => {
    expect(summe(["RAM", "HDD"], { p1a: true, p2a: true, p3a: true })).toBe(2);
    expect(summe(["RAM", ""], { p1a: true, p2a: true })).toBe(1);
  });
  it("die Musterantwort erreicht das Maximum, die Prüfung nimmt nur vollständige Paare", () => {
    expect(summe(PUNKTELISTE.loesung(PAARE))).toBe(4);
    expect(befunde(PAARE)).toEqual([]);
    const PAAR = "punkteliste.paar (Text, mindestens zwei Teile, nur mit nennungen)";
    const [a, b] = PAARE.punkte;
    expect(befunde({ punkte: [a, b] })).toEqual([PAAR, "punkteliste.paar (mindestens nennungen, hoechstens 12 Nennungen zur Wahl)"]);
    expect(befunde({ nennungen: 1, punkte: [a] })).toEqual([PAAR]);
    expect(befunde({ nennungen: 2, punkte: [a, b] })).toEqual(["punkteliste.paar (mindestens nennungen, hoechstens 12 Nennungen zur Wahl)"]);
  });
});
