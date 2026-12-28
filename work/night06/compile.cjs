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
  2:'Fiskesnøren har fået en lys kant mod det mørke vand.',
  6:'Kig ved Kohakus fødder, når trylleriet gør Kani lillebitte.',
  7:'Kohaku vipper parasollen mod Kani. Sandet og de små skåle fanger lyset.',
  8:'Brændingen giver et større plask, når Kani svømmer væk.',
  16:'Kronen kan nu komme med på endnu flere slags gåture.',
  17:'En klo vinker frem bag bolden ved vandkanten.',
  18:'Se efter, hvad der sker med spanden til sidst.',
  19:'Himlen holder sig i ro, mens skildpadderne finder hinanden.',
  22:'Rækkefølgen af bevægelserne i reb og redningskrans er justeret.',
  26:'Blomsterne følger med videre på turen.',
  31:'Hold øje med den sidste landing på de farvede felter.',
  33:'De naturlige hvalbesøg venter nu, til trylleriet på stranden er forbi.',
  34:'Pandekagen har fået en ny bane, så den går fri af solskiven.',
  37:'Nu kan den lille skal overhale Kani på vej tilbage.',
  38:'Kanis kløer kommer lidt højere op over halespidserne.',
  40:'En ny nabo flytter ind ved vandkanten. Den trækker sig tilbage, når vandet stiger.',
  41:'En halv kokosnød kan rumme mere, end man skulle tro. Se efter den lilla skal, når de går.',
  42:'Det første af syv postkort ligger i mindebogen, når historien er slut.',
  43:'Svaret fra den anden side af revet bringer et nyt motiv til øen.',
  44:'Kani trækker et lysende spor gennem vandet. På din egen ø kan du bagefter røre ved søstjernen.',
  45:'De små både fører både brevet og svaret tilbage til stranden.'
};
const old=JSON.parse(read('live05/program.json')).segments.filter(k=>!k.route);
const before=(s,role)=>{
 const peer=old.find(k=>k.episode===s.episode && (s.episode||s.title===k.title));
 return peer?JSON.parse(read('live05/notes/'+role+'/'+peer.n+'.json')).opinion:null
};
const stories=outline.map((s,i)=>({
 ...s,notes:notes.map(a=>a[i]),prior:roles.map(role=>before(s,role)),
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
const data={stories,judges,trail,mentioned,segments:program.segments,total:program.total,fps:program.fps};
const script='const show='+JSON.stringify(data).replaceAll('<','\\u003c')+';\nconst backgrounds='+JSON.stringify(layers)+';\n'+island+'\nfunction projection(ctx,layer,snapshot,stages){\nconst allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,touches={},visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000;\n'+engine+'\n'+paint+'\nconst worldNow=()=>world;let world;return (seg,f,fade=true)=>{world=IslandLife.sample(seg.book,seg.book.seconds+f/30,seg.wall+f*1000/30,null,seg.sky);if(!f&&seg.first&&fade){snapshot.getContext("2d").drawImage(ctx.canvas,0,0)}selected=seg.first&&fade?seg.first*1000/30:-1e6;entry=seg.entry;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {tone:liveLight(clock*1000),world}};}';
const min=Math.floor(program.seconds/60),sec=String(Math.floor(program.seconds%60)).padStart(2,'0');
const template=read('live06/report.html').replace('__WALKS__',program.segments.length-outline.length).replace('__FRAMES__',program.total.toLocaleString('da-DK')).replace('__SHEETS__',program.groups.length).replace('__END__',min+':'+sec).replace('__LENGTH__',min+' min. '+sec+' sek.');
const sample='data:image/jpeg;base64,'+fs.readFileSync(test&&!exists('live06/frames/017.jpg')?'live06/test/017.jpg':'live06/frames/017.jpg').toString('base64');
const verified=test?null:JSON.parse(read('live06/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Afspilningerne tog '+seconds(verified.screenings.first.elapsed)+' og '+seconds(verified.screenings.second.elapsed)+' sekunder. Den længste ventetid mellem en færdig billedserie og en dommers afhentning var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.longestMs))/1000)+' sekunder. Alle fire gennemgik samtlige billedserier.':'';
const page=template.replace('/*__PLAYER__*/',()=>script).replace('/*__SAMPLE__*/',()=>sample).replace('/*__TIMING__*/',()=>timing);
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
