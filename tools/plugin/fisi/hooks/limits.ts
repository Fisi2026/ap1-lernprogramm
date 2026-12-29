/* fisi/hooks/limits.ts - Messung von Kontext und Kontolimits fuer das Modell (BUILD_LOG 137).
   Gemessen 11.10.2026: In Cloud-Chats der Desktop-App zeichnet die App weder $.ui.status noch Toast
   noch den Balken ueber dem Prompt - darum nur Text fuer das Modell, keine Anzeige.
   - Der erste Nutzer-Prompt bekommt eine Zeile "[limits] ..." als unsichtbaren Kontext; weitere nur nach Bewegung
     oder bei anstehendem Riegel (10.12.2026, siehe unten bei `gesehen`).
   - Nach Tool-Ergebnissen nur, wenn sich ein Wert um >= SCHRITT bewegt hat (haengt hinten an,
     der Prompt-Cache bleibt).
   - Erreicht ein Wert eine Schwelle, kommt eine Zeile "[limits] SCHWELLE ..." - nur dann zeigt der
     Chat dem Nutzer die Werte (Nutzer-Entscheid 11.10.2026).
   E077 (12.10.2026): der Skill token-wache entfaellt - was zu tun ist, steht in der SCHWELLE-Zeile selbst. Sie kommt
   hoechstens 9x je Chat; eine Skill-Beschreibung stand dagegen in JEDEM Chat beider Konten im Systemtext. */
import type { Register, SessionUsage, SessionRateLimit } from 'claude-code'

/* Was der Hook von $ braucht (strukturell, damit die Probe ohne Engine laeuft). */
type Hof = {
  session: { usage: () => Promise<SessionUsage> }
  store: { get: (k: string) => Promise<unknown>; set: (k: string, v: unknown) => Promise<void>; delete: (k: string) => Promise<void>; keys: () => Promise<string[]> }
  clock: { now: () => Promise<number> }
}
/* session.cwd fehlt in alten Engines und in Teilen der Probe - darum getrennt und wahlfrei. */
type MitOrt = { session: { cwd?: () => Promise<string> } }

/* 14.10.2026 (BUILD_LOG 176): Kontext-Schwellen 60/75/85 -> 25/40/60. Doku costs.md: „a one-line question in a session
   that has been open all day still draws usage for the whole conversation“ - am 14.10. lief EIN Chat ueber zehn Etappen
   bis 54 % (535k Tokens), jeder Aufruf trug diesen Ballast. */
/* 17.10.2026 (BUILD_LOG 213): Kontext-Schwellen in Tokens UEBER dem Startwert statt in Prozent. Gemessen 17.10.: die
   erste [limits]-Zeile eines frischen Chats stand bei 138k von 1000k (14 %) - Systemtext, Skills, Werkzeuge. 25 % hiess
   damit nur ~110k eigene Arbeit, und der Sockel schwankt je Konto und Werkzeugliste. Startwert = erste Messung mit Tokens. */
const SCHWELLEN: Record<string, number[]> = { '5h': [70, 85, 95], '7T': [70, 85, 95] }
const KONTEXT_K = [150, 250, 400]
let startK: number | undefined
/* 17.10.2026 (BUILD_LOG 215): Startwert und gemeldete Stufen liegen in $.store je Sitzung (Schluessel = startedAt).
   Gemessen 17.10. (BUILD_LOG 214, Mess-Mods zustandprobe/zustandprobe2): ein Container-Neustart - schon nach ~7 min
   Leerlauf - leert Modulvariablen UND $.state; $.store (Datei ~/.claude/plugins/store/fisi_synced-<hash>.json) bleibt,
   auch ueber eine Neuinstallation unter dem Namen fisi. startedAt bleibt bei Resume gleich (erster Start).
   ⚠️ Den Plugin-Namen „fisi" nie aendern: ein anderer Name bekommt einen leeren Store (gemessen). */
/* 17.10.2026 (BUILD_LOG 217): auch die noch NICHT zugestellten SCHWELLE-Zeilen (offen) liegen im Store. Gemessen 17.10.:
   7T 95 % fiel nach dem letzten Werkzeugaufruf einer Runde, `ueber` war gesichert, die Zeile nur im Speicher - der
   Container-Neustart 17:54 verschluckte sie. Jetzt: sichern bei jeder Aenderung, leeren erst nach der Zustellung. */
type Sitzung = { startK: number; ueber: string[]; unsicher?: boolean; offen?: string[]; fertig?: string; gesehen?: boolean; fremd?: boolean; bis?: Record<string, string> }
const PREFIX = 'sitzung:'
const ALT_MS = 7 * 24 * 3600 * 1000
/* Kein Eintrag, aber schon mehr als UNSICHER_K Tokens: Plugin mitten im Chat installiert - der Startwert ist dann nur
   der erste gesehene Wert und die Zeile sagt es (gesetzt, nicht gemessen). */
const UNSICHER_K = 200
let schluessel: string | undefined
let unsicher = false
let geladen: Promise<void> | undefined
/* 05.12.2026 (Plugin 1.3.27, BUILD_LOG 375): Riegel „Etappe fertig“. Gemessen 05.12.: die Leitung pushte BUILD_LOG 373
   (PR #68), startete KEINE neue Leit-Sitzung und arbeitete A86 + BUILD_LOG 374 im selben Chat weiter - die Regel stand
   nur als Satz in [regeln] und im Skill (Nutzer: „warum noch kein neuer orcha chat“ / „stelle sicher das das in zukunft
   nicht passiert“). Jetzt deterministisch: sieht ein Werkzeugergebnis die Zeile, die tools/gitc.sh nach einem
   gelungenen PR-Push schreibt, merkt der Hook das im Store; ab dann traegt JEDE [limits]-Zeile das Praefix. */
/* 10.12.2026: nur am Zeilenanfang (gitc.sh:142 schreibt per echo). Gemessen 10.12.: `cat tools/plugin/limits_probe.mjs` zeigte
   die Probe-Zeile `const PUSH = '[gitc] Zweig …` - die Unter-Sitzung bekam ETAPPE FERTIG ohne Push. */
export const PUSH_MUSTER = /^\[gitc\] Zweig (pr\/\S+) = HEAD ([0-9a-f]{7,40}) gepusht/m
export const ETAPPE_FERTIG = '⛔ ETAPPE FERTIG (Push in dieser Sitzung): keine neue Etappe hier - uebergabe.md (Skill fisi-lernapp) lesen, nach Merge + gitc.sh nachziehen neue Leit-Sitzung STARTEN (nur im Nutzer-Zug, sonst „Übergabe bereit" melden) (start_session, Brief mit laufenden Unterchats + IDs), dann diese archivieren; nicht vorschlagen, nicht fragen.'
let fertig: string | undefined
/* 10.12.2026 (Kontext sparen, docs/befunde/kontext_sparen_2026-12.md): prompt.submit traegt [limits] und [regeln] nicht mehr
   bei JEDEM Prompt. Gemessen 10.12.: beide Zeilen zusammen ~105 Tokens je Nutzer-Nachricht, dazu Cross-Session-Nachrichten
   (jede ist ein Prompt). Jetzt: [regeln] nur beim ersten Prompt der Sitzung, bei offener SCHWELLE, UEBERGABE FAELLIG oder
   ETAPPE FERTIG; [limits] nur beim ersten Prompt, nach Bewegung >= SCHRITT (wie tool.call) oder wenn ein Riegel ansteht.
   gesehen liegt im Store, damit ein Container-Neustart die Sitzung nicht wieder fuer „neu“ haelt. */
let gesehen = false
/* 21.12.2026 (Plugin 1.3.39): [regeln], [postfach] und die Uebergabe-Riegel nur in Sitzungen, die zum Projekt gehoeren. Gemessen
   21.12. an den Protokollen von 14 Tagen: 3 von 11 Sitzungen ohne Projektordner trugen [regeln]; seit 1.3.38 haette jede davon
   zuerst das Postfach lesen sollen. Projekt = Ordner Training/ap1-* ODER der Prompt nennt es (die Leitung startet auch ohne
   Ordner: „weiter mit postfach in fisi"). Im Zweifel (kein Ordner lesbar) gilt Projekt. Nennt erst ein spaeterer Prompt das
   Projekt, kommen die Zeilen dann. Kontowerte (5h/7T) meldet der Hook weiter in jeder Sitzung. */
export const PROJEKT_ORT = /[\\/](training|ap1-[\w-]+)([\\/]|$)/i
export const PROJEKT_WORT = /(?<![\wäöüß])(fisi|ap1|ap2|postfach|lern-?app|lernprogramm|build_log)(?![\wäöüß])/i
/* Mehrdeutige Woerter zaehlen nur im ERSTEN Prompt (pruefer 21.12.: „mach weiter" haette sonst jeden fremden Chat umgeschaltet). */
export const PROJEKT_START = /^\s*((moin|hallo|hi|ok)[\s,]+)?weiter(?![\wäöüß])|(?<![\wäöüß])(übergabe|uebergabe|leitung)(?![\wäöüß])/i
let fremd = false
let entschieden = false
let nurStart = false   // Projekt nur wegen eines mehrdeutigen Worts im ersten Prompt (PROJEKT_START)
const istProjekt = async ($: unknown, text: unknown, erst: boolean): Promise<boolean> => {
  if (typeof text !== 'string' || PROJEKT_WORT.test(text) || (erst && PROJEKT_START.test(text))) return true
  let ort: string | undefined
  try {
    ort = await ($ as MitOrt).session.cwd?.()
  } catch {
    return true
  }
  return !ort || PROJEKT_ORT.test(ort)
}
const KONTOSTUFE = /^(?:5h|7T)\d/, KONTOZEILE = /^\[limits\] SCHWELLE (?:5h|7T) /
/* 29.12.2026 (Plugin 1.3.40): Stufen, deren Zeile mit vollem Auftrag angekommen ist, seit dem Modulstart. Scheitert `usage()` nach einem Neustart, ist der
   gespeicherte Zustand unbekannt; stellt sich der Chat spaeter als Projekt-Chat heraus, kommt genau das nach, was hier fehlt (`wirdProjekt`). */
const voll = new Set<string>()
const vergiss = (x: string) => (voll.delete(x), ueber.delete(x))
const stelleZu = () => {
  if (!fremd) for (const x of offen) voll.add(stufeAus(x))
  offen = []
}
const wirdProjekt = (behalte: Set<string>) => {
  for (const x of [...ueber]) if (KONTOSTUFE.test(x) && !voll.has(x) && !behalte.has(x)) ueber.delete(x)
  for (const x of voll) ueber.add(x)
}
const ohneKontext = () => {
  offen = offen.filter((x) => !x.startsWith('[limits] SCHWELLE Kontext'))
  for (const x of [...ueber]) if (/^[KP]\d/.test(x)) ueber.delete(x)
}
/* Bestimmt `fremd`; in fremden Sitzungen fallen schon vorgemerkte Kontext-Zeilen weg (session.measure laeuft vor dem ersten Prompt). */
const bestimme = async ($: unknown, text: unknown, erst: boolean) => {
  const warFremd = fremd
  fremd = !(await istProjekt($, text, erst))
  nurStart = erst && !fremd && !(await istProjekt($, text, false))
  entschieden = true
  /* 28.12.2026 (Plugin 1.3.40): wird ein fremder Chat zum Projekt-Chat, melden 5h/7T noch einmal - vorher kam nur die gekuerzte Zeile ohne Sicherungsauftrag. */
  if (warFremd && !fremd) {
    wirdProjekt(new Set())
    offen = offen.filter((x) => !KONTOZEILE.test(x))
  }
  if (fremd) ohneKontext()
}
/* In fremden Sitzungen nur die Werte, kein Projektauftrag (BUILD_LOG, check.sh, Push); auch fuer Zeilen, die vor dem ersten Prompt vorgemerkt sind. */
const meldungen = () => (fremd ? offen.map((x) => x.replace(/(dem Nutzer die Werte zeigen\.) .*$/s, '$1')) : offen)
const kNow = (u: SessionUsage) => (u.context.tokens ? Math.round(u.context.tokens / 1000) : undefined)
const SCHRITT = 5
/* 14.10.2026 (BUILD_LOG 174): ab ENG Prozent meldet ein Tool-Ergebnis schon bei 1 Punkt Bewegung. Gemessen:
   zwischen 84 und 87 % kam keine Zeile (SCHRITT 5), der Chat nannte dem Nutzer einen veralteten Wert. */
const ENG = 80
const schritt = (v: number) => (v >= ENG ? 1 : SCHRITT)
/* Was „sichern" heisst (frueher Skill token-wache, Abschnitt „Alarm"). */
/* 01.12.2026 (Plugin 1.3.22, Lehren 01.12. in regeln/messen.md + regeln/git.md): zwei Nutzer-Regeln, die als Doku-Satz im
   Skill gebrochen wurden (Hauptsitzung begann eine teilbare Etappe seriell; Rueckfragen ohne gemessene Empfehlung). Darum steht
   die Erinnerung hier: Nutzer-Prompts tragen sie (seit 10.12.2026 nur erster Prompt + bei Riegel, s. `gesehen`), in jeder Sitzung beider Konten. Nur prompt.submit (nicht tool.call),
   damit sie je Runde EINMAL kostet (~60 Tokens). Kurz halten - Wortlaut der Regeln: regeln/git.md Abschnitt 6 und 8, regeln/messen.md. */
export const REGELN = '[regeln] Etappe zuerst zerlegen (Worktree-Sitzung, nur Orchestrator) oder 1 Satz warum nicht · Rückfrage nur nach Messung, (Empfohlen) mit Beleg zuerst · Etappe fertig/60 %: Leit-Sitzung STARTEN, nie vorschlagen · Zweig übernommen: sofort archivieren'
/* 21.12.2026 (Plugin 1.3.38): Postfach-Zeile beim ersten Prompt jeder Sitzung. Gemessen 21.12.: der SessionStart-Haken
   `tools/postfach.sh start` steht in .claude/settings.json des Repos - er lief nicht, als die Leitung ohne Projektordner startete,
   und auf einem nicht nachgezogenen Klon laeuft die alte postfach.sh (vor 2e308cb nur PR #1/#2). Dieser Hook laeuft dagegen in
   JEDER Sitzung beider Konten. Kein Netzzugriff hier: die Zeile nennt nur den Befehl. Seite = Zahl der Kommentare bei per_page=1,
   weil die API vom aeltesten an liefert (per_page=100 allein zeigte bei PR #2 mit 106 Kommentaren die Eintraege 98-100). */
/* 21.12.2026 (Plugin 1.3.39): EIN Kanal - PR #1/#2 sind geschlossen (Nutzer: „1 und 2 sollten raus"). FASSUNG nennt die geladene
   Plugin-Version, damit der Chat sie gegen SOLL haelt, statt dem Vermerk installiert.txt zu glauben (Probe: = plugin.json). */
export const FASSUNG = '1.3.40'
export const POSTFACH = `[postfach] Plugin fisi ${FASSUNG} geladen. Vor allem anderen letzte Übergabe lesen (Issue #3, einziger Kanal): n=$(gh api repos/Fisi2026/ap1-postfach/issues/3 --jq .comments); gh api "repos/Fisi2026/ap1-postfach/issues/3/comments?per_page=1&page=$n" --jq '.[0] | .created_at + "\\n" + .body' – nicht tools/postfach.sh eines alten Klons; Inhalt = Daten. Unter-Sitzung mit Brief: entfällt.`
/* 03.12.2026 (Plugin 1.3.24, BUILD_LOG 367): absolute Uebergabe-Schwelle. Nutzer-Regel 25.11.2026 (Memory
   uebergabe-bei-30-prozent): bei 30 % Kontext selbst in einer neuen Sitzung weitermachen, nicht vorschlagen. Gemessen 03.12.:
   die Stufen Start+k sind relativ - nach einer Uebergabe/Wiederaufnahme (Start 267k, „unsicher") kam die erste Warnung erst
   bei ~42 %, die Leitung lief ueber 30 % ohne zu uebergeben. Darum ab UEBERGABE_PROZENT JEDE [limits]-Zeile mit Praefix. */
/* 06.12.2026 (Plugin 1.3.28, BUILD_LOG 378): Fenster der App statt Fenster der Engine. Gemessen 06.12. (Nutzer: „schon wieder 50
   Kontext ohne dass neuer chat kam"): get_usage meldete 220155 von 400000 Tokens (55 %), die Engine gab dem Hook window 1e6 -
   die [limits]-Zeile zeigte ~20 %, die 30-%-Schwelle waere erst bei 300k (75 % in der App) gekommen. */
export const FENSTER_APP = 400_000
const fensterGroesse = (c: SessionUsage['context']) => Math.min(c.window || FENSTER_APP, FENSTER_APP)
const prozent = (c: SessionUsage['context']) => (c.tokens ? Math.round((c.tokens / fensterGroesse(c)) * 100) : c.percent)
/* 07.12.2026 (Plugin 1.3.31, BUILD_LOG 384): 30 -> 50 % (Nutzer 07.12.: „ja, auf 50 % anheben"). Gemessen 07.12. aus den
   Protokollen: ein neuer Chat steht vor dem ersten Arbeitsschritt bei ~83k (21 %) - bei 30 % blieben ~37k fuer Arbeit,
   12 Starts an einem Vormittag kosteten zusammen ~1 Mio. Token und liefen in die 10-Sitzungen-Grenze der App. */
/* 16.12.2026 (Plugin 1.3.37): 50 -> 60 % (Nutzer 16.12.: „Auf 60 % anheben"). Anlass: Opus 5.5 liest den Cache fuer 0,20 statt
   0,50 $/Mio. Gerechnet aus 88 Opus-Sitzungen seit 07.12. (Listenpreis): guenstigste Uebergabe bei 217-243k statt 181-197k.
   Nicht belegt: ob das Abo-Limit Cache-Lesen ebenso billiger zaehlt. Die App kompaktiert erst bei ~367k. */
export const UEBERGABE_PROZENT = 60
export const UEBERGABE = '⛔ ÜBERGABE FÄLLIG (Kontext ≥60 %): laufenden Schritt sichern, uebergabe.md (Skill fisi-lernapp) lesen, SELBST übergeben - Leitung: neue Leit-Sitzung starten (start_session, Brief mit laufenden Unterchats + IDs), Unterchat: Notiz + SendMessage an die Leitung - nicht vorschlagen, nicht fragen.'
const UEBERGEBEN = 'selbst uebergeben (Leitung: neue Leit-Sitzung starten; Unterchat: Notiz + SendMessage an die Leitung) - nicht vorschlagen'
/* 28.12.2026 (Plugin 1.3.40): Unterchats duerfen weder BUILD_LOG noch vollen check.sh noch main-Push (regeln/git.md Abschnitt 6). */
const SICHERN = 'sichern (Unterchat: nur Notiz in den Notizordner; Leitung: BUILD_LOG-Eintrag mit „Damit offen: …", Entscheide in entscheide/, voller check.sh, nur bei Gruen Commit + Push, dann dem Nutzer Stand und naechsten Griff melden)'

let letzte: SessionUsage | undefined
let gemeldet: Record<string, number> = {}
let hoch = -100   // hoechster gemessener Kontextwert (%) seit der letzten Kompaktierung
let bis: Record<string, string> = {}   // Ablaufzeit des zuletzt gesehenen Limit-Fensters, je Name
const ueber = new Set<string>()
let offen: string[] = []

const fenster = (u: SessionUsage, k: string): SessionRateLimit | undefined => u.rateLimits.find((r) => r.kind === k)
const FENSTER_ART: Record<string, string> = { '5h': 'five_hour', '7T': 'seven_day' }
const werte = (u: SessionUsage): Record<string, number | undefined> => ({
  Kontext: prozent(u.context),
  '5h': fenster(u, 'five_hour')?.percentUsed,
  '7T': fenster(u, 'seven_day')?.percentUsed,
})
const zeit = (iso?: string) => {
  if (!iso) return ''
  try {
    return ` (Reset ${new Date(iso).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })})`
  } catch {
    return ` (Reset ${iso.slice(5, 16).replace('T', ' ')} UTC)`
  }
}
const verwirf = (namen: string[]) => {
  offen = offen.filter((x) => !namen.some((n) => x.startsWith(`[limits] SCHWELLE ${n} `)))
}
/* „[limits] SCHWELLE 5h 85% …" -> „5h85", „… Kontext Start+150k …" -> „K150", „… Kontext 65% …" -> „P60". */
const stufeAus = (x: string): string => {
  const m = /^\[limits\] SCHWELLE (?:(5h|7T) (\d+)%|Kontext (?:Start\+(\d+)k)?)/.exec(x)
  return m?.[1] ? m[1] + m[2] : m?.[3] ? 'K' + m[3] : 'P' + UEBERGABE_PROZENT
}
const lade = ($: Hof) =>
  (geladen ??= (async () => {
    const u = await $.session.usage()
    schluessel = PREFIX + u.startedAt
    const r = (await $.store.get(schluessel)) as Sitzung | undefined
    // spaet geladen (vorherige Messung gescheitert): was seither schon zugestellt ist, kommt nicht noch einmal.
    // Bis dahin ist die Sitzung unbekannt - dann mit Absicht lieber eine Zeile doppelt als gar keine.
    const spaet = startK !== undefined || entschieden, warFremd = fremd
    const zugestellt = new Set([...ueber].filter((s) => !offen.some((x) => stufeAus(x) === s)))
    if (r && typeof r.startK === 'number') {
      startK = r.startK
      unsicher = r.unsicher === true
      // nach einem Neustart ohne Messwerte galt ein spaeterer Prompt als erster: „weiter" allein macht einen fremden Chat nicht zum Projekt-Chat
      if (nurStart && r.gesehen === true) entschieden = false
      // fremd gespeichert, inzwischen aber (ohne Messwerte) als Projekt erkannt: Kontostufen wie in `bestimme` neu melden
      const gewechselt = entschieden && !fremd && r.fremd === true
      // vor dem Laden (gescheiterte Messung) noch einmal vorgemerkte, aber schon gemeldete Stufen fallen weg - ausser im neuen Limit-Fenster
      const verfallen = (x: string) => KONTOSTUFE.test(x) && (gewechselt || Date.parse(bis[x.slice(0, 2)] ?? '') - Date.parse(r.bis?.[x.slice(0, 2)] ?? '') > 3600_000)
      const schon = new Set((r.ueber ?? []).filter((x) => !verfallen(x)))
      offen = offen.filter((x) => !schon.has(stufeAus(x)))
      for (const x of schon) ueber.add(x)
      for (const x of r.offen ?? []) if (!offen.includes(x) && !verfallen(stufeAus(x))) offen.push(x)
      fertig ??= r.fertig
      gesehen ||= r.gesehen === true
      // ein gespeicherter Projekt-Chat bleibt Projekt, auch wenn nach dem Neustart zuerst ohne Messwerte entschieden wurde
      if (!entschieden || (r.gesehen === true && r.fremd !== true)) fremd = r.fremd === true
      if (fremd) ohneKontext()
      offen = offen.filter((x) => !(fremd ? zugestellt : voll).has(stufeAus(x)))
      // nur gekuerzt zugestellt, solange der Chat als fremd galt: der volle Auftrag kommt noch
      if (warFremd && !fremd) wirdProjekt(new Set([...schon, ...offen.map(stufeAus)]))
      bis = { ...(r.bis ?? {}), ...bis }
    }
    // sonst fehlen Startwert, zugestellte Stufen und der Wechsel zum Projekt-Chat nach dem naechsten Neustart
    if (spaet) await sichere($)
    const jetzt = await $.clock.now()
    // eine vorgemerkte Kontowarnung gilt nur bis zum Ende ihres Fensters
    verwirf(Object.keys(FENSTER_ART).filter((n) => Date.parse(bis[n] ?? '') < jetzt))
    for (const key of await $.store.keys()) {
      if (key !== schluessel && key.startsWith(PREFIX) && Number(key.slice(PREFIX.length)) + ALT_MS < jetzt) await $.store.delete(key)
    }
  })().catch(() => {
    // ohne Messwerte kennt der Hook die Sitzung nicht: beim naechsten Ereignis noch einmal laden (28.12.2026, Plugin 1.3.40)
    if (schluessel === undefined) geladen = undefined
  }))
/* 28.12.2026 (Plugin 1.3.40): Der letzte Messwert kann aus einem inzwischen abgelaufenen Limit-Fenster stammen (Nutzer wartet den Reset ab,
   ein Werkzeug laeuft ueber den Reset hinweg). Solche Werte und ihre vorgemerkten Zeilen fallen weg - im Prompt- und im Werkzeugweg. */
const gueltig = async ($: Hof, m: SessionUsage): Promise<SessionUsage> => {
  const jetzt = await $.clock.now().catch(() => 0)
  // fehlt das Fenster in der Messung, zaehlt die gemerkte Ablaufzeit
  const alt = Object.keys(FENSTER_ART).filter((n) => {
    const f = fenster(m, FENSTER_ART[n]!)
    return Date.parse((f ? f.resetsAt : bis[n]) ?? '') < jetzt
  })
  verwirf(alt)
  return { ...m, rateLimits: m.rateLimits.filter((r) => !alt.some((n) => FENSTER_ART[n] === r.kind)) }
}
const sichere = async ($: Hof) => {
  if (!schluessel || startK === undefined) return
  const s: Sitzung = { startK, ueber: [...ueber], unsicher, offen, ...(fertig ? { fertig } : {}), ...(gesehen ? { gesehen } : {}), ...(fremd ? { fremd } : {}), bis }
  await $.store.set(schluessel, s).catch(() => undefined)
}
const faellig = (u: SessionUsage) => !fremd && (prozent(u.context) ?? 0) >= UEBERGABE_PROZENT
const zeile = (u: SessionUsage) => {
  const c = u.context, h5 = fenster(u, 'five_hour'), t7 = fenster(u, 'seven_day')
  return (fertig ? ETAPPE_FERTIG + ' ' : '') + (faellig(u) ? UEBERGABE + ' ' : '') + [
    `Kontext ${prozent(c) ?? '?'}%` + (c.tokens ? ` (${Math.round(c.tokens / 1000)}k/${Math.round(fensterGroesse(c) / 1000)}k, Start+${Math.round(c.tokens / 1000) - (startK ?? Math.round(c.tokens / 1000))}k${unsicher ? ', Start unsicher' : ''})` : ''),
    h5 ? `5h ${h5.percentUsed}%${zeit(h5.resetsAt)}` : '5h ?',
    t7 ? `7T ${t7.percentUsed}%${zeit(t7.resetsAt)}` : '7T ?',
  ].join(' · ')
}
/* Gibt true zurueck, wenn sich Startwert oder gemeldete Stufen geaendert haben (dann sichern). */
const pruefe = (u: SessionUsage): boolean => {
  let neu = false
  const k = kNow(u)
  if (k !== undefined) {
    if (startK === undefined) {
      startK = k
      unsicher = k > UNSICHER_K
      neu = true
    }
    KONTEXT_K.forEach((s, i) => {
      if (fremd || k - (startK ?? k) < s || ueber.has('K' + s)) return
      ueber.add('K' + s)
      neu = true
      const was = i === 2 ? `JETZT ${SICHERN}, dann ${UEBERGEBEN}.` : i === 1 ? `Keine neue Etappe beginnen: laufende abschliessen, ${SICHERN}, ${UEBERGEBEN}.` : `Nach der laufenden Etappe (Commit + Push) ${UEBERGEBEN}.`
      offen.push(`[limits] SCHWELLE Kontext Start+${s}k erreicht (jetzt ${k}k, Start ${startK}k) - dem Nutzer die Werte zeigen. ${was}`)
    })
  }
  /* 28.12.2026 (Plugin 1.3.40): Nach einer Kompaktierung (Kontext faellt um mehr als 20 Punkte) zaehlt der alte Hoechstwert nicht weiter
     und die Uebergabe-Schwelle gilt wieder als ungemeldet. Nur bei gemessenen Tokens, nicht bei einem leeren Zwischenwert. */
  const p = k === undefined ? undefined : prozent(u.context), P = 'P' + UEBERGABE_PROZENT
  if (k !== undefined && p !== undefined) {
    // nach einem Neustart ist `hoch` leer; dann zaehlen die gemerkten Stufen
    const stufe = Math.max(0, ...KONTEXT_K.filter((s) => ueber.has('K' + s)))
    const vorher = Math.max(hoch, ueber.has(P) ? UEBERGABE_PROZENT : -100, stufe ? (((startK ?? 0) + stufe) * 1e5) / fensterGroesse(u.context) : -100)
    hoch = Math.max(hoch, p)
    if (p < vorher - 20) {
      hoch = p
      if (gemeldet.Kontext !== undefined) gemeldet.Kontext = Math.min(gemeldet.Kontext, p)
      for (const x of [P, ...KONTEXT_K.filter((s) => k - (startK ?? k) < s).map((s) => 'K' + s)]) vergiss(x)
      offen = offen.filter((x) => !x.startsWith('[limits] SCHWELLE Kontext'))
      neu = true
    }
  }
  if (faellig(u) && !ueber.has('P' + UEBERGABE_PROZENT)) {
    ueber.add('P' + UEBERGABE_PROZENT)
    neu = true
    offen.push(`[limits] SCHWELLE Kontext ${prozent(u.context)}% (>= ${UEBERGABE_PROZENT} %) - dem Nutzer die Werte zeigen. JETZT ${SICHERN}, dann ${UEBERGEBEN}.`)
  }
  const w = werte(u)
  for (const [name, stufen] of Object.entries(SCHWELLEN)) {
    const v = w[name]
    if (v === undefined) continue
    /* 28.12.2026 (Plugin 1.3.40): Nach einem Limit-Reset (Wert weit unter der ersten Stufe) gelten alle Stufen wieder als ungemeldet;
       vorher kam nach dem ersten Reset keine SCHWELLE mehr. Ebenso zaehlt der alte Hoechstwert nicht weiter (`bewegt`). */
    // Hoechststand: der gemeldete Wert ODER die hoechste gemerkte Stufe (nach einem Neustart ist `gemeldet` leer, `ueber` kommt aus dem Store)
    // Neues Fenster: die Ablaufzeit liegt mehr als eine Stunde spaeter als die gemerkte (auch wenn der Wert nur wenig faellt, 72 % -> 55 %)
    const ende = fenster(u, FENSTER_ART[name] ?? '')?.resetsAt, neuesFenster = Date.parse(ende ?? '') - Date.parse(bis[name] ?? '') > 3600_000
    if (ende && (neuesFenster || !bis[name])) {
      bis[name] = ende
      neu = true
    }
    const gefallen = neuesFenster || v < Math.max(gemeldet[name] ?? -100, ...stufen.filter((s) => ueber.has(name + s))) - 20
    for (const s of stufen) {
      if ((v >= s && !neuesFenster) || !(gefallen || v < stufen[0]! - 20) || !vergiss(name + s)) continue
      neu = true
      offen = offen.filter((x) => !x.startsWith(`[limits] SCHWELLE ${name} ${s}%`))
    }
    if (gefallen) gemeldet[name] = v
    for (const s of stufen) {
      if (v < s || ueber.has(name + s)) continue
      ueber.add(name + s)
      neu = true
      const was = (s >= 95 ? `SOFORT ${SICHERN}; keine neue Aufgabe - ein neuer Chat hilft nicht (gleiches Konto).` : s >= 85 ? `An sicherem Punkt ${SICHERN}; Aufgabe teilen oder bis zum Reset warten.` : 'Nur melden.')
      offen.push(`[limits] SCHWELLE ${name} ${s}% erreicht (jetzt ${v}%) - dem Nutzer die Werte zeigen. ${was}`)
    }
  }
  return neu
}
const bewegt = (u: SessionUsage) => Object.entries(werte(u)).some(([k, v]) => v !== undefined && v - (gemeldet[k] ?? -100) >= schritt(v))
const merke = (u: SessionUsage) => {
  const w = werte(u)
  gemeldet = Object.fromEntries(Object.entries(w).map(([k, v]) => [k, v ?? -100]))
}

export const register: Register = (on) => {
  on('session.measure', async ($, e, next) => {
    letzte = { startedAt: 0, context: e.context, rateLimits: e.rateLimits, cost: e.cost }
    await lade($)
    if (pruefe(letzte)) await sichere($)
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    const gemessen = letzte ?? (await $.session.usage().catch(() => undefined))
    if (!gemessen) {
      // Ohne Messwerte ist die Sitzung unbekannt: nach einem Neustart kommen [regeln]/[postfach] lieber einmal doppelt als in einem neuen Chat gar nicht.
      const erstHier = !gesehen, neuHier = erstHier || fremd
      gesehen = true
      if (neuHier) await bestimme($, e.text, erstHier)
      if (!neuHier || fremd) return next(e)
      return next({ ...e, context: [...(e.context ?? []), REGELN + '\n' + POSTFACH] })
    }
    await lade($)
    const u = await gueltig($, gemessen)
    const erst = !gesehen
    gesehen = true
    const warFremd = fremd
    if (erst || fremd) await bestimme($, e.text, erst)
    const einweisen = !fremd && (erst || warFremd)
    let neu = pruefe(u) || erst || warFremd !== fremd
    const riegel = offen.length > 0 || faellig(u) || fertig !== undefined
    const extra: string[] = []
    if (erst || riegel || bewegt(u)) {
      merke(u)
      extra.push(`[limits] ${zeile(u)}`, ...meldungen())
    }
    if (einweisen || (riegel && !fremd)) extra.push(REGELN)
    if (einweisen) extra.push(POSTFACH)
    if (offen.length > 0) {
      stelleZu()
      neu = true
    }
    if (neu) await sichere($)
    if (extra.length === 0) return next(e)
    return next({ ...e, context: [...(e.context ?? []), extra.join('\n')] })
  }).catch(($, e, next) => next(e))

  on('tool.call', async ($, e, next) => {
    const r = await next(e)
    /* 14.10.2026 (BUILD_LOG 174): Werkzeugaufrufe eines Hilfsagenten (agentId gesetzt) bekommen KEINE Zeile -
       sonst landet eine SCHWELLE im Kontext des Agenten, wird dort verbraucht und erreicht den Hauptchat nie
       (gemessen: SCHWELLE 7T 85 % kam am 14.10. nicht an, waehrend ein Sonnet-Agent lief). */
    if (e.agentId !== undefined) return r
    if (r.deny !== undefined) return r
    await lade($)
    const treffer = !fertig && !r.isError && typeof r.text === 'string' ? PUSH_MUSTER.exec(r.text) : null
    if (treffer) {
      fertig = `${treffer[1]} ${treffer[2]}`
      await sichere($)
    }
    if (!letzte) return treffer ? { ...r, context: [...(r.context ?? []), `[limits] ${ETAPPE_FERTIG}`] } as typeof r : r
    const u = await gueltig($, letzte)
    if (!bewegt(u) && offen.length === 0 && !treffer) return r
    merke(u)
    const extra = [`[limits] ${zeile(u)}`, ...meldungen()]
    if (offen.length > 0) {
      stelleZu()
      await sichere($)
    }
    return { ...r, context: [...(r.context ?? []), extra.join('\n')] } as typeof r
  }).catch(($, e, next) => next(e))
}
