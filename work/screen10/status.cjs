'use strict';
const fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const list=f=>fs.existsSync(f)?fs.readdirSync(f):[];
for(const cut of ['cutA','cutB']){
 if(!fs.existsSync(cut+'/program.json'))continue;
 const pg=JSON.parse(fs.readFileSync(cut+'/program.json','utf8'));
 console.log(cut,new Date().toISOString());
 const rendered=list(cut+'/frames/').filter(n=>n.endsWith('.jpg')).length;
 console.log(rendered,'of',pg.groups.length,'sheets',fs.existsSync(cut+'/frames/end.json')?'ready':'rendering');
 const counts=[];
 for(const role of ['art','motion','personality','audience','long','world','story','newcomer']){
  const dir=cut+'/notes/'+role+'/';
  const ns=list(dir).filter(n=>/^\d+\.json$/.test(n)).map(n=>Number.parseInt(n,10)).sort((a,b)=>a-b);
  if(!fs.existsSync(dir))continue;
  const last=ns.at(-1),tour=fs.existsSync(dir+'tour.json'),end=fs.existsSync(dir+'overall.json');
  const st=f=>fs.statSync(f).mtimeMs;
  const stamp=st(last?dir+last+'.json':tour?dir+'tour.json':dir);
  const age=Math.round((Date.now()-stamp)*.001);
  const items=ns.map(n=>JSON.parse(fs.readFileSync(dir+n+'.json','utf8').trim()));
  const views=items.flatMap(obj=>obj.views),gaps=ns.filter((n,i)=>n!==i+1).length;
  counts.push(ns.length);
  console.log(role,ns.length,'notes',views.length,'sheets',items.filter(s=>s.grade==='adjust').length,'adjust',gaps?'GAPS':'',!tour?'no tour':end?'DONE':age+'s since last note')
 }
 console.log(counts.reduce((a,b)=>a+b,0),'of',8*pg.chapters,'reviews')
}
