"""P8: je Mutant Programmzeile aendern, Testdatei laufen lassen, zuruecknehmen. In neu/ starten, P8.patch angewandt."""
import subprocess,re,sys
K='src/kern/'
M=[ # datei, alt, neu, vorkommen(0-basiert), test
('neutypen/punkteliste.ts','new Array<number>(treffer.length).fill(-1)','new Array<number>(treffer.length).fill(+1)','neutypen/punkteliste.mutanten3'),
('neutypen/punkteliste.ts','new Array<number>(g.length).fill(-1)','new Array<number>(g.length).fill(+1)','neutypen/punkteliste.mutanten3'),
('neutypen/punkteliste.ts','    aus.push(satz);\n  }\n  return aus.map','  }\n  return aus.map','neutypen/punkteliste.mutanten3'),
('neutypen/punkteliste.ts','.map((p) => p.text).join(" "));','.map((p) => p.text).join(""));','neutypen/punkteliste.mutanten3'),
('generatoren.ts','const prefix = 32 - bits;','const prefix = 32 + bits;','generatoren.mutanten3'),
('generatoren.ts','antwort2: [[maske, "/" + prefix], [String(nutzbar)]]','antwort2: [[maske, "" + prefix], [String(nutzbar)]]','generatoren.mutanten3'),
('generatoren.ts','"Benötigte Hostbits: 2^h − 2 ≥ "','""','generatoren.mutanten3'),
('generatoren.ts','" → h = " + bits + " (2^"','"" + bits + " (2^"','generatoren.mutanten3'),
('generatoren.ts','" → h = " + bits + " (2^"','" → h = " + bits + ""','generatoren.mutanten3'),
('generatoren.ts','" (2^" + bits + " − 2 = " + nutzbar + ")"','" (2^" + bits + "" + nutzbar + ")"','generatoren.mutanten3'),
('generatoren.ts','" (2^" + bits + " − 2 = " + nutzbar + ")"','" (2^" + bits + " − 2 = " + nutzbar + ""','generatoren.mutanten3'),
('generatoren.ts','"Präfix = 32 − " + bits + " = /"','"" + bits + " = /"','generatoren.mutanten3'),
('generatoren.ts','"Präfix = 32 − " + bits + " = /"','"Präfix = 32 − " + bits + ""','generatoren.mutanten3'),
('generatoren.ts','"Maske: letztes Oktett = 256 − 2^" + bits + " = " + maskeOktett + " → " + maske','"" + bits + " = " + maskeOktett + " → " + maske','generatoren.mutanten3'),
('generatoren.ts','"Maske: letztes Oktett = 256 − 2^" + bits + " = " + maskeOktett + " → " + maske','"Maske: letztes Oktett = 256 − 2^" + bits + "" + maskeOktett + " → " + maske','generatoren.mutanten3'),
('generatoren.ts','"Maske: letztes Oktett = 256 − 2^" + bits + " = " + maskeOktett + " → " + maske','"Maske: letztes Oktett = 256 − 2^" + bits + " = " + maskeOktett + "" + maske','generatoren.mutanten3'),
('generatoren.ts','"Nutzbare Hosts: 2^" + bits + " − 2 = " + nutzbar\n','"" + bits + " − 2 = " + nutzbar\n','generatoren.mutanten3'),
('generatoren.ts','"Nutzbare Hosts: 2^" + bits + " − 2 = " + nutzbar\n','"Nutzbare Hosts: 2^" + bits + "" + nutzbar\n','generatoren.mutanten3'),
('generatoren.ts','(puffer.length === 0 || res.kritisch.length >= 6)','(false || res.kritisch.length >= 6)','generatoren.mutanten3'),
('generatoren.ts','(puffer.length === 0 || res.kritisch.length >= 6)','(puffer.length === 0 && res.kritisch.length >= 6)','generatoren.mutanten3'),
('lernstandort.ts','if (sichern) schreibenErlaubt','if (false) schreibenErlaubt','lernstandort'),
('letztepruefung.ts','alt.zeitSek !== a.zeitSek','false','letztepruefung.mutanten'),
('letztepruefung.ts','if (w === 0 || w === 0.5 || w === 1)','if (true)','letztepruefung.mutanten'),
('letztepruefung.ts','if (w === 0 || w === 0.5 || w === 1)','if (w === 0 || false || w === 1)','letztepruefung.mutanten'),
('letztepruefung.ts','if (w === 0 || w === 0.5 || w === 1)','if (w === 0 || w !== 0.5 || w === 1)','letztepruefung.mutanten'),
('letztepruefung.ts','istObjekt(x) && oderNull(istDeckKarte)(x.davor) && oderNull(istDeckKarte)(x.danach)','true && oderNull(istDeckKarte)((x as DeckSpur).danach)','letztepruefung.mutanten'),
('letztepruefung.ts','istObjekt(x) && oderNull(istDeckKarte)(x.davor) && oderNull(istDeckKarte)(x.danach)','true','letztepruefung.mutanten'),
('letztepruefung.ts','oderNull(istDeckKarte)(x.davor) && oder','oderNull(istDeckKarte)(x.davor) || oder','letztepruefung.mutanten'),
('letztepruefung.ts','istObjekt(x) && oderNull(istDeckKarte)(x.davor)','(istObjekt(x) || oderNull(istDeckKarte)((x as DeckSpur).davor))','letztepruefung.mutanten'),
('letztepruefung.ts','INHALT.fehlerDeck?.(x) === true','true','letztepruefung.mutanten'),
('letztepruefung.ts','(x, y) => y.punkte - x.punkte || x.key.localeCompare(y.key, "de")','() => undefined as never','letztepruefung.mutanten'),
('letztepruefung.ts','y.punkte - x.punkte ||','y.punkte + x.punkte ||','letztepruefung.mutanten'),
('letztepruefung.ts','y.punkte - x.punkte || x.key.localeCompare(y.key, "de")','false as never','letztepruefung.mutanten'),
('letztepruefung.ts','y.punkte - x.punkte || x.key.localeCompare(y.key, "de")','true as never','letztepruefung.mutanten'),
('letztepruefung.ts','y.punkte - x.punkte || x','y.punkte - x.punkte && x','letztepruefung.mutanten'),
('neutypen/rechenweg.ts','if (soll !== 0 && nah(soll, 0, s.tol))','if (false)','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg.ts','if (soll !== 0 && nah(soll, 0, s.tol))','if (true && nah(soll, 0, s.tol))','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg.ts','if (soll !== 0 && nah(soll, 0, s.tol))','if (soll === 0 && nah(soll, 0, s.tol))','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg_zeile.ts','.map((x) => x.trim()).filter((x) => x !== "")','.map((x) => x.trim())','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg_zeile.ts','.map((x) => x.trim()).filter((x) => x !== "")','.map((x) => x.trim()).filter((x) => true)','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg_zeile.ts','.map((x) => x.trim()).filter((x) => x !== "")','.map((x) => x.trim()).filter((x) => x !== "Stryker was here!")','neutypen/rechenweg.mutanten3'),
('neutypen/rechenweg_zeile.ts','anfang?.index !== 0','false','neutypen/rechenweg.mutanten3'),
('folgewerte.ts','(n) => isFinite(n) && Math.abs(n - exakt) > 1e-9','() => undefined','folgewerte.mutanten'),
('folgewerte.ts','isFinite(n) && Math.abs(n - exakt) > 1e-9','false','folgewerte.mutanten'),
('folgewerte.ts','wert * exakt >= 0','wert / exakt >= 0','folgewerte.mutanten'),
('folgewerte.ts','wert * exakt >= 0','wert * exakt > 0','folgewerte.mutanten'),
('folgewerte.ts','vorher.some((n) => eigene[n]','vorher.every((n) => eigene[n]','folgewerte.mutanten'),
('folgewerte.ts','l.map((z) => eigene[z.name]).filter((x) => !Number.isNaN(x))','l.map((z) => eigene[z.name])','folgewerte.mutanten'),
('pruefung.ts','f.typ === "trace" && f.modul === "M04"','f.typ === "trace" && true','pruefung.mutanten2'),
('pruefung.ts','zuletzt).reverse()','zuletzt)','pruefung.mutanten2'),
('neutypen/zahlfeld.ts','(g.includes(soll.toLowerCase()) || (g[0] === "euro" && EURO.test(soll)))','(true)','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts','(g[0] === "euro" && EURO','(true && EURO','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts','(g[0] === "euro" && EURO','(g[0] === "euro" || EURO','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts','.test(m[1]! + m[3]!)','.test(String((m[1]! as never) - (m[3]! as never)))','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts',r'(\d[\d.]*(?:,\d+)?)\s*T\s?',r'(\d[\D.]*(?:,\d+)?)\s*T\s?','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts',r'(\d[\d.]*(?:,\d+)?)\s*T\s?',r'(\d[\d.]*(?:,\d+)?)\sT\s?','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts',r'(\d[\d.]*(?:,\d+)?)\s*T\s?',r'(\d[^\d.]*(?:,\d+)?)\s*T\s?','neutypen/zahlfeld.mutanten3'),
('neutypen/zahlfeld.ts','g.some((e) => e.length > 3 && istDreher','g.some((e) => false && istDreher','neutypen/zahlfeld.mutanten3'),   # Gegenprobe, nicht aus der Liste
('neutypen/rechenweg.ts','|| !nah(wert, soll, s.tol)) return null;','|| false) return null;','neutypen/rechenweg.mutanten3'),   # Gegenprobe, nicht aus der Liste
]
rot=0
M=[m for m in M if 'puffer.length' not in m[1]]
if len(sys.argv)>1: M=[m for m in M if m[0]==sys.argv[1]]
for i,(d,a,n,t) in enumerate(M,1):
    p=K+d; s=open(p,encoding='utf-8').read(); c=s.count(a)
    if c!=1: print(i,d,'ANKER',c,a[:60]); continue
    zeile=s[:s.index(a)].count('\n')+1
    try:
        open(p,'w',encoding='utf-8').write(s.replace(a,n))
        r=subprocess.run(['npx','vitest','run',K+t+'.test.ts'],capture_output=True,text=True)
    finally: open(p,'w',encoding='utf-8').write(s)
    o=re.sub(r'\x1b\[[0-9;]*m','',r.stdout+r.stderr)
    f=sorted(set(x.split(' > ')[-1].strip()[:70] for x in re.findall(r'FAIL .*',o)))
    m=re.search(r'Tests .*',o)
    rot+=bool(r.returncode and f)
    print(i,f'{d}:{zeile}','ROT' if r.returncode else 'UEBERLEBT',(m.group(0) if m else o[-300:]),'|',a[:45].replace('\n','~'),'->',n[:45].replace('\n','~'),'|',f,flush=True)
print('rot',rot,'von',len(M))
