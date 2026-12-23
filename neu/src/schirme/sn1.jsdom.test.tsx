// @vitest-environment jsdom
/* SN1: Suche und eigene Notiz durch die echte App. */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { FRAGEN } from "@/daten/laden";
import { leererStand, LS_SCHLUESSEL, type Lernstand } from "@/kern/stand";
import { imTeil } from "@/kern/wichtigkeit";
import { Notiz } from "./Notiz";
import { merkeSuchtext } from "./suchtext";

const lege = (s: Partial<Lernstand>) => localStorage.setItem(LS_SCHLUESSEL, JSON.stringify({ ...leererStand(), ...s }));
const stand = () => JSON.parse(localStorage.getItem(LS_SCHLUESSEL) ?? "{}") as Lernstand;
const start = (adresse: string) => { history.replaceState(null, "", adresse); render(<App />); return userEvent.setup({ delay: null }); };
const feld = () => screen.getByRole<HTMLInputElement>("searchbox", { name: "Überall suchen" });
const treffer = (gruppe: string) => within(screen.getByRole("list", { name: `Treffer ${gruppe}` })).getAllByRole("listitem");
const antworten = (n: number) => ({ statistik: { M01: { richtig: n, gesamt: n } } });
const notizfeld = () => screen.queryByRole<HTMLTextAreaElement>("textbox", { name: "Eigene Notiz zu dieser Frage" });
const ID = FRAGEN.find((f) => f.typ === "mc" && imTeil(f, "ap1"))!.id;

beforeEach(() => { localStorage.clear(); merkeSuchtext(""); });
afterEach(cleanup);

describe("Suche", () => {
  it("leer: nur der Hinweis, keine Treffer", () => {
    lege({}); start("#suche");
    expect(screen.getByText(/^Sucht in Glossar/)).toBeTruthy();
    expect(screen.queryByRole("list", { name: /^Treffer/ })).toBeNull();
  });

  it("findet in allen fünf Quellen und nennt die Zahl; der Fund ist hervorgehoben", async () => {
    lege({}); const n = start("#suche");
    await n.type(feld(), "Lastenheft");
    for (const g of ["Glossar", "Kurs", "Kurzseiten", "Spickzettel", "Fragen"]) expect(treffer(g).length, g).toBeGreaterThan(0);
    const summe = screen.getAllByRole("heading", { level: 2 }).reduce((s, h) => s + Number(/\((\d+)\)$/.exec(h.textContent!)?.[1] ?? 0), 0);
    expect(screen.getByRole("status").textContent).toBe(`${summe} Treffer`);
    expect(document.querySelector("mark")!.textContent).toMatch(/^Lastenheft$/i);
  });

  it("nichts gefunden sagt es", async () => {
    lege({}); const n = start("#suche");
    await n.type(feld(), "qqqxyz");
    expect(screen.getByRole("status").textContent).toBe("Nichts gefunden.");
    expect(screen.getByText(/^Dazu steht hier nichts/)).toBeTruthy();
  });

  it("vor dem Tor keine Abkürzungen, mit dem Hinweis aus dem Glossar; danach schon", async () => {
    lege(antworten(30)); let n = start("#suche");
    await n.type(feld(), "Unterbrechungsfreie Stromversorgung");
    expect(screen.getByText("Abkürzungen: noch 1 Frage bis zur Freischaltung")).toBeTruthy();
    expect(screen.queryByText(/^USV – /)).toBeNull();
    const vorher = screen.queryByRole("list", { name: "Treffer Glossar" })?.textContent ?? "";
    expect(vorher).not.toContain("USV –");
    cleanup(); merkeSuchtext("");
    lege(antworten(31)); n = start("#suche");
    await n.type(feld(), "Unterbrechungsfreie Stromversorgung");
    expect(screen.queryByText(/bis zur Freischaltung/)).toBeNull();
    expect(treffer("Glossar")[0]!.textContent).toContain("USV –");
  });

  it("Frage öffnen und zurück: Suchtext und Treffer sind noch da", async () => {
    lege({}); const n = start("#suche");
    await n.type(feld(), ID);
    await n.click(within(treffer("Fragen")[0]!).getByRole("button"));
    expect(location.hash).toBe(`#frage=${ID}`);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Einzelne Frage");
    await n.click(screen.getByRole("button", { name: "Suche" }));
    expect(feld().value).toBe(ID);
    expect(treffer("Fragen")[0]!.textContent).toContain(ID);
  });

  it("Kurstreffer springt in den Abschnitt", async () => {
    lege({}); const n = start("#suche");
    await n.type(feld(), "Machbarkeit Wirtschaftlichkeit von Projekten");
    await n.click(within(treffer("Kurs")[0]!).getByRole("button"));
    expect(location.hash).toBe("#kurs=1.2");
    expect(document.activeElement?.id).toBe("kurs-1-2");
  });

  it("Spickzetteltreffer öffnet genau diesen Abschnitt und gibt ihm den Fokus", async () => {
    lege({}); const n = start("#suche");
    await n.type(feld(), "Lastenheft");
    const knopf = within(treffer("Spickzettel")[0]!).getByRole("button");
    const titel = knopf.textContent!;
    await n.click(knopf);
    expect(location.hash).toBe("#spickzettel=" + encodeURIComponent(titel));
    const offen = screen.getAllByRole("button", { expanded: true });
    expect(offen.map((b) => b.textContent)).toEqual([titel]);
    expect(document.activeElement).toBe(offen[0]);
  });

  it("unbekannter Spickzettel-Abschnitt sagt es selbst", () => {
    lege({}); start("#spickzettel=Quatsch");
    expect(screen.getByRole("alert").textContent).toBe("Den Abschnitt „Quatsch“ gibt es nicht.");
  });

  it("Fragen: eingestellter Teil zuerst, die übrigen tragen eine Marke; „weitere“ zeigt mehr", async () => {
    lege({ uebenAP: "ap1" }); const n = start("#suche");
    await n.type(feld(), "Server");
    const alle = Number(/\((\d+)\)/.exec(screen.getByRole("heading", { name: /^Fragen/ }).textContent!)![1]);
    expect(alle).toBeGreaterThan(30);
    expect(treffer("Fragen")).toHaveLength(10);
    while (screen.queryByRole("button", { name: /weitere aus Fragen/ })) await n.click(screen.getByRole("button", { name: /weitere aus Fragen/ }));
    const marken = treffer("Fragen").map((t) => t.textContent!.includes("nicht AP1"));
    expect(marken).toHaveLength(alle);
    expect(marken).toContain(true);
    expect(marken).toEqual([...marken].sort((a, b) => Number(a) - Number(b)));
  });

  it("findet die eigene Notiz und zeigt sie; der Stern steht dabei", async () => {
    lege({ notizen: { [ID]: "Meine Eselsbrücke" }, markiert: { [ID]: 1 } }); const n = start("#suche");
    await n.type(feld(), "eselsbruecke");
    expect(treffer("Fragen")).toHaveLength(1);
    expect(treffer("Fragen")[0]!.textContent).toContain("Deine Notiz: Meine Eselsbrücke");
    expect(treffer("Fragen")[0]!.textContent).toContain("markiert");
  });
});

describe("Eigene Notiz", () => {
  it("schreiben, Feld verlassen, neu laden: steht noch da; leeren löscht sie", async () => {
    lege({}); let n = start(`#frage=${ID}`);
    expect(notizfeld()).toBeNull();
    await n.click(screen.getByRole("button", { name: "Eigene Notiz" }));
    expect(screen.getByText("Bleibt nur auf diesem Gerät.")).toBeTruthy();
    await n.type(notizfeld()!, "Merke: drei");
    expect(stand().notizen).toEqual({});
    expect(screen.getByText(/^Wird gespeichert/)).toBeTruthy();
    await n.tab();
    expect(stand().notizen).toEqual({ [ID]: "Merke: drei" });
    expect(screen.getByText(/^Gespeichert, nur auf diesem Gerät/)).toBeTruthy();
    cleanup(); n = start(`#frage=${ID}`);
    expect(notizfeld()!.value).toBe("Merke: drei");
    await n.clear(notizfeld()!); await n.tab();
    expect(stand().notizen).toEqual({});
  });

  it("die Karte verschwindet, während noch geschrieben wird: nichts geht verloren", async () => {
    lege({}); const n = start(`#frage=${ID}`);
    await n.click(screen.getByRole("button", { name: "Eigene Notiz" }));
    await n.type(notizfeld()!, "halb");
    cleanup();
    expect(stand().notizen).toEqual({ [ID]: "halb" });
  });

  it.each([["Neuladen oder Schließen", () => window.dispatchEvent(new Event("pagehide"))],
           ["Wechsel in einen anderen Tab", () => document.dispatchEvent(new Event("visibilitychange"))]])(
    "%s mitten im Tippen: gespeichert", async (_n, ereignis) => {
      lege({}); const n = start(`#frage=${ID}`);
      await n.click(screen.getByRole("button", { name: "Eigene Notiz" }));
      await n.type(notizfeld()!, "halb");
      act(() => { ereignis(); });
      expect(stand().notizen).toEqual({ [ID]: "halb" });
      await n.type(notizfeld()!, "!");
      expect(notizfeld()!.value).toBe("halb!");
    });

  it("ändert sich die Notiz im Lernstand (anderer Tab), zeigt das Feld die neue", () => {
    const merk = (t: string) => ({ stand: { ...leererStand(), notizen: { [ID]: t } }, aendere: () => {} });
    const { rerender } = render(<Notiz id={ID} merk={merk("alt")} />);
    rerender(<Notiz id={ID} merk={merk("neu")} />);
    expect(notizfeld()!.value).toBe("neu");
  });

  it("nur ansehen schreibt nichts", async () => {
    lege({ notizen: { [ID]: " alt mit Rand " } }); const n = start(`#frage=${ID}`);
    await n.click(notizfeld()!); await n.tab();
    expect(stand().notizen).toEqual({ [ID]: " alt mit Rand " });
  });

  it("die Prüfungssimulation zeigt keine Notiz", () => {
    lege({ notizen: { [ID]: "x" } }); start("#sim");
    expect(document.querySelector('[data-teil="notiz"]')).toBeNull();
  });

  it("Markierte Fragen: Liste der Notizen, Kennung öffnet die Frage; ohne Frage im Bestand löschbar", async () => {
    lege({ notizen: { [ID]: "Merke", "M99-999": "verwaist" } }); const n = start("#markiert");
    const k = within(document.querySelector<HTMLElement>('[data-teil="notizen"]')!);
    expect(k.getByRole("heading").textContent).toBe("Eigene Notizen (2)");
    expect(k.getAllByRole("button", { name: /löschen/ })).toHaveLength(1);
    await n.click(k.getByRole("button", { name: "Notiz zu M99-999 löschen" }));
    expect(stand().notizen).toEqual({ [ID]: "Merke" });
    await n.click(k.getByRole("button", { name: `Frage ${ID} öffnen` }));
    expect(notizfeld()!.value).toBe("Merke");
  });

  it("ohne Notizen kein Abschnitt", () => {
    lege({}); start("#markiert");
    expect(document.querySelector('[data-teil="notizen"]')).toBeNull();
  });
});
