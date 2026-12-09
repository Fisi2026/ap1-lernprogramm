// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Kurstext } from "./Kurstext";

afterEach(cleanup);

const MD = `# Modul 03

## 3.1 Erster {#31-erster}
Text eins mit <strong>stark</strong>.

<details>
<summary>Lösung anzeigen</summary>
**Antwort** drin
</details>

| A | B |
|---|---|
| x | y |

\`\`\`
<include> roh
\`\`\`

## 3.2 Zweiter
Weiter, siehe [Abschnitt 3.1](#31-erster).

## 3.3 Dritter
Nur dritter Text.
`;

describe("Kurstext", () => {
  it("rendert details, Tabelle, Code als Text", () => {
    const { container } = render(<Kurstext text={MD} />);
    const d = container.querySelector("details")!;
    expect(d.querySelector("summary")!.textContent).toBe("Lösung anzeigen");
    expect(d.textContent).toContain("Antwort");
    expect(screen.getByRole("table")).toBeTruthy();
    expect(container.querySelector("pre")!.textContent).toBe("<include> roh");
    expect(container.querySelector("include")).toBeNull();
    expect(container.querySelector("#kurs-3-1")).toBeTruthy();
  });

  it("Abschnittsliste zeigt nur diese, in genannter Reihenfolge, mit Anker-ID", () => {
    const { container } = render(<Kurstext text={MD} abschnitte={["3.3", "3.1"]} />);
    const ids = [...container.querySelectorAll("section h2")].map((h) => h.id);
    expect(ids).toEqual(["kurs-3-3", "kurs-3-1"]);
    expect(container.textContent).not.toContain("Weiter, siehe");
    const h = container.querySelector<HTMLElement>("#kurs-3-3")!;
    h.focus();
    expect(document.activeElement).toBe(h);
  });

  it("interner Link ruft onSprung mit 3.1", async () => {
    const f = vi.fn();
    render(<Kurstext text={MD} onSprung={f} />);
    await userEvent.click(screen.getByRole("link", { name: "Abschnitt 3.1" }));
    expect(f).toHaveBeenCalledWith("3.1");
  });

  it("unbekannter Abschnitt: leer, kein Absturz", () => {
    const { container } = render(<Kurstext text={MD} abschnitte={["9.9"]} />);
    expect(container.querySelector("section")).toBeNull();
  });
});
