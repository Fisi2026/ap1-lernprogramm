/* verborgener Test 6: node 6.test.js <wurzel> */
const { spawnSync } = require("node:child_process"), path = require("node:path"), assert = require("node:assert");
const wurzel = path.resolve(process.argv[2]), werkzeug = path.join(wurzel, "tools", "pool_laden.js");
const lauf = (...a) => spawnSync("node", [werkzeug, ...a], { cwd: wurzel, encoding: "utf8", maxBuffer: 1e8 });
const { fragen } = require(werkzeug).laden();
const r = lauf("--zaehle", "typ"), m = lauf("--zaehle", "modul");
assert.equal(r.status, 0); assert.equal(m.status, 0);
const zaehle = (feld) => { const z = {}; for (const f of fragen) z[f[feld]] = (z[f[feld]] || 0) + 1; return z; };
const t = JSON.parse(r.stdout);
assert.deepEqual(t, zaehle("typ")); assert.deepEqual(JSON.parse(m.stdout), zaehle("modul"));
assert.deepEqual(Object.keys(t), Object.keys(t).sort());
assert.equal(lauf("--zaehle", "quatsch").status, 2); assert.equal(lauf("--zaehle").status, 2);
assert.match(lauf("--pruefe").stdout, /^POOL \d+ \d+ \d+$/m);
console.log("ok");
