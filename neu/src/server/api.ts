/* ============================================================================
   ONLINE-MELDUNGEN: DIE API (N20b, Entscheid E8)

   POST /api/meldung                       – jeder; legt eine Meldung an (201)
   GET  /api/meldungen?status=offen|erledigt|alle – nur mit Schlüssel
   POST /api/meldungen/<nr>/status {status} – nur mit Schlüssel
   GET  /api/stand                         – jeder; welche Version antwortet, Datenbank erreichbar
                                             (Rauchtest vor der Freigabe, tools/live_waechter.py)
   POST /api/fehler                        – jeder; Fehlerbericht der Error Boundary (201,
                                             N32/E29/E30 – Regeln in fehlerregeln.ts)

   ⛔ Ohne gesetztes Secret `MELDE_SCHLUESSEL` ist die Ansicht GESPERRT (503),
      nie offen. ⛔ Keine CORS-Freigabe: nur die eigene Seite spricht mit der API.
   ⛔ HÄRTUNG 26.09.2026 (Prüfbericht, OWASP A01/A06):
      • Schreibende Zugänge nehmen NUR `application/json` von der EIGENEN Seite an
        (415/403) – ein Formular oder `fetch` einer fremden Seite kann `text/plain`
        ohne Vorabanfrage schicken; vorher kam so etwas bis zur Prüfung durch.
      • Ratenbremse am Rand (Cloudflare Rate Limiting, `RL_SCHREIBEN`/`RL_ADMIN`)
        je IP. ⛔ Die IP ist dabei NUR flüchtiger Zählschlüssel und wird NIRGENDS
        gespeichert (E8 gilt weiter). Die Gerätekennung wählt der Absender selbst –
        sie allein bremst niemanden, der sie wechselt.
      • Zählen und Einfügen in EINER Anweisung: parallele Anfragen überholen die
        Grenzen nicht mehr.
      • Der Körper wird gestreamt gelesen und bei der Grenze abgebrochen.
   ⛔ HÄRTUNG 04.12.2026 (Audit N46): `http:` wird vor allem anderen abgewiesen (403,
      ausser am eigenen Rechner fuer `wrangler dev`);
      401, Bremse (429) und 403 schreiben EINE Zeile ins Protokoll – ohne IP, Körper,
      Kennung oder Schlüssel.
   ⚠️ `D1` ist hier als kleinste Schnittstelle beschrieben, damit die Tests
      dieselben Aufrufe gegen node:sqlite fahren können.
   ============================================================================ */
import { GRENZEN, pruefeEingang, gleicherSchluessel } from "./regeln";
import { FEHLER_GRENZEN, pruefeFehler } from "./fehlerregeln";
import { istObjekt } from "../kern/pruefe.ts";

interface D1Ergebnis<T> { results: T[] }
export interface D1Anweisung {
  bind(...werte: unknown[]): D1Anweisung;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Ergebnis<T>>;
  run(): Promise<unknown>;
}
export interface D1 { prepare(sql: string): D1Anweisung }

/** Das Rate-Limiting-Binding (`ratelimits` in wrangler.jsonc) als kleinste Schnittstelle. */
export interface Ratenbremse { limit(o: { key: string }): Promise<{ success: boolean }> }

/** ⛔ Jede Bindung hier steht auch in wrangler.jsonc – der Wächter in api.test.ts vergleicht beide. */
export interface Umgebung {
  DB: D1;
  MELDE_SCHLUESSEL?: string;
  RL_SCHREIBEN?: Ratenbremse;
  RL_ADMIN?: Ratenbremse;
  /** Kennung der laufenden Worker-Version (`version_metadata` in wrangler.jsonc). */
  VERSION?: { id: string };
}

const STUNDE = 3600_000;
const TAG = 24 * STUNDE;

/** Aufbewahrung (Nutzer-Entscheid 26.09.2026): Fehlerberichte 90 Tage, erledigte Meldungen
    365 Tage ab Erledigung, offene 365 Tage ab Eingang (Entscheid 04.12.2026, N46-12). Läuft täglich (Cron).
    S8 (E098, 25.12.2026): Die Gerätekennung dient nur der Mengenbremse (eine Stunde zurück) und geht schon nach 1 Tag. */
export const AUFBEWAHRUNG = { fehlerTage: 90, erledigtTage: 365, offenTage: 365, geraetTage: 1 } as const;

/** Seitengroesse der geschuetzten Liste (Audit 26.09.2026, AUD-C5). Weitergeblaettert wird mit
    `?vor=<nr>` – Nummern steigen streng, darum ist `nr` der Zeiger, nicht die Zeit. */
export const SEITE = 200;

/** Koepfe JEDER API-Antwort. NP3 (Nachpruefung 26.09.2026): `_headers` gilt nur fuer Assets, nicht fuer
    Antworten des Workers – deshalb hier eine eigene, strengste CSP und die Frame-Sperre. */
export const API_KOEPFE: Record<string, string> = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'none'; frame-ancestors 'none'",
  "x-frame-options": "DENY",
  "strict-transport-security": "max-age=31536000",
  "referrer-policy": "no-referrer",
};

function json(daten: unknown, status = 200): Response {
  return new Response(JSON.stringify(daten), { status, headers: API_KOEPFE });
}

/** Nur hier darf Klartext sein: der eigene Rechner (`wrangler dev`). */
const LOKALE_HOSTS: ReadonlySet<string> = new Set(["localhost", "127.0.0.1", "[::1]"]);

type Ereignis = "auth_fehlgeschlagen" | "bremse_ausgefallen" | "gebremst" | "herkunft_abgewiesen" | "http_abgewiesen";

/** Abweisung MIT Protokollzeile (Audit N46-8). ⛔ Ins Protokoll kommen nur Ereignis, Pfad und
    Zeit – keine IP, kein Körper, keine Kennung, kein Schlüssel, keine Suchparameter. */
function weiseAb(ereignis: Ereignis, req: Request, jetzt: number, fehler: string, status: number): Response {
  console.warn(JSON.stringify({ ereignis, pfad: new URL(req.url).pathname, zeit: new Date(jetzt).toISOString() }));
  return json({ fehler }, status);
}

/** Liest höchstens `grenze` Byte; darüber `undefined`, ohne den Rest zu lesen. */
async function leseText(req: Request, grenze: number): Promise<string | undefined> {
  const angekuendigt = Number(req.headers.get("content-length") ?? "0");
  if (!Number.isFinite(angekuendigt) || angekuendigt > grenze) return undefined;
  if (!req.body) return "";
  const leser = req.body.getReader();
  const teile: Uint8Array[] = [];
  let n = 0;
  for (;;) {
    // oxlint-disable-next-line eslint/no-await-in-loop -- ein Strom liefert Stueck fuer Stueck; die Grenze wird waehrend des Lesens geprueft
    const { done, value } = await leser.read();
    if (done) break;
    n += value.byteLength;
    // oxlint-disable-next-line eslint/no-await-in-loop -- Abbruch nach Grenzueberschreitung, danach Ende der Schleife
    if (n > grenze) { await leser.cancel(); return undefined; }
    teile.push(value);
  }
  const alles = new Uint8Array(n);
  let o = 0;
  for (const t of teile) { alles.set(t, o); o += t.byteLength; }
  return new TextDecoder().decode(alles);
}

async function leseJson(req: Request): Promise<unknown | undefined> {
  const text = await leseText(req, GRENZEN.koerperBytes);
  if (text === undefined) return undefined;
  try { return JSON.parse(text); } catch { return undefined; }
}

/** Nur JSON und nur von der eigenen Seite. Absender ohne `Origin`/`Sec-Fetch-Site`
    (Werkzeuge) sind keine CSRF-Gefahr und bleiben zugelassen. */
function eigenerJsonPost(req: Request): "ok" | "typ" | "herkunft" {
  const typ = (req.headers.get("content-type") ?? "").toLowerCase();
  if (!typ.startsWith("application/json")) return "typ";
  const site = req.headers.get("sec-fetch-site");
  if (site !== null && site !== "same-origin" && site !== "none") return "herkunft";
  const origin = req.headers.get("origin");
  if (origin !== null && origin !== new URL(req.url).origin) return "herkunft";
  return "ok";
}

/** Was die Bremse sagt. „ausgefallen“ = Bindung fehlt oder antwortet nicht. */
async function bremsstand(rl: Ratenbremse | undefined, req: Request, zweck: string): Promise<"frei" | "gebremst" | "ausgefallen"> {
  if (!rl) return "ausgefallen";
  const ip = req.headers.get("cf-connecting-ip") ?? "ohne-ip";
  try { return (await rl.limit({ key: zweck + ":" + ip })).success ? "frei" : "gebremst"; } catch { return "ausgefallen"; }
}
/** Für die offenen Wege. ⛔ Fällt die Bremse selbst aus, bleibt der Weg offen – die Grenzen in
    D1 halten dann weiter (lieber eine Meldung zu viel als ein Lerner ausgesperrt). */
async function gebremst(rl: Ratenbremse | undefined, req: Request, zweck: string): Promise<boolean> {
  return await bremsstand(rl, req, zweck) === "gebremst";
}

async function berechtigt(req: Request, env: Umgebung): Promise<"ja" | "nein" | "gesperrt"> {
  const soll = env.MELDE_SCHLUESSEL ?? "";
  if (soll.length < 16) return "gesperrt";
  const kopf = req.headers.get("authorization") ?? "";
  const ist = kopf.startsWith("Bearer ") ? kopf.slice(7) : "";
  return (await gleicherSchluessel(ist, soll)) ? "ja" : "nein";
}

/** `eigenerJsonPost` als Antwort. `null` = weiter. */
function jsonPostTor(req: Request, jetzt: number): Response | null {
  const e = eigenerJsonPost(req);
  if (e === "typ") return json({ fehler: "nur application/json" }, 415);
  if (e === "herkunft") return weiseAb("herkunft_abgewiesen", req, jetzt, "fremde Herkunft", 403);
  return null;
}

/** Gemeinsamer Eingang der beiden schreibenden Zugänge. `null` = weiter. */
async function schreibTor(req: Request, env: Umgebung, jetzt: number): Promise<Response | null> {
  if (req.method !== "POST") return json({ fehler: "nur POST" }, 405);
  const falsch = jsonPostTor(req, jetzt);
  if (falsch) return falsch;
  if (await gebremst(env.RL_SCHREIBEN, req, new URL(req.url).pathname))
    return weiseAb("gebremst", req, jetzt, "zu viele Anfragen – bitte später", 429);
  return null;
}

/** Tägliches Aufräumen (Cron-Auslöser, `worker.ts` → `scheduled`). */
export async function raeumeAuf(env: Pick<Umgebung, "DB">, jetzt = Date.now()): Promise<void> {
  await env.DB.prepare("DELETE FROM fehler WHERE erstellt < ?")
    .bind(jetzt - AUFBEWAHRUNG.fehlerTage * TAG).run();
  await env.DB.prepare("DELETE FROM meldungen WHERE status = 'erledigt' AND erledigt IS NOT NULL AND erledigt < ?")
    .bind(jetzt - AUFBEWAHRUNG.erledigtTage * TAG).run();
  await env.DB.prepare("DELETE FROM meldungen WHERE status = 'offen' AND erstellt < ?")
    .bind(jetzt - AUFBEWAHRUNG.offenTage * TAG).run();
  /* Leeren statt NULL: die Spalte ist NOT NULL, und eine leere Kennung nimmt die Annahme nie an. */
  const vorGeraet = jetzt - AUFBEWAHRUNG.geraetTage * TAG;
  await env.DB.prepare("UPDATE fehler SET geraet = '' WHERE erstellt < ? AND geraet <> ''").bind(vorGeraet).run();
  await env.DB.prepare("UPDATE meldungen SET geraet = '' WHERE erstellt < ? AND geraet <> ''").bind(vorGeraet).run();
}

/** Was die beiden offenen Schreibwege (Meldung, Fehlerbericht) unterscheidet; der Ablauf ist derselbe. */
interface Annahme<T extends { geraet: string }> {
  /** feste Textstücke fürs SQL – nie Eingaben */
  tabelle: "meldungen" | "fehler";
  spalten: readonly string[];
  /** die Werte in der Reihenfolge von `spalten` */
  werte: (wert: T) => unknown[];
  pruefe: (roh: unknown) => { ok: true; wert: T } | { ok: false; fehler: string };
  grenzen: { jeGeraetProStunde: number; gesamtProTag: number };
  zuViele: string;
  tagVoll: string;
}

async function zaehle(env: Umgebung, sql: string, ...werte: unknown[]): Promise<number> {
  const zeile = await env.DB.prepare(sql).bind(...werte).first<{ n: number }>();
  return zeile?.n ?? 0;
}

async function nimmAn<T extends { geraet: string }>(a: Annahme<T>, req: Request, env: Umgebung, jetzt: number): Promise<Response> {
  const tor = await schreibTor(req, env, jetzt);
  if (tor) return tor;
  const roh = await leseJson(req);
  if (roh === undefined) return json({ fehler: "ungültiger Inhalt" }, 400);
  const p = a.pruefe(roh);
  if (!p.ok) return json({ fehler: p.fehler }, 400);
  const { geraet } = p.wert;
  const { jeGeraetProStunde, gesamtProTag } = a.grenzen;
  /* Die Vorprüfungen liefern die genaue Antwort; die EIGENTLICHE Grenze hält die
     Bedingung im INSERT – dort überholt keine parallele Anfrage die Zählung. */
  const vomGeraet = await zaehle(env, "SELECT COUNT(*) AS n FROM " + a.tabelle + " WHERE geraet = ? AND erstellt > ?", geraet, jetzt - STUNDE);
  if (vomGeraet >= jeGeraetProStunde) return json({ fehler: a.zuViele }, 429);
  const heute = await zaehle(env, "SELECT COUNT(*) AS n FROM " + a.tabelle + " WHERE erstellt > ?", jetzt - TAG);
  if (heute >= gesamtProTag) return json({ fehler: a.tagVoll }, 429);
  const neu = await env.DB
    .prepare("INSERT INTO " + a.tabelle + " (" + a.spalten.join(", ") + ") " +
      "SELECT " + a.spalten.map(() => "?").join(", ") +
      " WHERE (SELECT COUNT(*) FROM " + a.tabelle + " WHERE geraet = ? AND erstellt > ?) < ? " +
      "AND (SELECT COUNT(*) FROM " + a.tabelle + " WHERE erstellt > ?) < ? RETURNING nr")
    .bind(...a.werte(p.wert), geraet, jetzt - STUNDE, jeGeraetProStunde, jetzt - TAG, gesamtProTag)
    .first<{ nr: number }>();
  if (!neu) return json({ fehler: a.zuViele }, 429);
  return json({ nr: neu.nr }, 201);
}

function nimmMeldung(req: Request, env: Umgebung, jetzt: number): Promise<Response> {
  return nimmAn({
    tabelle: "meldungen",
    spalten: ["frage_id", "grund", "text", "erstellt", "geraet", "fassung", "version"],
    werte: (m) => [m.frageId, m.grund, m.text, jetzt, m.geraet, m.fassung, m.version],
    pruefe: pruefeEingang,
    grenzen: GRENZEN,
    zuViele: "zu viele Meldungen – bitte später",
    tagVoll: "Tagesgrenze erreicht – bitte morgen",
  }, req, env, jetzt);
}

function nimmFehler(req: Request, env: Umgebung, jetzt: number): Promise<Response> {
  return nimmAn({
    tabelle: "fehler",
    spalten: ["bereich", "meldung", "stack", "version", "erstellt", "geraet"],
    werte: (f) => [f.bereich, f.meldung, f.stack, f.version, jetzt, f.geraet],
    pruefe: pruefeFehler,
    grenzen: FEHLER_GRENZEN,
    zuViele: "zu viele Berichte – bitte später",
    tagVoll: "Tagesgrenze erreicht",
  }, req, env, jetzt);
}

/** Die offenen Schreibwege – jeder darf, die Prüfungen stehen in `nimmAn`. */
const OFFENE_WEGE: ReadonlyMap<string, (req: Request, env: Umgebung, jetzt: number) => Promise<Response>> = new Map([
  ["/api/meldung", nimmMeldung],
  ["/api/fehler", nimmFehler],
]);

/** Eingang der geschützten Ansicht. `null` = weiter. */
async function adminTor(req: Request, env: Umgebung, jetzt: number): Promise<Response | null> {
  /* ⛔ Die Bremse VOR dem Schlüssel: sonst ließe sich der Schlüssel beliebig oft raten. */
  const stand = await bremsstand(env.RL_ADMIN, req, "admin");
  if (stand === "gebremst") return weiseAb("gebremst", req, jetzt, "zu viele Versuche – bitte später", 429);
  /* ⛔ T7 (30.12.2026): Hier gibt es keine zweite Bremse – fällt sie aus, bleibt die Ansicht zu, auch für den Betreiber. */
  if (stand === "ausgefallen") return weiseAb("bremse_ausgefallen", req, jetzt, "Ansicht gerade nicht verfügbar – bitte später", 503);
  const b = await berechtigt(req, env);
  if (b === "gesperrt") return json({ fehler: "Ansicht nicht eingerichtet" }, 503);
  if (b === "nein") return weiseAb("auth_fehlgeschlagen", req, jetzt, "Schlüssel falsch", 401);
  return null;
}

async function listeMeldungen(req: Request, env: Umgebung): Promise<Response> {
  if (req.method !== "GET") return json({ fehler: "nur GET" }, 405);
  const parameter = new URL(req.url).searchParams;
  const status = parameter.get("status") ?? "offen";
  if (!["offen", "erledigt", "alle"].includes(status)) return json({ fehler: "unbekannter Status" }, 400);
  const vorRoh = parameter.get("vor");
  const vor = vorRoh === null ? null : Number(vorRoh);
  if (vor !== null && (!Number.isSafeInteger(vor) || vor < 1)) return json({ fehler: "ungültiges vor" }, 400);
  /* Zusammengesetzt werden nur FESTE Textstücke – die Werte selbst gehen über bind(). */
  const bedingungen: string[] = [];
  const werte: unknown[] = [];
  if (status !== "alle") { bedingungen.push("status = ?"); werte.push(status); }
  if (vor !== null) { bedingungen.push("nr < ?"); werte.push(vor); }
  const sql = "SELECT nr, frage_id, grund, text, erstellt, fassung, version, status, erledigt FROM meldungen" +
    (bedingungen.length ? " WHERE " + bedingungen.join(" AND ") : "") + " ORDER BY nr DESC LIMIT ?";
  const erg = await env.DB.prepare(sql).bind(...werte, SEITE + 1).all();
  /* ⛔ `geraet` geht nicht hinaus – auch nicht an den Betreiber. */
  return json({ meldungen: erg.results.slice(0, SEITE), weitere: erg.results.length > SEITE });
}

async function setzeStatus(req: Request, env: Umgebung, jetzt: number): Promise<Response> {
  const treffer = /^\/api\/meldungen\/(\d+)\/status$/.exec(new URL(req.url).pathname);
  if (!treffer) return json({ fehler: "unbekannter Pfad" }, 404);
  if (req.method !== "POST") return json({ fehler: "nur POST" }, 405);
  /* Audit 26.09.2026 (AUD-C5): dieselbe Pforte wie die offenen Schreibwege – der Bearer-Kopf
     erzwingt zwar schon eine Vorabanfrage, aber eine Regel fuer alle Schreibwege ist leichter zu halten. */
  const falsch = jsonPostTor(req, jetzt);
  if (falsch) return falsch;
  const roh = await leseJson(req);
  const status = istObjekt(roh) ? roh.status : undefined;   // N38 Q1: vorher behauptet
  if (status !== "offen" && status !== "erledigt") return json({ fehler: "unbekannter Status" }, 400);
  await env.DB.prepare("UPDATE meldungen SET status = ?, erledigt = ? WHERE nr = ?")
    .bind(status, status === "erledigt" ? jetzt : null, Number(treffer[1])).run();
  const zeile = await env.DB.prepare("SELECT nr, status FROM meldungen WHERE nr = ?").bind(Number(treffer[1])).first();
  if (!zeile) return json({ fehler: "keine solche Meldung" }, 404);
  return json(zeile);
}

/** Selbstauskunft für den Rauchtest: beweist, WELCHE Version antwortet, und dass das Schema zum Code passt.
    LIMIT 0 prüft Bindung, Tabellen und Spalten, liest aber keine Zeile. Ein Fehler steigt auf → worker.ts meldet 500. */
async function zeigeStand(req: Request, env: Umgebung, jetzt: number): Promise<Response> {
  if (req.method !== "GET") return json({ fehler: "nur GET" }, 405);
  if (await gebremst(env.RL_ADMIN, req, "stand")) return weiseAb("gebremst", req, jetzt, "zu viele Anfragen – bitte später", 429);
  await env.DB.prepare("SELECT nr, frage_id, grund, text, erstellt, geraet, fassung, version, status, erledigt FROM meldungen LIMIT 0").all();
  await env.DB.prepare("SELECT nr, bereich, meldung, stack, version, erstellt, geraet FROM fehler LIMIT 0").all();
  return json({ version: env.VERSION?.id ?? "", datenbank: true });
}

export async function bearbeite(req: Request, env: Umgebung, jetzt = Date.now()): Promise<Response> {
  const { protocol, hostname, pathname: pfad } = new URL(req.url);
  /* ⛔ ZUERST (N46-4): über Klartext wird nichts gelesen, gezählt oder verglichen. */
  if (protocol === "http:" && !LOKALE_HOSTS.has(hostname)) return weiseAb("http_abgewiesen", req, jetzt, "nur https", 403);
  const offen = OFFENE_WEGE.get(pfad);
  if (offen) return offen(req, env, jetzt);
  if (pfad === "/api/stand") return zeigeStand(req, env, jetzt);
  if (pfad !== "/api/meldungen" && !pfad.startsWith("/api/meldungen/")) return json({ fehler: "unbekannter Pfad" }, 404);
  const tor = await adminTor(req, env, jetzt);
  if (tor) return tor;
  return pfad === "/api/meldungen" ? listeMeldungen(req, env) : setzeStatus(req, env, jetzt);
}
