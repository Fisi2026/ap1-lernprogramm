/* Zugprobe P4 (10.12.2026): im dunklen Design zeichnete der Browser die Bildlaufleiste der Karte hell – es fehlte
   `color-scheme: dark` (gemessen: kein Treffer in src/ und index.html). Die App laeuft dunkel (`index.html`: class="dark"). */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const hier = path.dirname(fileURLToPath(import.meta.url));
const css = readFileSync(path.join(hier, "index.css"), "utf8");

describe("dunkles Design", () => {
  it(".dark setzt color-scheme: dark (Bildlaufleisten und Formular-Teile dunkel)", () => {
    const block = /\n\.dark\s*\{([^}]*)\}/.exec(css)?.[1] ?? "";
    expect(block).toMatch(/(^|[;\s])color-scheme:\s*dark\s*;/);
  });
  it("index.html haengt .dark an <html> – dort wirkt color-scheme fuer die ganze Seite", () => {
    const html = readFileSync(path.join(hier, "..", "index.html"), "utf8");
    expect(html).toMatch(/<html[^>]*class="dark"/);
  });
});
