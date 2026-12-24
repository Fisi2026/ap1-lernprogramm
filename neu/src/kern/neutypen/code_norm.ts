/* ============================================================================
   T5 (16.12.2026, PLAN_IHK_TYPEN 4.5): NORMALFORMEN fuer den Typ `code`. Eigene Zerlegung, kein Paket.
   Verglichen werden Wortfolgen („Token“), deshalb zaehlt Leerraum nie; Text in Anfuehrungszeichen bleibt ein Token.
   ⛔ Ein Treffer gilt als SICHER. Deshalb wird nur gleichgesetzt, was wirklich dasselbe bedeutet – alles andere
      bleibt ein Nichttreffer, den der Lerner bestaetigen kann. Importe relativ (E49); diese Datei importiert nichts.
   ============================================================================ */

const TOKEN = /'(?:[^']|'')*'|"[^"]*"|[\p{L}\p{N}_]+|<=|>=|<>|!=|==|\+\+|--|\+=|-=|&&|\|\||:=|\S/gu;
const tokens = (text: string): string[] => text.match(TOKEN) ?? [];

/** SQL: Kommentare fallen weg (nicht innerhalb von Anfuehrungszeichen); alles ausser dem Text darin wird klein. */
const sqlTokens = (text: string): string[] =>
  tokens(text.replace(/('(?:[^']|'')*'|"[^"]*")|--[^\n]*|\/\*[\s\S]*?\*\//g, (_, inText: string | undefined) => inText ?? " "))
    .map((w) => (w.startsWith("'") || w.startsWith('"') ? w : w.toLowerCase()));

/* ---- Pseudocode: je Zeile -------------------------------------------------------------------------------------- */

/** Nur hier ist Gross/Klein egal – Namen von Variablen bleiben, wie sie sind. */
const SCHLUESSELWOERTER: ReadonlySet<string> = new Set(("and begin bis class dann do else elseif end ende false for foreach function fuer für " +
  "if in falls new not null or print procedure repeat return solange sonst step then to true until var von wahr falsch " +
  "wenn while wiederhole").split(" "));

/** KZ3 (Z417): dieselbe Zuweisung und dieselbe Verknuepfung. In einer Bedingung bleibt „:=“ stehen, dort waere es ein Fehler. */
const GLEICHES: Readonly<Record<string, string>> = { "&&": "and", "||": "or", "!": "not" };
const BEDINGUNG: ReadonlySet<string> = new Set(["if", "wenn", "while", "solange", "elseif", "elif", "bis", "until"]);
/** Eine Codezeile in Vergleichsform; `;` am Ende zaehlt nicht. Leere Zeile → "". */
export function codeZeile(zeile: string): string {
  const t = tokens(zeile);
  while (t.at(-1) === ";") t.pop();
  const inBedingung = t.some((w) => BEDINGUNG.has(w.toLowerCase()));
  return t.map((w) => (SCHLUESSELWOERTER.has(w.toLowerCase()) ? w.toLowerCase() : w === ":=" && !inBedingung ? "=" : GLEICHES[w] ?? w)).join(" ");
}

/* ---- SQL: je Klausel ------------------------------------------------------------------------------------------- */

/** Anfang einer Klausel → ihr Name. Laengere Folgen stehen vor kuerzeren. */
const KLAUSELN: ReadonlyArray<readonly [string, string]> = [
  ["left outer join", "leftJoin"], ["right outer join", "rightJoin"], ["full outer join", "fullJoin"],
  ["left join", "leftJoin"], ["right join", "rightJoin"], ["full join", "fullJoin"], ["inner join", "join"], ["join", "join"],
  ["delete * from", "deleteFrom"], ["delete from", "deleteFrom"], ["insert into", "insertInto"],
  ["group by", "groupBy"], ["order by", "orderBy"],
  ["select", "select"], ["from", "from"], ["where", "where"], ["having", "having"], ["values", "values"],
  ["update", "update"], ["set", "set"],
];
export const SQL_KLAUSELN: ReadonlySet<string> = new Set(KLAUSELN.map(([, name]) => name));

export interface Abschnitt { klausel: string; teile: string[] }

/** Wie tief jedes Token in Klammern steht – nur auf Tiefe 0 wird getrennt. */
function tiefen(t: readonly string[]): number[] {
  let tiefe = 0;
  return t.map((w) => (w === "(" ? tiefe++ : w === ")" ? --tiefe : tiefe));
}

function klauselAb(t: readonly string[], i: number): { name: string; laenge: number } | null {
  for (const [folge, name] of KLAUSELN) {
    const w = folge.split(" ");
    if (w.every((x, k) => t[i + k] === x)) return { name, laenge: w.length };
  }
  return null;
}

/** Eine SQL-Anweisung in ihre Klauseln (`;` faellt weg). Was vor der ersten steht, bildet die Klausel "". */
export function zerlegeSql(text: string): Abschnitt[] {
  const t = sqlTokens(text).filter((w) => w !== ";");
  const tief = tiefen(t);
  const aus: Abschnitt[] = [];
  for (let i = 0; i < t.length; i++) {
    const k = tief[i] === 0 ? klauselAb(t, i) : null;
    if (k) { aus.push({ klausel: k.name, teile: [] }); i += k.laenge - 1; }
    else {
      if (aus.length === 0) aus.push({ klausel: "", teile: [] });
      aus.at(-1)?.teile.push(t[i] ?? "");
    }
  }
  return aus;
}

/** Trennt auf Tiefe 0 an `trenner`; das `and` eines `between … and …` trennt nicht. */
function trenne(t: readonly string[], trenner: string): string[][] {
  const tief = tiefen(t);
  const aus: string[][] = [[]];
  let between = false;
  t.forEach((w, i) => {
    if (w === "between") between = true;
    if (tief[i] === 0 && w === trenner && !(between && w === "and")) aus.push([]);
    else aus.at(-1)?.push(w);
    if (w === "and") between = false;
  });
  return aus;
}

const sortiert = (teile: string[][], zwischen: string): string => teile.map((x) => x.join(" ")).sort().join(zwischen);

/** Bedingungen: nur bei EINER Verknuepfungsart ist die Reihenfolge egal; `and` und `or` gemischt bleibt woertlich. */
function bedingung(t: readonly string[]): string {
  const und = trenne(t, "and"), oder = trenne(t, "or");
  if (oder.length === 1) return sortiert(und, " and ");
  return und.length === 1 ? sortiert(oder, " or ") : t.join(" ");
}

/** Aufzaehlung ohne feste Reihenfolge; ein fuehrendes `distinct` gehoert zum Ganzen. */
function menge(t: readonly string[]): string {
  const vorne = t[0] === "distinct" ? "distinct " : "";
  return vorne + sortiert(trenne(vorne ? t.slice(1) : t, ","), " , ");
}

/* Nicht genannt (`orderBy`, `values`, `insertInto`, Joins, …): die Reihenfolge bedeutet etwas und bleibt. */
const FORM: ReadonlyMap<string, (t: readonly string[]) => string> = new Map([
  ["select", menge], ["from", menge], ["groupBy", menge], ["set", menge], ["where", bedingung], ["having", bedingung],
]);

/** Die Vergleichsform einer Klausel. `as` faellt weg, bei `order by` auch das ohnehin geltende `asc`. */
export function sqlForm(klausel: string, teile: readonly string[]): string {
  const t = teile.filter((w) => w !== "as" && !(klausel === "orderBy" && w === "asc"));
  return FORM.get(klausel)?.(t) ?? t.join(" ");
}

/** Die Teile einer hinterlegten Loesung in derselben Vergleichsform wie eine Klausel der Antwort. */
export function sollForm(klausel: string, soll: readonly string[]): string {
  const zwischen = klausel === "where" || klausel === "having" ? " and " : " , ";
  return sqlForm(klausel, sqlTokens(soll.join(zwischen)));
}
