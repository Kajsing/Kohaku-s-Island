const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'..'));
const master=process.env.ISLE09_DEV||'live09/pilot/Raeveoen.html';
const html=fs.readFileSync(master,'utf8');
const sha=crypto.createHash('sha256').update(html).digest('hex');
// Match either screening by its HTML digest, even when the file has been copied.
function sourcesFor(hash){
 if(hash===require('./program.json').sha)return 'live09/pilot/src';
 if(hash===require('../gensyn09/program.json').sha)return 'gensyn09/pilot/src';
 return 'archive-09/src'
}
const sourceDir=process.env.ISLE09_DEV?sourcesFor(sha):'live09/pilot/src';
assert(html.includes(sourceDir==='archive-09/src'?'Kohaku’s Island 0.9':'Ræveøen 0.9'));
const src=f=>fs.readFileSync(sourceDir+'/'+f+'.js','utf8');
const code=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','sleep','midnight','dawn','rituals','secrets','end-stories','tidemarks','reef','coconut'].map(src).join('\n');
const view=src('view');
assert(html.includes(code)&&html.includes(view));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
new Function(code)();
const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
const renderer=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const fps=30,w=1280,h=720;
const make=(x=w,y=h,alpha=true)=>createCanvas(x,y).getContext('2d',{alpha});
const art=JSON.parse(html.split('const artwork=')[1].split('; const lagoon=')[0]);
const scratch=make(1,1);
const light=new Function('const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderer+';return light')();
const segments=[];let total=0;
// All 110 different scenes plus two returns on a later evening.
const inherited=require('../live08/program.json').segments.filter(r=>!r.route).map(r=>r.id>=75?r.id+15:r.id);
const sequence=[...[76,77,78,79,80,81,82,83,84,85,110,86,87,88,89,90,108,109,106,107].map(v=>v-1),...inherited,105,106,...Array(9).fill(107)];
const habits=['En vifte og to lånte kløer','Dirigenten og den store knude','Et kronblad på næsen','Til søs i søvne','Trommer og kaninører','Sømandens sæbebobler','Gruppebilledet','Et hik i konkylien','Te under blomsterparasollen'];
assert.deepEqual(sequence.slice(0,110).sort((a,b)=>a-b),Array.from({length:110},(_,i)=>i));
const scenes=reel.concat(moments),birthday=1800000000000;
const book=IslandLife.empty(birthday,7);
// A controlled replay retains the first cut's blocking time for each walk.
const timings=sourceDir==='live09/pilot/src'?null:require('./program.json').segments;
let sky=null,entry=null;
assert.equal(reel.length,90);
assert.equal(moments.length,20);
for(let i=0;i<sequence.length;i++){
  const n=i+1,r=scenes[sequence[i]],next=scenes[sequence[i+1]];
  // A second visit near the five-hour threshold is simulated for the last two interludes.
  const calendar=birthday+(n<=3?0:n<=6?1:n<=10?2:n<=15?3:n<=25?5:n<=31?6:n<=39?7:n<=45?8:n<=51?9:n<=108?10:n<=110?14:17)*86400000;
  if(n===109){book.seconds=17997;sky=null}
  if(n===113){book.seconds=18107.25;sky=null}
  if(n>=113)assert.equal((Math.floor((book.seconds+.1)/19)+17+1)%10,n-112);
  sky=IslandLife.forecast(sky,book,r.id,r.seconds,light(total/fps).night>.54);
  const push=(id,frames,route)=>{
    const wall=calendar+total*1000/fps;
    segments.push({n,id,frames,first:total,route,title:n>112?habits[n-113]:r.name,episode:r.number||0,book:{...book},sky,entry,wall,bonus:n>108});
    total+=frames;book.seconds+=frames/fps
  };
  push(r.id,r.seconds*fps,null);
  IslandLife.complete(book,r.id,0,Math.round(calendar+total*1000/fps));
  entry=null;
  if(next&&n<112&&n!==108&&n!==110){
    const route=beachRoute(scratch,r.id,next.id,total/fps,{...light(total/fps),...(timings?{world:IslandLife.sample(book,book.seconds,calendar+total*1000/fps,null,sky)}:{}),wind:.35,panorama:false,actorScale:.3},0,0);
    if(timings&&route){
       const old=timings.find(s=>s.n===n&&s.route);
       if(old)route.seconds=old.route.seconds
    }
    entry={from:r.id,length:route?.seconds??0};
    if(route)push(next.id,Math.round(route.seconds*fps),route)
  }
}
assert.equal(segments.filter(s=>!s.route).length,121);
assert.equal(new Set(segments.filter(s=>!s.route).map(s=>s.id)).size,110);
const groups=[];
for(const seg of segments){
 let steps=Math.ceil(seg.frames/(3*fps));
 let prev=0;
 for(let j=0;j<steps;j++){
   const to=j===steps-1?seg.frames:Math.round((seg.frames/fps)*(j+1)/steps)*fps;
   groups.push({k:groups.length+1,n:seg.n,walk:!!seg.route,first:seg.first+prev,local:prev,count:to-prev,end:(seg.first+to)/fps,filename:String(groups.length+1).padStart(4,'0')+'.jpg'});
   prev=to
 }
}
const format={sha,fps,w,h,total,seconds:total/fps,segments,groups};
const create=async()=>{
 const stages=await Promise.all(['day','sunset','night'].map((name,i)=>{
  const file=path.resolve('assets/'+name+'.png');assert(fs.readFileSync(file).equals(Buffer.from(art[i].split(',')[1],'base64')));
  return loadImage(file)
 }));
 const ctx=make(w,h,false),layer=make(),snapshot=createCanvas(w,h);
 const script='const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,touches={},visits=[],actorPercent=30,version=0,mode=0,previous=null,autoStart=true; let trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000;'+renderer+'\n'+paint+'\nlet world;const worldNow=()=>world;return (seg,f)=>{world=IslandLife.sample(seg.book,seg.book.seconds+f/30,seg.wall+f*1000/30,null,seg.sky);if(!f&&seg.first){snapshot.getContext("2d").drawImage(ctx.canvas,0,0);selected=seg.first*1000/30}entry=seg.entry;trip=seg.route;id=seg.id;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {...liveLight(clock*1000),world}}';
 const draw=new Function('ctx','layer','snapshot','stages',script)(ctx,layer,snapshot,stages);
 return {ctx,draw,layer}
};
module.exports={sha,fps,w,h,format,create,segments,groups,make,total,createCanvas,sourcesFor,view};
if(require.main===module){
 if(!process.env.ISLE09_DEV)fs.writeFileSync('live09/program.json',JSON.stringify(format,null,1));
 console.log(total,total/30,segments.length,groups.length,groups[0],groups.at(-1))
}
