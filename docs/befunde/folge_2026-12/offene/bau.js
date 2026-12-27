const g=require("./gem.js"),fs=require("fs");const o=g.o1();
for(let b=0;b<4;b++){const t=o.slice(b*16,b*16+16);
fs.writeFileSync(`${g.O}/w/frage_${b+1}.json`,JSON.stringify(t.map(f=>({id:f.id,frage:f.frage,...(f.punkteliste?.nennungen?{felder:f.punkteliste.nennungen}:{})})),null,1));}
