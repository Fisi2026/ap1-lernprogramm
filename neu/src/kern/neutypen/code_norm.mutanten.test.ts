import { describe, expect, it } from "vitest";
import { sqlForm, zerlegeSql } from "./code_norm.ts";

const form = (klausel: string, text: string) => sqlForm(klausel, text.split(" "));
const teile = (text: string) => zerlegeSql(text).flatMap((a) => a.teile);

describe("code_norm: Zerlegung", () => {
  it("was vor der ersten Klausel steht, bildet die Klausel \"\"", () => {
    expect(zerlegeSql("abc select x")).toEqual([{ klausel: "", teile: ["abc"] }, { klausel: "select", teile: ["x"] }]);
  });
  it("„--“ in doppelten Anfuehrungszeichen ist kein Kommentar", () => expect(teile('x = "ab--cd"')).toContain('"ab--cd"'));
  it("ein Kommentar trennt zwei Woerter", () => expect(teile("a/*x*/b")).toEqual(["a", "b"]));
});

describe("code_norm: Vergleichsform", () => {
  it("and und or: sortiert bei einer Verknuepfungsart, sonst woertlich", () => {
    expect(form("where", "b = 2 and a = 1")).toBe("a = 1 and b = 2");
    expect(form("where", "b or a")).toBe("a or b");
    expect(form("where", "b and c or a")).toBe("b and c or a");
  });
  it("das and eines between trennt nicht, jedes spaetere schon", () => {
    expect(form("where", "x between 1 and 2")).toBe("x between 1 and 2");
    expect(form("where", "x between 1 and 2 and b")).toBe("b and x between 1 and 2");
  });
  it("in Klammern wird nicht getrennt", () => expect(form("select", "f ( b , a )")).toBe("f ( b , a )"));
  it("Aufzaehlung sortiert, distinct bleibt vorn", () => {
    expect(form("select", "distinct b , a")).toBe("distinct a , b");
  });
  it("asc faellt nur bei order by weg", () => {
    expect(form("orderBy", "name asc")).toBe("name");
    expect(form("select", "asc")).toBe("asc");
    expect(form("values", "( 1 )")).toBe("( 1 )");
  });
});
