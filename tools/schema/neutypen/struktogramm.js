/* T6 (PLAN_IHK_TYPEN 4.6): Struktogramm. Die Bloecke schachteln sich (Rekursion ueber `definitions`). Ob `id` und `punkte`
   zusammengehoeren und eindeutig sind, prueft `pruefe` in neu/src/kern/neutypen/struktogramm.ts. */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, strArr, branch, req } = h;
  const block = { $ref: "#/definitions/struktBlock" };
  const liste = { type: "array", items: block };
  const element = { id: S(1), punkte: { type: "number", exclusiveMinimum: 0 } };
  /** @param {string[]} pflicht @param {Record<string, any>} felder */
  const objekt = (pflicht, felder) => ({
    type: "object", additionalProperties: false, required: pflicht, properties: Object.assign({}, felder, element) });
  /** @param {string} art @param {Record<string, any>} felder */
  const art = (art, felder) => objekt(["art"].concat(Object.keys(felder)), Object.assign({ art: { const: art } }, felder));
  const folge = { $ref: "#/definitions/struktFolge" };
  return Object.assign(branch("struktogramm", req(["bausteine", "soll"], {
    bausteine: strArr(1), vorgabe: folge, soll: folge, alternativ: { type: "array", items: folge } })), {
    definitions: {
      struktFolge: { type: "object", additionalProperties: false, required: ["art", "kinder"],
        properties: { art: { const: "folge" }, kinder: liste } },
      struktFall: objekt(["fall", "kinder"], { fall: S(1), kinder: liste }),
      struktBlock: { oneOf: [
        art("anweisung", { text: S(1) }),
        art("wenn", { bed: S(1), ja: liste, nein: liste }),
        art("solange", { bed: S(1), rumpf: liste }),
        art("wiederhole", { bed: S(1), rumpf: liste }),
        art("zaehle", { bed: S(1), rumpf: liste }),
        art("auswahl", { bed: S(1), faelle: { type: "array", minItems: 1, items: { $ref: "#/definitions/struktFall" } } }),
      ] },
    },
  });
};
