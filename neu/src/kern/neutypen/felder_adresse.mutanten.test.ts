import { describe, expect, it } from "vitest";
import { normAdresse } from "./felder_adresse.ts";

const n = (format: string, x: string) => normAdresse(format, x);

describe("adressfelder: Grenzen", () => {
  it("ipv6: „::“ hoechstens einmal, IPv4 nur ganz am Ende", () => {
    expect(n("ipv6", "1:2:3:4:5:6:7:8::1::2")).toBeNull();
    expect(n("ipv6", "::1.2.3.4:5")).toBeNull();
    expect(n("ipv6", "::1.2.3.999")).toBeNull();
    expect(n("ipv6", "1:2:3:4:5:6:7::")).toBe("1:2:3:4:5:6:7:0");
  });
  it("cidr: Praefix bis zur Obergrenze, /0 erlaubt, nichts dahinter", () => {
    expect(n("cidr", "1.2.3.4/32")).toBe("1.2.3.4/32");
    expect(n("cidr", "1.2.3.4/33")).toBeNull();
    expect(n("cidr", "::1/128")).toBe("0:0:0:0:0:0:0:1/128");
    expect(n("cidr", "::1/129")).toBeNull();
    expect(n("cidr", "10.0.0.0/0")).toBe("10.0.0.0/0");
    expect(n("cidr", "10.0.0.0/8x")).toBeNull();
  });
  it("mac: nichts vor oder hinter der Adresse", () => {
    for (const x of ["00:1a:2b:3c:4d:5e", "001a.2b3c.4d5e", "001a2b3c4d5e"]) {
      expect(n("mac", x), x).toBe("00:1a:2b:3c:4d:5e");
      expect(n("mac", "x" + x), "x" + x).toBeNull();
      expect(n("mac", x + "x"), x + "x").toBeNull();
    }
  });
});
