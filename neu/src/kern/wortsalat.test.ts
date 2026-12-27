/* B3 (22.12.2026): Fachwoerter ohne Aussage bekommen keinen Vorschlag, knappe Stichworte schon. */
import { describe, expect, it } from "vitest";
import { istNichtssagend, istWortsalat } from "./wortsalat";
import { einschaetzen } from "./freitext";
import { PUNKTELISTE } from "./neutypen/punkteliste";

const SALAT = "Backup Firewall Virenschutz Update Passwort Verschlüsselung Zugriff Protokoll Server";

describe("istWortsalat", () => {
  it.each([
    [SALAT, "Reihe von Nomen"],
    [SALAT + ".", "Schlusspunkt aendert nichts"],
    [SALAT.replaceAll(" ", ", "), "mit Kommas"],
    ["RAID 5 Parität Spiegelung Festplatte Controller 802.1X Ausfall Kapazität Hotspare", "Zahlen in Fachwoertern"],
    ["Backup Firewall Virenschutz Update Passwort Zugriff sicher regelmäßig", "genau drei Viertel gross, genau acht Woerter"],
  ])("erkennt: %s (%s)", (text) => expect(istWortsalat(text)).toBe(true));
  it.each([
    ["Backup Firewall Virenschutz Update Passwort Zugriff Protokoll", "nur sieben Woerter"],
    ["Backup Firewall Virenschutz Update Passwort sicher regelmäßig geprüft", "zu wenige Nomen"],
    ["Backup täglich: Server, Datenbank, Mail, Dateien, Rechte, Protokoll, Band", "Doppelpunkt"],
    ["Firewall blockt Angriffe. Backup Server Datenbank Mail Dateien Rechte Protokoll", "Satz"],
    ["Backup\nFirewall\nVirenschutz\nUpdate\nPasswort\nZugriff\nProtokoll\nServer", "Zeilen"],
    ["Backup und Firewall Virenschutz Update Passwort Zugriff Protokoll Server", "Fuellwort"],
    ["backup firewall virenschutz update passwort zugriff protokoll server", "klein geschrieben: nicht entscheidbar"],
    ["", "leer"],
  ])("laesst durch: %s (%s)", (text) => expect(istWortsalat(text)).toBe(false));
  it("wirft bei Nicht-Text nicht", () => {
    expect(istWortsalat(undefined)).toBe(false);
    expect(istWortsalat(["a"])).toBe(false);
  });
});

describe("istNichtssagend (Z7, 27.12.2026)", () => {
  it.each(["keine Ahnung", "Keine Ahnung.", " weiß ich nicht ", "Weiss ich leider nicht!", "ich weiß es nicht", "weiß nicht", "Ich habe leider keine Ahnung"])(
    "erkennt: %s", (t) => expect(istNichtssagend(t)).toBe(true));
  it.each(["Die IT hat keine Ahnung", "Ihr habt keine Ahnung", "etwas, das ich weiß", "ich weiß nicht nur das Passwort", "weiß ich nicht, vielleicht Backup", "keine", "", undefined])(
    "laesst durch: %s", (t) => expect(istNichtssagend(t)).toBe(false));
});

describe("Folge fuer die Bewertung", () => {
  it("Punkteliste: „keine Ahnung“ als ganze Antwort trifft nichts, als Aussage ueber die IT schon", () => {
    const l = { punkte: [{ id: "p1", text: "Die IT hat keine Ahnung", punkte: 1, begriffe: [["keine Ahnung", "weiß"]] }] };
    expect(PUNKTELISTE.bewerte(l, "Keine Ahnung.", "")).toEqual([{ id: "p1", punkte: 1, vorschlag: false, sicher: false }]);
    expect(PUNKTELISTE.bewerte(l, "weiß ich nicht", "")[0]?.vorschlag).toBe(false);
    expect(PUNKTELISTE.bewerte(l, "Die IT hat keine Ahnung", "")[0]?.vorschlag).toBe(true);
    expect(PUNKTELISTE.bewerte({ ...l, nennungen: 1 }, ["keine Ahnung"], "")[0]?.vorschlag).toBe(false);
  });
  it("Schluesselbegriffe: Salat ist „unklar“, dieselben Woerter in einem Satz nicht", () => {
    const f = { schluesselbegriffe: { pflicht: ["Backup", "Firewall"] } };
    expect(einschaetzen(SALAT, f).stufe).toBe("unklar");
    expect(einschaetzen("Ein Backup sichert, die Firewall schützt.", f).stufe).toBe("richtig");
  });
  it("Punkteliste: Salat bekommt keinen Vorschlag, bleibt aber anhakbar", () => {
    const l = { punkte: [{ id: "p1", text: "Backup einrichten", punkte: 1, begriffe: ["Backup"] }] };
    expect(PUNKTELISTE.bewerte(l, SALAT, "")).toEqual([{ id: "p1", punkte: 1, vorschlag: false, sicher: false }]);
    expect(PUNKTELISTE.bewerte(l, "Ein Backup einrichten", "")[0]?.vorschlag).toBe(true);
  });
});
