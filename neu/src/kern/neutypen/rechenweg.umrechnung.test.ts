/* Z319 (23.12.2026): Einheiten in einer Zeile umrechnen ist kein Rechenfehler – „1.750.000 Wh = 1.750 kWh · 0,29 = 507,50“ bekam 0,33. */
import { describe, expect, it } from "vitest";
import { lage, liesZeilen } from "./rechenweg_zeile.ts";

const art = (z: string) => lage(liesZeilen([z])[0]!, 0.01).art;

describe("Z319: Umrechnung und Benennung in einer Rechenzeile", () => {
  it.each([
    "350 · 5.000 = 1.750.000 Wh = 1.750 kWh · 0,29 = 507,50",
    "350*5000=1750000 Wh = 1750 kWh, *0,29 = 507,50",
    "55 W * 2000 h * 5 = 550 kWh * 0,32 = 176 €",
    "350 W · 5.000 h = 1.750 kWh",
    "0,35 kW · 5.000 h = 1.750.000 Wh",
    "3 Tage = 24 h, 1440 € netto",
    "30 % = 117; 390 + 117 = 507",
    "99,95 % = 43.178,4 min",
  ])("„%s“ gilt nicht als Rechenfehler, der Lerner bestätigt", (z) => { expect(art(z)).toBe("unklar"); });
  it.each([
    "350 W · 5.000 h = 17.500 kWh",
    "350 W · 5.000 h = 1.750 Wh",
    "350 · 5.000 = 1.750",
    "350 W · 5.000 h = 1.750 MWh",
    "2 kW · 8 h = 16.000 kWh",
    "1.500 kWh · 0,30 = 450.000 €",
    "40 W · 9 h · 230 · 6.000 = 496,8 kWh",
    "496.800 Wh = 496,8 MWh · 0,35 = 173,88 €",
    "496.800 Wh = 4.968 kWh · 0,35 = 1.738,80 €",
    "1.000 MB / 8 = 125.000 Bit",
    "100 Mbit · 60 = 6 MB",
    "350 W · 5.000 h = 1.750 €",
    "350 W · 5.000 = 1.750 Tage",
    "1.750 kWh · 0,29 = 5.075 €",
    "1.750 kWh = 1.700 kWh · 0,29 = 493 €",
    "10 % = 0,5",
    "5 € = 50 € · 2 = 100 €",
    "30 % · 390 = 170",
  ])("„%s“ bleibt ein Rechenfehler", (z) => { expect(art(z)).toBe("abweichend"); });
});
