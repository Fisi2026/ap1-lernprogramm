import { describe, expect, it } from "vitest";
import { gradeTeilpunkte } from "./freitext";

/** Wirft beim n-ten Lesen: das erste (Toleranzfreigabe) klappt, das zweite (Trefferpruefung) nicht. */
function wirftBeim(n: number): string {
  let gelesen = 0;
  return { toString: () => { if (++gelesen >= n) throw new Error("kaputter Begriff"); return "firewall"; } } as unknown as string;
}

const VERNEINT = { schluesselbegriffe: { pflicht: ["Verschlüsselung"] } };

describe("Verneinungsregel nach einem Fehler", () => {
  it("bleibt an, wenn ein Kuer-Begriff beim Bewerten wirft", () => {
    expect(gradeTeilpunkte("keine Verschlüsselung", VERNEINT).pflichtTreffer).toBe(0);
    expect(() => gradeTeilpunkte("irgendein Text", { schluesselbegriffe: { pflicht: ["Backup"], kuer: [wirftBeim(2)] } })).toThrow("kaputter Begriff");
    expect(gradeTeilpunkte("keine Verschlüsselung", VERNEINT).pflichtTreffer).toBe(0);
  });
});
