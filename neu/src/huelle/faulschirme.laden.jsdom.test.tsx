// @vitest-environment jsdom
/* Mutationstest huelle/faulschirme: der faule Weg – erst Suspense-Rueckfall, dann der echte Schirm. */
import { describe, it, expect, vi } from "vitest"
import { Suspense } from "react"
import { render, screen } from "@testing-library/react"
import { useLernstand } from "@/huelle/useLernstand"

describe("faule Schirme", () => {
  it("vor dem Laden steht der Rueckfall, danach der Schirm selbst", async () => {
    /* frisches Modul: der Pruefstand laedt die faulen Schirme sonst vorab (setup) */
    vi.resetModules()
    const { Glossar } = await import("./faulschirme")
    const Buehne = () => <Glossar lernstand={useLernstand()} />
    render(<Suspense fallback={<p>Wird geladen …</p>}><Buehne /></Suspense>)
    expect(screen.getByText("Wird geladen …")).toBeTruthy()
    expect(await screen.findByRole("button", { name: /^Begriffe \(/ }, { timeout: 15000 })).toBeTruthy()
    expect(screen.queryByText("Wird geladen …")).toBeNull()
  }, 20000)
  it("ladeFauleSchirme laedt alle sechzehn Schirme vorab, jeder ist danach eine Komponente", async () => {
    vi.resetModules()
    const m = await import("./faulschirme")
    const geladen = await m.ladeFauleSchirme()
    expect(geladen).toHaveLength(16)
    for (const k of geladen) expect(typeof k).toBe("function")
    expect(new Set(geladen).size).toBe(16)
    const namen = geladen.map((k) => (k as { name: string }).name)
    expect(namen).toEqual(["KursAbschnitte", "Simulation", "LetztePruefung", "Nacharbeitsrunde", "Fallaufgaben", "Gantt", "Netzplan", "RechenGenerator", "Einstellungen", "Meldungsliste", "Spickzettel", "Kurs", "Kurzseiten", "Glossar", "Suche", "Fehlerdeck"])
  }, 60000)
})
