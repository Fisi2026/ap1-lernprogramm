/* ============================================================================
   KS5 (23.12.2026): KURZSEITEN, FORMELSAMMLUNG, PRUEFUNGSTAG – ordnen, nicht zeichnen

   Quelle sind `kurz/kurz_*.md` in der Wurzel; `schirme/kurzmodul.ts` liest sie beim Bau direkt ein, es gibt keine Abschrift.
   Gezeichnet wird mit `Kurstext`. Hier wird die Markdown-Fassung fuer die App vorbereitet:
     „1. Frage → Antwort“ unter „Frag dich ab“  → aufklappbar, die Antwort steht nicht gleich da
     „(Kurs 3.1 und 3.3)“ hinter einer Ueberschrift → Zeile mit Links in den Kurs
     „- [ ]“ → Kaestchen
     „[Titel](https://seite.de/…)“ → „Titel (seite.de)“; der Kurs-Leser zeichnet keine Links nach draussen
   ⚠️ Mehrere Themen einer Seite tragen dieselbe Kursnummer (zweimal 3.2): Sprungziele kommen darum aus dem Titel.
   ============================================================================ */

interface KurzAbschnitt {
  /** Sprungziel aus dem Titel: "osi-modell-und-protokolle" */
  id: string;
  titel: string;
  koerper: string;
}

export interface Kurzseite {
  /** "03", "formeln" oder "pruefungstag" – steht so in der Adresse. */
  id: string;
  titel: string;
  /** Kurzer Name fuer Marken: "Kurzseite 03", "Formelsammlung" */
  name: string;
  /** Text vor dem ersten Thema. */
  kopf: string;
  abschnitte: KurzAbschnitt[];
}

const UMLAUT: Readonly<Record<string, string>> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };

function kennung(titel: string): string {
  return titel.toLowerCase().replace(/[äöüß]/g, (z) => UMLAUT[z]!)
    .replace(/^[\d. ]+(und [\d. ]+)?/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const KURSVERWEIS = /\s*\((?:gebraucht in )?Kurs (\d\.\d(?: und \d\.\d)*)\)\s*$/;

/** Trennt „(Kurs 3.1 und 3.3)“ von der Ueberschrift; `zeile` ist der Verweis als Markdown-Absatz oder "". */
function trenneVerweis(titel: string): { titel: string; zeile: string } {
  const m = KURSVERWEIS.exec(titel);
  if (!m) return { titel, zeile: "" };
  const links = m[1]!.split(" und ").map((n) => `[Kurs ${n}](#${n.replace(".", "")}-kurs)`);
  return { titel: titel.slice(0, m.index), zeile: `Ausführlich: ${links.join(" und ")}` };
}

/** Eine Zeile „1. Frage → Antwort“ als Aufklapper; ohne Pfeil bleibt sie, wie sie ist. */
function aufklapper(zeile: string): string {
  const m = /^(\d+\. .+?) → (.+)$/.exec(zeile);
  return m ? `<details>\n<summary>${m[1]}</summary>\n\n${m[2]}\n\n</details>` : zeile;
}

function bereiteVor(zeilen: readonly string[]): string {
  let imCode = false, inFragen = false;
  const raus: string[] = [];
  for (const z of zeilen) {
    if (/^\s*```/.test(z)) imCode = !imCode;
    if (imCode) { raus.push(z); continue; }
    if (z.trim() === "**Frag dich ab**") { inFragen = true; raus.push(z, ""); continue; }
    if (inFragen && !/^\d+\. /.test(z)) inFragen = false;
    const h = /^(#{3,6} )(.+)$/.exec(z);
    if (h) {
      const v = trenneVerweis(h[2]!);
      raus.push(h[1]! + v.titel);
      if (v.zeile) raus.push("", v.zeile);
    } else if (z.startsWith(">")) raus.push(z + "  ");   // EA1: je Zeile eine Formel, sonst liefen sie in einem Satz zusammen
    else raus.push(inFragen ? aufklapper(z) : z.replace(/^(\s*[-*] )\[ \] /, "$1☐ ")
      .replace(/\[([^\]]+)\]\(https:\/\/(?:www\.)?([^/)]+)[^)]*\)/g, "$1 ($2)"));
  }
  return raus.join("\n").trim();
}

/** Zerlegt eine Markdown-Datei an ihren `## `-Ueberschriften; Codebloecke trennen nicht. */
export function zerlege(id: string, md: string): Kurzseite {
  const teile: { titel: string; zeilen: string[] }[] = [{ titel: "", zeilen: [] }];
  let titel = "", imCode = false;
  for (const z of md.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^\s*```/.test(z)) imCode = !imCode;
    const h = imCode ? null : /^(#{1,2}) (.+)$/.exec(z);
    if (h?.[1] === "#") titel = h[2]!.trim();
    else if (h) teile.push({ titel: h[2]!.trim(), zeilen: [] });
    else teile[teile.length - 1]!.zeilen.push(z);
  }
  const [kopf, ...rest] = teile;
  return {
    id, titel, kopf: bereiteVor(kopf!.zeilen),
    name: /^\d/.test(id) ? `Kurzseite ${id}` : /^[^\s–]+/.exec(titel)?.[0] ?? id,
    abschnitte: rest.map((t) => {
      const v = trenneVerweis(t.titel);
      return { id: kennung(v.titel), titel: v.titel, koerper: bereiteVor([...(v.zeile ? [v.zeile, ""] : []), ...t.zeilen]) };
    }),
  };
}

/** Aus den Dateien (Pfad → Text) die Seiten: 01 bis 08, dann Formelsammlung und Pruefungstag. */
export function kurzseiten(dateien: Readonly<Record<string, string>>): Kurzseite[] {
  return Object.keys(dateien).sort()
    .map((pfad) => zerlege(/kurz_(?:99_)?([a-z0-9]+)\.md$/.exec(pfad)?.[1] ?? pfad, dateien[pfad]!));
}

/** Liest das Ziel der Adresse `#kurz=03/osi-modell-und-protokolle`; `da` ist false, wenn es Seite oder Thema nicht gibt. */
export function findeZiel(seiten: readonly Kurzseite[], ziel: string): { seite: Kurzseite | null; abschnitt: string | null; da: boolean } {
  const [s, a] = ziel.split("/");
  const seite = seiten.find((x) => x.id === s) ?? null;
  const abschnitt = seite?.abschnitte.find((x) => x.id === a)?.id ?? null;
  return { seite, abschnitt, da: !!seite && (a === undefined || abschnitt !== null) };
}
