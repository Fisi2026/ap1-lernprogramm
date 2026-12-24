// @vitest-environment jsdom
/* KE2 (24.12.2026): Funde der Endpruefung EA4 und EP1 in den Fragetypen und den beiden Trainings. */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FRAGEN } from "@/daten/laden";
import type { Frage, Fragetyp, FrageVon } from "@/daten/typen";
import { useLernstand } from "@/huelle/useLernstand";
import { neuLoesung } from "@/kern/neutypen/register";
import { hatEtwasEingetragen } from "@/kern/simmerker";
import { TYP_HILFE } from "@/kern/typhilfe";
import { Gantt } from "@/schirme/Gantt";
import { Karteikarte } from "@/schirme/Karteikarte";
import { Netzplan } from "@/schirme/Netzplan";
import { Diagramm } from "./Diagramm";
import { Mtf } from "./Einfach";
import { Freitext } from "./Freitext";
import { Matrix } from "./Matrix";
import { NetzplanEingabe } from "./NetzplanEingabe";
import { Kalkulation } from "./Rechnen";
import { Reihenfolge } from "./Reihenfolge";
import { Kreuztabelle, Trace } from "./Tabellen";
import { Zuordnung } from "./Zuordnung";
import { hatGeantwortet } from "./vertrag";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const nutzer = () => userEvent.setup({ delay: null });
const nichts = () => {};
function pool<T extends Fragetyp>(id: string, typ: T): FrageVon<T> {
  const f = FRAGEN.find((x) => x.id === id);
  if (f?.typ !== typ) throw new Error(`${id} ist keine Frage vom Typ ${typ}`);
  return f as FrageVon<T>;
}
function erste<T extends Fragetyp>(typ: T): FrageVon<T> {
  const f = FRAGEN.find((x) => x.typ === typ);
  if (!f) throw new Error(`keine Frage vom Typ ${typ}`);
  return f as FrageVon<T>;
}
const beschreibung = (e: HTMLElement) =>
  (e.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent?.trim() ?? "").join(" | ");
const falsche = (c: HTMLElement) => c.querySelectorAll('[data-teil="falsch"]').length;

describe("EA4-11: Reihenfolge, Fokus am Rand", () => {
  const frage = pool("M01-211", "reihenfolge");
  function Buehne() {
    const [a, setze] = useState<unknown>(frage.schritte.map((_, i) => i));
    return <Reihenfolge frage={frage} antwort={a} aufAntwort={setze} gesperrt={false} />;
  }
  it("oben und unten angekommen geht der Fokus auf den Gegenknopf derselben Zeile, sonst bleibt er", async () => {
    const n = nutzer(), letzter = frage.schritte.length;
    render(<Buehne />);
    screen.getByRole("button", { name: "Schritt 2 nach oben" }).focus();
    await n.keyboard("{Enter}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Schritt 1 nach unten" }));
    await n.keyboard("{Enter}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Schritt 2 nach unten" }));
    screen.getByRole("button", { name: `Schritt ${letzter - 1} nach unten` }).focus();
    await n.keyboard("{Enter}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: `Schritt ${letzter} nach oben` }));
  });
});

describe("EA4-13: die Trainings lassen sich nicht leer prüfen", () => {
  function Training({ Schirm }: { Schirm: typeof Netzplan }) { return <Schirm lernstand={useLernstand()} />; }
  for (const [Schirm, name] of [[Netzplan, "Netzplan prüfen"], [Gantt, "Planung prüfen"]] as const) {
    it(`„${name}“ ist zu, bis etwas anderes als Leerzeichen dasteht`, async () => {
      const n = nutzer();
      render(<Training Schirm={Schirm} />);
      const knopf = () => screen.getByRole<HTMLButtonElement>("button", { name }), feld = screen.getAllByRole("textbox")[0]!;
      expect(knopf().disabled).toBe(true);
      await n.type(feld, " ");
      expect(knopf().disabled).toBe(true);
      await n.type(feld, "1");
      expect(knopf().disabled).toBe(false);
      await n.clear(feld);
      expect(knopf().disabled).toBe(true);
    });
  }
});

describe("EA4-17: falsche Felder tragen Zeichen und Wort, richtige nicht", () => {
  it("Kalkulation M01-503: „0 Tage“ ist richtig und trägt keine Falsch-Marke (Gegenprüfung)", () => {
    const frage = pool("M01-503", "kalkulation");
    const antwort = Object.fromEntries((frage.zeilen as Array<Array<{ loesung?: string[] }>>).flatMap((row, r) =>
      row.flatMap((z, c) => (z.loesung ? [[`${r},${c}`, `${z.loesung[0]!} Tage`]] : []))));
    const { container } = render(<Kalkulation frage={frage} antwort={antwort} aufAntwort={nichts} gesperrt />);
    expect(container.textContent).not.toContain("falsch");
  });

  it("Kalkulation: je Zelle wie die Bewertung", () => {
    const frage = pool("M03-055", "kalkulation");
    const { container } = render(<Kalkulation frage={frage} antwort={{ "0,1": "18000 €", "1,2": "5", "2,1": "4.800" }} aufAntwort={nichts} gesperrt />);
    expect(beschreibung(screen.getByLabelText("Miete (EUR), Zelle 2"))).toBe("✗ falsch");
    expect(beschreibung(screen.getByLabelText("Kauf (EUR), Zelle 1"))).toBe("");
    expect(falsche(container)).toBe(3);   // Miete 2 und beide Summen (leer)
  });
  it("Trace: nur die falsche Zelle", () => {
    const frage = pool("M01-050", "trace");
    const antwort = frage.zeilen.map((z) => z.map(String));
    antwort[1]![2] = "999";
    const { container } = render(<Trace frage={frage} antwort={antwort} aufAntwort={nichts} gesperrt />);
    expect(falsche(container)).toBe(1);
    expect(beschreibung(screen.getByLabelText(`${frage.spalten[2]}, Zelle 2`))).toBe("✗ falsch");
  });
  it("Kreuztabelle: falsch gesetzt und falsch leer", () => {
    const frage = pool("M06-052", "kreuztabelle");
    const antwort = frage.loesung.map((z) => z.map(Boolean));
    antwort[0] = antwort[0]!.map((x, i) => (i < 2 ? !x : x));
    const { container } = render(<Kreuztabelle frage={frage} antwort={antwort} aufAntwort={nichts} gesperrt />);
    expect(falsche(container)).toBe(2);
    expect(beschreibung(screen.getByRole("checkbox", { name: `${frage.zeilen[0]} — ${frage.spalten[1]}` }))).toBe("✗ falsch");
  });
  it("Zuordnung: verglichen wird der Text der Kategorie, nicht der Index", () => {
    const frage = pool("M01-005", "zuordnung"), rechts = frage.paare.map((p) => p[1]);
    const erster = Object.fromEntries(rechts.map((r, i) => [i, rechts.indexOf(r)]));
    const { container, rerender } = render(<Zuordnung frage={frage} antwort={erster} aufAntwort={nichts} gesperrt />);
    expect(falsche(container)).toBe(0);
    const andere = rechts.findIndex((r) => r !== rechts[0]);
    rerender(<Zuordnung frage={frage} antwort={{ ...erster, 0: andere }} aufAntwort={nichts} gesperrt />);
    expect(falsche(container)).toBe(1);
    expect(beschreibung(screen.getByLabelText("Zuordnung 1"))).toBe(`${frage.paare[0]![0]} | ✗ falsch`);
  });
  it("Matrix: das falsch gelegte Element; vor dem Prüfen nichts", () => {
    const frage = pool("M01-051", "matrix");
    const antwort = { ...Object.fromEntries(frage.elemente.map((e, i) => [i, e.quadrant])), 0: (frage.elemente[0]!.quadrant + 1) % 4 };
    const { container, rerender } = render(<Matrix frage={frage} antwort={antwort} aufAntwort={nichts} gesperrt={false} />);
    expect(falsche(container)).toBe(0);
    rerender(<Matrix frage={frage} antwort={antwort} aufAntwort={nichts} gesperrt />);
    expect(falsche(container)).toBe(1);
  });
});

describe("EA4-18: Musterlösung mit Tabelle", () => {
  for (const [id, zeilen, danach] of [["M04-106", 7, "GESAMT-AUSGABE:"], ["M04-012", 7, "FINALE SUMME = 12"]] as const) {
    it(`${id}: eine echte Tabelle, der Text davor und danach bleibt`, () => {
      const { container } = render(<Freitext frage={pool(id, "freitext")} antwort={{ text: "x" }} aufAntwort={nichts} gesperrt />);
      const tabelle = screen.getByRole("table");
      expect(within(tabelle).getAllByRole("row")).toHaveLength(zeilen);
      expect(within(tabelle).getByRole("columnheader", { name: "Iteration" })).toBeTruthy();
      expect(container.textContent).toContain("Schreibtischtest");
      expect(container.textContent).toContain(danach);
      expect(container.textContent).not.toContain("|");
    });
  }
});

describe("EA4-21: die Felder nennen ihren Text", () => {
  it("Zuordnung und Matrix: je Auswahl die Aussage davor", () => {
    const z = pool("M01-005", "zuordnung"), m = pool("M01-051", "matrix");
    render(<><Zuordnung frage={z} antwort={undefined} aufAntwort={nichts} gesperrt={false} /><Matrix frage={m} antwort={undefined} aufAntwort={nichts} gesperrt={false} /></>);
    expect(z.paare.map((_, i) => beschreibung(screen.getByLabelText(`Zuordnung ${i + 1}`)))).toEqual(z.paare.map((p) => p[0]));
    /* Die Elemente stehen gemischt da. */
    expect(m.elemente.map((_, i) => beschreibung(screen.getByLabelText(`Element ${i + 1}`))).toSorted()).toEqual(m.elemente.map((e) => e.text).toSorted());
  });
  it("Mtf: je Gruppe die Aussage", () => {
    const f = erste("mtf");
    render(<Mtf frage={f} antwort={undefined} aufAntwort={nichts} gesperrt={false} />);
    expect(f.aussagen.map((_, i) => beschreibung(screen.getByLabelText(`Aussage ${i + 1}`))).toSorted()).toEqual(f.aussagen.map((a) => a.text).toSorted());
  });
});

describe("EP1-8: Netzplan-Frage markiert falsche Felder", () => {
  const frage = pool("M01-904", "netzplan");
  const muster = neuLoesung(frage) as { werte: { felder: Record<string, Record<string, string>>; kritischerPfad: string[] } };
  const mitFehler = { werte: { ...muster.werte, felder: { ...muster.werte.felder, E: { ...muster.werte.felder.E, gp: "7" } }, kritischerPfad: ["A"] } };
  it("nur das falsche Feld und der falsche Pfad", () => {
    const { container } = render(<NetzplanEingabe frage={frage} antwort={mitFehler} aufAntwort={nichts} gesperrt />);
    expect(beschreibung(screen.getByLabelText("GP für Vorgang E"))).toBe("✗ falsch");
    expect(beschreibung(screen.getByLabelText("FAZ für Vorgang E"))).toBe("");
    expect(falsche(container)).toBe(2);
  });
  it("Folgefehler zählen und bleiben ohne Marke; vor dem Prüfen und nach „Aufgeben“ steht keine", () => {
    const felder = muster.werte.felder;
    /* A.fez falsch (2 statt 1), B.faz richtig daraus gerechnet. */
    const folge = { werte: { ...muster.werte, felder: { ...felder, A: { ...felder.A, fez: "2" }, B: { ...felder.B, faz: "2" } } } };
    const { container, rerender } = render(<NetzplanEingabe frage={frage} antwort={folge} aufAntwort={nichts} gesperrt />);
    expect(beschreibung(screen.getByLabelText("FEZ für Vorgang A"))).toBe("✗ falsch");
    expect(beschreibung(screen.getByLabelText("FAZ für Vorgang B"))).toBe("");
    rerender(<NetzplanEingabe frage={frage} antwort={mitFehler} aufAntwort={nichts} gesperrt aufgegeben />);
    expect(falsche(container)).toBe(0);
    rerender(<NetzplanEingabe frage={frage} antwort={mitFehler} aufAntwort={nichts} gesperrt={false} />);
    expect(falsche(container)).toBe(0);
  });
});

describe("EP1-15: getippt und wieder gelöscht ist leer", () => {
  it("hatGeantwortet: leere Werte in Objekten, Tabellen und Listen", () => {
    for (const leer of [{ "0,1": "" }, { "0,1": "  " }, { text: "" }, { text: " \n" }, { werte: "" }, [["", " "], ["", ""]], ["ipconfig", " "]]) {
      expect(hatGeantwortet(leer), JSON.stringify(leer)).toBe(false);
    }
    /* Halb ausgefuellte Tabellen durften und duerfen geprueft werden; „nichts angekreuzt“ ist eine Antwort. */
    for (const da of [{ "0,1": "", "1,1": "5" }, { text: "a" }, { werte: { knoten: [], kanten: [{ von: "", nach: "", art: "vererbung" }] } }, [["", "3"], ["", ""]], [[false, false]], { 0: 0 }]) {
      expect(hatGeantwortet(da), JSON.stringify(da)).toBe(true);
    }
  });
  it("ausser bei einfachen Listen dieselbe Regel wie in der Simulation", () => {
    for (const a of [undefined, null, "", " ", "a", 0, false, {}, { a: "" }, { a: { b: " " } }, { a: { b: "1" } }, { a: null, b: 0 }, [["", ""]], [["", "1"]]]) {
      expect(hatGeantwortet(a), JSON.stringify(a)).toBe(hatEtwasEingetragen(a));
    }
  });
  const faelle: ReadonlyArray<readonly [Frage, string]> = [[pool("M03-055", "kalkulation"), "5"], [erste("code"), "x"], [pool("M04-106", "freitext"), "x"], [erste("erklaeren"), "x"], [erste("konsole"), " "]];
  for (const [frage, taste] of faelle) it(`${frage.typ}: „prüfen“ geht wieder zu`, async () => {
    const n = nutzer();
    render(<Karteikarte frage={frage} nummer={1} />);
    const knopf = () => screen.getByRole<HTMLButtonElement>("button", { name: /^(Lösung|Antwort) prüfen$/ });
    /* `code` laedt seine Eingabe nach. */
    for (const feld of await screen.findAllByRole("textbox")) await n.type(feld, taste);
    if (frage.typ !== "konsole") {
      expect(knopf().disabled).toBe(false);
      for (const feld of screen.getAllByRole("textbox")) await n.clear(feld);
    }
    expect(knopf().disabled).toBe(true);
  });
});

describe("EP1-17 / EF1: die Zeichnung zeigt Form und Richtung", () => {
  const zeige = (id: string) => {
    const frage = pool(id, "diagramm");
    const { container } = render(<Diagramm frage={frage} antwort={undefined} aufAntwort={nichts} gesperrt aufgegeben />);
    const bilder = [...container.querySelectorAll<SVGElement>('svg[role="img"]')];
    return bilder.find((b) => b.getAttribute("aria-label")?.startsWith("Musterlösung"))!;
  };
  const anzahl = (e: Element, wahl: string) => e.querySelectorAll(wahl).length;
  it("Aktivität: Entscheidung und Zusammenführung als Raute, jeder Fluss mit Pfeil, keine Raute am Fluss", () => {
    const bild = zeige("M04-803");
    expect(anzahl(bild, "polygon")).toBe(2);
    expect(anzahl(bild, '[data-kante="fluss"]')).toBe(7);
    expect(anzahl(bild, '[data-kante="fluss"] [data-spitze="offen"]')).toBe(7);
    expect(bild.textContent).toContain("richtig");
  });
  it("Klasse: Komposition mit gefüllter Raute am Ganzen, Assoziation ohne Spitze", () => {
    const bild = zeige("M04-804");
    expect(anzahl(bild, '[data-kante="komposition"] [data-spitze="volleRaute"]')).toBe(1);
    expect(anzahl(bild, '[data-kante="assoziation"] [data-spitze]')).toBe(0);
    expect(anzahl(bild, "polygon")).toBe(1);
  });
  it("Use Case: «include» gestrichelt mit Pfeil, Generalisierung mit Dreieck", () => {
    const bild = zeige("M04-871");
    expect(anzahl(bild, '[data-kante="include"] polyline[stroke-dasharray]')).toBe(2);
    expect(anzahl(bild, '[data-kante="generalisierung"] [data-spitze="dreieck"]')).toBe(1);
  });
  it("ER bleibt: Beziehung als Raute, ohne Pfeil", () => {
    const bild = zeige("M04-957");
    expect(anzahl(bild, "polygon")).toBe(anzahl(bild, '[data-kante="beziehung"]'));
    expect(anzahl(bild, "polygon")).toBeGreaterThan(0);
    expect(anzahl(bild, "[data-spitze]")).toBe(0);
  });
  it("„A nach B“ und „B nach A“ sehen verschieden aus: die Spitze sitzt am Ziel", () => {
    const frage = pool("M04-871", "diagramm");
    const knoten = [{ id: "a", art: "anwendungsfall", name: "Alpha" }, { id: "b", art: "anwendungsfall", name: "Beta" }];
    const spitzeBei = (von: string, nach: string) => {
      const { container } = render(<Diagramm frage={frage} antwort={{ werte: { knoten, kanten: [{ von, nach, art: "include" }] } }} aufAntwort={nichts} gesperrt={false} />);
      const y = Number(container.querySelector('[data-kante="include"] [data-spitze]')!.getAttribute("points")!.split(" ")[1]!.split(",")[1]);
      cleanup();
      return y;
    };
    expect(spitzeBei("a", "b")).toBeGreaterThan(spitzeBei("b", "a"));
  });
});

describe("EP1-18: ein Hinweis zum Komma", () => {
  it("die Bedienhilfen nennen den Punkt nicht als Dezimalzeichen", () => {
    for (const t of ["rechenassistent", "kalkulation"]) {
      expect(TYP_HILFE[t]).toMatch(/mit Komma schreiben/);
      expect(TYP_HILFE[t]).not.toMatch(/Punkt/);
    }
  });
});

describe("EP1-24: die zuerst gewählte Art der Verbindung bleibt", () => {
  it("M04-804: Komposition wählen, bevor irgendetwas eingetragen ist", async () => {
    const n = nutzer(), frage = pool("M04-804", "diagramm");
    function Buehne() {
      const [a, setze] = useState<unknown>();
      return <Diagramm frage={frage} antwort={a} aufAntwort={setze} gesperrt={false} />;
    }
    render(<Buehne />);
    await n.selectOptions(screen.getByLabelText("Assoziation 1: Art"), "Komposition");
    expect(screen.getByLabelText<HTMLSelectElement>("Komposition 1: Art").value).toBe("komposition");
    await n.selectOptions(screen.getByLabelText("Komposition 1: Art"), "Assoziation");
    expect(screen.queryByLabelText("Komposition 1: Art")).toBeNull();
  });
});
