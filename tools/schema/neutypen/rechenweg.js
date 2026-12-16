/* T3 (16.12.2026, PLAN_IHK_TYPEN 4.3): Rechenweg. Soll-Werte je Zwischenschritt und Ergebnis, Folgefehler ueber `folge`,
   weitere Loesungswege als Abweichungen je `id` (Plan 14 Nr. 6). Danach `node tools/build_schema.js`. */
"use strict";
/** @param {any} h Helfer aus build_schema.js */
module.exports = (h) => {
  const { S, strArr, branch, req } = h;
  /* Die `id` steht in `folge`-Ausdruecken: nur Bezeichner, die `evalFormel` liest. */
  const id = { type: "string", pattern: "^[A-Za-z_][A-Za-z0-9_]*$" };
  const schritt = {
    type: "object", additionalProperties: false, required: ["id", "wert", "punkte"],
    properties: { id, name: S(1), wert: { type: "number" }, punkte: { type: "number", exclusiveMinimum: 0 },
      toleranz: { type: "number", minimum: 0 }, folge: S(1) } };
  /* Je `id`: neuer Soll-Wert (Zahl, ohne `folge`), `{ wert, folge? }` oder die `id` eines Schritts, mit dem er zusammenfaellt. */
  const abweichung = { oneOf: [
    { type: "number" }, id,
    { type: "object", additionalProperties: false, required: ["wert"], properties: { wert: { type: "number" }, folge: S(1) } },
  ] };
  return branch("rechenweg", req(["zwischen", "ergebnis"], {
    einheit: S(1),
    zwischen: { type: "array", items: schritt },
    ergebnis: schritt,
    wege: { type: "array", minItems: 1, items: { type: "object", minProperties: 1, additionalProperties: abweichung } },
    musterweg: strArr(1) }));
};
