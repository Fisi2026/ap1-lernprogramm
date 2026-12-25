// @vitest-environment jsdom
/* T8a: das Diagramm von der leeren Eingabe bis zur Bestaetigung – bedient mit der Tastatur. */
import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import { neuGrade } from "@/kern/neutypen/register";
import { DIAGRAMM_STICHPROBE } from "@/testhilfe/neutypen/diagramm.stichprobe";
import BATCH from "../../../tools/batches/neu_diagramm.json";
import PALETTEN from "../../../tools/batches/neu_diagramm_paletten.json";
import { Diagramm } from "./Diagramm";

const FRAGEN = BATCH as unknown as Array<FrageVon<"diagramm">>;
let letzte: unknown;
function Stand({ frage, gesperrt = false, start, aufgegeben = false }: { frage: FrageVon<"diagramm">; gesperrt?: boolean; start?: unknown; aufgegeben?: boolean }) {
  const [a, setze] = useState<unknown>(start);
  return <Diagramm frage={frage} antwort={a} gesperrt={gesperrt} aufgegeben={aufgegeben} aufAntwort={(x) => { letzte = x; setze(x); }} />;
}
const aktiv = () => document.activeElement?.getAttribute("aria-label");
afterEach(() => { cleanup(); letzte = undefined; });

describe("Diagramm", () => {
  for (const frage of FRAGEN) it(`${frage.id}: die Bedienung der Stichprobe ergibt die Musterantwort`, async () => {
    render(<Stand frage={frage} />);
    await DIAGRAMM_STICHPROBE.bediene(frage, userEvent.setup({ delay: null }));
    expect(neuGrade(frage, letzte)).toBe(true);
  }, 30000);
  it("nur Tastatur: anlegen, Schluessel setzen, verbinden, loeschen; der Fokus geht nie verloren", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={FRAGEN[1]!} />);
    await n.tab(); expect(aktiv()).toBe("Entität 1: Name");
    await n.keyboard("Raum"); expect(aktiv()).toBe("Entität 1: Name");
    await n.tab(); await n.tab(); expect(aktiv()).toBe("Entität 1, Attribut 1: Name");
    await n.keyboard("Nr"); await n.tab(); expect(aktiv()).toBe("Entität 1, Attribut 1: Schlüssel");
    await n.keyboard(" ");
    await n.selectOptions(screen.getByLabelText("Beziehung 1: von"), "Raum");
    await n.selectOptions(screen.getByLabelText("Beziehung 1: nach"), "Kurs");
    expect(letzte).toEqual({ werte: { knoten: [{ id: "n1", art: "entitaet", name: "Raum", attribute: [{ name: "Nr", schluessel: true }] }], kanten: [{ von: "n1", nach: "v1", art: "beziehung" }] } });
    expect(screen.getByRole("img", { name: "Zeichnung: 3 Kästen, 1 Verbindungen" })).toBeTruthy();
    /* Name weg und neu: die Verbindung bleibt. Entitaet weg: die Verbindung verliert nur dieses Ende. */
    await n.clear(screen.getByLabelText("Entität 1: Name"));
    expect(letzte).toMatchObject({ werte: { kanten: [{ von: "n1" }] } });
    screen.getByLabelText("Entität 1 löschen").focus(); await n.keyboard("{Enter}");
    expect(aktiv()).toBe("Entität 1: Name");
    expect(letzte).toEqual({ werte: { knoten: [], kanten: [{ von: "", nach: "v1", art: "beziehung" }] } });
    screen.getByLabelText("Beziehung 1 löschen").focus(); await n.keyboard("{Enter}");
    expect(aktiv()).toBe("Beziehung 1: von");
    expect(letzte).toBeUndefined();
  });
  it("Leeren und neu tippen: Schluessel und Fokus bleiben, auch hinter einer leeren Zeile", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={FRAGEN[0]!} start={{ werte: { knoten: [{ id: "n1", art: "entitaet", name: "X", attribute: [{ name: "A" }, { name: "B" }, { name: "C", schluessel: true }] }], kanten: [] } }} />);
    await n.clear(screen.getByLabelText("Entität 1, Attribut 2: Name"));
    const c = screen.getByLabelText("Entität 1, Attribut 3: Name");
    await n.click(screen.getByLabelText("Entität 1, Attribut 3: Schlüssel"));
    await n.clear(c); await n.keyboard("Neu");
    expect(letzte).toMatchObject({ werte: { knoten: [{ attribute: [{ name: "A" }, { name: "" }, { name: "Neu" }] }] } });
    await n.click(screen.getByLabelText("Entität 1, Attribut 3: Schlüssel"));
    await n.clear(c); await n.keyboard("Nr");
    expect(letzte).toMatchObject({ werte: { knoten: [{ attribute: [{ name: "A" }, { name: "" }, { name: "Nr", schluessel: true }] }] } });
    screen.getByLabelText("Entität 1, Attribut 3 löschen").focus(); await n.keyboard("{Enter}");
    expect(aktiv()).toBe("Entität 1, Attribut 3: Name");
  });
  it("nach dem Pruefen: Hinweis, Musterloesung, Haken; aufgegeben ohne Haken", async () => {
    const n = userEvent.setup({ delay: null });
    const start = { werte: { knoten: [{ id: "n1", art: "entitaet", name: "Dozent" }, { id: "n2", art: "entitaet", name: "Raum" }], kanten: [] } };
    const { unmount } = render(<Stand frage={FRAGEN[1]!} gesperrt start={start} />);
    expect(screen.getByText(/^Nicht zugeordnet: Entität „Dozent“\./)).toBeTruthy();
    expect(screen.getByRole("img", { name: /^Musterlösung: 4 Kästen, 3/ })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 von 7 Punkten");
    expect(screen.queryByLabelText("Entität 3: Name")).toBeNull();
    await n.click(screen.getByRole("checkbox", { name: /^Entität Trainer/ }));
    expect(screen.getByRole("status").textContent).toBe("2 von 7 Punkten");
    unmount();
    render(<Stand frage={FRAGEN[1]!} gesperrt aufgegeben start={start} />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByText(/^Nicht zugeordnet/)).toBeNull();
  });
});

describe("Diagramm: Paletten (T8b)", () => {
  const [, UA, UK] = PALETTEN as unknown as Array<FrageVon<"diagramm">>;
  /* Stichprobe fuer M04-871..873 (Art-Wahl, namenlose Knoten, „Multiplizität“), bevor die Leitung sie in `ids` aufnimmt. */
  for (const frage of PALETTEN as unknown as Array<FrageVon<"diagramm">>) it(`${frage.id}: die Bedienung der Stichprobe ergibt die Musterantwort`, async () => {
    render(<Stand frage={frage} />);
    await DIAGRAMM_STICHPROBE.bediene(frage, userEvent.setup({ delay: null }));
    expect(neuGrade(frage, letzte)).toBe(true);
  }, 30000);
  it("Aktivitaet: eine Zeile nur auf eine namenlose Art umstellen legt den Knoten an; er ist waehlbar und gezeichnet", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={UA!} />);
    await n.selectOptions(screen.getByLabelText("Aktion 1: Art"), "Entscheidung");
    expect(letzte).toEqual({ werte: { knoten: [{ id: "n1", art: "entscheidung", name: "" }], kanten: [] } });
    expect(screen.getByLabelText<HTMLInputElement>("Entscheidung 1: Name").placeholder).toBe("Bezeichnung (frei, nicht bewertet)");
    await n.selectOptions(screen.getByLabelText("Kontrollfluss 1: von"), "Bestellung erfassen");
    await n.selectOptions(screen.getByLabelText("Kontrollfluss 1: nach"), "Entscheidung 1");
    expect(screen.getAllByRole("option", { name: "Startknoten (vorgegeben)" }).length).toBeGreaterThan(0);
    expect(screen.getByLabelText<HTMLInputElement>("Kontrollfluss 1: Name").placeholder).toBe("Bedingung");
    expect(screen.getByRole("img", { name: "Zeichnung: 3 Kästen, 2 Verbindungen" })).toBeTruthy();
  });
  it("Klasse: Methoden-Liste und Multiplizitaet heissen nach der Palette", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={UK!} />);
    await n.type(screen.getByLabelText("Klasse 1: Name"), "Fahrzeug");
    await n.type(screen.getByLabelText("Klasse 1, Methode 1: Name"), "mietpreisBerechnen()");
    expect(screen.getByLabelText("Assoziation 1: Multiplizität bei „von“")).toBeTruthy();
    expect(letzte).toEqual({ werte: { knoten: [{ id: "n1", art: "klasse", name: "Fahrzeug", methoden: [{ name: "mietpreisBerechnen()" }] }], kanten: [] } });
  });
  it("Klasse: bei Komposition und Vererbung steht, was „von“ und „nach“ bedeuten", async () => {
    const n = userEvent.setup({ delay: null });
    render(<Stand frage={UK!} />);
    expect(screen.queryByText(/von = /)).toBeNull();
    await n.type(screen.getByLabelText("Klasse 1: Name"), "Motor");
    await n.selectOptions(screen.getByLabelText("Assoziation 1: von"), "Motor");
    await n.selectOptions(screen.getByLabelText("Assoziation 1: Art"), "Komposition");
    expect(screen.getByText("von = Teil, nach = Ganzes (Raute)")).toBeTruthy();
    await n.selectOptions(screen.getByLabelText("Komposition 1: Art"), "Vererbung");
    expect(screen.getByText("von = Unterklasse, nach = Oberklasse (Pfeil)")).toBeTruthy();
  });
});
