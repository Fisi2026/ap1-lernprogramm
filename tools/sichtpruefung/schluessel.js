/* A159 (18.12.2026): der localStorage-Schluessel des Lernstands – EINE Quelle, gelesen aus `neu/src/kern/stand.ts`
   (`LS_SCHLUESSEL`). p4/p5/p6 schrieben seit E17 (alte App nur Referenz) noch `ap1v2_state`, den der Neubau nicht
   mehr liest: ihre „gefuellten“ Zustaende massen einen LEEREN Stand (p5 markiert/fd: 0 Eintraege, p6 glossar-abk:
   Tor zu, Klick-Timeout). Findet sich die Konstante nicht, bricht das Werkzeug laut ab statt still leer zu messen. */
const fs = require("fs"), path = require("path");
const quelle = fs.readFileSync(path.join(__dirname, "../../neu/src/kern/stand.ts"), "utf8");
const treffer = /export const LS_SCHLUESSEL = "([^"]+)"/.exec(quelle);
if (!treffer) throw new Error("LS_SCHLUESSEL in neu/src/kern/stand.ts nicht gefunden – Werkzeug stumm");
module.exports = { LS_SCHLUESSEL: treffer[1] };
