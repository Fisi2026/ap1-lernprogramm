// @vitest-environment jsdom
/* EP1-1 (24.12.2026): Ein direkt geoeffneter Schirm verlor auf langsamen Geraeten beim ersten „Pruefen“ Eingaben und Auswertung.
   Kommt der Baustein an, waehrend React schon zeichnet, setzt React nur ihn ein und nicht die Huelle `Geladen`. Beim naechsten
   Zeichnen nahm sie dann die fertige Fassung, ein anderer Bauteil-Typ, und der Schirm wurde neu eingehaengt.
   ⚠️ Der Zeitpunkt laesst sich in jsdom nicht treffen (im Browser gemessen, sechsfach gebremst). Darum steht hier statt `lazy` ein
      Baustein, der beim ersten Zeichnen schon da ist – genau die Lage danach. */
import { fireEvent, render, screen } from "@testing-library/react";
import { createElement, useState } from "react";
import { expect, it, vi } from "vitest";

function Schirm({ n }: { n: number }) {
  const [zustand, setze] = useState("leer");
  return <button type="button" onClick={() => setze("ausgefüllt")}>{`${zustand} ${n}`}</button>;
}
vi.mock("react", async (orig) => ({
  ...(await orig<typeof import("react")>()),
  lazy: (laden: () => Promise<unknown>) => { void laden(); return (p: { n: number }) => createElement(Schirm, p); },
}));

it("ein nachgeladener Schirm behält seinen Zustand beim nächsten Zeichnen", async () => {
  vi.resetModules();   // der Pruefstand hat `faul.ts` schon mit dem echten `lazy` geladen
  const { faul } = await import("./faul");
  const Faul = faul(() => Promise.resolve(Schirm));
  const { rerender } = render(<Faul n={1} />);
  await Promise.resolve();
  fireEvent.click(screen.getByRole("button", { name: "leer 1" }));
  rerender(<Faul n={2} />);
  expect(screen.getByRole("button").textContent).toBe("ausgefüllt 2");
});
