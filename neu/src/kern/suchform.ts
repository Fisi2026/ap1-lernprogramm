/* DIE VERGLEICHSFORM DER SUCHE (SN1, seit CR2 eigene Datei): fuer die grosse Suche (`suche.ts`) und die Suchfelder im Lexikon und
   Spickzettel. Umlaute, Bindestriche, Satzzeichen und Leerzeichen zaehlen nicht. */
const UMLAUT: Readonly<Record<string, string>> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
const STRICH = /[-\u2010-\u2013]/;
/** „C#“ und „C++“ blieben sonst als „c“ uebrig. */
const ZEICHEN: Readonly<Record<string, string>> = { "#": "sharp", "+": "plus" };

/** Vergleichsform der ASCII-Zeichen; "" = braucht `ersatz` (Bindestrich, # und +).
    ⚠️ A7: Ueber 95 % der Zeichen gehen diesen kurzen Weg. Ohne ihn stand die Suche am gebremsten Handy beim Oeffnen 3 s still. */
const ASCII: readonly string[] = Array.from({ length: 128 }, (_, c) => {
  const z = String.fromCharCode(c).toLowerCase();
  return /[a-z0-9]/.test(z) ? z : z === "-" || z in ZEICHEN ? "" : " ";
});

/** Was fuer das Zeichen an Stelle `i` in die Vergleichsform kommt; `raus` ist der bisherige Text. */
function ersatz(text: string, i: number, strich: "" | " ", raus: string): string {
  const z = text[i]!.toLowerCase();
  if (z === "\u00ad") return "";   // weiches Trennzeichen
  /* CR2: zerlegtes „Ü“ (U + Punkte, aus manchen PDF) wie das ganze Zeichen; andere Akzente fallen weg. */
  if (z === "\u0308" && /[aou]/i.test(text[i - 1] ?? "")) return "e";
  if (/\p{M}/u.test(z)) return "";
  if (STRICH.test(z)) return strich;
  const zeichen = ZEICHEN[z];
  if (zeichen && !raus.endsWith(" ") && /[a-z+]/i.test(text[i - 1] ?? "")) return zeichen;
  const umlaut = UMLAUT[z];
  if (umlaut !== undefined || /[a-z0-9]/.test(z)) return umlaut ?? z;
  return z.normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "") || " ";
}

/** Vergleichsform: Kleinbuchstaben und Ziffern, alles andere ein einzelnes Leerzeichen, je eines aussen.
    `strich` ersetzt Bindestriche. In `karte` steht je Zeichen die Stelle im Original. */
export function falte(text: string, strich: "" | " ", karte?: number[]): string {
  let raus = " ";
  karte?.push(0);
  for (let i = 0; i < text.length; i++) {
    const neu = ASCII[text.charCodeAt(i)] || ersatz(text, i, strich, raus);
    if (neu === "" || (neu === " " && raus.endsWith(" "))) continue;
    raus += neu;
    if (karte) for (let k = 0; k < neu.length; k++) karte.push(i);
  }
  if (!raus.endsWith(" ")) { raus += " "; karte?.push(text.length); }
  return raus;
}

/** Suchfeld: Kommt der Suchtext im Text vor? Woertlich oder in Vergleichsform. `such` ist nicht leer. */
export function kommtVor(text: string, such: string): boolean {
  if (text.toLowerCase().includes(such.toLowerCase().trim())) return true;
  return (["", " "] as const).some((strich) => {
    const s = falte(such, strich).trim();
    return s !== "" && falte(text, strich).includes(s);
  });
}
