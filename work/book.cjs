const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
new Function(['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories'].map(src).join('\n'))();
const records=fs.readFileSync('test/jury/dommer.md','utf8').split(/\r?\n/).filter(x=>/^\| \d\d ·/.test(x)).map(line=>{
const [title,status,note]=line.split('|').slice(1,-1).map(s=>s.trim());
const [num,label]=title.split(' · '),scene=reel.find(r=>r.number===Number(num));assert.equal(scene.name,label);
return {num,label,status,note,duration:scene.seconds,times:[.045,.16,.29,.41,.54,.67,.78,.88,.964].map(k=>(scene.seconds*k).toFixed(2).replace('.',',')),img:'data:image/jpeg;base64,'+fs.readFileSync('test/jury/'+num+'.jpg').toString('base64')};
});
assert.equal(records.length,20);
assert.equal(records.reduce((n,r)=>n+r.duration,0),436);
const html=fs.readFileSync('book-template.html','utf8').replace('/*RECORDS*/',()=>JSON.stringify(records));
fs.writeFileSync('../outputs/Raeveoen-03/Dommerbogen.html',html);
console.log(records.length,records.filter(r=>r.status.includes('rettelse')).length,html.length);
