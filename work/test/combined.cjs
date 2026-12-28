const fs=require('node:fs');
const reviews=['art','motion','audience'].map(group=>JSON.parse(fs.readFileSync('test/'+group+'/judge.json','utf8').replace(/^\uFEFF/,'')));
const all=Array.from({length:35},(_,i)=>reviews.map(data=>data.find(x=>x.n===i+1)));
console.log('PANEL',reviews.map(a=>[0,1,2].map(n=>a.filter(r=>r.level===n).length)),all.filter(a=>a.some(x=>x.level===2)).length,'priority',all.filter(a=>a.every(x=>x.level===0)).length,'keep');
for(let i=Number(process.argv[2]||1);i<=+(process.argv[3]||35);i++)console.log(i,all[i-1].map(x=>x.level+' '+(process.argv[4]?x.note+' ':'')+x.idea).join(' | '));
