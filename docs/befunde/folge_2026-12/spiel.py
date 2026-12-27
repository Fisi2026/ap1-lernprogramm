"""Spielt lauf.py mit Zufall durch (in einer Kopie): Abbrueche, klemmt, teile, Leitung loest Klemmer. Nach jeder Aenderung an lauf.py fahren.
Aufruf: python3 spiel.py <Ordner dieser Datei> 1000 ; am Ende muss SCHLECHT 0 stehen."""
import sys, os, shutil, random, io, json, contextlib, datetime as dt, tempfile, collections
Q=sys.argv[1]; N=int(sys.argv[2]); T=tempfile.mkdtemp(); sys.path.insert(0,Q); import lauf as L
class Uhr(dt.datetime):
    j=dt.datetime(2026,12,26,13,0,tzinfo=dt.timezone.utc)
    @classmethod
    def now(c,tz=None): return c.j
class M: pass
m=M(); m.datetime=Uhr; m.timedelta=dt.timedelta; m.timezone=dt.timezone; L.dt=m
offen_gemeldet=set(); vorher={}
def ruf(*a):
    """Befehl ausfuehren und mitzaehlen, unabhaengig von lauf.py: Was klemmt neu und wurde noch nicht gemeldet?"""
    rc,o=ruf0(*a)
    jetzt={x[0]:x[2] for x in L.alle_pakete()}
    for p,st in jetzt.items():
        if st=='klemmt' and vorher.get(p)!='klemmt' and L.stamm(p) in ('I13','P1','K4','K2','V1','K3'): offen_gemeldet.add(p)
        if st!='klemmt': offen_gemeldet.discard(p)
    vorher.clear(); vorher.update(jetzt)
    if a==('meldung',) and o.startswith('JA'): offen_gemeldet.clear()
    return rc,o
def ruf0(*a):
    b=io.StringIO()
    with contextlib.redirect_stdout(b): rc=L.main(list(a))
    return rc,b.getvalue()
aus=collections.Counter(); schlecht=[]
for lauf in range(N):
    r=random.Random(lauf); W=os.path.join(T,'w'); shutil.rmtree(W,ignore_errors=True); os.mkdir(W)
    for f in list(L.STAND.values())+list(L.SPERRE.values()): shutil.copy(os.path.join(Q,f),W)
    L.HIER=W; L.MERKER=os.path.join(T,'mk'); Uhr.j=dt.datetime(2026,12,26,20,0,tzinfo=dt.timezone.utc)
    for f in L.SPERRE.values():
        d=json.load(open(os.path.join(W,f))); d['laeuft']=False; json.dump(d,open(os.path.join(W,f),'w'))
    offen_gemeldet.clear(); vorher.clear(); pa,pk,pt=r.choice([.05,.2,.6]),r.choice([0,.05,.2]),r.choice([0,.1,.3]); still=0; gemeldet=[]; geloest=0
    for h in range(3000):
        Uhr.j+=dt.timedelta(minutes=80)
        rc,_=ruf('start','gmail')
        if rc==3:
            still+=1
            if os.path.exists(os.path.join(W,'SCHLUSS')): break
            hart=[x for x in L.alle_pakete() if x[2]=='klemmt' and (L.stamm(x[0]) in L.HART or L.stamm(x[0])=='K3')]
            if not hart: schlecht.append((lauf,'steht ohne Klemmer',[x[0] for x in L.alle_pakete() if x[2]=='offen'])); break
            offen=set(L.haelt_an(L.alle_pakete()))
            if offen_gemeldet: schlecht.append((lauf,'steht ungemeldet',sorted(offen_gemeldet))); break
            if geloest>6: aus['aufgegeben, gemeldet']+=1; break
            geloest+=1
            for s in 'ABC':   # Leitung loest
                z=L.tabelle(s)
                for x in z[1:]:
                    if x in hart: x[2]='offen'; x[3]=r.choice([x[3],'0','2'])   # auch: Versuche vergessen zurueckzusetzen
                L.setze(s,z)
            ruf('--nichts')
            continue
        while True:
            _,o=ruf('naechstes')
            if o.startswith(('KLEMMT','NICHTS','ALLES')): break
            p=o.split('\t')[0]; w=r.random()
            if w<pa: break          # Absturz: Sperre bleibt, Puls veraltet
            if w<pa+pk: ruf('klemmt',p,'Grund'); 
            else:
                if r.random()<pt and p.count('b')<2: ruf('teile',p,'Rest')
                ruf('fertig',p,'ok')
            if r.random()<.1: break
        else: pass
        if r.random()<.85:
            _,o=ruf('meldung')
            if o.startswith('JA'): gemeldet+=L.haelt_an(L.alle_pakete())
            ruf('frei')
    else: schlecht.append((lauf,'endlos'))
    if os.path.exists(os.path.join(W,'SCHLUSS')):
        rest=[x[0] for x in L.alle_pakete() if x[2]!='fertig' and L.stamm(x[0]) in('K3','K4','I13','P1','K2','V1')]
        aus['Ende mit SCHLUSS']+=1
        if rest: schlecht.append((lauf,'SCHLUSS trotz offen',rest))
print(dict(aus),'SCHLECHT',len(schlecht),schlecht[:4])
