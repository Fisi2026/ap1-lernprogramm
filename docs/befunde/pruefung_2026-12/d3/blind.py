import json,random,copy,sys
src,out,n0=sys.argv[1],sys.argv[2],int(sys.argv[3])
F=json.load(open(src))
F=F.get('fragen',F)
random.seed(7)
def blind(q):
    b={k:q[k] for k in ('typ','modul','thema','pruefungsteil','schwierigkeit','frage','optionen','bild','svg','einheit','tabelle','material','code') if k in q}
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
    if (q.get('punkteliste')): b['punkte_gesamt']='siehe Fragetext'
    return b
K=list(F); 
for i in range(0,len(K),n0):
    p=i//n0+1; ks=K[i:i+n0]
    json.dump({k:blind(F[k]) for k in ks},open(f'{out}/blind_{p}.json','w'),ensure_ascii=False,indent=1)
    json.dump({k:F[k] for k in ks},open(f'{out}/voll_{p}.json','w'),ensure_ascii=False,indent=1)
print({t for q in F.values() for t in q}, )
