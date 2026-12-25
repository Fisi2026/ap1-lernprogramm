/* G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): Feldertabelle. Jede Zelle ist fest oder ein Feld einer `art`.
   T2 (16.12.2026): der Kern wertet alle `art` und `zeilenFrei` (kern/neutypen/felder.ts); die Spaltengleichheit bei `zeilenFrei`
   und hoechstens 12 Soll-Zeilen prueft `FELDER.pruefe`, nicht das Schema. */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, strArr, branch, req, schluesselSchema } = h;
  const index = { type: "integer", minimum: 0 };
  /** @param {string} art @param {string[]} pflicht @param {Record<string, any>} felder */
  const feld = (art, pflicht, felder) => ({
    type: "object", additionalProperties: false, required: ["id", "art", "punkte"].concat(pflicht),
    properties: Object.assign({ id: S(1), art: { const: art }, punkte: { type: "number", exclusiveMinimum: 0 } }, felder) });
  const zelle = { oneOf: [
    { type: "object", additionalProperties: false, required: ["fest"], properties: { fest: { type: "string" } } },
    feld("text", ["begriffe", "muster"], { begriffe: schluesselSchema().properties.pflicht, muster: S(1) }),
    feld("zahl", ["loesung"], { loesung: { type: "array", minItems: 1, items: { type: "number" } }, toleranz: { type: "number", minimum: 0 }, einheit: S(1) }),
    feld("auswahl", ["optionen", "loesungIndex"], { optionen: strArr(2), loesungIndex: index }),
    feld("mehrfach", ["optionen", "loesungIndizes"], { optionen: strArr(2), loesungIndizes: { type: "array", minItems: 1, uniqueItems: true, items: index } }),
    feld("adresse", ["format", "loesung"], { format: { enum: ["ipv4", "ipv6", "cidr", "mac", "port"] }, loesung: strArr(1), genau: h.bool }),
  ] };
  return Object.assign(branch("felder", req(["spalten", "zeilen"], {
    spalten: { type: "array", minItems: 1, items: { type: "string" } },
    zeilen: { type: "array", minItems: 1, items: { type: "array", minItems: 1, items: zelle } },
    zeilenFrei: h.bool,
    nennungen: { type: "integer", minimum: 1 } })),
  /* „Nennen Sie n“: die Anzahl gehoert genau zur freien Zeilenwahl (Plan 14 Nr. 1). */
  { if: { required: ["zeilenFrei"], properties: { zeilenFrei: { const: true } } },
    then: { required: ["nennungen"] }, else: { not: { required: ["nennungen"] } } });
};
