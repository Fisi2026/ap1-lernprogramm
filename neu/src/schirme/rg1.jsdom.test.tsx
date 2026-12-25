// @vitest-environment jsdom
/* RG1 (23.12.2026, aus SI3): Was jemand in eine Meldung schreibt, erscheint in der geschützten Ansicht als Text und wird nie zu HTML. */
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Meldungsliste } from "./Meldungsliste";

afterEach(cleanup);

it("Schadtext in Grund, Text, Kennung und Version bleibt Text", async () => {
  const boese = (n: string) => `<img src=x onerror="${n}()"><script>${n}()</script>`;
  const zeile = { nr: 1, frage_id: boese("a"), grund: boese("b"), text: boese("c"), erstellt: 1789600000000, fassung: boese("d"), version: boese("e"), status: "offen", erledigt: null };
  render(<Meldungsliste sende={() => Promise.resolve(new Response(JSON.stringify({ meldungen: [zeile] })))} />);
  fireEvent.change(screen.getByLabelText("Schlüssel"), { target: { value: "schluessel-12345" } });
  fireEvent.click(screen.getByRole("button", { name: "Öffnen" }));
  await screen.findByText("#1");
  const liste = document.querySelector('[data-teil="meldungsliste"]')!;
  expect(liste.querySelectorAll("img, script")).toHaveLength(0);
  for (const n of ["a", "b", "c", "e"]) expect(liste.textContent).toContain(boese(n));
});
