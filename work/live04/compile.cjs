const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live04/program.json'));
const {sha,format}=require('./project.cjs');
assert.deepEqual(program,format);
const outline=program.segments.filter(s=>!s.route);
const roles=['art','motion','audience'];
const grades=['favorit','virker','justér'];
const notes=roles.map(a=>outline.map(s=>{
 const path='live04/notes/'+a+'/'+s.n+'.json';
 if(test&&!exists(path))return {n:s.n,at:s.frames/60,grade:'virker',opinion:'…'};
 const item=JSON.parse(read(path));
 assert.equal(item.n,s.n);
 assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,JSON.stringify(item));
 assert(grades.includes(item.grade),JSON.stringify(item));assert(item.opinion.length>12);
 return item
}));
const judges=roles.map((name,i)=>{
 const path='live04/notes/'+name+'/helhed.txt';
 return {name:['Billedet','Bevægelserne','Publikum'][i],text:test&&!exists(path)?'…':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
});
const archive=roles.map(role=>JSON.parse(read('test/'+role+'/judge.json')));
const changes=['classic','beach','grove','evening'].flatMap(f=>JSON.parse(read('test/final04/'+f+'.json')));
assert.equal(changes.length,35);assert(archive.every(list=>list.length===35));
const stories=outline.map((s,i)=>({
 ...s,notes:notes.map(a=>a[i]),prior:archive.map(list=>list.find(t=>t.n===s.n).note),change:changes.find(c=>c.n===s.n).change,arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
const root='../outputs/Raeveoen-04-Visning/';
const code=fs.readFileSync('../outputs/Raeveoen-04/Raeveoen.html','utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const load=name=>fs.readFileSync('src/'+name+'.js','utf8');
const island=['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories'].map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
const data={stories,judges,segments:program.segments,total:program.total,fps:program.fps};
const script='const show='+JSON.stringify(data).replaceAll('<','\\u003c')+';\nconst backgrounds='+JSON.stringify(layers)+';\n'+island+'\nfunction projection(ctx,layer,snapshot,stages){\nconst allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,id=0,elapsed=0,clock=0,selected=-1000000;\n'+engine+'\n'+paint+'\nreturn (seg,f,fade=true)=>{if(!f&&seg.first&&fade){snapshot.getContext("2d").drawImage(ctx.canvas,0,0)}selected=seg.first&&fade?seg.first*1000/30:-1e6;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000)};}';
const template=read('live04/report.html');
const sample='data:image/jpeg;base64,'+fs.readFileSync('live04/frames/074.jpg').toString('base64');
const verified=test?null:JSON.parse(read('live04/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Den fælles afspilning tog '+seconds(verified.elapsed)+' sekunder. Hver dommers log viser alle 161 billedserier. Den længste registrerede ventetid fra en serie var klar, til en dommers læser hentede den, var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.longestMs))/1000)+' sekunder.':'';
const page=template.replace('/*__PLAYER__*/',()=>script).replace('/*__SAMPLE__*/',()=>sample).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live04/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.reviews,105);
}
const dest=test?'live04/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));

