/* T4 (16.12.2026, PLAN_IHK_TYPEN 4.4): Netzplan. Die Loesung steht NICHT in der Datei – der Kern rechnet sie aus `vorgaenge`.
   Zyklus, unbekannte Vorgaenger und „gegeben passt zur Loesung“ prueft `kern/neutypen/netzplan.ts` (`pruefe`). */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, branch, req, bool } = h;
  const feld = { enum: ["faz", "fez", "saz", "sez", "gp", "fp"] };
  const halbe = { type: "number", exclusiveMinimum: 0, multipleOf: 0.5 };
  const kasten = { type: "object", additionalProperties: false, minProperties: 1,
    properties: { faz: { type: "number" }, fez: { type: "number" }, saz: { type: "number" }, sez: { type: "number" }, gp: { type: "number" }, fp: { type: "number" } } };
  const vorgang = { type: "object", additionalProperties: false, required: ["id", "dauer", "vorgaenger"], properties: {
    id: S(1), name: S(1), dauer: { type: "number", minimum: 0 }, vorgaenger: { type: "array", uniqueItems: true, items: S(1) } } };
  const gewichte = { oneOf: [
    { type: "object", additionalProperties: false, required: ["gesamt"], properties: { gesamt: halbe } },
    { type: "object", additionalProperties: false, minProperties: 1, properties: {
      vorgang: { type: "object", additionalProperties: halbe }, vorgangSonst: halbe, kritischerPfad: halbe, projektdauer: halbe } },
  ] };
  return branch("netzplan", req(["vorgaenge", "abfrage", "gewichte"], {
    vorgaenge: { type: "array", minItems: 1, items: vorgang },
    gegeben: { type: "object", additionalProperties: kasten },
    abfrage: { type: "object", additionalProperties: false, required: ["felder"], properties: {
      felder: { type: "array", uniqueItems: true, items: feld }, kritischerPfad: bool, projektdauer: bool } },
    gewichte,
  }));
};
