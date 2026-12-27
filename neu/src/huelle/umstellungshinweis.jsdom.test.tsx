// @vitest-environment jsdom
/* A130 F3 (E096): die einmalige Anzeige der Umstellung. */
import { describe, it, expect, beforeEach } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Umstellungshinweis } from "./Umstellungshinweis"

beforeEach(() => cleanup())

describe("Umstellungshinweis", () => {
  it("zeigt nichts, wenn nichts umgestellt wurde", () => {
    render(<Umstellungshinweis saetze={[]} lauf={null} />)
    expect(screen.queryByLabelText("Umgestellt")).toBeNull()
  })
  it("zeigt jeden Satz und verschwindet bei „Verstanden“", async () => {
    const nutzer = userEvent.setup({ delay: null })
    render(<Umstellungshinweis saetze={["Erster Satz.", "Zweiter Satz."]} lauf={null} />)
    expect(screen.getByText("Neu eingestellt")).toBeTruthy()
    expect(screen.getByText("Erster Satz.")).toBeTruthy()
    expect(screen.getByText("Zweiter Satz.")).toBeTruthy()
    await nutzer.click(screen.getByRole("button", { name: "Verstanden" }))
    expect(screen.queryByLabelText("Umgestellt")).toBeNull()
  })
  it("wartet, solange eine Simulation oder Tagesserie läuft, und kommt danach (K4: deckte bei 1280 px „Weiter“ zu)", () => {
    const { rerender } = render(<Umstellungshinweis saetze={["Erster Satz."]} lauf="simulation" />)
    expect(screen.queryByLabelText("Umgestellt")).toBeNull()
    rerender(<Umstellungshinweis saetze={["Erster Satz."]} lauf={null} />)
    expect(screen.getByText("Erster Satz.")).toBeTruthy()
  })
})
