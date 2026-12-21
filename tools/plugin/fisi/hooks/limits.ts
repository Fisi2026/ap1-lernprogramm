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
type Sitzung = { startK: number; ueber: string[]; unsicher?: boolean; offen?: string[]; fertig?: string; gesehen?: boolean; fremd?: boolean }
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
export const ETAPPE_FERTIG = '⛔ ETAPPE FERTIG (Push in dieser Sitzung): keine neue Etappe hier - nach Merge + gitc.sh nachziehen neue Leit-Sitzung STARTEN (start_session, Brief mit laufenden Unterchats + IDs), dann diese archivieren; nicht vorschlagen, nicht fragen.'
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
/* Bestimmt `fremd`; in fremden Sitzungen fallen schon vorgemerkte Kontext-Zeilen weg (session.measure laeuft vor dem ersten Prompt). */
const bestimme = async ($: unknown, text: unknown, erst: boolean) => {
  fremd = !(await istProjekt($, text, erst))
  entschieden = true
  if (!fremd) return
  offen = offen.filter((x) => !x.startsWith('[limits] SCHWELLE Kontext'))
  for (const x of [...ueber]) if (/^[KP]\d/.test(x)) ueber.delete(x)
}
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
   damit sie je Runde EINMAL kostet (~60 Tokens). Kurz halten - Wortlaut der Regeln: Skill fisi-lernapp. */
export const REGELN = '[regeln] Etappe zuerst zerlegen (Worktree-Sitzung, nur Orchestrator) oder 1 Satz warum nicht · Rückfrage nur nach Messung, (Empfohlen) mit Beleg zuerst · Etappe fertig/60 %: Leit-Sitzung STARTEN, nie vorschlagen · Zweig übernommen: sofort archivieren'
/* 21.12.2026 (Plugin 1.3.38): Postfach-Zeile beim ersten Prompt jeder Sitzung. Gemessen 21.12.: der SessionStart-Haken
   `tools/postfach.sh start` steht in .claude/settings.json des Repos - er lief nicht, als die Leitung ohne Projektordner startete,
   und auf einem nicht nachgezogenen Klon laeuft die alte postfach.sh (vor 2e308cb nur PR #1/#2). Dieser Hook laeuft dagegen in
   JEDER Sitzung beider Konten. Kein Netzzugriff hier: die Zeile nennt nur den Befehl. Seite = Zahl der Kommentare bei per_page=1,
   weil die API vom aeltesten an liefert (per_page=100 allein zeigte bei PR #2 mit 106 Kommentaren die Eintraege 98-100). */
/* 21.12.2026 (Plugin 1.3.39): EIN Kanal - PR #1/#2 sind geschlossen (Nutzer: „1 und 2 sollten raus"). FASSUNG nennt die geladene
   Plugin-Version, damit der Chat sie gegen SOLL haelt, statt dem Vermerk installiert.txt zu glauben (Probe: = plugin.json). */
export const FASSUNG = '1.3.39'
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
const SICHERN = 'sichern (BUILD_LOG-Eintrag mit „Damit offen: …", Entscheide in entscheide/, voller check.sh, nur bei Gruen Commit + Push, dann dem Nutzer Stand und naechsten Griff melden)'

let letzte: SessionUsage | undefined
let gemeldet: Record<string, number> = {}
const ueber = new Set<string>()
let offen: string[] = []

const fenster = (u: SessionUsage, k: string): SessionRateLimit | undefined => u.rateLimits.find((r) => r.kind === k)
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
const lade = ($: Hof) =>
  (geladen ??= (async () => {
    const u = await $.session.usage()
    schluessel = PREFIX + u.startedAt
    const r = (await $.store.get(schluessel)) as Sitzung | undefined
    if (r && typeof r.startK === 'number') {
      startK ??= r.startK
      unsicher = r.unsicher === true
      for (const x of r.ueber ?? []) ueber.add(x)
      for (const x of r.offen ?? []) if (!offen.includes(x)) offen.push(x)
      fertig ??= r.fertig
      gesehen ||= r.gesehen === true
      if (!entschieden) fremd = r.fremd === true
    }
    const jetzt = await $.clock.now()
    for (const key of await $.store.keys()) {
      if (key.startsWith(PREFIX) && Number(key.slice(PREFIX.length)) + ALT_MS < jetzt) await $.store.delete(key)
    }
  })().catch(() => undefined))
const sichere = async ($: Hof) => {
  if (!schluessel || startK === undefined) return
  const s: Sitzung = { startK, ueber: [...ueber], unsicher, offen, ...(fertig ? { fertig } : {}), ...(gesehen ? { gesehen } : {}), ...(fremd ? { fremd } : {}) }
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
  if (faellig(u) && !ueber.has('P' + UEBERGABE_PROZENT)) {
    ueber.add('P' + UEBERGABE_PROZENT)
    neu = true
    offen.push(`[limits] SCHWELLE Kontext ${prozent(u.context)}% (>= ${UEBERGABE_PROZENT} %) - dem Nutzer die Werte zeigen. JETZT ${SICHERN}, dann ${UEBERGEBEN}.`)
  }
  const w = werte(u)
  for (const [name, stufen] of Object.entries(SCHWELLEN)) {
    const v = w[name]
    if (v === undefined) continue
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
    const u = letzte ?? (await $.session.usage().catch(() => undefined))
    if (!u) {
      const erstHier = !gesehen, neuHier = erstHier || fremd
      gesehen = true
      if (neuHier) await bestimme($, e.text, erstHier)
      if (!neuHier || fremd) return next(e)
      return next({ ...e, context: [...(e.context ?? []), REGELN + '\n' + POSTFACH] })
    }
    await lade($)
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
      extra.push(`[limits] ${zeile(u)}`, ...offen)
    }
    if (einweisen || (riegel && !fremd)) extra.push(REGELN)
    if (einweisen) extra.push(POSTFACH)
    if (offen.length > 0) {
      offen = []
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
    if (!bewegt(letzte) && offen.length === 0 && !treffer) return r
    merke(letzte)
    const extra = [`[limits] ${zeile(letzte)}`, ...offen]
    if (offen.length > 0) {
      offen = []
      await sichere($)
    }
    return { ...r, context: [...(r.context ?? []), extra.join('\n')] } as typeof r
  }).catch(($, e, next) => next(e))
}
