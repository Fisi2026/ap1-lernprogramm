/* Lokaler Pruefserver fuer rauch.js, axe.js und n48p4.js: `dienst.py` liefert den Stand `v2/` mit den Koepfen aus
   `_headers` aus. Jedes Werkzeug hat einen eigenen Port und eine eigene Zeigerdatei, damit zwei Laeufe sich nicht stoeren. */
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");

const V2 = path.join(__dirname, "../../v2");

/** Startet den Server; der Aufrufer beendet ihn mit `.kill()`. @param {string} name Name der Zeigerdatei @param {number} port */
function starteDienst(name, port) {
  const zeiger = path.join(os.tmpdir(), name + ".zeiger");
  fs.writeFileSync(zeiger, V2);
  const py = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
  return spawn(py, [path.join(__dirname, "dienst.py"), zeiger, String(port)], { stdio: "ignore" });
}

/** Wartet bis zu 10 s auf die erste Antwort. @param {string} url */
async function warteAufDienst(url) {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(url); if (r.ok) return; } catch { /* noch nicht da */ } // nosemgrep -- lokaler Pruefserver (127.0.0.1, dienst.py), kein Netz: Fehlalarm react-insecure-request
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("dienst.py antwortet nicht");
}

module.exports = { starteDienst, warteAufDienst };
