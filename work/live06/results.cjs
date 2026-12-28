const assert=require('node:assert/strict'),fs=require('node:fs');
const a=require('../night06/pilot/jury/check.json'),b=require('./check.json'),deltas=[];
for(const [label,c] of Object.entries({pilot:a,final:b})){
 console.log(label,c.frames,c.groups,c.walks);
 const data=Object.entries(c.agents).map(([role,agent])=>({
  role,groups:agent.groups,skip:agent.missed.length,repeated:agent.dupes.length,
  medianMs:agent.medianMs,p95:agent.p95,longestMs:agent.longestMs,...Object.fromEntries(Object.entries(agent.grades).map(([k,v])=>[k,v.length]))
 }));
 console.table(data);
 for(const k of Object.keys(c.agents.art.grades))console.log(k,data.reduce((s,j)=>s+j[k],0));
}
for(const s of b.stories.concat(b.rests).sort((a,b)=>a.n-b.n)){
 const o=a.stories.concat(a.rests).filter(t=>t.title===s.title&&t.episode===s.episode);assert.equal(o.length,1);
 const seq=(c,n)=>Object.values(c.agents).map(j=>Object.entries(j.grades).find(([_,list])=>list.includes(n))[0][0]).join('');
 deltas.push({n:s.n,episode:s.episode,title:s.title,before:seq(a,o[0].n),after:seq(b,s.n),editsBefore:o[0].edits,editsAfter:s.edits,favsBefore:o[0].favs,favsAfter:s.favs})
}
assert.equal(deltas.length,51);
const labels={allFavor:d=>d.favsAfter===4,multipleFavor:d=>d.favsAfter>=3,allAdjust:d=>d.editsAfter===4,multipleAdjust:d=>d.editsAfter>=2,fewer:d=>d.editsAfter<d.editsBefore,more:d=>d.editsAfter>d.editsBefore};
for(const [k,fn] of Object.entries(labels)){
 const l=deltas.filter(fn);console.log(k,l.length,l.map(x=>x.episode||x.title).join(', '))
}
console.table(deltas.filter(d=>d.editsAfter+d.editsBefore>0||d.favsAfter>2));
fs.writeFileSync(__dirname+'/deltas.json',JSON.stringify(deltas,null,2))

