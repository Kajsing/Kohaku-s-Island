const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live08/program.json'));
const {sha,format}=require('./project.cjs');
assert.deepEqual(program,format);
const outline=program.segments.filter(s=>!s.route);
assert.equal(outline.length,90);
assert.equal(outline.filter(s=>s.episode).length,75);
assert.equal(outline[17].episode,75);
const roles=['art','motion','audience','long','personality','world'];
const grades=['favorit','virker','justér'];
const notes=roles.map(a=>outline.map(s=>{
 const path='live08/notes/'+a+'/'+s.n+'.json';
 if(test&&!exists(path))return {n:s.n,at:null,grade:null,opinion:'Afventer dommerens kommentar.'};
 const item=JSON.parse(read(path));
 assert.equal(item.n,s.n);
 assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,JSON.stringify(item));
 assert(grades.includes(item.grade),JSON.stringify(item));assert(item.opinion.length>12);
 const {views,...note}=item;return note
}));
const judges=roles.map((name,i)=>{
 const path='live08/notes/'+name+'/helhed.txt';
 return {name:['Billedet','Bevægelserne','Publikum','Langtidsindtryk','Personlighed','Øens sammenhæng'][i],text:test&&!exists(path)?'Afventer helhedsindtryk.':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
});
const fixes=exists('live08/fixes.json')?JSON.parse(read('live08/fixes.json')):{};
const old=JSON.parse(read('live07/program.json')).segments.filter(k=>!k.route);
const before=(s,role)=>{
 if(role==='world')return null;
 const peer=old.find(k=>k.episode===s.episode && (s.episode||s.title===k.title));
 return peer?JSON.parse(read('live07/notes/'+role+'/'+peer.n+'.json')).opinion:null
};
const archive='live08/pilot/';
const previous=program;
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(archive+'Raeveoen.html')).digest('hex'),previous.sha);
const stories=outline.map((s,i)=>({
 ...s,day:Math.floor((s.wall-s.book.birth)/86400000),notes:notes.map(a=>a[i]),prior:roles.map(role=>before(s,role)),pilot:{n:s.n},
 change:fixes[s.id+1]?.[1]||'',fixAt:fixes[s.id+1]?.[0],
 arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
for(const r of stories){
 assert.equal(r.prior.filter(Boolean).length,r.n<=20?0:5,'0.7 match for '+r.n);
 if(r.change)assert(r.fixAt>=0&&r.fixAt<(r.frames+r.arrival)/30,'Out of time '+r.n)
}
assert.deepEqual(stories.filter((r,i)=>i&&r.day!==stories[i-1].day).map(r=>[r.n,r.day]),[[6,1],[12,2],[20,3],[26,4],[32,5],[89,9]]);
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
 ['Sumis rev',['Havet viger',1,1.1],['Tre pletter',2,6.2],['Et brev på væggen',3,7.8],['Flyttedag',5,11]],
 ['I vandkanten',['Et spejlbillede',7,6],['Perlemålet',8,8.4],['En ny mølle',10,12.6],['På en båre',11,10.4]],
 ['Under vandet',['Første dyk',13,6.2],['Bank på',13,11.1],['Valsen',14,11],['Et vink',15,12.7]],
 ['Den sidste sten',['Bølgen',17,8.9],['En ledig plads',18,12.6],['Tre lys',18,21.5],['Tre pladser',20,8]],
 ['Fem pauser',['En bog',6,3],['En lur',12,4],['En vifte',16,7],['En perle',19,7.7],['Udsigten',20,11.8]],
 ['En ny ven',['I vandet',21,5.3],['I spanden',22,9.3],['Tre skygger',23,10.2],['Den første gave',25,9]],
 ['Næste dag',['Det klør',26,3.8],['Nøddetårnet',27,12.1],['Vandkamp',30,7.2]],
 ['Her bor vi tre',['Vinden',33,5.5],['Regnen',34,6.1],['Månen',35,9.3],['Hjemme',37,12.4]],
 ['Nattegæster',['Stjerneræven',72,8],['Lysgopler',87,1.7],['Fem timer',89,11.1]],
 ['Strandpost',['En tegning',41,6.6],['Båden vugger',42,4.8],['Svaret',43,9.6],['Hjemme hos Sumi',3,12.7]],
 ['Lys i vandet',['Spor af morild',44,11.7],['Alle bådene',45,12.6],['Søstjernen',46,3.8]],
 ['Sandslottet',['Kani bygger',46,12],['De går videre',47,.3],keyAt('Vandet når op',IslandLife.flood(outline[46].book.castle)-.6)],
 ['Støvlen',['En fangst',50,11.3],['Ved trappen',51,3.8],['I blomst',57,8]],
 ['Kronen',['En konge',66,10.4],['En gåtur',66,20.2],['Med på tur',67,2]],
 ['Palmen',['Drevet i land',1,.4],['Ni døgn efter',89,2]],
 ['Hav og himmel',weather('aurora','Nordlys'),weather('meteor','Stjerneskud'),weather('whale','Hvalbesøg')],
 ['Gåture',...paths]
];
for(const [, ...stops] of trail)for(const [label,n,t] of stops){
 const s=stories[n-1];
 assert(s&&t>=0&&t*program.fps<s.frames+s.arrival,'Invalid jump '+label);
}
const mentioned=exists('live08/favorites.json')?JSON.parse(read('live08/favorites.json')):roles.map(()=>[]);
assert.equal(mentioned.length,roles.length);
const root='../outputs/Raeveoen-08/';
const target=process.env.ISLE08_DEV||(test&&!exists(root+'Raeveoen.html')?archive:root)+'Raeveoen.html';
const code=fs.readFileSync(target,'utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const load=name=>fs.readFileSync('src/'+name+'.js','utf8');
const sourceNames=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','secrets','end-stories','tidemarks','reef'];
const island=sourceNames.map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
// A shared path for the optional inspection lens. Smooth only inside a
// chapter, including its walk. No access to the actual island's preferences.
const boxes=test&&!exists('live08/frames/boxes.json')?program.segments.map(s=>({frame:s.first,num:s.frames,x:180,y:140,width:320,height:180})):JSON.parse(read('live08/frames/boxes.json'));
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
// expose zero TextTracks despite the six mov_text streams in the MP4.
const tracks=roles.map((role,i)=>{
 const file='live08/'+role+'.srt';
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
  "const {segments}=require('./live08/project.cjs');process.stdout.write(JSON.stringify(segments.map(s=>[s.n,s.id,s.route])))"],
  {encoding:'utf8',env:{...process.env,ISLE08_DEV:target}}));
assert.equal(latest.length,program.segments.length);
const projected=program.segments.map((v,i)=>{
 const [n,id,route]=latest[i];
 assert(v.n===n&&v.id===id&&!!v.route===!!route);
 if(!route)return v;
 assert.equal(v.route.story,route.story);
 return {...v,route:{...route,seconds:v.route.seconds}}
});
const sameCut=require('node:crypto').createHash('sha256').update(code).digest('hex')===program.sha;
const data={preview:test,sameCut,stories,judges,trail,mentioned,focus,lensScale,tracks,segments:projected,total:program.total,fps:program.fps};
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
const template=read('live08/report.html').replace('__WALKS__',program.segments.length-outline.length).replace('__FRAMES__',program.total.toLocaleString('da-DK')).replace('__SHEETS__',program.groups.length).replace('__END__',min+':'+sec).replace('__LENGTH__',min+' min. '+sec+' sek.');
// Identify each sheet by its actual place in the pilot. Never substitute
// another illustration when rendering a preview before the film is ready.
const samples=[
 [3,14.4,'Et brev på revet','To breve svæver over vennerne. På det ene er Kohaku og Kani, på det andet Sumi og en søstjerne.'],
 [13,14.1,'Gennem boblen','Kohaku, Kani og Sumi møder en fisk under vandet.'],
 [18,23.5,'Tre lys i måneskin','Tre lys samles over vennerne på stenene ved vandet.']
].map(([n,t,label,alt])=>{
 const r=stories[n-1],frame=Math.round(t*program.fps);
 const g=program.groups.find(k=>k.n===n&&!k.walk&&k.local<=frame&&frame<k.local+k.count);
 assert(g,'Missing sheet for chapter '+n);
 const file='live08/frames/'+g.filename;
 const image=test&&!exists(file)?'<p>Billedarket er på vej.</p>':
   '<div class="sheet"><button aria-label="Skift mellem tilpasset visning og original størrelse" aria-pressed="false">'+
   '<img alt="'+alt+'" src="data:image/jpeg;base64,'+fs.readFileSync(file).toString('base64')+'"></button></div>'+
   '<div class="sampleActions"><span>Tryk på arket for at se det i fuld størrelse.</span><button data-frame="'+g.first+'">▶ Se i afspilleren</button></div>';
 return '<details><summary>'+label+'</summary><p><strong>Kapitel '+String(n).padStart(2,'0')+' · '+r.title+'</strong>　'+g.local/program.fps+'–'+(g.local+g.count)/program.fps+' sek.</p>'+image+'</details>'
}).join('\n');
const verified=test?null:JSON.parse(read('live08/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Afspilningerne tog '+seconds(verified.screenings.first.elapsed)+' og '+seconds(verified.screenings.second.elapsed)+' sekunder. Alle seks gennemgik samtlige billedserier. Fra frigivelse til åbning af et billedark var medianen mellem '+seconds(Math.min(...Object.values(verified.agents).map(x=>x.view.median))/1000)+' og '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.view.median))/1000)+' sekunder afhængigt af dommeren. Den største forsinkelse var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.view.max))/1000)+' sekunder.':'';
const page=template.replace('/*__PLAYER__*/',()=>script).replace('/*__PAIR__*/',()=>read('live08/pair.js')).replace('/*__CAPTIONS__*/',()=>read('live08/captions.js')).replace('<!--SHEETS-->',()=>samples).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live08/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.reviews,540);assert.equal(verified.sha,sha);
 assert.deepEqual(Object.keys(verified.agents).sort(),[...roles].sort());
}
const dest=test?'live08/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));
