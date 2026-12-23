import { describe, expect, it } from "vitest";
import beispiele from "../../../../tools/batches/neu_code.json";
import { CODE } from "./code.ts";
import { codeZeile, sollForm, sqlForm, zerlegeSql } from "./code_norm.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil, brauchtBestaetigung } from "./vorschlag.ts";

const SQL = {
  typ: "code", sprache: "sql", vorgabe: "Kunde(KdNr, Name, Ort)", musterloesung: "SELECT Name FROM Kunde WHERE Ort = 'Köln' ORDER BY Name;",
  sql: { elemente: [
    { id: "s", klausel: "select", soll: [["name"], ["k.name"]], punkte: 1 },
    { id: "w", klausel: "where", soll: [["ort = 'Köln'"]], punkte: 1 },
    { id: "o", klausel: "orderBy", soll: [["name asc"]], punkte: 1 },
    { id: "f", klausel: "from", soll: [["kunde"], ["kunde k"]], punkte: 1 },
  ] },
};
const CODE_FRAGE = {
  typ: "code", sprache: "pseudocode", vorgabe: "i = 1\nwhile i < n\nend", musterloesung: "i = 1\nwhile i <= n\n  i = i + 1\nend",
  zeilen: [{ id: "a", soll: ["while i <= n"], punkte: 1 }, { id: "b", soll: ["i = i + 1", "i++"], punkte: 2 }],
};
const befunde = (f: Record<string, unknown>): string[] => {
  const aus: string[] = [];
  CODE.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const vorschlaege = (f: Record<string, unknown>, werte: unknown) => neuUrteile(f, { werte }).map((u) => u.vorschlag);
const form = (sql: string, klausel: string) => sqlForm(klausel, zerlegeSql(sql).find((a) => a.klausel === klausel)?.teile ?? []);

describe("code: Normalform", () => {
  it("Codezeile: Leerraum und Schluesselwoerter egal, Namen und Text nicht", () => {
    expect(codeZeile("  WHILE i<=n ;")).toBe(codeZeile("while i <= n"));
    expect(codeZeile("x = A")).not.toBe(codeZeile("x = a"));
    expect(codeZeile("print 'A  B'")).toBe("print 'A  B'");
    expect(codeZeile("i < = n")).not.toBe(codeZeile("i <= n"));
    expect(codeZeile("   ")).toBe("");
  });
  it.each([
    ["select", "SELECT b, a FROM t", "select a,b from x"],
    ["select", "SELECT distinct b, a FROM t", "select DISTINCT a , b"],
    ["select", "select count(*) as n from t", "select count( * ) n"],
    ["where", "where y = 2 and x = 1", "WHERE x=1 AND y=2;"],
    ["where", "where y = 2 or x = 1", "where x = 1 or y = 2"],
    ["where", "where b = 1 and a between 2 and 3", "where a BETWEEN 2 AND 3 and b = 1"],
    ["where", "where a in (select id from u where z = 1) and b = 2", "where b = 2 and a in (select id from u where z=1)"],
    ["orderBy", "select a from t order by a asc, b desc", "order by a, b desc"],
    ["from", "select * from b, a", "from a, b"],
    ["join", "select * from a inner join b on a.x = b.x", "join b on a.x=b.x"],
    ["leftJoin", "select * from a left outer join b on a.x = b.x", "left join b on a.x = b.x"],
  ])("%s: %s = %s", (klausel, a, b) => {
    expect(form(a, klausel)).toBe(form(b, klausel));
    expect(form(a, klausel)).not.toBe("");
  });
  it.each([
    ["orderBy", "order by b, a", "order by a, b"],
    ["values", "values (1, 2)", "values (2, 1)"],
    ["select", "select distinct a, b", "select a, distinct b"],
    ["select", "select distinct a", "select a"],
    ["where", "where a = 1 and b = 2", "where a = 1 or b = 2"],
    ["where", "where a = 1 or b = 2 and c = 3", "where c = 3 and b = 2 or a = 1"],
    ["where", "where (a = 1 or b = 2) and c = 3", "where a = 1 or b = 2 and c = 3"],
  ])("%s: %s ≠ %s", (klausel, a, b) => {
    expect(form(a, klausel)).not.toBe(form(b, klausel));
  });
  it("erkennt jede Klausel; mehrere Teile im Soll zaehlen wie in der Abfrage", () => {
    expect(zerlegeSql("insert into t values (1); update t set a = 1; delete from t; delete * from u").map((a) => a.klausel))
      .toEqual(["insertInto", "values", "update", "set", "deleteFrom", "deleteFrom"]);
    expect(zerlegeSql("select a from t right join u on 1 full join v on 2 full outer join w on 3 right outer join x on 4 group by a having b")
      .map((a) => a.klausel)).toEqual(["select", "from", "rightJoin", "fullJoin", "fullJoin", "rightJoin", "groupBy", "having"]);
    expect(sollForm("where", ["b = 2", "a = 1"])).toBe(form("where a = 1 and b = 2", "where"));
    expect(sollForm("having", ["b = 2", "a = 1"])).toBe(sollForm("having", ["a = 1 and b = 2"]));
    expect(sollForm("select", ["B", "a"])).toBe(form("select a, b", "select"));
  });
});

describe("code: SQL", () => {
  it("Musterantwort erreicht das Maximum, falsche nicht, Frage bleibt unveraendert", () => {
    const vorher = JSON.stringify(SQL);
    expect(befunde(SQL)).toEqual([]);
    expect(neuMaximum(SQL)).toBe(4);
    expect(neuGrade(SQL, neuLoesung(SQL))).toBe(true);
    expect(vorschlaege(SQL, neuFalsch(SQL).werte)).toEqual([false, false, false, false]);
    expect(JSON.stringify(SQL)).toBe(vorher);
  });
  it("Treffer sind sicher, Nichttreffer unsicher und erst bestaetigt gezaehlt", () => {
    const u = neuUrteile(SQL, { werte: "select k.name from kunde k where k.ort='Köln' order by name" });
    expect(u.map((x) => [x.vorschlag, x.sicher])).toEqual([[true, true], [false, false], [true, true], [true, true]]);
    expect(brauchtBestaetigung(u)).toBe(true);
    expect(anteil(u, {}, 4)).toBe(0.75);
    expect(anteil(u, { w: true }, 4)).toBe(1);
  });
  it("leer und kaputt: alles sicher falsch bzw. keine Elemente, kein Wurf", () => {
    for (const werte of [undefined, null, 5, "", "  \n ", { text: "x" }]) {
      expect(neuUrteile(SQL, { werte }).map((x) => [x.vorschlag, x.sicher])).toEqual([[false, true], [false, true], [false, true], [false, true]]);
    }
    for (const f of [{ typ: "code" }, { typ: "code", sprache: "sql", sql: 5 }, { typ: "code", sprache: "pseudocode", zeilen: "x" }]) {
      expect(neuUrteile(f, { werte: "x" })).toEqual([]);
      expect(neuGrade(f, neuLoesung(f))).toBe(false);
      expect(befunde(f).length).toBeGreaterThan(0);
    }
    const krumm = { typ: "code", sprache: "sql", sql: { elemente: [null, { id: "x" }] } };
    expect(neuUrteile(krumm, { werte: "select a" })).toEqual([{ id: "x", punkte: 0, vorschlag: false, sicher: false }]);
  });
  it("zwei Joins: jede Klausel der Antwort zaehlt nur fuer ein Element", () => {
    const f = { ...SQL, sql: { elemente: [{ id: "1", klausel: "join", soll: [["b on 1"]], punkte: 1 }, { id: "2", klausel: "join", soll: [["b on 1"]], punkte: 1 }] } };
    expect(vorschlaege(f, "join b on 1")).toEqual([true, false]);
    expect(vorschlaege(f, "join b on 1 join b on 1")).toEqual([true, true]);
  });
  it("meldet kaputte Angaben", () => {
    const [s] = SQL.sql.elemente;
    const mit = (x: Record<string, unknown>) => ({ ...SQL, musterloesung: "select name", sql: { elemente: [{ ...s, ...x }] } });
    expect(befunde(mit({}))).toEqual([]);
    /* Eine Klausel ohne Element bliebe ungeprueft: die Musterloesung darf keine haben. */
    expect(befunde({ ...mit({}), musterloesung: "select name from kunde" })).toHaveLength(1);
    for (const x of [{ id: "" }, { punkte: 0 }, { punkte: 0.3 }, { klausel: "selekt" }, { soll: [] }, { soll: ["name"] }, { soll: [[""]] }, { soll: [["x"]] }])
      expect(befunde(mit(x)).length, JSON.stringify(x)).toBeGreaterThan(0);
    for (const x of [{ sprache: "java" }, { vorgabe: 5 }, { zeilen: [] }, { musterloesung: "" }, { sql: { elemente: [] } }, { sql: { elemente: [s, s] } }])
      expect(befunde({ ...SQL, ...x }).length, JSON.stringify(x)).toBeGreaterThan(0);
  });
});

describe("code: Pseudocode", () => {
  it("Musterantwort erreicht das Maximum, die unveraenderte Vorgabe ist sicher falsch", () => {
    expect(befunde(CODE_FRAGE)).toEqual([]);
    expect(neuGrade(CODE_FRAGE, neuLoesung(CODE_FRAGE))).toBe(true);
    expect(vorschlaege(CODE_FRAGE, neuFalsch(CODE_FRAGE).werte)).toEqual([false, false]);
    for (const werte of [CODE_FRAGE.vorgabe, "  i=1\n\nWHILE i<n\nend;", ""])
      expect(neuUrteile(CODE_FRAGE, { werte }).map((x) => [x.vorschlag, x.sicher])).toEqual([[false, true], [false, true]]);
  });
  it("nur neue Zeilen bringen Punkte, jede nur einmal", () => {
    const f = { ...CODE_FRAGE, vorgabe: "i++", zeilen: [{ id: "a", soll: ["i++"], punkte: 1 }, { id: "b", soll: ["i++"], punkte: 1 }] };
    expect(vorschlaege(f, "i++\nx")).toEqual([false, false]);
    expect(vorschlaege(f, "i++\ni++")).toEqual([true, false]);
    expect(vorschlaege(f, "i++\ni++\ni++")).toEqual([true, true]);
  });
  it("meldet Soll-Zeilen, die schon in der Vorgabe stehen, und kaputte Zeilen", () => {
    const mit = (zeilen: unknown) => ({ ...CODE_FRAGE, zeilen });
    expect(befunde(mit([{ id: "a", soll: ["end"], punkte: 1 }]))).toEqual(["musterloesung (muss jedes Element treffen und darf nichts ohne Element enthalten)"]);
    for (const x of [{ soll: [] }, { soll: "i++" }, { soll: [" "] }])
      expect(befunde(mit([{ id: "b", punkte: 1, ...x }])).length, JSON.stringify(x)).toBeGreaterThan(0);
    expect(befunde({ ...CODE_FRAGE, sql: {} })).toHaveLength(1);
  });
});

describe("code: Beispielfragen", () => {
  it.each(beispiele as unknown as Array<Record<string, unknown>>)("$id ist gueltig und loesbar", (f) => {
    expect(befunde(f)).toEqual([]);
    expect(neuGrade(f, neuLoesung(f))).toBe(true);
    expect(neuGrade(f, neuFalsch(f))).toBe(false);
  });
});

/* KX7 (Fund Z012, M04-807/808): eine richtige Zeile an der falschen Stelle ist nicht sicher – der Ablauf ist ein anderer. */
describe("code: Stelle der ergaenzten Zeile", () => {
  const ablauf = { typ: "code", sprache: "pseudocode",
    vorgabe: "v = 0\nwhile v < 3\n  read p\n  if p == g then\n    ok = true\n  end if\nend while",
    musterloesung: "v = 0\nwhile v < 3\n  read p\n  v = v + 1\n  if p == g then\n    ok = true\n  end if\nend while",
    zeilen: [{ id: "z", soll: ["v = v + 1", "v++"], punkte: 2 }] };
  const mit = (zeile: string, nach: string) => ablauf.vorgabe.replace(nach, nach + "\n" + zeile);
  const urteil = (werte: string) => neuUrteile(ablauf, { werte })[0]!;
  it.each(["v = v + 1", "v++"])("„%s“ an der Stelle der Musterloesung: sicher", (z) => {
    expect(urteil(mit(z, "read p"))).toMatchObject({ vorschlag: true, sicher: true });
  });
  it.each([["v = v + 1", "ok = true"], ["v++", "ok = true"], ["v = v + 1", "end if"], ["v = v + 1", "end while"]])(
    "„%s“ hinter „%s“: erkannt, aber unsicher und mit Hinweis auf die Reihenfolge", (z, nach) => {
      expect(urteil(mit(z, nach))).toMatchObject({ vorschlag: true, sicher: false, grund: expect.stringContaining("Stelle") });
    });
  it("eine Zeile zu viel nennt weiter die Menge als Grund", () => {
    expect(urteil(mit("v = v + 1\nprint v", "read p")).grund).toContain("mehr oder weniger");
  });
});

/* Funde der Gegenpruefung: ein Treffer darf nur sicher sein, wenn auch der Rest der Antwort passt. */
describe("code: kein sicherer Treffer, wenn die Antwort anderes enthaelt", () => {
  const [, zaehlen, schleife] = beispiele as unknown as Array<Record<string, unknown> & { vorgabe: string; musterloesung: string }>;
  const sicherRichtig = (f: Record<string, unknown>, werte: string) => neuUrteile(f, { werte }).filter((u) => u.sicher && u.vorschlag).length;
  it.each([
    ["alte Zeile bleibt stehen", "summe = 0\ni = 1\nwhile i < n\n  summe = summe + i\nend while\nprint summe\nwhile i <= n\ni = i + 1"],
    ["Zeilen der Vorgabe geloescht", "while i <= n\ni = i + 1"],
    ["doppelt hochgezaehlt", "summe = 0\ni = 1\nwhile i <= n\nsumme = summe + i\ni = i + 1\ni++\nend while\nprint summe"],
    ["neue Zeile zweimal", "summe = 0\ni = 1\nwhile i <= n\ni = i + 1\ni = i + 1\nend while\nprint summe"],
  ])("Pseudocode: %s", (_name, werte) => {
    expect(sicherRichtig(schleife!, werte)).toBe(0);
    expect(neuUrteile(schleife!, { werte }).some((u) => u.vorschlag && !u.sicher && u.grund)).toBe(true);
  });
  it("Pseudocode: fehlt nur eine Korrektur, bleibt die andere sicher", () => {
    expect(sicherRichtig(schleife!, schleife!.vorgabe.replace("i < n", "i <= n"))).toBe(1);
    expect(sicherRichtig(schleife!, schleife!.musterloesung.replace("i = i + 1", "i++"))).toBe(2);
  });
  const ABFRAGE = "SELECT Standort, COUNT(*) FROM Ticket WHERE Status='offen' GROUP BY Standort";
  it.each([
    ["HAVING zu viel", ABFRAGE + " HAVING COUNT(*) > 100"],
    ["JOIN zu viel", ABFRAGE.replace("FROM Ticket", "FROM Ticket JOIN Geraet ON 1=0")],
    ["zweite Anweisung", ABFRAGE + "; DELETE FROM Ticket"],
    ["Text davor", "EXPLAIN " + ABFRAGE],
    ["Klauseln verdreht", "WHERE Status='offen' FROM Ticket SELECT Standort, COUNT(*) GROUP BY Standort"],
  ])("SQL: %s", (_name, werte) => {
    expect(sicherRichtig(zaehlen!, werte)).toBe(0);
  });
  it("SQL: eine falsche Klausel nimmt den anderen nichts", () => {
    expect(sicherRichtig(zaehlen!, ABFRAGE.replace("'offen'", "'zu'"))).toBe(3);
  });
  it("SQL: Text in Anfuehrungszeichen zaehlt mit Gross/Klein, Kommentare zaehlen nicht", () => {
    expect(sicherRichtig(zaehlen!, ABFRAGE.replace("'offen'", "'OFFEN'"))).toBe(3);
    expect(sicherRichtig(zaehlen!, "-- alle offenen\n" + ABFRAGE + " /* fertig */")).toBe(4);
    expect(sicherRichtig(zaehlen!, ABFRAGE.replace("WHERE", "\n-- WHERE"))).toBe(2);
    expect(vorschlaege(zaehlen!, ABFRAGE.replace("WHERE Status='offen'", "-- WHERE Status='offen'\n"))).toEqual([true, true, false, true]);
    expect(form("where a = '--x' and b = 1", "where")).toBe(form("where b = 1 and a = '--x'", "where"));
    expect(form("where a = '--x' and b = 1", "where")).toContain("'--x'");
  });
});
