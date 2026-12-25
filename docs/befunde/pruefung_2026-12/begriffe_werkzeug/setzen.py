"""einsetzen.py <zusatz.json>... [--schreiben]: haengt Alternativen an begriffe (Punkteliste) bzw. pflicht an, je Frage-Block."""
import glob,json,re,sys
Z={}
for p in sys.argv[1:]:
    if p!='--schreiben':
        for k,v in json.load(open(p)).items(): Z.setdefault(k,{}).update(v)
def mehr(alt,neu):
    out=[];n=0
    for i,b in enumerate(alt):
        z=neu[i] if i<len(neu) else []
        l=list(b) if isinstance(b,list) else [b]
        klein={x.lower() for x in l}
        for x in z:
            if x.strip() and x.lower() not in klein: l.append(x);klein.add(x.lower());n+=1
        out.append(l if len(l)>1 or isinstance(b,list) else b)
    assert len(neu)<=len(alt)
    return out,n
WEG=[];offen=set(Z);ges=0;log=[]
for p in sorted(glob.glob('pool/*.json')):
    s=open(p,encoding='utf-8').read();neu_s=s
    for m in re.finditer(r'(?m)^  \{\n[\s\S]*?\n  \}(?=,?\n)',s):
        blk=m.group(0);f=json.loads(blk);i=f['id']
        if i not in offen: continue
        passt=[k for k in (2,1) if '\n'.join('  '+z for z in json.dumps(f,ensure_ascii=False,indent=k).split('\n'))==blk]
        assert passt or 'punkteliste' not in f,(i,'Format weicht ab')
        gemischt=not passt;passt=passt or [2]
        fmt=lambda o,k=passt[0]:'\n'.join('  '+z for z in json.dumps(o,ensure_ascii=False,indent=k).split('\n'))
        n=0;w=Z[i]['k']
        def neu(alt,l,i=i):
            la=alt if isinstance(alt,list) else [alt]
            weg=[x for x in la if x not in l]
            if weg: WEG.append((i,weg))
            klein=set();o=[x for x in l if not (x.lower() in klein or klein.add(x.lower()))]
            return o if len(o)>1 or isinstance(alt,list) else o[0]
        if Z[i]['pl']:
            for q in f['punkteliste']['punkte']:
                n-=sum(len(x) if isinstance(x,list) else 1 for x in q['begriffe'])
                q['begriffe']=[neu(x,l) for x,l in zip(q['begriffe'],w[q['id']],strict=True)]
                n+=sum(len(x) if isinstance(x,list) else 1 for x in q['begriffe'])
        else:
            pf=f['schluesselbegriffe']['pflicht'];f['schluesselbegriffe']['pflicht']=[neu(x,w[str(j)][0]) for j,x in enumerate(pf)];n=sum(len(x) if isinstance(x,list) else 1 for x in f['schluesselbegriffe']['pflicht'])-sum(len(x) if isinstance(x,list) else 1 for x in pf)
        assert neu_s.count(blk)==1
        if gemischt:  # nur die pflicht-Liste ersetzen, der Rest bleibt zeichengleich
            a=blk.index('"pflicht": [');b0=a+len('"pflicht": ');ein=a-blk.rindex('\n',0,a)-1
            _,e=json.JSONDecoder().raw_decode(blk,b0)
            nl=json.dumps(f['schluesselbegriffe']['pflicht'],ensure_ascii=False,indent=2).replace('\n','\n'+' '*ein)
            neublk=blk[:b0]+nl+blk[e:]
            assert json.loads(neublk)==f
        else: neublk=fmt(f)
        neu_s=neu_s.replace(blk,neublk);offen.discard(i);ges+=n;log.append((i,n,p))
    if '--schreiben' in sys.argv and neu_s!=s:
        json.loads(neu_s);open(p,'w',encoding='utf-8',newline='\n').write(neu_s)
print(len(log),'Fragen',ges,'Ergaenzungen; offen:',sorted(offen))
json.dump([log,WEG],open(__import__('os').environ['ARB']+'/log.json','w'),ensure_ascii=False)

for i,x in WEG: print(i,x)
