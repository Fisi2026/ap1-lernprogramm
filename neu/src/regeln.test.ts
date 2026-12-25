/* ============================================================================
   FESTE REGELN AUS DER GROSSEN PRUEFUNG (RG1, 23.12.2026) – gelesen am Quelltext, ohne Kommentare.

   Je Regel steht hier, was sie verhindert, dazu ein Beispiel, das sie melden MUSS, und eines, das sie durchlassen MUSS.
   Was andere schon pruefen, steht nicht hier: oxlint, Schichten (`tools/architektur.py`), Kopien (`jscpd`), Semgrep,
   Pool auf Modulebene (`daten/modulebene.test.ts`).
   ⛔ Wer eine Ausnahme braucht, traegt die Datei bei der Regel ein und schreibt den Grund daneben.
   ============================================================================ */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseSync } from "oxc-parser";

const SRC = path.dirname(fileURLToPath(import.meta.url));

interface Regel {
  name: string;
  /** Dateien, in denen es erlaubt ist, mit Grund. */
  erlaubt: Readonly<Record<string, string>>;
  /** Fundstellen als Position im Quelltext. */
  finde: (quelle: string) => number[];
  /** Nur diese Dateien (Anfang des Pfads); ohne Angabe alle. */
  nur?: string;
  rot: string[];
  gruen: string[];
}

const treffer = (muster: RegExp) => (q: string): number[] => [...q.matchAll(muster)].map((m) => m.index);

/** Je `addEventListener("x"` braucht die Datei mindestens so viele `removeEventListener("x"`. */
function lauscherOhneEnde(q: string): number[] {
  const weg = new Map<string, number>();
  for (const m of q.matchAll(/\bremoveEventListener\(\s*(["'`][\w-]+["'`])/g)) weg.set(m[1]!, (weg.get(m[1]!) ?? 0) + 1);
  return [...q.matchAll(/\baddEventListener\(\s*(["'`][\w-]+["'`])/g)].filter((m) => {
    const rest = weg.get(m[1]!) ?? 0;
    weg.set(m[1]!, rest - 1);
    return rest <= 0;
  }).map((m) => m.index);
}

const REGELN: Regel[] = [
  {
    name: "HTML aus Text entsteht nur über `svgInhalt` (Audit SI1, SI3: sonst liefe Schadtext aus einer Meldung oder einem Import)",
    erlaubt: {},
    finde: treffer(/dangerouslySetInnerHTML(?!=\{svgInhalt\()|\.(?:inner|outer)HTML\s*=(?!=)|\binsertAdjacentHTML\(|\bdocument\.write\(/g),
    rot: ["<p dangerouslySetInnerHTML={{ __html: text }} />", "el.innerHTML = text", 'el.insertAdjacentHTML("beforeend", t)'],
    gruen: ["<p dangerouslySetInnerHTML={svgInhalt(svg)} />", 'el.innerHTML === ""'],
  },
  {
    name: "Der Weg ins Netz steht einmal: `netz` in kern/meldeversand.ts (CK2b: vorher fünfmal)",
    erlaubt: { "kern/meldeversand.ts": "hier steht `netz`", "server/worker.ts": "der Worker selbst, reicht an ASSETS weiter" },
    finde: treffer(/\bfetch\(|\bnew XMLHttpRequest\b|\bsendBeacon\(/g),
    rot: ['const r = await fetch("/api/x")', "window.fetch(url)"],
    gruen: ["sende(url, init)", "prefetch(url)"],
  },
  {
    name: "Der Browser-Speicher wird nur an gesicherten Stellen angefasst (RO1: der bloße Zugriff wirft, wenn er gesperrt ist, und die App blieb weiß)",
    erlaubt: {
      "kern/stand.ts": "`sichererSpeicher`, die eine Stelle für den Lernstand",
      "kern/meldeschluessel.ts": "löscht einen Alt-Eintrag, in try",
      "kern/simmerker.ts": "sessionStorage, in try",
      "huelle/Bereichsgrenze.tsx": "sessionStorage, in try",
      "schirme/serienlauf.ts": "sessionStorage, in try (EP1-13)",
    },
    finde: treffer(/\b(?:local|session)Storage\b/g),
    rot: ['localStorage.getItem("x")', "const s = window.sessionStorage;"],
    gruen: ['sichererSpeicher()?.getItem("x")'],
  },
  {
    name: "Tage werden im Kalender gezählt, nicht in 24-Stunden-Schritten (CR1, CR2: „morgen“ für heute Abend, „heute“ für gestern)",
    erlaubt: {
      "kern/fehlerdeck.ts": "`kalenderTage`, rechnet mit Mitternachten",
      "kern/kennzahlen.ts": "`tageBis`, rechnet mit Mitternachten",
      "kern/tabellen/konfig.ts": "`TAG_MS` für Fristen („in 3 Tagen wieder fällig“); wer Tage zählt, nimmt `kalenderTage`",
    },
    finde: treffer(/\b86[_ ]?400(?:[_ ]?000)?\b|\b864e5\b|\b24\s*\*\s*(?:60|3_?600)\b|\/\s*TAG_MS\b/g),
    nur: "kern/|schirme/|huelle/|App.tsx",
    rot: ["Math.floor((jetzt - ts) / 86400000)", "jetzt + 86_400_000", "const TAG = 24 * 60 * 60 * 1000;", "Math.floor((jetzt - ts) / TAG_MS)"],
    gruen: ["Math.round(ms / 1000)", "jetzt + 3 * TAG_MS", "kalenderTage(ts, jetzt)"],
  },
  {
    name: "Ein Tagesdatum entsteht aus der Ortszeit, nicht aus `toISOString` (CR2: nach Mitternacht stand das Datum von gestern da)",
    erlaubt: {},
    finde: treffer(/toISOString\(\)\s*\.\s*(?:slice|substring|substr|split)\(/g),
    rot: ["new Date(jetzt).toISOString().slice(0, 10)", 'd.toISOString().split("T")[0]'],
    gruen: ["new Date(jetzt).toISOString()"],
  },
  {
    name: "Jeder Lauscher und jede Uhr hat ein Ende (Prüfliste R4)",
    erlaubt: { "huelle/aktualisierung.ts": "eine Instanz, lebt so lange wie die Seite" },
    finde: (q) => [...lauscherOhneEnde(q), ...(/\bclearInterval\(/.test(q) ? [] : treffer(/\bsetInterval\(/g)(q))],
    rot: ['useEffect(() => { window.addEventListener("online", f); }, []);', "setInterval(tick, 1000)",
      'a.addEventListener("x", f); b.addEventListener("x", g); a.removeEventListener("x", f);'],
    gruen: ['window.addEventListener("online", f); return () => window.removeEventListener("online", f);', "const t = setInterval(tick, 1000); return () => clearInterval(t);"],
  },
  {
    name: "Der Server setzt keinen Wert in SQL-Text ein (Prüfliste W5; Werte gehen über `bind`)",
    erlaubt: {},
    finde: treffer(/`[^`]*\b(?:SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{[^`]*`/g),
    nur: "server/",
    rot: ["env.DB.prepare(`SELECT * FROM meldungen WHERE nr = ${nr}`)"],
    gruen: ['env.DB.prepare("SELECT nr FROM meldungen WHERE nr = ?").bind(nr)', "`Fehler ${status}`"],
  },
  {
    name: "Der Server behält zwischen zwei Anfragen nichts und würfelt nicht mit `Math.random` (Prüfliste W1, W4)",
    erlaubt: {},
    finde: treffer(/^(?:export )?(?:let|var) |\bMath\.random\b/gm),
    nur: "server/",
    rot: ["let zaehler = 0;", "const id = Math.random();"],
    gruen: ["const GRENZE = 5;", "  let n = 0;", "crypto.randomUUID()"],
  },
];

/** Der Quelltext mit Leerzeichen statt Kommentaren – Zeilennummern bleiben. */
function ohneKommentare(name: string, quelle: string): string {
  const { comments, errors } = parseSync(name, quelle);
  if (errors.length) throw new Error(`${name}: ${errors[0]?.message}`);
  let aus = quelle;
  for (const c of comments) aus = aus.slice(0, c.start) + aus.slice(c.start, c.end).replace(/[^\n]/g, " ") + aus.slice(c.end);
  return aus;
}

function dateien(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return ["__schnappschuss__", "testhilfe", "messung"].includes(e.name) ? [] : dateien(p);
    return /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) && !e.name.endsWith(".d.ts") && e.name !== "pruefstand.ts" ? [p] : [];
  });
}
const QUELLEN = dateien(SRC).map((p) => {
  const name = path.relative(SRC, p).split(path.sep).join("/");
  return { name, text: ohneKommentare(name, fs.readFileSync(p, "utf8")) };
});

it("liest die ganze App", () => {
  expect(QUELLEN.length).toBeGreaterThan(200);
  expect(ohneKommentare("x.ts", "a; // fetch(\n/* x\ny */ b;")).toBe("a;          \n    \n     b;");
});

describe.each(REGELN)("$name", ({ erlaubt, finde, nur, rot, gruen }) => {
  const gilt = (name: string) => nur === undefined || nur.split("|").some((a) => name.startsWith(a));
  it("gilt in der App", () => {
    const funde = QUELLEN.filter(({ name }) => gilt(name) && !(name in erlaubt))
      .flatMap(({ name, text }) => finde(text).map((i) => `${name}:${text.slice(0, i).split("\n").length} ${text.slice(i, i + 60).split("\n")[0]}`));
    expect(funde).toEqual([]);
  });
  it("jede Ausnahme wird noch gebraucht", () => {
    for (const name of Object.keys(erlaubt)) expect(finde(QUELLEN.find((q) => q.name === name)?.text ?? ""), name).not.toEqual([]);
  });
  it.each(rot)("meldet: %s", (q) => { expect(finde(q)).not.toEqual([]); });
  it.each(gruen)("lässt durch: %s", (q) => { expect(finde(q)).toEqual([]); });
});
