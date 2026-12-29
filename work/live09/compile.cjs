const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live09/program.json'));
const candidate=process.env.ISLE09_DEV;
delete process.env.ISLE09_DEV;
const {sha,format,sourcesFor}=require('./project.cjs');
assert.deepEqual(program,format,'Stale program.json');
const outline=program.segments.filter(s=>!s.route);
assert.equal(outline.length,121);
assert.equal(outline.filter(s=>s.episode).length,90);
assert.equal(outline[15].episode,90);
assert.equal(new Set(outline.map(r=>r.id)).size,110);
const roles=['art','motion','audience','long','personality','world','story'];
const grades=['favorit','virker','justér'];
const names=['Billedet','Bevægelserne','Publikum','Langtidsindtryk','Personlighed','Øens sammenhæng','Fortælleren'];
function round(base){
 const notes=roles.map(a=>outline.map(s=>{
   const path=base+'/notes/'+a+'/'+s.n+'.json';
   if(test&&!exists(path))return {n:s.n,at:null,grade:null,opinion:'Afventer dommerens kommentar.'};
   const item=JSON.parse(read(path));
   assert.equal(item.n,s.n);
   assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,path+' time');
   assert(grades.includes(item.grade),path+' grade');assert(item.opinion.length>12);
   const {views,...note}=item;return note
 }));
 const judges=roles.map((name,i)=>{
   const path=base+'/notes/'+name+'/helhed.txt';
   return {name:names[i],text:test&&!exists(path)?'Afventer helhedsindtryk.':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
 });
 const file=base+'/favorites.json';
 const mentioned=test&&!exists(file)?roles.map(()=>[]):JSON.parse(read(file));
 assert.equal(mentioned.length,roles.length);
 for(const list of mentioned){
   if(!test)assert.equal(list.length,2);
   assert(list.every(n=>Number.isInteger(n)&&n>=1&&n<=outline.length))
 }
 return {notes,judges,mentioned}
}
const {notes,judges,mentioned}=round('live09'),again=round('gensyn09');
const fixes=exists('live09/fixes.json')?JSON.parse(read('live09/fixes.json')):{};
const old=JSON.parse(read('live08/program.json')).segments.filter(k=>!k.route);
const before=(s,role)=>{
 if(role==='story'||s.n<=20||s.n>110)return null;
 const peer=old[s.n-21];
 assert.equal(peer.episode,s.episode);assert.equal(peer.title,s.title);
 return JSON.parse(read('live08/notes/'+role+'/'+peer.n+'.json')).opinion
};
const archive='live09/pilot/';
const previous=program;
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(archive+'Raeveoen.html')).digest('hex'),previous.sha);
const key=s=>s.n>110?s.n:s.id+1;
const stories=outline.map((s,i)=>({
 ...s,fixID:key(s),again:{notes:again.notes.map(a=>a[i])},day:Math.floor((s.wall-s.book.birth)/86400000),notes:notes.map(a=>a[i]),prior:roles.map(role=>before(s,role)),pilot:{n:s.n},
 change:fixes[key(s)]?.[1]||'',fixAt:fixes[key(s)]?.[0],
 arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
for(const r of stories){
 assert.equal(r.prior.filter(Boolean).length,r.n<=20||r.n>110?0:6,'0.8 match for '+r.n);
 if(r.change)assert(r.fixAt>=0&&r.fixAt<(r.frames+r.arrival)/30,'Out of time '+r.n)
}
assert.deepEqual(stories.filter((r,i)=>i&&r.day!==stories[i-1].day).map(r=>[r.n,r.day]),[[4,1],[7,2],[11,3],[16,5],[26,6],[32,7],[40,8],[46,9],[52,10],[109,14],[111,17]]);
function makeTrail(program,lighting) {
const outline=program.segments.filter(k=>!k.route);
const idleLight=new Function('seg','elapsed',`const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>seg.id,entry=seg.entry,trip=null,clock=seg.first/30+elapsed,mode=0,previous=null;
${lighting.slice(lighting.indexOf('function light('),lighting.indexOf('function render('))}
return liveLight(clock*1000).night`);
const dark=[];
for(const [kind,label] of [['cometFox','Stjerneræven'],['lanterns','Lysgopler']]){
 let best=null,detail=null;
 for(const seg of outline){
   if(seg.id>=75&&seg.id<90||seg.id>=105)continue;
   if(kind==='lanterns'?[54,8,2,32,24,48].includes(seg.id):[19,44].includes(seg.id))continue;
   for(let f=12;f<seg.frames-9;f+=15){
     const t=f/program.fps,w=IslandLife.sample(seg.book,seg.book.seconds+t,seg.wall+t*1000,null,seg.sky);
     if(w.afterDark!==kind||idleLight(seg,t)<.73)continue;
     const delta=Math.abs(w.afterPhase-(kind==='lanterns'?.45:.60));
     if(!best||delta<detail){best=[label,seg.n,t];detail=delta}
   }
 }
 if(best)dark.push(best)
}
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
 ['Hun sover',['Er vi sikre?',1,8.5],['Sløjfen',2,9.5],['Listefødder',3,9],['Penslen',4,13],['På toppen',5,17]],
 ['Midnat',['Krabberæs',6,9],['Morild',7,12],['På gyngen',9,11],['Månen',10,15]],
 ['Hjemme hos Kani',['En kokosnød',4,1.4],['En krone',8,14],['Lys i vinduet',11,9.8],['Efter fem døgn',16,4]],
 ['Næste morgen',['Oprydning',12,9.7],['De tre haler',13,10],['Morgenmad',14,14.4],['Portrættet',15,10.77],['Hun ved det',16,26.18]],
 ['Små vaner',['Fem minutter',17,8.9],['Gør som mig',18,12.6],['Bølgen',19,3.8],['Tre aftryk',20,11.8]],
 ['17 døgn senere',['Kani husker',111,2.1],['Otte arme',111,7.36],['Aftrykkene lyser',112,6]],
 ['Ni små gensyn',...outline.slice(112).map(r=>[r.title,r.n,6.43])],
 ['Sumis rev',['Havet viger',21,1.1],['Tre pletter',22,6.2],['Et brev på væggen',23,7.8],['Flyttedag',25,11]],
 ['I vandkanten',['Et spejlbillede',27,6],['Perlemålet',28,8.4],['En ny mølle',30,12.6],['På en båre',31,10.4]],
 ['Under vandet',['Første dyk',33,6.2],['Bank på',33,11.1],['Valsen',34,11],['Et vink',35,12.7]],
 ['Den sidste sten',['Bølgen',37,8.9],['En ledig plads',38,12.6],['Tre lys',38,21.5],['Tre pladser',40,8]],
 ['Fem pauser',['En bog',26,3],['En lur',32,4],['En vifte',36,7],['En perle',39,7.7],['Udsigten',40,11.8]],
 ['En ny ven',['I vandet',41,5.3],['I spanden',42,9.3],['Tre skygger',43,10.2],['Den første gave',45,9]],
 ['Næste dag',['Det klør',46,3.8],['Nøddetårnet',47,12.1],['Vandkamp',50,7.2]],
 ['Her bor vi tre',['Vinden',53,5.5],['Regnen',54,6.1],['Månen',55,9.3],['Hjemme',57,12.4]],
 ['Nattegæster',...dark,['Fem timer',109,11.1]],
 ['Strandpost',['En tegning',61,6.6],['Båden vugger',62,4.8],['Svaret',63,9.6],['Hjemme hos Sumi',23,12.7]],
 ['Lys i vandet',['Spor af morild',64,11.7],['Alle bådene',65,12.6],['Søstjernen',66,3.8]],
 ['Sandslottet',['Kani bygger',66,12],['De går videre',67,.3],keyAt('Vandet når op',IslandLife.flood(outline[66].book.castle)-.6)],
 ['Støvlen',['En fangst',70,11.3],['Ved trappen',71,3.8],['I blomst',77,8]],
 ['Kronen',['En konge',86,10.4],['En gåtur',86,20.2],['Med på tur',87,2]],
 ['Palmen',['Drevet i land',1,.4],['Fjorten døgn efter',109,2]],
 ['Hav og himmel',weather('aurora','Nordlys'),weather('meteor','Stjerneskud'),weather('whale','Hvalbesøg')],
 ['Gåture',...paths]
];
for(const [, ...stops] of trail)for(const [label,n,t] of stops){
 const r=outline[n-1],walking=program.segments.find(seg=>seg.route&&seg.n===n);
 assert(r&&t>=0&&t*program.fps<r.frames+(walking?.frames??0),'Invalid jump '+label);
}
return trail
}
const root='../outputs/Raeveoen-09/';
const target=candidate||(test&&!exists(root+'Raeveoen.html')?archive:root)+'Raeveoen.html';
const code=fs.readFileSync(target,'utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const targetSha=require('node:crypto').createHash('sha256').update(code).digest('hex');
const sourceDir=sourcesFor(targetSha);
const load=name=>fs.readFileSync(sourceDir+'/'+name+'.js','utf8');
const sourceNames=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','sleep','midnight','dawn','rituals','secrets','end-stories','tidemarks','reef','coconut'];
const island=sourceNames.map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
// A shared path for the optional inspection lens. Smooth only inside a
// chapter, including its walk. No access to the actual island's preferences.
const boxes=test&&!exists('live09/frames/boxes.json')?program.segments.map(s=>({frame:s.first,num:s.frames,x:180,y:140,width:320,height:180})):JSON.parse(read('live09/frames/boxes.json'));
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
// Use the very cues embedded by movie.cjs. A file:// media element can
// expose zero TextTracks despite the seven mov_text streams in the MP4.
function captions(base,program,notes){
 const outline=program.segments.filter(k=>!k.route);
 return roles.map((role,i)=>{
 const file=base+'/'+role+'.srt';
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
}
const latest=test?JSON.parse(require('node:child_process').execFileSync(process.execPath,['-e',
  "const {format}=require('./live09/project.cjs');process.stdout.write(JSON.stringify(format))"],
  {encoding:'utf8',env:{...process.env,ISLE09_DEV:target},maxBuffer:8e6})):JSON.parse(read('gensyn09/program.json'));
assert.equal(latest.fps,program.fps);
const newer=latest.segments.filter(s=>!s.route);
assert.deepEqual(newer.map(r=>[r.n,r.id,r.frames]),outline.map(r=>[r.n,r.id,r.frames]));
for(const [i,s] of stories.entries()){
 s.again.first=newer[i].first;
 s.again.arrival=latest.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}
const tracks=captions('live09',program,notes),secondTracks=captions('gensyn09',latest,again.notes);
const sameCut=targetSha===program.sha;
const trail=makeTrail(program,fs.readFileSync(archive+'src/view.js','utf8')),secondTrail=makeTrail(latest,view);
const data={preview:test,sameCut,stories,judges,second:again.judges,secondMentioned:again.mentioned,trail,secondTrail,mentioned,focus,lensScale,tracks,secondTracks,segments:latest.segments,total:program.total,secondTotal:latest.total,fps:program.fps};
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
const template=read('live09/report.html').replace('__WALKS__',program.segments.length-outline.length).replace('__FRAMES__',program.total.toLocaleString('da-DK')).replace('__SHEETS__',program.groups.length).replace('__END__',min+':'+sec).replace('__LENGTH__',min+' min. '+sec+' sek.');
// Identify each sheet by its actual place in the pilot. Never substitute
// another illustration when rendering a preview before the film is ready.
const samples=[
 [5,17,'På toppen','Kani og Sumi ved den sovende Kohaku.'],
 [7,12.3,'Diskotek i morild','Kani og Sumi danser i det blå lys.'],
 [15,10.77,'Det hemmelige portræt','Kohaku, Kani og Sumi med nattens maleri.']
].map(([n,t,label,alt])=>{
 const r=stories[n-1],frame=Math.round(t*program.fps);
 const g=program.groups.find(k=>k.n===n&&!k.walk&&k.local<=frame&&frame<k.local+k.count);
 assert(g,'Missing sheet for chapter '+n);
 const image=(pg,dir,round)=>{
   const set=pg.groups.find(k=>k.n===n&&!k.walk&&k.local<=frame&&frame<k.local+k.count);
   const file=dir+'/frames/'+set.filename;
   if(test&&!exists(file))return '';
   const title=round?'Gensyn':'Forpremiere';
   return '<div class="sample" data-version="'+round+'"'+(round?' hidden':'')+'><div class="sheet"><button aria-label="Skift mellem tilpasset visning og original størrelse" aria-pressed="false">'+
     '<img alt="'+title+' · '+alt+'" src="data:image/jpeg;base64,'+fs.readFileSync(file).toString('base64')+'"></button></div>'+
     '<div class="sampleActions"><span>Tryk på arket for at se det i fuld størrelse.</span><button data-frame="'+set.first+'">▶ Se i afspilleren</button></div></div>'
 };
 const early=image(program,'live09',0),late=image(latest,'gensyn09',1);
 const choices=early&&late?'<div class="roundPick"><button data-sheet="0" aria-pressed="true">Forpremiere</button><button data-sheet="1" aria-pressed="false">Gensyn</button></div>':'';
 const shown=early||'<p>Billedarket er på vej.</p>';
 return '<details><summary>'+label+'</summary><p><strong>Kapitel '+String(n).padStart(2,'0')+' · '+r.title+'</strong>　'+g.local/program.fps+'–'+(g.local+g.count)/program.fps+' sek.</p>'+choices+shown+late+'</details>'
}).join('\n');
const verified=test?null:JSON.parse(read('live09/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const second=test?null:JSON.parse(read('gensyn09/check.json'));
const timing=[verified,second].map((v,i)=>{
 if(!v)return '';
 const views=Object.values(v.agents).map(x=>x.view);
 return (i?'Gensynet':'Forpremieren')+' med '+v.frames.toLocaleString('da-DK')+' billeder på '+v.groups.toLocaleString('da-DK')+' ark tog '+['first','second','third'].map(k=>{const t=v.screenings[k].elapsed;return Math.floor(t/60)+' min. '+seconds(t%60)+' sek.'}).join(', ').replace(/, (?=[^ ]+ min. [^ ]+ sek.$)/,' og ')+' for de tre hold. Fra frigivelse til åbning af et ark var medianen mellem '+seconds(Math.min(...views.map(x=>x.median))/1000)+' og '+seconds(Math.max(...views.map(x=>x.median))/1000)+' sekunder afhængigt af dommeren. Den største forsinkelse var '+seconds(Math.max(...views.map(x=>x.max))/1000)+' sekunder.'
}).join(' ');
const page=template.replace('/*__PLAYER__*/',()=>script).replace('/*__PAIR__*/',()=>read('live09/pair.js')).replace('/*__CAPTIONS__*/',()=>read('live09/captions.js')).replace('<!--SHEETS-->',()=>samples).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live09/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.sha,sha);
 assert.equal(verified.frames,program.total);assert.equal(second.frames,latest.total);
 assert.equal(second.sha,latest.sha);
 assert.equal(second.sha,targetSha,'Edited version differs from the second screening');

 for(const round of [verified,second]){
   assert.equal(round.reviews,847);
   assert.deepEqual(Object.keys(round.agents).sort(),[...roles].sort())
 }
}
const dest=test?'live09/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));
