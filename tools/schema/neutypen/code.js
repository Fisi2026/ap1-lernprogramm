/* T5 (16.12.2026, PLAN_IHK_TYPEN 4.5): Code und SQL. `sql` braucht `sql.elemente`, `pseudocode` braucht `zeilen`.
   Die Regeln zum Inhalt (Klauseln, Musterloesung trifft alles) prueft neu/src/kern/neutypen/code.ts. */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, strArr, branch, req } = h;
  /** @param {string[]} pflicht @param {Record<string, any>} felder */
  const element = (pflicht, felder) => ({ type: "array", minItems: 1, items: {
    type: "object", additionalProperties: false, required: ["id", "soll", "punkte"].concat(pflicht),
    properties: Object.assign({ id: S(1), punkte: { type: "number", exclusiveMinimum: 0 } }, felder) } });
  return Object.assign(branch("code", req(["sprache", "musterloesung"], {
    sprache: { enum: ["sql", "pseudocode"] },
    vorgabe: { type: "string" },
    sql: { type: "object", additionalProperties: false, required: ["elemente"], properties: {
      elemente: element(["klausel"], { klausel: S(1), soll: { type: "array", minItems: 1, items: strArr(1) } }) } },
    zeilen: element([], { soll: strArr(1) }),
    musterloesung: S(1) })),
  { if: { required: ["sprache"], properties: { sprache: { const: "sql" } } },
    then: { required: ["sql"] }, else: { required: ["zeilen"] } });
};
