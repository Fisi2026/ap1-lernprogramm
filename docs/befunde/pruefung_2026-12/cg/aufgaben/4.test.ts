// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from "vitest";
import { bieteDateiAn } from "./download";
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("verborgener Test 4", () => {
  it("Erfolg", () => {
    vi.stubGlobal("URL", { createObjectURL: () => "blob:x", revokeObjectURL: () => {} });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    expect(bieteDateiAn("a.txt", "x")).toEqual({ ok: true });
  });
  it("Fehler", () => {
    vi.stubGlobal("URL", { createObjectURL: () => { throw new Error("gesperrt"); }, revokeObjectURL: () => {} });
    expect(bieteDateiAn("a.txt", "x")).toEqual({ ok: false, fehler: "gesperrt" });
  });
});
