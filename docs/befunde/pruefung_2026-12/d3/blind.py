import json,random,copy,sys
src,out,n0=sys.argv[1],sys.argv[2],int(sys.argv[3])
F=json.load(open(src))
F=F.get('fragen',F)
random.seed(7)
def blind(q):
    b={k:q[k] for k in ('typ','modul','thema','pruefungsteil','schwierigkeit','frage','optionen','bild','svg','einheit','tabelle','material','code','vorgabe','sprache','quadranten','xAchse','yAchse','geruest','bausteine','labels','kopf','variablen','extra_info') if k in q}
    t=q['typ']
    if t=='zuordnung':
        b['links']=[p[0] for p in q['paare']]; r=sorted({p[1] for p in q['paare']}); random.shuffle(r); b['rechts']=r
    if t=='konsole': b['aufgaben']=[a['prompt'] for a in q['aufgaben']]
    if t=='lueckentext': b['anzahl_luecken']=len(q['luecken'])
    if t=='dropdown': b['luecken']='frei eintippen' if q.get('freitext') else [l['optionen'] for l in q['luecken']]
    if t=='felder':
        b['spalten']=q['spalten']; b['zeilen']=[[{k:c[k] for k in ('fest','id','art','optionen','punkte') if k in c} for c in z] for z in q['zeilen']]
    if t=='rechenweg': b['felder']=[{k:c[k] for k in ('id','name','punkte') if k in c} for c in q.get('zwischen',[])+[q['ergebnis']]]
    if t in('erklaeren','freitext') and (q.get('punkteliste') or {}).get('nennungen'): b['antwortfelder']=q['punkteliste']['nennungen']
    if t=='bild':
        b['unterTyp']=q.get('unterTyp')
        if q.get('luecken'): b['luecken']=[l['optionen'] if isinstance(l,dict) else 'frei' for l in q['luecken']]
        if q.get('paare'): b['links']=[p[0] for p in q['paare']]; b['rechts']=sorted(p[1] for p in q['paare'])
    if t=='zuordnung' and q.get('extra'): b['rechts']=sorted(b['rechts']+q['extra'])
    if t=='reihenfolge': r=[x if isinstance(x,str) else {k:v for k,v in x.items() if k=='text'} for x in q['schritte']]; random.shuffle(r); b['schritte_gemischt']=r
    if t=='hotspot': b['zonen']=[z['label'] for z in q['zonen']]
    if t=='fehlersuche': b['zeilen']=q['zeilen']
    if t in('baukasten','beschriftung'): b['stellen']=[z.get('nr') for z in q['ziele']]
    for k in('labels','bausteine'):
        if k in b: b[k]=sorted(b[k])
    if t=='szenario2':
        for k in('schritt1','schritt2'): b[k]={'frage':q[k]['frage'],'optionen':q[k]['optionen']}
    if t=='rechenassistent': b['schritte']=[{'text':x.get('text'),'einheit':x.get('einheit')} for x in q['schritte']]
    if t=='matrix': b['elemente']=[x['text'] for x in q['elemente']]
    if t=='mtf': b['aussagen']=[x['text'] for x in q['aussagen']]
    if t=='trace': b['spalten']=q['spalten']; b['zeilen_anzahl']=len(q['zeilen'])
    if t=='diagramm': b['palette']=q.get('palette')
    if t=='kreuztabelle': b['zeilen']=q['zeilen']; b['spalten']=q['spalten']
    if t=='kalkulation': b['zeilen']=[[c.get('v','?') for c in z] for z in q['zeilen']]
    if t in('netzplan','gantt'):
        ab=q.get('abfrage') or {}
        b['vorgaenge']=[{k:v[k] for k in ('id','name','dauer','vorgaenger') if k in v and not (k=='vorgaenger' and ab.get('abhaengigkeiten'))} for v in q['vorgaenge']]
        for k in('gegeben','abfrage','zeitachse'):
            if k in q: b[k]=q[k]
    if (q.get('punkteliste')): b['punkte_gesamt']='siehe Fragetext'
    return b
K=list(F); 
for i in range(0,len(K),n0):
    p=i//n0+1; ks=K[i:i+n0]
    json.dump({k:blind(F[k]) for k in ks},open(f'{out}/blind_{p}.json','w'),ensure_ascii=False,indent=1)
    json.dump({k:F[k] for k in ks},open(f'{out}/voll_{p}.json','w'),ensure_ascii=False,indent=1)
print({t for q in F.values() for t in q}, )
