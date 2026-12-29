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

// R: Limit-Reset (Plugin 1.3.40) - nach dem Absturz des Werts melden die Stufen wieder, auch ueber einen Neustart; kleines Wackeln nicht
const RS = machStore(), SR = 1792300666000
h = await lade()
z = await schritt(h, dollar(SR, RS), 100, 72)
pruefe('R erste Meldung', z.includes('SCHWELLE 7T 70%'), z)
z = await schritt(h, dollar(SR, RS), 101, 66)
z = await schritt(h, dollar(SR, RS), 101, 72)
pruefe('R Wackeln unter der Stufe: keine zweite Meldung', !z.includes('SCHWELLE'), z)
z = await schritt(h, dollar(SR, RS), 102, 3)
pruefe('R Reset selbst: keine SCHWELLE', !z.includes('SCHWELLE'), z)
z = await schritt(h, dollar(SR, RS), 102, 9)
pruefe('R nach dem Reset meldet Bewegung wieder', z.startsWith('[limits] Kontext') && z.includes('7T 9%'), z)
h = await lade()
z = await schritt(h, dollar(SR, RS), 103, 86)
pruefe('R nach dem Reset melden die Stufen wieder', z.includes('SCHWELLE 7T 70%') && z.includes('SCHWELLE 7T 85%'), z)
pruefe('R Unterchat bekommt keinen BUILD_LOG-Auftrag', z.includes('Unterchat: nur Notiz'), z)
const RW = machStore()
const messB = (v, ende) => ({ context: { percent: 10, tokens: 100000, window: 1e6 }, rateLimits: [{ kind: 'five_hour', percentUsed: v, resetsAt: ende }, { kind: 'seven_day', percentUsed: 50, resetsAt: '2027-01-03T06:00:00Z' }], changed: ['context'] })
const mitEnde = async (v, ende) => { await h['session.measure'](dollar(SR + 2, RW), messB(v, ende), id); return prompt(h, dollar(SR + 2, RW)) }
h = await lade()
await mitEnde(86, '2026-12-28T13:00:00Z')
await mitEnde(80, '2026-12-28T13:00:20Z')
z = await mitEnde(86, '2026-12-28T13:00:00Z')
pruefe('R Ablaufzeit: gleiches Fenster (Sekunden Abweichung), 86-80-86 bleibt still', !z.includes('SCHWELLE'), z)
z = await mitEnde(78, '2026-12-28T18:00:00Z')
pruefe('R Ablaufzeit: neues Fenster mit 78 % meldet nur Stufe 70', z.includes('SCHWELLE 5h 70%') && !z.includes('SCHWELLE 5h 85%'), z)
z = await mitEnde(86, '2026-12-28T18:00:00Z')
pruefe('R Ablaufzeit: im neuen Fenster meldet Stufe 85 wieder', z.includes('SCHWELLE 5h 85%'), z)
h = await lade()
z = await mitEnde(78, '2026-12-28T23:00:00Z')
pruefe('R Ablaufzeit: neues Fenster nach Neustart erkannt', z.includes('SCHWELLE 5h 70%'), z)
z = await mitEnde(79, '2026-12-28T23:00:00Z')
pruefe('R Ablaufzeit: danach still', !z.includes('SCHWELLE'), z)
const mess5 = (v) => ({ context: { percent: 10, tokens: 100000, window: 1e6 }, rateLimits: [{ kind: 'five_hour', percentUsed: v }, { kind: 'seven_day', percentUsed: 50 }], changed: ['context'] })
const RF = machStore()
h = await lade()
const fuenf = async (v) => { await h['session.measure'](dollar(SR + 1, RF), mess5(v), id); return prompt(h, dollar(SR + 1, RF)) }
z = await fuenf(96)
pruefe('R 5h: 96 % meldet', z.includes('SCHWELLE 5h 95%'), z)
z = await fuenf(55)
pruefe('R 5h: Reset auf 55 % meldet keine Stufe', !z.includes('SCHWELLE'), z)
z = await fuenf(96)
pruefe('R 5h: nach Reset auf 55 % melden die Stufen wieder', z.includes('SCHWELLE 5h 95%'), z)
h = await lade()
z = await fuenf(55)
pruefe('R 5h: Neustart nach 96 %, dann 55 % meldet keine Stufe', !z.includes('SCHWELLE'), z)
z = await fuenf(96)
pruefe('R 5h: Neustart dazwischen - die Stufen melden wieder', z.includes('SCHWELLE 5h 95%'), z)
await fuenf(3)
await fuenf(60)
await h['session.measure'](dollar(SR + 1, RF), mess5(96), id)
z = await fuenf(55)
pruefe('R 5h: 96 % nur gemessen, dann 55 % - veraltete SCHWELLE verfaellt', !z.includes('SCHWELLE'), z)
await fuenf(3)
await h['session.measure'](dollar(SR + 1, RF), mess5(97), id)
z = await fuenf(3)
pruefe('R 5h: vor dem Reset gemerkte SCHWELLE verfaellt', !z.includes('SCHWELLE'), z)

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
h = await lade()
z = await sagt(h, mitOrt(SQ + 92, machStore(), FREMD), 'Reddit durchsuchen', 70, 86)
pruefe('Q fremd: SCHWELLE 7T 85 % ohne Projektauftrag', z.includes('SCHWELLE 7T 85%') && !z.includes('BUILD_LOG') && !z.includes('check.sh'), z)
h = await lade()
z = await sagt(h, mitOrt(SQ + 93, machStore(), HEIM), 'erkläre das', 70, 86)
pruefe('Q Projekt: SCHWELLE 7T 85 % mit Sicherungsauftrag', z.includes('SCHWELLE 7T 85%') && z.includes('sicherem Punkt'), z)
const NS = machStore()
NS.m.set('sitzung:' + (SQ + 91), { startK: 70, ueber: [], gesehen: true, fremd: true })
h = await lade()
await h['prompt.submit']({ ...mitOrt(SQ + 91, NS, FREMD), session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text: 'lern-app bitte' }, id)
z = await sagt(h, mitOrt(SQ + 91, NS, FREMD), 'und jetzt?', 300, 50)
pruefe('Q Entscheid ohne Messwerte haelt gegen den Store', z.includes('BERGABE F'), z)

// W: fremder Chat wird Projekt-Chat - die Kontowarnung kommt mit Sicherungsauftrag noch einmal (Plugin 1.3.40)
const WS = machStore()
h = await lade()
z = await sagt(h, mitOrt(SQ + 94, WS, FREMD), 'Reddit durchsuchen', 70, 86)
pruefe('W fremd: gekuerzt', z.includes('SCHWELLE 7T 85%') && !z.includes('sicherem Punkt'), z)
z = await sagt(h, mitOrt(SQ + 94, WS, FREMD), 'jetzt die lern-app', 71, 86)
pruefe('W Wechsel: mit Sicherungsauftrag', z.includes('SCHWELLE 7T 85%') && z.includes('sicherem Punkt'), z)
z = await sagt(h, mitOrt(SQ + 94, WS, FREMD), 'und jetzt?', 72, 86)
pruefe('W danach nicht noch einmal', !z.includes('SCHWELLE'), z)
const WN = machStore()
WN.m.set('sitzung:' + (SQ + 95), { startK: 70, ueber: ['7T70', '7T85'], gesehen: true, fremd: true })
h = await lade()
await h['prompt.submit']({ ...mitOrt(SQ + 95, WN, FREMD), session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text: 'lern-app bitte' }, id)
z = await sagt(h, mitOrt(SQ + 95, WN, FREMD), 'und jetzt?', 71, 86)
pruefe('W Wechsel ohne Messwerte: mit Sicherungsauftrag', z.includes('SCHWELLE 7T 85%') && z.includes('sicherem Punkt'), z)

// V: Kompaktierung - danach melden Werkzeugaufrufe und die Uebergabe-Schwelle wieder, auch ueber einen Neustart; Wackeln nicht
const VS = machStore(), V$ = mitOrt(SQ + 96, VS, HEIM)
const werkzeug = async (t) => { await h['session.measure'](V$, mess(t, 50), id); return ((await h['tool.call'](V$, {}, async () => ({ text: '' }))).context ?? []).join(NL) }
h = await lade()
await sagt(h, V$, 'erkläre das', 80, 50)
z = await werkzeug(360)
pruefe('V vor der Kompaktierung', z.includes('BERGABE F') && z.includes('SCHWELLE Kontext 90%'), z)
z = await werkzeug(300)
pruefe('V kleiner Rueckgang: keine neue SCHWELLE', !z.includes('SCHWELLE'), z)
z = await werkzeug(80)
pruefe('V Kompaktierung selbst: kein Riegel', !z.includes('BERGABE') && !z.includes('SCHWELLE'), z)
z = await werkzeug(260)
pruefe('V danach meldet der Werkzeugaufruf wieder', z.includes('BERGABE F') && z.includes('SCHWELLE Kontext 65%'), z)
h = await lade()
z = await werkzeug(80)
z = await werkzeug(260)
pruefe('V auch nach einem Neustart', z.includes('SCHWELLE Kontext 65%'), z)

// V2: noch nicht zugestellte Start+-Zeile faellt mit der Kompaktierung weg; die Stufe meldet spaeter wieder (auch nach Neustart)
for (const [i, hoch] of [[0, 331], [1, 231]]) {
  const V2 = mitOrt(SQ + 97 + i, machStore(), HEIM)
  h = await lade()
  await sagt(h, V2, 'erkläre das', 80, 50)
  await h['session.measure'](V2, mess(hoch, 50), id)
  z = await sagt(h, V2, 'weiter', 80, 50)
  pruefe(`V2 nach ${hoch}k: kein alter Uebergabe-Auftrag`, !z.includes('SCHWELLE') && !z.includes('BERGABE'), z)
  z = await sagt(h, V2, 'weiter', 232, 50)
  pruefe(`V2 nach ${hoch}k: Start+150k meldet wieder`, z.includes('Start+150k erreicht'), z)
  h = await lade()
  await sagt(h, V2, 'weiter', 80, 50)
  z = await sagt(h, V2, 'weiter', 232, 50)
  pruefe(`V2 nach ${hoch}k: auch nach einem Neustart`, z.includes('Start+150k erreicht'), z)
}

// X: Messwert aus einem abgelaufenen Limit-Fenster - kein Sicherungsauftrag; mit laufendem Fenster schon
for (const [name, ende, soll] of [['abgelaufen', JETZT - 60_000, false], ['laufend', JETZT + 3600_000, true]]) {
  const X = mitOrt(SQ + 100 + (soll ? 1 : 0), machStore(), HEIM)
  h = await lade()
  await sagt(h, X, 'erkläre das', 80, 50)
  await h['session.measure'](X, { context: { percent: 10, tokens: 100000, window: 1e6 }, rateLimits: [{ kind: 'five_hour', percentUsed: 96, resetsAt: new Date(ende).toISOString() }], changed: [] }, id)
  z = (await h['prompt.submit'](X, { context: [], text: 'weiter' }, id)).context.join(NL)
  pruefe(`X Fenster ${name}`, z.includes('SCHWELLE 5h 95%') === soll && z.includes('5h 96%') === soll, z)
}

// Y: Neustart, waehrend eine Kontowarnung vorgemerkt ist und das Fenster in der Messung fehlt - nach dem Ablauf keine alte Warnung
const WARNUNG = '[limits] SCHWELLE 5h 85% erreicht (jetzt 86%) - dem Nutzer die Werte zeigen. An sicherem Punkt sichern.'
for (const [i, name, ende, soll] of [[0, 'abgelaufen', JETZT - 60_000, false], [1, 'laufend', JETZT + 3600_000, true]]) {
  for (const weg of ['Prompt', 'Werkzeug']) {
    const YS = machStore(), sa = SQ + 110 + i
    YS.m.set('sitzung:' + sa, { startK: 70, ueber: ['5h70', '5h85'], offen: [WARNUNG], gesehen: true, bis: { '5h': new Date(ende).toISOString() } })
    h = await lade()
    if (weg === 'Prompt') z = await sagt(h, mitOrt(sa, YS, HEIM), 'erkläre das', 80, 50)
    else {
      await h['session.measure'](mitOrt(sa, YS, HEIM), mess(80, 50), id)
      z = ((await h['tool.call'](mitOrt(sa, YS, HEIM), {}, async () => ({ text: '' }))).context ?? []).join(NL)
    }
    pruefe(`Y ${weg}, Fenster ${name}`, z.includes('SCHWELLE 5h 85%') === soll, z)
  }
}
// Y2: ohne Neustart - die Warnung ist vorgemerkt, das Fenster laeuft ab und fehlt in der naechsten Messung
let uhr = JETZT
const Y2 = { ...mitOrt(SQ + 112, machStore(), HEIM), clock: { now: async () => uhr } }
h = await lade()
await sagt(h, Y2, 'erkläre das', 80, 50)
await h['session.measure'](Y2, { ...mess(80, 50), rateLimits: [{ kind: 'five_hour', percentUsed: 86, resetsAt: new Date(JETZT + 60_000).toISOString() }] }, id)
uhr = JETZT + 120_000
z = await sagt(h, Y2, 'weiter', 80, 50)
pruefe('Y2 Fenster abgelaufen und nicht mehr gemessen', !z.includes('SCHWELLE 5h'), z)

// Y3: ein Werkzeug laeuft ueber den Reset hinweg - danach weder alter Wert noch alte Warnung; das neue Fenster meldet wieder
const fuenfBis = (v, ende) => ({ ...mess(80, 50), rateLimits: [{ kind: 'five_hour', percentUsed: v, resetsAt: new Date(ende).toISOString() }, { kind: 'seven_day', percentUsed: 50 }] })
for (const [i, name, dauer] of [[0, 'ueber den Reset', 120_000], [1, 'vor dem Reset', 1000]]) {
  uhr = JETZT
  const Y3 = { ...mitOrt(SQ + 116 + i, machStore(), HEIM), clock: { now: async () => uhr } }
  const ruf = async (d) => ((await h['tool.call'](Y3, {}, async () => { uhr += d; return { text: '' } })).context ?? []).join(NL)
  h = await lade()
  await sagt(h, Y3, 'erkläre das', 80, 50)
  await h['session.measure'](Y3, fuenfBis(96, JETZT + 60_000), id)
  z = await ruf(dauer)
  pruefe(`Y3 Werkzeug ${name}`, z.includes('SCHWELLE 5h 95%') === (i === 1) && z.includes('5h 96%') === (i === 1), z)
  uhr = JETZT + 180_000
  await h['session.measure'](Y3, fuenfBis(3, JETZT + 5 * 3600_000), id)
  z = await ruf(0)
  pruefe(`Y3 neues Fenster nach Werkzeug ${name}`, !z.includes('5h 96%') && !z.includes('SCHWELLE'), z)
  await h['session.measure'](Y3, fuenfBis(96, JETZT + 5 * 3600_000), id)
  z = await ruf(0)
  pruefe(`Y3 neues Fenster meldet wieder (${name})`, z.includes('SCHWELLE 5h 95%'), z)
}

// L: Neustart, `usage()` scheitert bei Prompt und Messung - der gespeicherte Zustand kommt beim naechsten Ereignis doch noch
{
  const LSP = machStore(), sa = SQ + 118, gut = mitOrt(sa, LSP, HEIM), schlecht = { ...gut, session: { cwd: async () => HEIM, usage: async () => { throw new Error('keine') } } }
  LSP.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70'], gesehen: true, fertig: 'pr/x abc' })
  h = await lade()
  await h['prompt.submit'](schlecht, { context: [], text: 'weiter' }, id)
  await h['session.measure'](schlecht, mess(100, 50), id)
  z = ((await h['tool.call'](gut, {}, async () => ({ text: '' }))).context ?? []).join(NL)
  pruefe('L Werkzeug nach gescheiterter Messung: Zustand geladen', z.includes('ETAPPE FERTIG') && z.includes('Start+30k'), z)
  await sagt(h, gut, 'weiter', 232, 50)
  pruefe('L danach wieder gespeichert', LSP.m.get('sitzung:' + sa).ueber.includes('K150') && LSP.m.get('sitzung:' + sa).startK === 70)
}

// LD: Neustart, `usage()` scheitert, waehrend `session.measure` Werte liefert - schon gemeldete Stufen kommen nicht doppelt, neue und die im neuen Fenster schon
for (const [i, name, spaeter, k, soll7, sollK] of [[0, 'alles schon gemeldet', 0, 232, false, false], [1, 'neues Limit-Fenster', 5 * 24 * 3600_000, 232, true, false], [2, 'neue Kontextstufe', 0, 330, false, true]]) {
  const DS = machStore(), sa = SQ + 130 + i, gut = mitOrt(sa, DS, HEIM), alt = JETZT + 3600_000
  DS.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70', '7T85', 'K150', ...(k > 300 ? [] : ['P60'])], gesehen: true, bis: { '7T': new Date(alt).toISOString() } })
  h = await lade()
  await h['session.measure']({ ...gut, session: { cwd: async () => HEIM, usage: async () => { throw new Error('keine') } } },
    { context: { percent: 20, tokens: k * 1000, window: 1e6 }, rateLimits: [{ kind: 'seven_day', percentUsed: 86, resetsAt: new Date(alt + spaeter).toISOString() }], changed: [] }, id)
  z = ((await h['tool.call'](gut, {}, async () => ({ text: '' }))).context ?? []).join(NL)
  pruefe(`LD ${name}`, z.includes('SCHWELLE 7T 85%') === soll7 && z.includes('SCHWELLE Kontext') === sollK && !z.includes('Start+150k erreicht'), z)
}

// LE: wie LD, im alten Fenster war schon 95 % gemeldet (und einmal noch vorgemerkt) - im neuen Fenster kommt 95 % wieder, im selben Fenster nicht
for (const [i, name, spaeter, vorgemerkt] of [[0, 'neues Fenster', 5 * 24 * 3600_000, false], [1, 'neues Fenster, alte Zeile vorgemerkt', 5 * 24 * 3600_000, true], [2, 'selbes Fenster', 0, false]]) {
  const ES = machStore(), sa = SQ + 140 + i, gut = mitOrt(sa, ES, HEIM), alt = JETZT + 3600_000, resetsAt = new Date(alt + spaeter).toISOString()
  const miss = (p) => ({ context: { percent: 8, tokens: 80_000, window: 1e6 }, rateLimits: [{ kind: 'seven_day', percentUsed: p, resetsAt }], changed: [] })
  ES.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70', '7T85', '7T95'], offen: vorgemerkt ? ['[limits] SCHWELLE 7T 95% erreicht (jetzt 97%) - alt'] : [], gesehen: true, bis: { '7T': new Date(alt).toISOString() } })
  h = await lade()
  await h['session.measure']({ ...gut, session: { cwd: async () => HEIM, usage: async () => { throw new Error('keine') } } }, miss(86), id)
  z = ((await h['tool.call'](gut, {}, async () => ({ text: '' }))).context ?? []).join(NL)
  pruefe(`LE ${name}: 86 %`, z.includes('SCHWELLE 7T 85%') === (spaeter > 0) && !z.includes('SCHWELLE 7T 95%'), z)
  await h['session.measure'](gut, miss(96), id)
  z = ((await h['tool.call'](gut, {}, async () => ({ text: '' }))).context ?? []).join(NL)
  pruefe(`LE ${name}: 96 %`, z.includes('SCHWELLE 7T 95%') === (spaeter > 0), z)
}

// LF: fremder Chat ueber 60 %, Neustart mitten im Zug, `usage()` scheitert bei der ersten Messung - auch danach keine Kontext-Zeile
{
  const FS = machStore(), sa = SQ + 150, gut = mitOrt(sa, FS, '/tmp/anderes'), m = { context: { percent: 25, tokens: 250_000, window: 1e6 }, rateLimits: [], changed: [] }
  FS.m.set('sitzung:' + sa, { startK: 70, ueber: [], gesehen: true, fremd: true })
  h = await lade()
  await h['session.measure']({ ...gut, session: { cwd: async () => '/tmp/anderes', usage: async () => { throw new Error('keine') } } }, m, id)
  z = ((await h['tool.call'](gut, {}, async () => ({ text: '' }))).context ?? []).join(NL)
  pruefe('LF fremder Chat: keine Kontext-Zeile', !z.includes('SCHWELLE Kontext') && !z.includes('FÄLLIG'), z)
}

// AL: Chat aelter als sieben Tage - das Aufraeumen loescht fremde alte Eintraege, nicht den eigenen (zwei Neustarts ohne neue Stufe)
{
  const AS = machStore(), sa = JETZT - 8 * 24 * 3600_000, alt = mitOrt(sa, AS, HEIM)
  AS.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70'], gesehen: true, fertig: 'pr/x abc', bis: {} })
  AS.m.set('sitzung:' + (sa - 1000), { startK: 60, ueber: [] })
  h = await lade()
  await sagt(h, alt, 'weiter', 80, 50)
  pruefe('AL eigener Eintrag bleibt, fremder alter faellt weg', AS.m.has('sitzung:' + sa) && !AS.m.has('sitzung:' + (sa - 1000)))
  h = await lade()
  z = await sagt(h, alt, 'weiter', 80, 50)
  pruefe('AL nach zweitem Neustart kein neuer Chat', z.includes('ETAPPE FERTIG') && z.includes('Start+10k') && !z.includes('[postfach]'), z)
}

// LO: Neustart mit vorgemerkter Zeile, `usage()` scheitert mehrfach, waehrend `session.measure` Werte liefert - eine dabei schon zugestellte Zeile kommt nach dem Laden
// nicht noch einmal (auch nicht nach einem weiteren Neustart), eine noch nicht zugestellte genau einmal
for (const [i, name, vorgemerkt, p7, k, stufe, zugestellt] of [[0, 'Konto zugestellt', '7T 70% erreicht (jetzt 71%)', 72, 90, 'SCHWELLE 7T 70%', true], [1, 'Konto noch offen', '7T 70% erreicht (jetzt 71%)', 72, 90, 'SCHWELLE 7T 70%', false],
  [2, 'Kontext zugestellt', 'Kontext 61% (>= 60 %)', 50, 250, 'SCHWELLE Kontext 6', true], [3, 'neue Stufe zugestellt', '', 86, 90, 'SCHWELLE 7T 85%', true]]) {
  const OS = machStore(), sa = SQ + 160 + i, gut = mitOrt(sa, OS, HEIM), schlecht = { ...gut, session: { cwd: async () => HEIM, usage: async () => { throw new Error('keine') } } }
  OS.m.set('sitzung:' + sa, { startK: 70, ueber: [i === 2 ? 'P60' : '7T70', ...(i === 2 ? ['K150'] : [])], offen: vorgemerkt ? [`[limits] SCHWELLE ${vorgemerkt} - dem Nutzer die Werte zeigen. Nur melden.`] : [], gesehen: true, bis: {} })
  h = await lade()
  const werkzeug = async ($) => { await h['session.measure']($, mess(k, p7), id); return ((await h['tool.call']($, {}, async () => ({ text: '' }))).context ?? []).join(NL) + NL }
  if (zugestellt) z = await werkzeug(schlecht)
  else { await h['session.measure'](schlecht, mess(k, p7), id); z = '' }
  pruefe(`LO ${name}: vor dem Laden`, z.includes(stufe) === zugestellt, z)
  z += await werkzeug(gut) + await werkzeug(gut)
  pruefe(`LO ${name}: genau einmal`, z.split(stufe).length === 2, z.split(NL).filter((x) => x.includes('SCHWELLE')).join(' | '))
  h = await lade()
  z = await werkzeug(gut)
  pruefe(`LO ${name}: auch nach dem naechsten Neustart nicht`, !z.includes(stufe) && z.includes(`Start+${k - 70}k`), z)
}

// LP: wie LO in einem neuen Chat ohne gespeicherten Stand - der Startwert haelt ueber den naechsten Neustart
{
  const PS2 = machStore(), sa = SQ + 170, gut = mitOrt(sa, PS2, HEIM), schlecht = { ...gut, session: { cwd: async () => HEIM, usage: async () => { throw new Error('keine') } } }
  const m = mess(80, 50)
  h = await lade()
  await h['session.measure'](schlecht, m, id)
  await h['session.measure'](gut, m, id)
  h = await lade()
  z = await sagt(h, gut, 'weiter', 100, 50)
  pruefe('LP Startwert gespeichert', z.includes('Start+20k'), z)
}

// LQ: Projekt-Chat im fremden Ordner, nach dem Neustart zuerst fuer fremd gehalten und nur gekuerzt gemeldet - der vorgemerkte Auftrag kommt nach dem Laden noch
{
  const QS2 = machStore(), sa = SQ + 171, gut = mitOrt(sa, QS2, FREMD), schlecht = { ...gut, session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }
  QS2.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70', '7T85'], offen: ['[limits] SCHWELLE 7T 85% erreicht (jetzt 86%) - dem Nutzer die Werte zeigen. An sicherem Punkt sichern'], gesehen: true, bis: {} })
  h = await lade()
  z = await sagt(h, schlecht, 'und jetzt?', 80, 86)
  pruefe('LQ zuerst gekuerzt', z.includes('SCHWELLE 7T 85%') && !z.includes('sicherem Punkt'), z)
  z = await sagt(h, gut, 'mach das', 81, 86)
  pruefe('LQ danach mit Auftrag', z.includes('sicherem Punkt'), z)
}

// LR: wie LQ, die Stufe faellt aber erst nach dem Neustart an. Was schon mit vollem Auftrag kam (Werkzeug vor dem ersten Prompt), kommt nach dem Laden nicht doppelt
for (const [i, name, vorher] of [[0, 'nur gekuerzt: Auftrag kommt nach', false], [1, 'schon voll zugestellt: nicht doppelt', true]]) {
  const RS = machStore(), sa = SQ + 172 + i, gut = mitOrt(sa, RS, FREMD), schlecht = { ...gut, session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }
  RS.m.set('sitzung:' + sa, { startK: 70, ueber: ['7T70'], gesehen: true, bis: {} })
  h = await lade()
  await h['session.measure'](schlecht, mess(260, 86), id)
  let v = vorher ? ((await h['tool.call'](schlecht, {}, async () => ({ text: '' }))).context ?? []).join(NL) : ''
  pruefe(`LR ${name}: vor dem Prompt`, v.includes('SCHWELLE 7T 85%') === vorher && v.includes('SCHWELLE Kontext 65%') === vorher, v)
  v = await sagt(h, schlecht, 'und jetzt?', 260, 86)
  pruefe(`LR ${name}: Prompt ohne Zustand`, v.includes('SCHWELLE 7T 85%') === !vorher && !v.includes('sicherem Punkt') && !v.includes('SCHWELLE Kontext'), v)
  z = await sagt(h, gut, 'mach das', 261, 86)
  pruefe(`LR ${name}: Konto`, z.includes('sicherem Punkt') === !vorher, z)
  pruefe(`LR ${name}: Kontext`, z.includes('SCHWELLE Kontext 65%') === !vorher && z.includes('BERGABE F'), z)
  z = await sagt(h, gut, 'und weiter', 262, 86)
  pruefe(`LR ${name}: danach Ruhe`, !z.includes('SCHWELLE'), z)
}

// WG: Wechsel zum Projekt-Chat ohne Messwerte, keine Stufe faellt an - er gilt auch nach einem zweiten Neustart
{
  const GS = machStore(), sa = SQ + 119, gut = mitOrt(sa, GS, FREMD)
  GS.m.set('sitzung:' + sa, { startK: 70, ueber: [], gesehen: true, fremd: true, bis: {} })
  h = await lade()
  await h['prompt.submit']({ ...gut, session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text: 'lern-app bitte' }, id)
  await sagt(h, gut, 'und jetzt?', 80, 50)
  pruefe('WG Wechsel gespeichert', GS.m.get('sitzung:' + sa).fremd !== true)
  h = await lade()
  z = await sagt(h, gut, 'mach das', 300, 50)
  pruefe('WG nach zweitem Neustart weiter Projekt', z.includes('BERGABE F'), z)
}

// Z: Projekt-Chat im fremden Ordner, Neustart, erster Prompt ohne Messwerte - bleibt Projekt; ein fremder Chat bleibt fremd
for (const [i, gemerkt] of [[0, {}], [1, { fremd: true }]]) {
  const ZS = machStore(), sa = SQ + 113 + i
  ZS.m.set('sitzung:' + sa, { startK: 70, ueber: [], gesehen: true, ...gemerkt })
  h = await lade()
  await h['prompt.submit']({ ...mitOrt(sa, ZS, FREMD), session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text: 'und jetzt?' }, id)
  z = await sagt(h, mitOrt(sa, ZS, FREMD), 'mach das', 300, 86)
  const projekt = i === 0
  pruefe(`Z ${projekt ? 'Projekt bleibt Projekt' : 'fremd bleibt fremd'}`, z.includes('BERGABE F') === projekt && z.includes('SCHWELLE Kontext') === projekt && z.includes('sicherem Punkt') === projekt && z.includes('SCHWELLE 7T 85%'), z)
  pruefe(`Z gespeichert ${projekt ? 'Projekt' : 'fremd'}`, (ZS.m.get('sitzung:' + sa).fremd === true) === !projekt)
}

// ZW: fremder Chat, Neustart, erster Prompt „weiter" ohne Messwerte - das mehrdeutige Wort macht ihn nicht zum Projekt-Chat; ein eindeutiges schon
for (const [i, text] of [[0, 'weiter'], [1, 'weiter mit der lern-app']]) {
  const WS = machStore(), sa = SQ + 121 + i, gut = mitOrt(sa, WS, FREMD)
  WS.m.set('sitzung:' + sa, { startK: 70, ueber: [], gesehen: true, fremd: true, bis: {} })
  h = await lade()
  await h['prompt.submit']({ ...gut, session: { cwd: async () => FREMD, usage: async () => { throw new Error('keine') } } }, { context: [], text }, id)
  z = await sagt(h, gut, 'und jetzt?', 300, 86)
  pruefe(`ZW „${text}" ${i ? 'schaltet um' : 'bleibt fremd'}`, z.includes('BERGABE F') === (i === 1) && z.includes('sicherem Punkt') === (i === 1), z)
  pruefe(`ZW „${text}" gespeichert`, (WS.m.get('sitzung:' + sa).fremd === true) === (i === 0))
}

if (fehler.length) {
  console.log(`[limits_probe] ${fehler.length} von ${faelle} Faellen falsch:`)
  for (const f of fehler) console.log('  - ' + f)
  process.exit(1)
}
console.log(`[limits_probe] ${faelle} Faelle ok`)
