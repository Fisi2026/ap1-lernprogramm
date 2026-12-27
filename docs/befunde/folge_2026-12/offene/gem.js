// Gemeinsames der Messung offener Antworten (O1, O2). Arbeitsordner = Umgebungsvariable OA (ausserhalb des Repos, mit w/ und v/), Haelfte = HAELFTE (1 oder 2).
const path=require("path"),W=path.resolve(__dirname,"../../../..");const fs=require("fs");exports.O=process.env.OA||process.cwd();const {laden}=require(W+"/tools/pool_laden.js");
exports.W=W;
exports.alle=()=>{const {fragen,faelle}=laden();return [...fragen,...faelle.flatMap(x=>x.teilaufgaben.map((t,i)=>({...t,id:x.id+"abcdefghij"[i],_kontext:x})))]};
exports.o1=()=>{const r=fs.readFileSync(W+"/docs/befunde/folge_2026-12/restfehler.json","utf8");
const rest=exports.alle().filter(f=>["freitext","erklaeren"].includes(f.typ)&&!r.includes('"'+f.id+'"')).sort((a,b)=>a.id<b.id?-1:1);const h=Math.ceil(rest.length/2);return process.env.HAELFTE==="2"?rest.slice(h):rest.slice(0,h)};
