// tools/plugin/limits_probe.mjs - Selbsttest des Hook-Moduls fisi/hooks/limits.ts (BUILD_LOG 218).
// Warum: limits.ts wurde am 17.10.2026 dreimal geaendert (1.3.10/1.3.11/1.3.13) und dreimal mit Wegwerf-Proben
// in _to_delete/ (gitignored) von Auge geprueft; der Fehler "SCHWELLE geht beim Neustart verloren" fiel erst im
// Betrieb auf. Laeuft ueber Waechter 4e15 in check.sh (doku + voll + CI), ~0,25 s.
// Grenze: $ ist nachgebaut (Store als Map, frische Modulkopie = Container-Neustart). Engine-Verhalten
// (Dateiname im Store, Ueberleben des Neustarts) ist in BUILD_LOG 214 von Hand gemessen, nicht hier.
// Aufruf: node tools/plugin/limits_probe.mjs   (rc 0 = alle Faelle ok, rc 1 = Liste der Abweichungen)
import { pathToFileURL, fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ziel = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), 'fisi', 'hooks', 'limits.ts')).href
const fehler = []
let faelle = 0
const pruefe = (name, bed, info) => {
  faelle++
  if (!bed) fehler.push(`${name}${info ? ' - ' + String(info).slice(0, 160) : ''}`)
}
const machStore = (kaputt = false) => {
  const m = new Map()
  const tu = (f) => async (...a) => {
    if (kaputt) throw new Error('store kaputt')
    return f(...a)
  }
  return {
    m,
    api: {
      get: tu(async (k) => m.get(k)),
      set: tu(async (k, v) => { m.set(k, JSON.parse(JSON.stringify(v))) }),
      delete: tu(async (k) => { m.delete(k) }),
      keys: tu(async () => [...m.keys()]),
    },
  }
}
const JETZT = 1792240000000
const dollar = (sa, store) => ({
  session: { usage: async () => ({ startedAt: sa, context: { window: 1e6 }, rateLimits: [] }) },
  store: store.api,
  clock: { now: async () => JETZT },
})
const mess = (t, p7) => ({
  context: { percent: Math.round(t / 10), tokens: t * 1000, window: 1e6 },
  rateLimits: [{ kind: 'seven_day', percentUsed: p7 }],
  changed: ['context'],
})
let n = 0
// frische Modulkopie = Container-Neustart (Modulvariablen leer, Store bleibt)
const lade = async () => {
  const m = await import(ziel + '?v=' + n++)
  const h = {}
  m.register((ev, f) => { h[ev] = f; return { catch() {} } })
  return h
}
const id = (e) => e
const prompt = async (h, $) => (await h['prompt.submit']($, { context: [] }, id)).context.join('\n')
const schritt = async (h, $, t, p) => { await h['session.measure']($, mess(t, p), id); return prompt(h, $) }
const erste = (z) => z.split('\n')[0]

// A: Schwellen ab Startwert; F: alte Eintraege werden geloescht
const S = machStore()
S.m.set('sitzung:1', { startK: 1, ueber: [] })
const SA = 1792228259798
let h = await lade()
let z = await schritt(h, dollar(SA, S), 138, 50)
pruefe('A Start', z.includes('(138k/400k, Start+0k)'), erste(z))
z = await schritt(h, dollar(SA, S), 290, 71)
pruefe('A Start+150k', z.includes('SCHWELLE Kontext Start+150k'), z)
pruefe('A 7T 70', z.includes('SCHWELLE 7T 70%'), z)
pruefe('F alter Eintrag geloescht', !S.m.has('sitzung:1'))
// B: Neustart mit demselben Store - Start bleibt, keine Wiederholung
h = await lade()
z = await schritt(h, dollar(SA, S), 294, 72)
pruefe('B Start nach Neustart', z.includes('Start+156k') && !z.includes('unsicher'), erste(z))
pruefe('B keine Wiederholung', !z.includes('SCHWELLE'), z)
z = await schritt(h, dollar(SA, S), 390, 86)
pruefe('B Start+250k', z.includes('SCHWELLE Kontext Start+250k'), z)
pruefe('B 7T 85', z.includes('SCHWELLE 7T 85%'), z)
// E: Schwelle faellt nach der letzten Zustellung, dann Neustart (Befund BUILD_LOG 216)
await h['session.measure'](dollar(SA, S), mess(400, 95), id)
pruefe('E offen im Store', (S.m.get('sitzung:' + SA)?.offen ?? []).some((x) => x.includes('7T 95%')))
h = await lade()
z = await prompt(h, dollar(SA, S))
pruefe('E nach Neustart zugestellt', z.includes('SCHWELLE 7T 95%'), z)
pruefe('E offen geleert', (S.m.get('sitzung:' + SA)?.offen ?? []).length === 0)
h = await lade()
z = await prompt(h, dollar(SA, S))
pruefe('E keine zweite Zustellung', !z.includes('SCHWELLE'), z)
// C: andere Sitzung - eigener Start, eigene Stufen
h = await lade()
z = await schritt(h, dollar(1792299999999, S), 140, 86)
pruefe('C eigener Start', z.includes('(140k/400k, Start+0k)'), erste(z))
pruefe('C eigene Stufen', z.includes('SCHWELLE 7T 70%') && z.includes('SCHWELLE 7T 85%'), z)
// D: Einbau mitten im Chat (> 200k ohne Eintrag)
h = await lade()
z = await schritt(h, dollar(1792300000001, S), 320, 50)
pruefe('D Start unsicher', z.includes('Start unsicher'), erste(z))
// G: Store wirft - der Hook arbeitet im Speicher weiter
const K = machStore(true)
h = await lade()
z = await schritt(h, dollar(SA, K), 138, 50)
pruefe('G Store kaputt: Zeile kommt', z.includes('· 7T ') && z.includes('Kontext '), z)
z = await schritt(h, dollar(SA, K), 290, 71)
pruefe('G Store kaputt: Schwelle kommt', z.includes('SCHWELLE Kontext Start+150k'), z)
// H: Werkzeugaufruf eines Hilfsagenten bekommt keine Zeile (BUILD_LOG 174)
h = await lade()
await h['session.measure'](dollar(SA, machStore()), mess(500, 99), id)
const r = await h['tool.call'](dollar(SA, machStore()), { agentId: 'a1' }, async () => ({}))
pruefe('H Hilfsagent ohne Zeile', r.context === undefined, JSON.stringify(r))

// I: [regeln]-Zeile (Plugin 1.3.22, Lehren 01.12.2026; seit 10.12. gedrosselt, Fall L) - erster Prompt genau einmal, Werkzeugaufrufe nie, auch ohne Messwerte
const { REGELN } = await import(ziel + '?v=' + n++)
const NL = String.fromCharCode(10)
const zaehle = (t) => t.split(REGELN).length - 1
pruefe('I Wortlaut', typeof REGELN === 'string' && REGELN.startsWith('[regeln] ') && REGELN.includes('(Empfohlen)') && REGELN.includes('Orchestrator'), REGELN)
pruefe('I kurz (<= 250 Zeichen, Kontextkosten je Prompt)', REGELN.length <= 250, REGELN.length)
h = await lade()
z = await schritt(h, dollar(SA, machStore()), 100, 50)
pruefe('I Prompt traegt Zeile genau einmal', zaehle(z) === 1, z)
pruefe('I limits bleibt erste Zeile', erste(z).startsWith('[limits] Kontext'), erste(z))
await h['session.measure'](dollar(SA, machStore()), mess(300, 90), id)
const t = await h['tool.call'](dollar(SA, machStore()), {}, async () => ({}))
pruefe('I Werkzeugaufruf ohne Zeile', (t.context ?? []).join(NL).includes('[limits]') && !(t.context ?? []).join(NL).includes('[regeln]'), JSON.stringify(t))
h = await lade()
const ohne = { ...dollar(SA, machStore()), session: { usage: async () => { throw new Error('keine Messung') } } }
z = (await h['prompt.submit'](ohne, { context: [] }, id)).context.join(NL)
pruefe('I ohne Messwerte: Zeile kommt trotzdem', zaehle(z) === 1, z)

// J: absolute Uebergabe-Schwelle 60 % (Plugin 1.3.37, 16.12.2026; vorher 50 %, davor 30 %) - auch bei unsicherem Start (Wiederaufnahme 267k)
const { UEBERGABE, UEBERGABE_PROZENT } = await import(ziel + '?v=' + n++)
pruefe('J Wortlaut', UEBERGABE_PROZENT === 60 && UEBERGABE.includes('ÜBERGABE FÄLLIG') && UEBERGABE.includes('nicht vorschlagen') && UEBERGABE.includes('uebergabe.md'), UEBERGABE)
const J = machStore()
const SJ = 1792300000777
h = await lade()
z = await schritt(h, dollar(SJ, J), 180, 50)
pruefe('J 45 %: kein Praefix', !z.includes('ÜBERGABE'), erste(z))
z = await schritt(h, dollar(SJ, J), 236, 50)
pruefe('J 59 %: kein Praefix', !z.includes('ÜBERGABE') && !z.includes('SCHWELLE'), z)
z = await schritt(h, dollar(SJ, J), 240, 50)
pruefe('J 60 %: Praefix in der limits-Zeile', erste(z).startsWith('[limits] ' + UEBERGABE), erste(z))
pruefe('J 60 %: SCHWELLE einmal', z.split('SCHWELLE Kontext 60%').length - 1 === 1, z)
z = await schritt(h, dollar(SJ, J), 245, 50)
pruefe('J 60 %: Praefix wiederholt, SCHWELLE nicht', erste(z).includes('ÜBERGABE FÄLLIG') && !z.includes('SCHWELLE'), z)
await h['session.measure'](dollar(SJ, J), mess(265, 50), id)
const tj = await h['tool.call'](dollar(SJ, J), {}, async () => ({}))
pruefe('J Werkzeugaufruf traegt Praefix', (tj.context ?? []).join(NL).includes('ÜBERGABE FÄLLIG'), JSON.stringify(tj))
pruefe('J [regeln] nennt die Schwelle', REGELN.includes('60 %'), REGELN)

// K: Fenster der App (1.3.28) - Engine meldet 1e6, App 400k; kleineres Engine-Fenster gilt
h = await lade()
z = await schritt(h, dollar(1792300000900, machStore()), 260, 50)
pruefe('K 260k = 65 % von 400k (Fenster wie get_usage)', z.includes('Kontext 65% (260k/400k') && z.includes('ÜBERGABE FÄLLIG'), erste(z))
h = await lade()
await h['session.measure'](dollar(1792300000901, machStore()), { context: { percent: 25, tokens: 50000, window: 200000 }, rateLimits: [], changed: ['context'] }, id)
z = await prompt(h, dollar(1792300000901, machStore()))
pruefe('K Fenster 200k bleibt 200k', z.includes('Kontext 25% (50k/200k') && !z.includes('ÜBERGABE'), erste(z))
pruefe('J kein „Chatwechsel vorschlagen" mehr', !z.includes('Chatwechsel'), z)

// K: Riegel „Etappe fertig" (Plugin 1.3.27, BUILD_LOG 375) - gitc-Push im Werkzeugergebnis -> Praefix in jeder Zeile, uebersteht Neustart
const { ETAPPE_FERTIG, PUSH_MUSTER } = await import(ziel + '?v=' + n++)
pruefe('K Wortlaut', ETAPPE_FERTIG.includes('ETAPPE FERTIG') && ETAPPE_FERTIG.includes('STARTEN') && ETAPPE_FERTIG.includes('nicht vorschlagen'), ETAPPE_FERTIG)
const PUSH = '[gitc] Zweig pr/2026-12-05-b0afe7b = HEAD b0afe7b gepusht (Beleg: git ls-remote origin refs/heads/pr/2026-12-05-b0afe7b)'
pruefe('K Muster trifft gitc-Zeile', PUSH_MUSTER.test(PUSH), PUSH)
pruefe('K Muster trifft Quelltext-Zitat nicht (10.12.)', !PUSH_MUSTER.test("const PUSH = '" + PUSH + "'"), '')
pruefe('K Muster trifft Doku-Satz nicht', !PUSH_MUSTER.test('Zweig pr/<JJJJ-MM-TT>-<sha7>, PR, Auto-Merge'), '')
const KS = machStore()
const SK = 1792300000888
h = await lade()
z = await schritt(h, dollar(SK, KS), 140, 50)
pruefe('K vor dem Push: kein Praefix', !z.includes('ETAPPE FERTIG'), erste(z))
await h['session.measure'](dollar(SK, KS), mess(141, 50), id)
let tk = await h['tool.call'](dollar(SK, KS), { tool: 'Bash' }, async () => ({ text: 'irgendwas ohne Push' }))
pruefe('K fremde Ausgabe: nichts', !(tk.context ?? []).join(NL).includes('ETAPPE FERTIG'), JSON.stringify(tk))
tk = await h['tool.call'](dollar(SK, KS), { tool: 'Bash' }, async () => ({ text: PUSH, isError: true }))
pruefe('K Fehlerergebnis: nichts', !(tk.context ?? []).join(NL).includes('ETAPPE FERTIG'), JSON.stringify(tk))
tk = await h['tool.call'](dollar(SK, KS), { tool: 'mcp__Training_Shell__run' }, async () => ({ text: 'x\n' + PUSH + '\ny' }))
pruefe('K Push-Ergebnis: Zeile sofort', (tk.context ?? []).join(NL).includes('ETAPPE FERTIG'), JSON.stringify(tk))
z = await prompt(h, dollar(SK, KS))
pruefe('K naechster Prompt: Praefix in der limits-Zeile', erste(z).startsWith('[limits] ' + ETAPPE_FERTIG), erste(z))
pruefe('K Store traegt fertig', typeof KS.m.get('sitzung:' + SK)?.fertig === 'string', JSON.stringify(KS.m.get('sitzung:' + SK)))
h = await lade()
z = await schritt(h, dollar(SK, KS), 150, 50)
pruefe('K nach Neustart: Praefix bleibt', erste(z).startsWith('[limits] ' + ETAPPE_FERTIG), erste(z))
h = await lade()
z = await schritt(h, dollar(SK + 1, machStore()), 140, 50)
pruefe('K andere Sitzung: kein Praefix', !z.includes('ETAPPE FERTIG'), erste(z))

// L: Drosselung bei prompt.submit (10.12.2026, docs/befunde/kontext_sparen_2026-12.md) - [regeln] nur erster Prompt/Riegel,
//    [limits] nur erster Prompt, Bewegung >= SCHRITT oder Riegel; „gesehen" uebersteht einen Neustart
const LS = machStore()
const SL = 1792300000999
h = await lade()
z = await schritt(h, dollar(SL, LS), 100, 50)
pruefe('L erster Prompt: limits + regeln', erste(z).startsWith('[limits] Kontext') && zaehle(z) === 1, z)
z = await schritt(h, dollar(SL, LS), 110, 52)
pruefe('L ruhiger Prompt: nichts', z === '', z)
z = await schritt(h, dollar(SL, LS), 130, 52)
pruefe('L Bewegung: nur limits, keine regeln', erste(z).startsWith('[limits] Kontext 33%') && zaehle(z) === 0, z)
z = await schritt(h, dollar(SL, LS), 132, 71)
pruefe('L SCHWELLE: limits + regeln', z.includes('SCHWELLE 7T 70%') && zaehle(z) === 1, z)
h = await lade()
z = await schritt(h, dollar(SL, LS), 133, 71)
pruefe('L nach Neustart kein erster Prompt: keine regeln', zaehle(z) === 0, z)
pruefe('L Store traegt gesehen', LS.m.get('sitzung:' + SL)?.gesehen === true, JSON.stringify(LS.m.get('sitzung:' + SL)))
h = await lade()
const ohne2 = { ...dollar(SL, LS), session: { usage: async () => { throw new Error('keine Messung') } } }
await h['prompt.submit'](ohne2, { context: [] }, id)
z = (await h['prompt.submit'](ohne2, { context: [] }, id)).context.join(NL)
pruefe('L ohne Messwerte: regeln nur einmal je Modul', zaehle(z) === 0, z)

// P: [postfach]-Zeile (Plugin 1.3.38, 21.12.2026) - erster Prompt jeder Sitzung genau einmal, auch ohne Messwerte;
//    nie bei Folge-Prompts, Riegeln, nach Neustart oder Werkzeugaufrufen
const { POSTFACH, FASSUNG } = await import(ziel + '?v=' + n++)
const zaehleP = (t) => t.split(POSTFACH).length - 1
pruefe('P Wortlaut', typeof POSTFACH === 'string' && POSTFACH.startsWith('[postfach] ') && POSTFACH.includes('issues/3/comments?per_page=1&page=$n')
  && POSTFACH.includes('"\\n"') && !/PR #?[12]/.test(POSTFACH) && POSTFACH.includes('postfach.sh'), POSTFACH)
pruefe('P kurz (<= 400 Zeichen, Kontextkosten einmal je Sitzung)', POSTFACH.length <= 400, POSTFACH.length)
const PS = machStore()
const SP = 1792300777000
h = await lade()
z = await schritt(h, dollar(SP, PS), 100, 50)
pruefe('P erster Prompt: genau einmal, limits bleibt erste Zeile', zaehleP(z) === 1 && erste(z).startsWith('[limits] Kontext'), z)
z = await schritt(h, dollar(SP, PS), 130, 52)
pruefe('P Folge-Prompt mit Bewegung: keine', zaehleP(z) === 0, z)
z = await schritt(h, dollar(SP, PS), 132, 71)
pruefe('P Riegel (SCHWELLE): keine', z.includes('SCHWELLE 7T 70%') && zaehleP(z) === 0, z)
await h['session.measure'](dollar(SP, PS), mess(300, 90), id)
const tp = await h['tool.call'](dollar(SP, PS), {}, async () => ({}))
pruefe('P Werkzeugaufruf: keine', !(tp.context ?? []).join(NL).includes('[postfach]'), JSON.stringify(tp))
h = await lade()
z = await schritt(h, dollar(SP, PS), 301, 90)
pruefe('P nach Neustart: keine', zaehleP(z) === 0, z)
h = await lade()
const ohneP = { ...dollar(SP + 1, machStore()), session: { usage: async () => { throw new Error('keine Messung') } } }
z = (await h['prompt.submit'](ohneP, { context: [] }, id)).context.join(NL)
pruefe('P ohne Messwerte: erster Prompt traegt sie', zaehleP(z) === 1, z)
z = ((await h['prompt.submit'](ohneP, { context: [] }, id)).context ?? []).join(NL)
pruefe('P ohne Messwerte: zweiter Prompt nicht', zaehleP(z) === 0, z)

// Q: Fassung = plugin.json; [regeln]/[postfach]/Riegel nur in Projekt-Sitzungen (Plugin 1.3.39)
const { readFileSync } = await import('node:fs')
const PJ = JSON.parse(readFileSync(new URL('./fisi/.claude-plugin/plugin.json', import.meta.url), 'utf8'))
pruefe('Q FASSUNG = plugin.json', FASSUNG === PJ.version, FASSUNG + ' / ' + PJ.version)
const mitOrt = (sa, store, ort) => { const d = dollar(sa, store); return { ...d, session: { ...d.session, cwd: async () => ort } } }
const sagt = async (g, $, text, t, p) => { await g['session.measure']($, mess(t, p), id); return ((await g['prompt.submit']($, { context: [], text }, id)).context ?? []).join(NL) }
const FREMD = 'C:\\Users\\x\\scratch-workspaces\\1', HEIM = 'C:\\Users\\x\\Claude\\Projects\\Training'
const QS = machStore(), SQ = 1792400777000
h = await lade()
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'Steam-Anmeldung funktioniert nicht', 70, 50)
pruefe('Q fremd: limits ja, regeln/postfach nein', z.startsWith('[limits] Kontext') && zaehle(z) === 0 && zaehleP(z) === 0, z)
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'und jetzt?', 300, 71)
pruefe('Q fremd: kein Uebergabe-Riegel, Kontowert meldet', !z.includes('BERGABE') && !z.includes('Start+150k erreicht') && zaehle(z) === 0 && z.includes('SCHWELLE 7T 70%'), z)
h = await lade()
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'noch eine Frage', 301, 71)
pruefe('Q fremd bleibt fremd nach Neustart', zaehle(z) === 0 && zaehleP(z) === 0 && !z.includes('BERGABE'), z)
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'weiter, die Leitung ist langsam', 301, 71)
pruefe('Q fremd: mehrdeutige Woerter schalten spaeter nicht um', zaehle(z) === 0 && zaehleP(z) === 0 && !z.includes('BERGABE'), z)
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'mach mit der lern-app los', 302, 71)
pruefe('Q spaeter genannt: regeln, postfach und Riegel kommen', zaehle(z) === 1 && zaehleP(z) === 1 && z.includes('BERGABE F'), z)
z = await sagt(h, mitOrt(SQ, QS, FREMD), 'und jetzt?', 303, 71)
pruefe('Q danach postfach nicht noch einmal', zaehleP(z) === 0 && z.includes('BERGABE F'), z)
let q = 0
for (const [text, ort, soll] of [['moin weiter mit postfach in fisi', FREMD, 1], ['Weiter', FREMD, 1], ['Übergabe', FREMD, 1], ['erkläre das', HEIM, 1],
  ['erkläre das', HEIM + '\\.claude\\worktrees\\a', 1], ['erkläre das', '/root/ap1-lernprogramm', 1], ['Reddit durchsuchen', FREMD, 0], ['Weiterbildung suchen', FREMD, 0], ['moin weiter', FREMD, 1], ['wie geht es weiter mit Steam', FREMD, 0], ['erkläre das', '', 1]]) {
  h = await lade()
  z = await sagt(h, mitOrt(SQ + 1 + q++, machStore(), ort), text, 70, 50)
  pruefe(`Q Erkennung „${text}" in ${ort}`, zaehle(z) === soll && zaehleP(z) === soll, z)
}
h = await lade()
z = await sagt(h, { ...ohneP, session: { ...ohneP.session, cwd: async () => { throw new Error('weg') } } }, 'erkläre das', 70, 50)
pruefe('Q Ordner nicht lesbar: gilt als Projekt', zaehleP(z) === 1, z)

h = await lade()
z = await sagt(h, { ...ohneP, session: { ...ohneP.session, cwd: () => { throw new Error('sofort') } } }, 'erkläre das', 70, 50)
pruefe('Q cwd wirft synchron: gilt als Projekt', zaehleP(z) === 1, z)
h = await lade()
z = await sagt(h, mitOrt(SQ + 90, machStore(), FREMD), 'Reddit durchsuchen', 300, 50)
pruefe('Q fremd, erste Messung schon ueber 60 %: keine Kontext-SCHWELLE', !z.includes('SCHWELLE Kontext') && !z.includes('BERGABE'), z)
const NS = machStore()
NS.m.set('sitzung:' + (SQ + 91), { startK: 70, ueber: [], gesehen: true, fremd: true })
h = await lade()
await h['prompt.submit']({ ...mitOrt(SQ + 91, NS, FREMD), session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text: 'lern-app bitte' }, id)
z = await sagt(h, mitOrt(SQ + 91, NS, FREMD), 'und jetzt?', 300, 50)
pruefe('Q Entscheid ohne Messwerte haelt gegen den Store', z.includes('BERGABE F'), z)

if (fehler.length) {
  console.log(`[limits_probe] ${fehler.length} von ${faelle} Faellen falsch:`)
  for (const f of fehler) console.log('  - ' + f)
  process.exit(1)
}
console.log(`[limits_probe] ${faelle} Faelle ok`)
