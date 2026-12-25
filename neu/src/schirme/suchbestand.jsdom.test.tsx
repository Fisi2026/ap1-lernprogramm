// @vitest-environment jsdom
/* A7 (23.12.2026): Die Suche bereitet Kurs, Kurzseiten, Spickzettel und Fragen nur einmal je Sitzung vor. */
import { expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { leererStand } from "@/kern/stand";
import type { StandHaken } from "@/huelle/useLernstand";
import * as kern from "@/kern/suche";
import { Suche } from "./Suche";

vi.mock("@/kern/suche", async (echt) => {
  const m = await echt<typeof kern>();
  return { ...m, fragenEintraege: vi.fn(m.fragenEintraege) };
});

it("A7: zweites Öffnen baut den Bestand nicht neu", () => {
  const lernstand = { stand: leererStand() } as unknown as StandHaken;
  for (let i = 0; i < 2; i++) render(<Suche lernstand={lernstand} geheZu={vi.fn()} />).unmount();
  expect(kern.fragenEintraege).toHaveBeenCalledTimes(1);
});
