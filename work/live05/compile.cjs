const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const test=process.argv.includes('--preview');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),exists=fs.existsSync;
const program=JSON.parse(read('live05/program.json'));
const {sha,format}=require('./project.cjs');
assert.deepEqual(program,format);
const outline=program.segments.filter(s=>!s.route);
const roles=['art','motion','audience','long'];
const grades=['favorit','virker','justér'];
const notes=roles.map(a=>outline.map(s=>{
 const path='live05/notes/'+a+'/'+s.n+'.json';
 if(test&&!exists(path))return {n:s.n,at:s.frames/60,grade:'virker',opinion:'…'};
 const item=JSON.parse(read(path));
 assert.equal(item.n,s.n);
 assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,JSON.stringify(item));
 assert(grades.includes(item.grade),JSON.stringify(item));assert(item.opinion.length>12);
 return item
}));
const judges=roles.map((name,i)=>{
 const path='live05/notes/'+name+'/helhed.txt';
 return {name:['Billedet','Bevægelserne','Publikum','Langtidsindtryk'][i],text:test&&!exists(path)?'…':read(path),grades:grades.map(g=>notes[i].filter(r=>r.grade===g).length)}
});
const change={
  2:'Flåddet har fået en kraftigere rød top. Hvis de fanger støvlen, står den siden ved trappen, hvor en blomst kan vokse i den.',
  3:'Kanis kløer kommer op over rævens ører. Prøv at holde øje med støvlen ved trappen, mens de løber.',
  4:'Der er kommet en pause i dansen, så man kan se, hvornår Kani overtager rytmen.',
  6:'Når Kani bliver lillebitte, får han en tydeligere kant og et varmt skær i sandet.',
  13:'Hold øje med Kanis reaktion, når ræveansigtet folder sig ud.',
  15:'Kani griber linen og hænger lige over stranden, før vinden tager fat. Kohaku bliver trukket et skridt frem.',
  16:'Kani kan nu tage kronen på igen på en senere gåtur.',
  17:'Kanis kløer er lettere at få øje på, selv når badebolden fylder det meste af billedet omkring ham.',
  19:'Unger og skjolde er blevet tydeligere, og Kani får tid til at springe fra ryggen ind på stranden.',
  24:'Kani og hatten har fået mere tid på Kohakus hoved. Se, hvordan han springer ud til siden ved landingen.',
  28:'Kani får stadig lov til at ligne en del af mønten, indtil han slipper ud.',
  31:'De rosa felter har fået en tydeligere kant. Kohaku lander lidt længere på midterfeltet, og Kanis kløer stikker frem.',
  34:'Pandekagen har fået en mere ristet kant for at kunne ses i solnedgangen.',
  36:'Slottet bliver på stranden, når vennerne går. Det forsvinder først, når vandet når op til tårnene.',
  37:'Mens Kohaku sover, undersøger Kani en musling. De to kan få hver deres lille historie, selv om de er på den samme strand.',
  38:'Halerne bevæger sig hver for sig, mens Kohaku leder. Et par kløer afslører, hvem der har gemt sig.',
  39:'De to venner ses bagfra. Hvalerne følger deres eget ur, så udsigten skifter fra gang til gang.'
};
const stories=outline.map((s,i)=>({
 ...s,notes:notes.map(a=>a[i]),prior:roles.map(role=>s.episode>0&&s.episode<=35&&role!=='long'?JSON.parse(read('live04/notes/'+role+'/'+s.episode+'.json')).opinion:null),
 change:change[s.episode]||(s.bonus?'Til denne særvisning er øens ur sat tre dage frem og tæt på fem timers samlet afspilning. I din egen udgave følger det lille træ kalenderen.':!s.episode?'Et af seks små mellemspil. I Øliv får Kohaku og Kani sådan et pusterum efter en eller to historier.':''),
 arrival:program.segments.find(r=>r.route&&r.n===s.n)?.frames??0
}));
const root='../outputs/Raeveoen-05/';
const code=fs.readFileSync('../outputs/Raeveoen-05/Raeveoen.html','utf8');
const layers=JSON.parse(code.split('const artwork=')[1].split('; const lagoon=')[0]).slice(0,3);
const load=name=>fs.readFileSync('src/'+name+'.js','utf8');
const island=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','secrets','end-stories'].map(load).join('\n');
const view=load('view');
const engine=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
assert(code.includes(island)&&code.includes(view));
const data={stories,judges,segments:program.segments,total:program.total,fps:program.fps};
const script='const show='+JSON.stringify(data).replaceAll('<','\\u003c')+';\nconst backgrounds='+JSON.stringify(layers)+';\n'+island+'\nfunction projection(ctx,layer,snapshot,stages){\nconst allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,id=0,elapsed=0,clock=0,selected=-1000000;\n'+engine+'\n'+paint+'\nconst worldNow=()=>world;let world;return (seg,f,fade=true)=>{world=IslandLife.sample(seg.book,seg.book.seconds+f/30,seg.wall+f*1000/30);if(!f&&seg.first&&fade){snapshot.getContext("2d").drawImage(ctx.canvas,0,0)}selected=seg.first&&fade?seg.first*1000/30:-1e6;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {tone:liveLight(clock*1000),world}};}';
const template=read('live05/report.html');
const sample='data:image/jpeg;base64,'+fs.readFileSync('live05/frames/017.jpg').toString('base64');
const verified=test?null:JSON.parse(read('live05/check.json'));
const seconds=x=>x.toFixed(1).replace('.',',');
const timing=verified?'Visningerne tog '+seconds(verified.elapsed)+' og '+seconds(verified.replay.elapsed)+' sekunder. Under nordlyset var tegningen op til '+seconds(verified.maxDrawDelayMs/1000)+' sekunder bagefter. Forsinkelsen blev indhentet inden første besøgs afslutning, men de to bonuskapitler tog '+seconds(verified.bonusDelay)+' sekunder ekstra. De første tre dommere genså derfor kapitel 10–21 og 44–45 i filmens tempo. Hver log viser alle 202 billedserier. Det længste ophold mellem en færdig serie og en dommers afhentning var '+seconds(Math.max(...Object.values(verified.agents).map(x=>x.longestMs))/1000)+' sekunder.':'';
const page=template.replace('/*__PLAYER__*/',()=>script).replace('/*__SAMPLE__*/',()=>sample).replace('/*__TIMING__*/',()=>timing);
new Function(page.split('<script>')[1].split('</script>')[0]);
if(!test){
 assert(!page.includes('/*__PLAYER__*/'));
 const metrics=JSON.parse(read('live05/frames/end.json'));
 assert.equal(metrics.index,program.total);assert.equal(metrics.code,0);assert.equal(metrics.sha,sha);
 assert.equal(verified.reviews,180);
}
const dest=test?'live05/test/preview.html':root+'Dommerpanelet.html';
fs.writeFileSync(dest,page);
console.log(dest,fs.statSync(dest).size,judges.map(j=>j.grades));

