const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live07/program.json'));
const {sha,format}=require('./project.cjs');
assert.deepEqual(program,format);
const outline=program.segments.filter(s=>!s.route);
const roles=['art','motion','audience','long','personality'];
const grades=['favorit','virker','justér'];
const notes=roles.map(a=>outline.map(s=>{
 const path='live07/notes/'+a+'/'+s.n+'.json';
 if(test&&!exists(path))return {n:s.n,at:s.frames/60,grade:'virker',opinion:'…'};
 const item=JSON.parse(read(path));
 assert.equal(item.n,s.n);
 assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,JSON.stringify(item));
 assert(grades.includes(item.grade),JSON.stringify(item));assert(item.opinion.length>12);
 const {views,...note}=item;return note
}));
const judges=roles.map((name,i)=>{
 const path='live07/notes/'+name+'/helhed.txt';
 return {name:['Billedet','Bevægelserne','Publikum','Langtidsindtryk','Personlighed'][i],text:test&&!exists(path)?'…':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
});
const fixes=exists('live07/fixes.json')?JSON.parse(read('live07/fixes.json')):{};
const old=JSON.parse(read('live06/program.json')).segments.filter(k=>!k.route);
const before=(s,role)=>{
 if(role==='personality')return null;
 const peer=old.find(k=>k.episode===s.episode && (s.episode||s.title===k.title));
 return peer?JSON.parse(read('live06/notes/'+role+'/'+peer.n+'.json')).opinion:null
};
const archive='live07/pilot/';
const previous=program;
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(archive+'Raeveoen.html')).digest('hex'),previous.sha);
const stories=outline.map((s,i)=>({
 ...s,notes:notes.map(a=>a[i]),prior:roles.map(role=>before(s,role)),pilot:{n:s.n},
 change:fixes[s.id+1]?.[1]||'',fixAt:fixes[s.id+1]?.[0],
 arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
for(const r of stories)if(r.change)assert(r.fixAt>=0&&r.fixAt<(r.frames+r.arrival)/30,'Out of time '+r.n);
const keyAt=(label,time)=>{
 const target=program.segments.find(s=>!s.bonus&&s.book.seconds+s.frames/30>time);
 const r=outline[target.n-1];
 return [label,r.n,time-r.book.seconds]
}
const weather=(name,label)=>{const s=outline.find(r=>r.sky.kind===name);return [label,s.n,s.sky.start-s.book.seconds+s.sky.duration*.31]};
const paths=[['race','Kapløb'],['dance','Et dansetrin'],['breeze','Vindstød'],['tracks','Fodspor'],['salute','Et vink'],['wait','Vent på mig'],['stroll','I ro og mag']].map(([key,title])=>{
 const cut=program.segments.filter(k=>k.route?.style===key).sort((a,b)=>b.frames-a.frames)[0];
 return [title,cut.n,outline[cut.n-1].frames/30-.6]
});
const trail=[
 ['En ny ven',['I vandet',1,5.3],['I spanden',2,9.3],['Tre skygger',3,10.2],['Den første gave',5,9]],
 ['Næste dag',['Det klør',6,3.8],['Nøddetårnet',7,12.1],['Vandkamp',10,7.2]],
 ['Her bor vi tre',['Vinden',13,5.5],['Regnen',14,6.1],['Månen',15,9.3],['Hjemme',17,12.4]],
 ['Nattegæster',['Stjerneræven',18,.5],['Lysgopler',59,1.7],['Fem timer',69,11.1]],
 ['Strandpost',['En tegning',21,6.6],['Båden vugger',22,4.8],['Svaret',23,9.6]],
 ['Lys i vandet',['Spor af morild',24,11.7],['Alle bådene',25,12.6],['Søstjernen',26,3.8]],
 ['Sandslottet',['Kani bygger',26,12],['De går videre',27,.3],keyAt('Vandet når op',IslandLife.flood(outline[26].book.castle)-.6)],
 ['Støvlen',['En fangst',30,11.3],['Ved trappen',31,3.8],['I blomst',37,8]],
 ['Kronen',['En konge',46,10.4],['En gåtur',46,20.2],['Med på tur',47,2]],
 ['Palmen',['Drevet i land',1,2.1],['Seks dage efter',69,2]],
 ['Hav og himmel',weather('aurora','Nordlys'),weather('meteor','Stjerneskud'),weather('whale','Hvalbesøg')],
 ['Gåture',...paths]
];
const mentioned=exists('live07/favorites.json')?JSON.parse(read('live07/favorites.json')):[[],[],[],[],[]];
const root='../outputs/Raeveoen-07/';
const code=fs.readFileSync(process.env.ISLE07_DEV||'../outputs/Raeveoen-07/Raeveoen.html','utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const load=name=>fs.readFileSync('src/'+name+'.js','utf8');
const sourceNames=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','secrets','end-stories','tidemarks'];
const island=sourceNames.map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
// A shared path for the optional inspection lens. Smooth only inside a
// chapter, including its walk. No access to the actual island's preferences.
const boxes=test&&!exists('live07/frames/boxes.json')?program.segments.map(s=>({frame:s.first,num:s.frames,x:180,y:140,width:320,height:180})):JSON.parse(read('live07/frames/boxes.json'));
const lensScale=[];
const focus=outline.map(s=>{
 const end=s.first+s.frames+stories[s.n-1].arrival;
 const samples=boxes.filter(b=>b.frame>=s.first&&b.frame<end);
 assert.equal(samples.reduce((t,b)=>t+b.num,0),end-s.first);
 const clamp=(i,l,h)=>Math.max(l,Math.min(i,h));
 // Choose one lens per chapter so the framing stays calm when props
 // appear for only a few frames. Use the same lens for both versions.
 const span=samples.filter(b=>b.frame<s.first+s.frames).map(b=>b.width).sort((a,b)=>a-b);
 const zoom=clamp(Math.floor(12800/(span[Math.ceil(span.length*.85)-1]+24))/20,1.35,2);
 lensScale.push(zoom);
 return samples.map((b,j)=>{
   const center=(axis,length,max)=>{
     let sum=0;
     for(let k=-2;k<=2;k++){
       const q=samples[clamp(j+k,0,samples.length-1)];
       sum+=(3-Math.abs(k))*(q[axis]+q[length]/2);
     }
     return Math.round(clamp(100*(zoom*sum/(9*max)-.5)/(zoom-1),0,100)*100)/100
   };
   return [b.frame-s.first+b.num/2,center('x','width',640),center('y','height',360)]
 })
});
const details=null;
if(details){
 assert.equal(details.sha,program.sha);
 for(const r of details.clips){
   assert.equal(r.notes.length,4);assert(!stories[r.n-1].again);
   stories[r.n-1].again=r
 }
}
// Use the very cues embedded by movie.cjs. A file:// media element can
// expose zero TextTracks despite the four mov_text streams in the MP4.
const tracks=roles.map((role,i)=>{
 const file='live07/'+role+'.srt';
 if(test&&!exists(file))return [];
 const clock=time=>{
   const m=time.match(/^(\d\d):(\d\d):(\d\d),(\d\d\d)$/);assert(m);
   return +m[4]+1000*(+m[3]+60*(+m[2]+60*(+m[1])))
 };
 let last=0;
 const cues=read(file).replace(/\r/g,'').split(/\n{2,}/).map((part,k)=>{
   const [key,interval,...lines]=part.split('\n');
   assert.equal(+key,k+1);
   const [begin,end]=interval.split(' --> ').map(clock);
   assert(begin>=last&&end>begin&&end<=1000*program.seconds);
   assert(lines.length<=2&&lines.every(line=>line.length<=43&&line.trim().length));
   last=end;
   return [begin,end,lines.join('\n')]
 });
 if(!test){
   const normalize=s=>s.replace(/\s/g,'');
   for(const [j,s] of outline.entries()){
     const t=Math.round(s.first*1000/program.fps),end=Math.round((outline[j+1]?.first??program.total)*1000/program.fps);
     const lines=cues.filter(c=>c[0]>=t&&c[1]<=end);
     assert.equal(normalize(lines.map(c=>c[2]).join(' ')),normalize(notes[i][j].opinion))
   }
 }
 return cues
});
// Recompute the new walk endpoints independently. A new pose may change a
// route's length. Scale its pace to the screening clock so frames, lighting,
// comments and the two views still follow the same 30 fps timeline.
const latest=JSON.parse(require('node:child_process').execFileSync(process.execPath,['-e',
  "const {segments}=require('./live07/project.cjs');process.stdout.write(JSON.stringify(segments.map(s=>[s.n,s.id,s.route])))"],
  {encoding:'utf8',env:{...process.env,ISLE07_DEV:root+'Raeveoen.html'}}));
assert.equal(latest.length,program.segments.length);
const projected=program.segments.map((v,i)=>{
 const [n,id,route]=latest[i];
 assert(v.n===n&&v.id===id&&!!v.route===!!route);
 if(!route)return v;
 assert.equal(v.route.story,route.story);
 return {...v,route:{...route,seconds:v.route.seconds}}
});
const data={stories,judges,trail,mentioned,focus,lensScale,tracks,segments:projected,total:program.total,fps:program.fps};
const projectionCode=(island,engine,paint)=>island+'\nfunction projection(ctx,layer,snapshot,stages){\nconst allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,touches={},visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000;\n'+engine+'\n'+paint+'\nconst worldNow=()=>world;let world;return (seg,f,fade=true)=>{world=IslandLife.sample(seg.book,seg.book.seconds+f/30,seg.wall+f*1000/30,null,seg.sky);if(!f&&seg.first&&fade){snapshot.getContext("2d").drawImage(ctx.canvas,0,0)}selected=seg.first&&fade?seg.first*1000/30:-1e6;entry=seg.entry;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {tone:liveLight(clock*1000),world}};}';
const readOld=n=>fs.readFileSync(archive+'src/'+n+'.js','utf8');
const orig=readOld('view');
const frozenCode=projectionCode(sourceNames.map(readOld).join('\n'),orig.slice(orig.indexOf('function light('),orig.indexOf('function setSize')),orig.slice(orig.indexOf('function paint('),orig.indexOf('function select(')));
const globals=Array.from(new Set(Array.from(frozenCode.matchAll(/globalThis\.(\w+)\s*=/g),x=>x[1])));
assert(globals.length>=17);
const local=globals.map(k=>'get '+k+'(){return '+k+'}, set '+k+'(v){'+k+'=v}').join(',');
const archived='const earlierCut='+JSON.stringify(previous.segments).replaceAll('<','\\u003c')+';\n'+
  'const previousProjection=(()=>{let '+globals.join(',')+';const globalThis={'+local+'};\n'+frozenCode+'\nreturn projection})();\n';
const script=archived+'const show='+JSON.stringify(data).replaceAll('<','\\u003c')+';\nconst backgrounds='+JSON.stringify(layers)+';\n'+projectionCode(island,engine,paint);
const min=Math.floor(program.seconds/60),sec=String(Math.floor(program.seconds%60)).padStart(2,'0');
const template=read('live07/report.html').replace('__WALKS__',program.segments.length-outline.length).replace('__FRAMES__',program.total.toLocaleString('da-DK')).replace('__SHEETS__',program.groups.length).replace('__END__',min+':'+sec).replace('__LENGTH__',min+' min. '+sec+' sek.');
const sample=k=>'data:image/jpeg;base64,'+fs.readFileSync(test&&!exists('live07/frames/'+k+'.jpg')?'live07/test/026.jpg':'live07/frames/'+k+'.jpg').toString('base64');
const verified=test?null:JSON.parse(read('live07/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Afspilningerne tog '+seconds(verified.screenings.first.elapsed)+' og '+seconds(verified.screenings.second.elapsed)+' sekunder. Alle fem gennemgik samtlige billedserier. Fra frigivelse til åbning af et billedark var medianen mellem '+seconds(Math.min(...Object.values(verified.agents).map(x=>x.view.median))/1000)+' og '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.view.median))/1000)+' sekunder afhængigt af dommeren. Den største forsinkelse var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.view.max))/1000)+' sekunder.':'';
const info='';
const page=template.replace('<!--GENSYN-->',()=>info).replace('/*__PLAYER__*/',()=>script).replace('/*__PAIR__*/',()=>read('live07/pair.js')).replace('/*__CAPTIONS__*/',()=>read('live07/captions.js')).replace('/*__SAMPLE__*/',()=>sample('027')).replace('/*__TOWER__*/',()=>sample('066')).replace('/*__HOME__*/',()=>sample('163')).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live07/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.reviews,350);
}
const dest=test?'live07/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));
