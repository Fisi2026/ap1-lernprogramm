// tools/freigabe_signatur.js – Unterschrift fuer eine Freigabe (T1b, 29.12.2026). Benutzt von schwaechung.js (prueft, GitHub) und
// freigabe.js (unterschreibt, PC des Nutzers). Ed25519; der geheime Schluessel liegt nur in Proton Pass, der oeffentliche in
// tools/freigabe_schluessel.pem. Unterschrieben werden Repo, PR-Nummer und Commit – sie gilt also nur fuer genau diesen Stand.
"use strict";
const crypto = require("node:crypto");

/** @typedef {{ repo: string, pr: string, kopf: string }} Ziel */
const MARKE = /<!-- ap1-freigabe v1 ([0-9a-f]{40}) ([A-Za-z0-9+/=]{80,100}) -->/g;

/** @param {Ziel} z */
const text = z => Buffer.from(`ap1-freigabe-v1\nrepo=${z.repo}\npr=${z.pr}\nkopf=${z.kopf}\n`, "utf8");

/** @param {Ziel} z @param {string} geheim PEM (PKCS8) @returns {string} Zeile fuer den PR-Text */
const unterschreibe = (z, geheim) => `<!-- ap1-freigabe v1 ${z.kopf} ${crypto.sign(null, text(z), geheim).toString("base64")} -->`;

/** @param {string} prText @param {Ziel} z @param {string} oeffentlich PEM */
const freigabeGueltig = (prText, z, oeffentlich) => [...prText.matchAll(MARKE)]
  .some(m => m[1] === z.kopf && crypto.verify(null, text(z), oeffentlich, Buffer.from(m[2], "base64")));

/** Alte Freigaben entfernen, neue anhaengen. @param {string} prText @param {string} zeile */
const setzeEin = (prText, zeile) => `${prText.replace(MARKE, "").trimEnd()}\n\n${zeile}\n`;

const neuesPaar = () => crypto.generateKeyPairSync("ed25519", {
  publicKeyEncoding: { type: "spki", format: "pem" }, privateKeyEncoding: { type: "pkcs8", format: "pem" },
});
/** @param {string} geheim */
const oeffentlichAus = geheim => String(crypto.createPublicKey(geheim).export({ type: "spki", format: "pem" }));

module.exports = { unterschreibe, freigabeGueltig, setzeEin, neuesPaar, oeffentlichAus };
