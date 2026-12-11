// Nur Frage + richtige Lösung, je Block N Fragen. Aufruf:
//   node dump_kompakt.js <ordner mit fragen.json/faelle.json> <id-liste.txt> <blocknr ab 0> [N=50]
const fs=require('fs');const [S,LISTE,B,N='50']=process.argv.slice(2);
const by={};for(const f of JSON.parse(fs.readFileSync(S+'/fragen.json')))by[f.id]=f;
const FA=JSON.parse(fs.readFileSync(S+'/faelle.json'));for(const c of (Array.isArray(FA)?FA:Object.values(FA)[0]))c.teilaufgaben.forEach((t,i)=>{const id=c.id+'/'+'abcdefgh'[i];by[id]={...t,id,frage:'[Fall: '+c.szenario.slice(0,250)+'] '+t.frage}});
const ids=fs.readFileSync(LISTE,'utf8').split('\n').map(l=>l.split('\t')[0].trim()).filter(x=>/^(M\d\d-\d+|FALL-\d+\/\w)/.test(x));
const c=s=>String(s).replace(/\s+/g,' ').trim();
const J=o=>c(JSON.stringify(o)).replace(/"(\w+)":/g,'$1:');
// Musterlösung: mit KURZ=1 nur Stellen mit Ziffern (höchstens 450 Zeichen), sonst 280, mit Rechenzeichen 700
const ml=s=>{s=c(s);if(process.env.KURZ)return (s.match(/[^.;!?]{0,60}\d[^;!?]{0,60}/g)||[]).join(' … ').slice(0,450);return s.slice(0,/\d\s*[×*·\/÷=+−]\s*\d|\d ?%/.test(s)?700:280)};
function loes(f){const o=f.optionen;switch(true){
 case f.loesungIndex!=null&&!!o: return c(typeof o[f.loesungIndex]==='string'?o[f.loesungIndex]:J(o[f.loesungIndex]));
 case !!f.loesungIndizes: return f.loesungIndizes.map(i=>c(o[i])).join(' | ');
 case !!f.musterloesung: return ml(f.musterloesung);
 case !!f.aussagen: return f.aussagen.map(J).join(' ');
 case !!f.luecken: return f.luecken.map(l=>l.optionen?J({v:l.vor||l.text,r:l.optionen[l.loesung]??l.loesung,n:l.nach}):J(l)).join(' ');
 case !!f.schritt1: return J([f.schritt1,f.schritt2]);
 case !!f.zonen: return f.zonen.filter(z=>z.richtig||z.korrekt).map(J).join(' ')||J(f.zonen);
 case !!f.aufgaben: return f.aufgaben.map(a=>J({a:a.text||a.frage||a.prompt||a.auftrag,L:(a.akzeptiert||[]).slice(0,2)})).join(' ');
 case !!f.zeilen: return J({code:f.code,sp:f.spalten,z:f.zeilen});
 case !!f.ziele: return J({g:f.geruest,z:f.ziele,b:f.bausteine});
 default: return 'UNBEKANNT '+Object.keys(f).join(',')}}
const teil=ids.slice(B*N,B*N+ +N);
for(const i of teil){const f=by[i];if(!f){console.log('== '+i+' FEHLT');continue}
 const svg=f.svg?' [svg: '+[...f.svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(m=>m[1].replace(/<[^>]+>/g,'')).join('|')+']':'';
 const fr=c(f.frage);console.log('== '+i+' '+(f.typ||'')+'\nF: '+(process.env.KURZ&&f.musterloesung?fr.slice(0,200):fr)+svg+'\nL: '+loes(f));}
console.log('--- Block '+B+': '+teil.length+' von '+ids.length);
