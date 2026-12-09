/* kern/verweis.ts – Kurs-Verweise „Modul 03, Abschnitt 3.1 und 3.3“ zerlegen (A67 T2, E094 V3/V6).

   Reine Funktion, ohne DOM. `zerlegeVerweis(text)` liefert Teile, deren `text` zusammengesetzt EXAKT die Eingabe ergibt
   (rueckseite.jsdom.test.tsx erwartet den textContent zeichengleich). Ziel ist nur der Abschnitt X.Y (V3), nie ein H3.

   Verstanden wird: `Modul 0X, Abschnitt X.Y`, Plural `Abschnitte X.Y und X.Z`, Listen `X.Y, X.Z und X.W`
   (jede Nummer ein eigenes Ziel), mehrere Module im selben Text. Alles andere bleibt Text – insbesondere Nummern
   nach dem Gedankenstrich („– Version 2.0“) und Abschnitte, deren erste Stelle nicht zum Modul passt. */

export type Teil =
  | { art: "text"; text: string }
  | { art: "ziel"; modul: string; abschnitt: string; text: string };

// Kopf: „Modul 3, Abschnitt(e) 3.1“; die Nummer darf nicht in eine weitere Ziffer oder „.Z“ (X.Y.Z) übergehen.
const NUMMER = String.raw`(\d{1,2})\.(\d{1,2})(?!\d|\.\d)`;
const KOPF = new RegExp(String.raw`Modul\s+(\d{1,2})\s*,\s*Abschnitte?\s+${NUMMER}`, "gi");
// Folgeglied einer Liste: „, 3.3“ / „ und 3.3“ / „ und 3.3“
const FOLGE = new RegExp(String.raw`^(\s*,\s*|\s+und\s+)${NUMMER}`, "i");

function modulKey(n: number): string {
  return String(n).padStart(2, "0");
}

export function zerlegeVerweis(text: string): Teil[] {
  const teile: Teil[] = [];
  let pos = 0; // bis hier ist alles in `teile` aufgenommen
  const textBis = (ende: number) => {
    if (ende > pos) teile.push({ art: "text", text: text.slice(pos, ende) });
    pos = ende;
  };
  KOPF.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = KOPF.exec(text)) !== null) {
    const modul = Number(m[1]);
    // Abschnittsnummer muss zum Modul passen, sonst bleibt der Verweis Text.
    if (Number(m[2]) !== modul) continue;
    textBis(m.index);
    const kopfEnde = m.index + m[0].length;
    teile.push({ art: "ziel", modul: modulKey(modul), abschnitt: `${m[2]}.${m[3]}`, text: text.slice(m.index, kopfEnde) });
    pos = kopfEnde;
    // Liste im selben Modul fortsetzen
    for (;;) {
      const f = FOLGE.exec(text.slice(pos));
      if (!f || Number(f[2]) !== modul) break;
      const trenner = f[1] ?? "";
      teile.push({ art: "text", text: trenner });
      const nr = text.slice(pos + trenner.length, pos + f[0].length);
      teile.push({ art: "ziel", modul: modulKey(modul), abschnitt: `${f[2]}.${f[3]}`, text: nr });
      pos += f[0].length;
    }
    KOPF.lastIndex = pos;
  }
  textBis(text.length);
  return teile;
}
