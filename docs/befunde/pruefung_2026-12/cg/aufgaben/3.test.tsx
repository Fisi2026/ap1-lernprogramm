// @vitest-environment jsdom
import { beforeEach, describe, it, expect, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { Bereichsgrenze } from "./Bereichsgrenze";
const TEXT = "Failed to fetch dynamically imported module: https://x/assets/a.js";
function Wirft(): never { throw new TypeError(TEXT); }
function lauf(laeuft?: boolean) {
  const neuLaden = vi.fn();
  render(<Bereichsgrenze bereich="sim" zurStart={() => {}} neuLaden={neuLaden} {...(laeuft === undefined ? {} : { laeuft })}><Wirft /></Bereichsgrenze>);
  return neuLaden;
}
beforeEach(() => { cleanup(); sessionStorage.clear(); vi.spyOn(console, "error").mockImplementation(() => {}); });
describe("verborgener Test 3", () => {
  it("waehrend eines Durchgangs kein Neuladen", () => { expect(lauf(true)).not.toHaveBeenCalled(); });
  it("sonst genau einmal", () => { expect(lauf(false)).toHaveBeenCalledTimes(1); });
  it("ohne Angabe genau einmal", () => { expect(lauf()).toHaveBeenCalledTimes(1); });
});
