const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live06/program.json'));
const {sha,format}=require('./project.cjs');
assert.deepEqual(program,format);
const outline=program.segments.filter(s=>!s.route);
const roles=['art','motion','audience','long'];
const grades=['favorit','virker','justér'];
const notes=roles.map(a=>outline.map(s=>{
 const path='live06/notes/'+a+'/'+s.n+'.json';
 if(test&&!exists(path))return {n:s.n,at:s.frames/60,grade:'virker',opinion:'…'};
 const item=JSON.parse(read(path));
 assert.equal(item.n,s.n);
 assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,JSON.stringify(item));
 assert(grades.includes(item.grade),JSON.stringify(item));assert(item.opinion.length>12);
 return item
}));
const judges=roles.map((name,i)=>{
 const path='live06/notes/'+name+'/helhed.txt';
 return {name:['Billedet','Bevægelserne','Publikum','Langtidsindtryk'][i],text:test&&!exists(path)?'…':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
});
const change={
  1:'Et lille skær på Kanis kløer gør det lettere at følge den forsvundne frokost.',
  2:'Følg skulderen, og se efter et lille glimt på tåen af støvlen.',
  6:'Kig ved Kohakus fødder, når trylleriet gør Kani lillebitte.',
  7:'Kohaku vipper parasollen mod Kani. Sandet og de små skåle fanger lyset.',
  8:'Kølvandet breder sig, selv når den lille båd standser og vender om.',
  16:'Kronen kan nu komme med på endnu flere slags gåture.',
  17:'En klo vinker frem bag bolden ved vandkanten.',
  18:'Se efter, hvad der sker med spanden til sidst.',
  19:'Himlen holder sig i ro, mens skildpadderne finder hinanden.',
  20:'En faldskærmstur skiller nu de to besøg fra havet i denne visning.',
  21:'Kohaku bøjer sig og lægger vægten ind i svinget, mens brættet løfter sig.',
  22:'Kohaku planter fødderne og strammer rebet, før kuglefisken giver efter.',
  23:'Bladene blæser videre, mens de går. Kig også på den første del af gåturen.',
  25:'Fra fugl til krabbe og tilbage igen. Tranerne sætter kurs mod havet.',
  26:'Solsikken bukker for dem, mens de går videre med hver sin lille blomst.',
  27:'Klokkerne forsvinder en ad gangen under de første skridt.',
  28:'Mønten rammer en rod, slipper Kani fri og vender tilbage til kisten.',
  31:'Strandstenene er slebet runde, og der sidder stadig sand langs kanten.',
  33:'De naturlige hvalbesøg venter nu, til trylleriet på stranden er forbi.',
  34:'Følg krummen fra mågen til Kani. På den øverste pandekage ligger nu en lille smørklat.',
  37:'Nu kan den lille skal overhale Kani på vej tilbage.',
  38:'Et par små puf til halerne røber, hvor Kani har gemt sig.',
  40:'En ny nabo flytter ind ved vandkanten. Den trækker sig tilbage, når vandet stiger.',
  41:'En halv kokosnød kan rumme mere, end man skulle tro. Se efter den lilla skal, når de går.',
  42:'Det første af syv postkort ligger i mindebogen, når historien er slut.',
  43:'Kohaku gør klar til at gribe kuverten, før den når frem. Se, hvad blæksprutten har tegnet.',
  44:'Kani trækker et lysende spor gennem vandet. På din egen ø kan du bagefter røre ved søstjernen.',
  45:'Natten holder sig gennem hele gåturen fra de lysende bølger til de små både.'
};
const old=JSON.parse(read('live05/program.json')).segments.filter(k=>!k.route);
const before=(s,role)=>{
 const peer=old.find(k=>k.episode===s.episode && (s.episode||s.title===k.title));
 return peer?JSON.parse(read('live05/notes/'+role+'/'+peer.n+'.json')).opinion:null
};
const archive='night06/pilot/',jury=archive+'jury/';
const previous=JSON.parse(read(jury+'program.json')),audited=JSON.parse(read(jury+'check.json'));
assert.equal(audited.reviews,204);
assert.equal(audited.sha,previous.sha);
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(archive+'Raeveoen.html')).digest('hex'),previous.sha);
function earlier(s){
 // Match by story ID. The two cuts put several scenes in a different order.
 const r=previous.segments.find(k=>!k.route&&s.id===k.id);
 assert.equal(s.title,r.title);assert.equal(s.frames,r.frames);
 return {n:r.n,notes:roles.map(role=>{
   const note=JSON.parse(read(jury+'notes/'+role+'/'+r.n+'.json'));
   assert.equal(note.n,r.n);assert(grades.includes(note.grade));return note
 })}
}
const stories=outline.map((s,i)=>({
 ...s,notes:notes.map(a=>a[i]),prior:roles.map(role=>before(s,role)),pilot:earlier(s),
 change:change[s.episode]||(s.bonus?'Her er øens ur sat seks dage frem. De to sidste mellemspil viser også det sjældne besøg efter fem timers afspilning.':s.id===46?'Kani får sit eget svar på Kohakus stræk.':s.id===50?'Kohaku og Kani hilser lidt mere højtideligt på hinanden.':''),
 arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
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
 ['En ny nabo',['Kapløbet',1,10.6],['Gemmeleg',2,9.3],['I sandet',3,.8]],
 ['Strandpost',['En tegning',3,6.6],['Båden vugger',4,4.8],['Svaret',5,9.6]],
 ['Lys i vandet',['Spor af morild',6,11.7],['Alle bådene',7,12.6],['Søstjernen',8,3.8]],
 ['Sandslottet',['Kani bygger',8,12],['De går videre',9,.3],keyAt('Vandet når op',IslandLife.flood(outline[8].book.castle)-.6)],
 ['Støvlen',['En fangst',12,11.3],['Ved trappen',13,3.8],['I blomst',19,8]],
 ['Kronen',['En konge',28,10.4],['En gåtur',28,20.2],['Med på tur',29,2]],
 ['Palmen',['Drevet i land',1,2.1],['Seks dage efter',50,2]],
 ['På himlen',weather('aurora','Nordlys'),weather('meteor','Stjerneskud'),['Fem timer',50,12.1]],
 ['Gåture',...paths]
];
const mentioned=exists('live06/favorites.json')?JSON.parse(read('live06/favorites.json')):[[],[],[],[]];
const root='../outputs/Raeveoen-06/';
const code=fs.readFileSync(process.env.NIGHT06_DEV||'../outputs/Raeveoen-06/Raeveoen.html','utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const load=name=>fs.readFileSync('src/'+name+'.js','utf8');
const island=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','secrets','end-stories','tidemarks'].map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
// A shared path for the optional inspection lens. Smooth only inside a
// chapter, including its walk. No access to the actual island's preferences.
const boxes=JSON.parse(read('live06/frames/boxes.json'));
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
const details=exists('live06/closeups.json')?JSON.parse(read('live06/closeups.json')):null;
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
 const file='live06/'+role+'.srt';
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
const data={stories,judges,trail,mentioned,focus,lensScale,tracks,segments:program.segments,total:program.total,fps:program.fps};
const frozen=read(archive+'Dommerpanelet.html');
const firstFrame=frozen.indexOf('/* Kohaku');
const playerEnd=frozen.indexOf('\n(()=>{\nconst $=q=>document');
assert(firstFrame>100000&&playerEnd>firstFrame);
const frozenCode=frozen.slice(firstFrame,playerEnd);
assert(frozenCode.includes('function projection('));
assert(frozen.includes("const backgrounds="+JSON.stringify(layers)));
const globals=Array.from(new Set(Array.from(frozenCode.matchAll(/globalThis\.(\w+)\s*=/g),x=>x[1])));
assert(globals.length>=17);
const local=globals.map(k=>'get '+k+'(){return '+k+'}, set '+k+'(v){'+k+'=v}').join(',');
// Share decoded paintings, but keep the earlier animation and its caches in
// their own closure with the exact projection used by the first jury.
const archived='const earlierCut='+JSON.stringify(previous.segments).replaceAll('<','\\u003c')+';\n'+
  'const previousProjection=(()=>{let '+globals.join(',')+';const globalThis={'+local+'};\n'+frozenCode+'\nreturn projection})();\n';
const script=archived+'const show='+JSON.stringify(data).replaceAll('<','\\u003c')+';\nconst backgrounds='+JSON.stringify(layers)+';\n'+island+'\nfunction projection(ctx,layer,snapshot,stages){\nconst allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,touches={},visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000;\n'+engine+'\n'+paint+'\nconst worldNow=()=>world;let world;return (seg,f,fade=true)=>{world=IslandLife.sample(seg.book,seg.book.seconds+f/30,seg.wall+f*1000/30,null,seg.sky);if(!f&&seg.first&&fade){snapshot.getContext("2d").drawImage(ctx.canvas,0,0)}selected=seg.first&&fade?seg.first*1000/30:-1e6;entry=seg.entry;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {tone:liveLight(clock*1000),world}};}';
const min=Math.floor(program.seconds/60),sec=String(Math.floor(program.seconds%60)).padStart(2,'0');
const template=read('live06/report.html').replace('__WALKS__',program.segments.length-outline.length).replace('__FRAMES__',program.total.toLocaleString('da-DK')).replace('__SHEETS__',program.groups.length).replace('__END__',min+':'+sec).replace('__LENGTH__',min+' min. '+sec+' sek.');
const sample='data:image/jpeg;base64,'+fs.readFileSync(test&&!exists('live06/frames/017.jpg')?'live06/test/017.jpg':'live06/frames/017.jpg').toString('base64');
const verified=test?null:JSON.parse(read('live06/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Afspilningerne tog '+seconds(verified.screenings.first.elapsed)+' og '+seconds(verified.screenings.second.elapsed)+' sekunder. Den længste ventetid mellem en færdig billedserie og en dommers afhentning var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.longestMs))/1000)+' sekunder. Alle fire gennemgik samtlige billedserier.':'';
const info=details?'<p><strong>Gensyn</strong>　Efter sidste runde så de fire dommere '+details.clips.length+' udvalgte klip i større format ved 1×. I hvert af de '+details.seconds+' sekunder fik de ét overblik i 960 × 540 og to udsnit i 352 × 198 fra filmen. De nye iagttagelser står under Før og nu. Begge runders vurderinger er bevaret. Vælg Gensyn under Alle kapitler for at finde klippene.</p>':'';
const page=template.replace('<!--GENSYN-->',()=>info).replace('/*__PLAYER__*/',()=>script).replace('/*__PAIR__*/',()=>read('live06/pair.js')).replace('/*__CAPTIONS__*/',()=>read('live06/captions.js')).replace('/*__SAMPLE__*/',()=>sample).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live06/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.reviews,204);
}
const dest=test?'live06/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));
