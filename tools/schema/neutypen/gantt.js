/* T7 (16.12.2026, PLAN_IHK_TYPEN 4.7): Gantt. Die Loesung steht NICHT in der Datei – der Kern rechnet sie aus `vorgaenge`.
   Zyklus, unbekannte Vorgaenger, `gegeben` und die Laenge der Zeitachse prueft `kern/neutypen/gantt.ts` (`pruefe`). */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, branch, req, bool, intRange } = h;
  const halbe = { type: "number", exclusiveMinimum: 0, multipleOf: 0.5 };
  const vorgang = { type: "object", additionalProperties: false, required: ["id", "dauer", "vorgaenger"], properties: {
    id: S(1), name: S(1), dauer: intRange(1, 366), vorgaenger: { type: "array", uniqueItems: true, items: S(1) } } };
  return branch("gantt", req(["zeitachse", "vorgaenge", "abfrage", "gewichte"], {
    zeitachse: { type: "object", additionalProperties: false, required: ["von", "bis", "einheit"],
      properties: { von: intRange(0, 1), bis: intRange(1, 366), einheit: S(1) } },
    vorgaenge: { type: "array", minItems: 1, items: vorgang },
    gegeben: { type: "array", uniqueItems: true, items: S(1) },
    abfrage: { type: "object", additionalProperties: false, required: ["balken"], properties: { balken: bool, abhaengigkeiten: bool } },
    gewichte: { type: "object", additionalProperties: false, minProperties: 1, properties: { balken: halbe, abhaengigkeit: halbe } },
  }));
};
