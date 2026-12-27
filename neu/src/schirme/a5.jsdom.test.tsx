// @vitest-environment jsdom
/* A5 (Große Prüfung, 23.12.2026): Barrierefreiheit in Zuständen, die der axe-Lauf der CI nicht sieht (gefüllter Stand,
   nach dem Prüfen). Kontrast und Größen misst nur der Browser (`funde/A5.md`). */
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, act } from "@testing-library/react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Code } from "@/fragetypen/Code";
import { frageMitId } from "@/daten/laden";
import type { FrageVon } from "@/daten/typen";
import { THEMA_GEBIET } from "@/kern/tabellen/gebiete";
import { leererStand } from "@/kern/stand";
import { Einzelfrage } from "./Einzelfrage";
import { Statistik } from "./Statistik";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Seitlich rollender Kasten", () => {
  const tabelle = (rahmen?: object) => render(
    <Table {...(rahmen ? { rahmen } : {})}><TableBody><TableRow><TableCell>Zelle</TableCell></TableRow></TableBody></Table>);
  const kasten = () => document.querySelector("[data-slot=table-container]")!;

  it("ist nur dann per Tastatur erreichbar und benannt, wenn er rollt", () => {
    let melde = () => {};
    let inhalt = 900;
    vi.stubGlobal("ResizeObserver", class { constructor(f: () => void) { melde = f; } observe() { melde(); } disconnect() {} });
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(() => 300);
    vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockImplementation(() => inhalt);
    tabelle();
    expect(kasten().getAttribute("tabindex")).toBe("0");
    expect(screen.getByRole("group", { name: "Tabelle, seitlich rollbar" })).toBe(kasten());
    inhalt = 300;
    act(() => melde());
    expect(kasten().hasAttribute("tabindex")).toBe(false);
    expect(kasten().hasAttribute("role")).toBe(false);
  });
  it("eigene Angaben gehen vor", () => {
    tabelle({ tabIndex: 0, role: "region", "aria-label": "Eigene" });
    expect(screen.getByRole("region", { name: "Eigene" })).toBe(kasten());
  });
});

it("Statistik: jeder Balken hat einen Namen", () => {
  const statistik = Object.fromEntries(Object.keys(THEMA_GEBIET).map((k) => [`T:${k.replaceAll("|", ":")}`, { richtig: 7, gesamt: 10 }]));
  render(<Statistik stand={{ ...leererStand(), statistik }} />);
  const balken = screen.queryAllByRole("progressbar");
  expect(balken.length).toBeGreaterThan(0);
  expect(balken.filter((b) => !b.getAttribute("aria-label"))).toEqual([]);
});

it("Code-Feld: der Verweis auf den Tastaturhinweis endet mit dem Hinweis", () => {
  const f = frageMitId("M04-805") as FrageVon<"code">;
  const feld = (gesperrt: boolean) => {
    cleanup();
    render(<Code frage={f} antwort={undefined} aufAntwort={() => {}} gesperrt={gesperrt} aufgegeben={gesperrt} nurAnzeige={false} />);
    return screen.getAllByRole("textbox")[0]?.getAttribute("aria-describedby") ?? null;
  };
  const id = feld(false);
  expect(document.getElementById(id ?? "")?.textContent).toContain("Tab rückt ein");
  expect(feld(true)).toBeNull();
});

it("Karte: das Bild schiebt den Kartenfuß nach unten, statt ihn zu verdecken", () => {
  /* Im Browser gemessen: 56 von 57 Bildfragen verdeckten bei 1280 × 720 Rückseite, Notiz und Melden. Die Bildzeile darf
     deshalb nie kleiner werden als ihr Inhalt. */
  const { container } = render(<Einzelfrage id="M03-483" lernstand={{ stand: leererStand(), aendere: () => {} } as never} geheZu={() => {}} />);
  const seite = container.querySelector("figure")?.closest(".grid");
  expect(seite?.className).toContain("minmax(min-content,1fr)");
});
