/* T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): Diagramm. Palette `er`; T8b ergaenzt `palette`, die Arten und `methoden`, `bahn`,
   `inGrenze`, `bedingung`. Verweise (von/nach, sammel, Punkte) prueft der Kern (`kern/neutypen/diagramm.ts`). */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, strArr, bool, branch, req } = h;
  const id = { type: "string", pattern: "^[A-Za-z][A-Za-z0-9]*$" };
  const punkte = { type: "number", exclusiveMinimum: 0 };
  const knotenArt = { enum: ["entitaet"] }, kantenArt = { enum: ["beziehung"] };
  const kard = { type: "array", minItems: 2, maxItems: 2, items: S(1) };
  /** @param {any} items @param {number} [min] */
  const liste = (items, min) => ({ type: "array", minItems: min || 0, items });
  /** @param {string[]} required @param {Record<string, any>} properties */
  const obj = (required, properties) => ({ type: "object", additionalProperties: false, required, properties });
  return branch("diagramm", req(["palette", "soll"], {
    palette: { enum: ["er"] },
    vorgabe: obj(["knoten", "kanten"], {
      knoten: liste(obj(["id", "art", "name"], { id, art: knotenArt, name: S(1),
        attribute: liste(obj(["name"], { name: S(1), schluessel: bool })) })),
      kanten: liste(obj(["von", "nach", "art"], { von: id, nach: id, art: kantenArt, name: S(1), kard })) }),
    soll: obj(["knoten", "kanten"], {
      knoten: liste(obj(["id", "art", "name"], { id, art: knotenArt, name: strArr(1), punkte,
        attribute: liste(obj(["name"], { name: strArr(1), schluessel: bool, punkte })) })),
      kanten: liste(obj(["id", "art", "von", "nach"], { id, art: kantenArt, von: id, nach: id, name: strArr(1), kard, punkte, kardPunkte: punkte })) }),
    sammel: liste(obj(["id", "punkte", "elemente"], { id, punkte, elemente: strArr(1) }), 1) }));
};
