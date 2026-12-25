// @vitest-environment jsdom
/* RO1 (22.12.2026): `starte` legt die letzte Grenze um die App – stürzt die Hülle ab, bleibt die Seite nicht weiß. */
import { it, expect, vi, afterEach } from "vitest";
import { act, screen } from "@testing-library/react";
import { createRoot } from "react-dom/client";
import { starte } from "./start";

vi.mock("@/huelle/Kopf", () => ({ Kopf: () => { throw new Error("Kopf kaputt"); } }));
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

it("wirft der Kopf, steht der Kasten mit dem Weg zum Lernstand da", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 201 })));
  vi.spyOn(console, "error").mockImplementation(() => {});
  const ort = document.body.appendChild(document.createElement("div"));
  const wurzel = createRoot(ort, { onCaughtError: () => {} });
  await act(async () => { await starte(wurzel, () => Promise.resolve()); });
  expect(screen.getByRole("alert").textContent).toContain("Die App ist abgestürzt");
  expect(screen.getByRole("button", { name: "Lernstand als Datei sichern" })).toBeTruthy();
  act(() => wurzel.unmount());
});
