const g=require("./gem.js"),p=g.W+"/tools/pool_laden.js",M=require(p),m=require("./messe.js"),V=JSON.parse(require("fs").readFileSync(g.O+"/v/gekuerzt.json"));const alt=M.laden;
require.cache[require.resolve(p)].exports={...M,laden:(...a)=>{const r=alt(...a);return {...r,fragen:r.fragen.map(f=>V[f.id]?m.wende(f,V[f.id].vorschlag):f)};}};
