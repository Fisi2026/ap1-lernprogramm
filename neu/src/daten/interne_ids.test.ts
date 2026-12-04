/* ============================================================================
   WÄCHTER: KEINE INTERNE FRAGE-ID IM LERNERTEXT (A80-1, 04.12.2026)

   M03-533 verwies in der Erklärung auf „M03-953“ – eine ID, die der Lerner
   nirgends sieht und nicht aufschlagen kann. Gemessen 04.12.: einzige Fundstelle.
   Geprüft wird jeder Text im Pool; ausgenommen sind nur Felder, die kein
   Lernertext sind (AUSGENOMMEN).
   ⛔ Er liest pool/*.json SELBST (fs) wie svg.test.ts: ein leerer Wächter wäre grün.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const hier = path.dirname(fileURLToPath(import.meta.url));
const POOL = path.join(hier, "../../../pool");

const INTERNE_ID = /M0\d-\d{3}/g;
/** Kennung, Zeichnung und Herkunftsvermerk – keine Sätze an den Lerner. */
const AUSGENOMMEN = new Set(["id", "svg", "wichtigkeit"]);

interface Befund { frage: string; feld: string; treffer: string }

function idBefunde(wert: unknown, frage = "?", feld = ""): Befund[] {
  if (typeof wert === "string") return (wert.match(INTERNE_ID) ?? []).map((treffer) => ({ frage, feld, treffer }));
  if (Array.isArray(wert)) return wert.flatMap((x) => idBefunde(x, frage, feld));
  if (!wert || typeof wert !== "object") return [];
  const r = wert as Record<string, unknown>;
  const eigene = typeof r.id === "string" ? r.id : frage;
  return Object.entries(r)
    .filter(([k]) => !AUSGENOMMEN.has(k))
    .flatMap(([k, w]) => idBefunde(w, eigene, feld ? `${feld}.${k}` : k));
}

function pooldateien(): unknown[][] {
  return fs.readdirSync(POOL)
    .filter((d) => d.endsWith(".json"))
    .map((d) => JSON.parse(fs.readFileSync(path.join(POOL, d), "utf8")) as unknown[]);
}

describe("Wächter: keine interne Frage-ID im Lernertext", () => {
  it("findet eine ID in jedem Textfeld (Fälle mit bekannter Antwort)", () => {
    const probe = {
      id: "M03-001",
      frage: "wie in M01-002",
      optionen: ["a", "siehe M03-953."],
      teilaufgaben: [{ erklaerungLang: "M09-100", paare: [["x", "M08-335"]] }],
    };
    expect(idBefunde(probe)).toEqual([
      { frage: "M03-001", feld: "frage", treffer: "M01-002" },
      { frage: "M03-001", feld: "optionen", treffer: "M03-953" },
      { frage: "M03-001", feld: "teilaufgaben.erklaerungLang", treffer: "M09-100" },
      { frage: "M03-001", feld: "teilaufgaben.paare", treffer: "M08-335" },
    ]);
  });

  it("meldet nichts für Kennung, Zeichnung, Herkunftsvermerk und Modulverweis", () => {
    const probe = {
      id: "M03-001",
      svg: "<svg><!-- M03-001 --></svg>",
      wichtigkeit: { grund: "wie M03-002" },
      verweis: "Modul 03, Abschnitt 3.3",
    };
    expect(idBefunde(probe)).toEqual([]);
  });

  it("der Pool trägt keine", () => {
    const dateien = pooldateien();
    expect(dateien.flat().length).toBeGreaterThan(1000);
    expect(dateien.flatMap((d) => idBefunde(d))).toEqual([]);
  });
});
