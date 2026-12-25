// @vitest-environment jsdom
/* A8 (23.12.2026): Auf der Karte steht ein lesbarer Name des Fragetyps, nie die interne Kennung. */
import { expect, it } from "vitest";
import { render } from "@testing-library/react";
import { FRAGEN } from "@/daten/laden";
import { FRAGETYPEN } from "@/daten/typen";
import { TYP_NAME } from "@/kern/typname";
import { Merkmalzeile } from "./Merkmalzeile";

it.each(FRAGETYPEN.map((t) => [t]))("%s: Name statt Kennung", (typ) => {
  const frage = FRAGEN.find((f) => f.typ === typ)!;
  const { container, unmount } = render(<Merkmalzeile frage={frage} />);
  const marken = [...container.querySelectorAll("[data-slot=badge]")].map((b) => b.textContent);
  expect(marken[0]).toBe(TYP_NAME[typ]);
  expect(marken[0]).toMatch(/^[A-ZÄÖÜ]/);
  expect(marken).not.toContain(typ);
  unmount();
});
it("kein Name kommt doppelt vor", () => {
  expect(new Set(Object.values(TYP_NAME)).size).toBe(FRAGETYPEN.length);
});
