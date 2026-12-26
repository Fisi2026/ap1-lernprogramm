/* Die Werte des Datenschutzhinweises (Audit AUD-A2) – eigene Datei, weil eine Komponentendatei nur
   Komponenten exportieren soll (oxlint only-export-components). Freigegeben vom Nutzer am 26.09.2026. */
export const VERANTWORTLICH = { name: "J. Winterberg", mail: "joergwinterberg@web.de" } as const;
/** ⛔ Muss `AUFBEWAHRUNG` in server/api.ts entsprechen – `datenschutz.jsdom.test.tsx` vergleicht. */
export const FRIST_TEXT = { offenTage: 365, erledigtTage: 365, fehlerTage: 90, geraetTage: 1 } as const;
/** Cloudflare D1 Time Travel: so lange ist Gelöschtes höchstens wiederherstellbar (DEPLOY.md). */
export const WIEDERHERSTELLUNG_TAGE = 30;
