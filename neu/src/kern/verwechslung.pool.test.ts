/* Z480: Kein Wort aus dem Pool darf als „Schreibfehler“ eines ANDEREN Loesungsworts gelten. Rot heisst: Ein neuer Begriff hat einen echten Nachbarn.
   Bedeutet das gemeldete Wort etwas anderes, kommt es von Hand in `verwechslung.ts`. */
import { expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { normFreitext } from "./freitext";
import { enthaeltTippfehler } from "./tippfehler";

const ohneEinen = (w: string): string[] => [w, ...Array.from(w, (_, i) => w.slice(0, i) + w.slice(i + 1)), ...[...w.matchAll(/[aou]e/g)].map((m) => w.slice(0, m.index) + w.slice(m.index + 2))];
const ENDUNG = /^(?:|e|n|en|er|es|em|s|t|te|ten|tes|ter|et|est|st|ern|ens|er[nse]|r|m|nd|end|ende|enden|d|de|den|der)$/;
function beugung(a: string, b: string): boolean {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return i >= 4 && ENDUNG.test(a.slice(i)) && ENDUNG.test(b.slice(i));
}

/* Von Hand entschieden (K1, 26.12.2026): dasselbe Wort in anderer Schreibweise oder Form. Wer es schreibt, meint den Begriff; es darf zaehlen. */
const GLEICHES = new Set(["config <- konfig", "subnetmaske <- subnetzmaske", "ueberweisen <- ueberwiesen", "ueberweisen <- ueberwiesene"]);

it("kein Pool-Wort zaehlt als Schreibfehler eines anderen Begriffs", () => {
  const begriffe = new Set<string>(), woerter = new Set<string>();
  const sammle = (x: unknown, inBegriff: boolean): void => {
    if (Array.isArray(x)) x.forEach((y) => { sammle(y, inBegriff); });
    else if (x !== null && typeof x === "object") for (const [k, y] of Object.entries(x)) sammle(y, inBegriff || k === "begriffe" || k === "schluesselbegriffe");
    else if (typeof x === "string") for (const w of normFreitext(x).split(" ")) if (/^[a-z]{4,}$/.test(w)) (inBegriff ? begriffe : woerter).add(w);
  };
  sammle(FRAGEN, false);
  const index = new Map<string, string[]>();
  for (const b of begriffe) if (b.length >= 5) for (const k of ohneEinen(b)) index.set(k, [...(index.get(k) ?? []), b]);
  const ab = new Set<string>();
  for (const w of woerter) for (let n = 4; n <= w.length; n++) for (const k of ohneEinen(w.slice(0, n))) for (const b of index.get(k) ?? [])
    if (!w.startsWith(b.slice(0, Math.max(4, b.length - 3))) && enthaeltTippfehler(b, w) && !beugung(b, w)) ab.add(`${b} <- ${w}`);
  expect(begriffe.size).toBeGreaterThan(2000);
  expect([...ab].filter((x) => !GLEICHES.has(x))).toEqual([]);
  expect([...GLEICHES].filter((x) => !ab.has(x)), "überholte Ausnahme").toEqual([]);
}, 60_000);
