const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'..'));
const master=process.env.ISLE08_DEV||'live08/pilot/Raeveoen.html';
const html=fs.readFileSync(master,'utf8');
const sha=crypto.createHash('sha256').update(html).digest('hex');
assert(html.includes('Ræveøen 0.8'));
const src=f=>fs.readFileSync((process.env.ISLE08_DEV?'src/':'live08/pilot/src/')+f+'.js','utf8');
const code=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','secrets','end-stories','tidemarks','reef'].map(src).join('\n');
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
// New work comes first. The numbered scenes are interleaved with fifteen pauses.
const sequence=[61,62,63,64,65,86,66,67,68,69,70,87,71,72,73,88,74,75,89,90,...[46,47,48,49,50,67,51,52,53,54,55,68,56,57,58,59,60,69,40,41,42,39,43,44,45,36,37,38,1,2,3,4,5,61,6,7,8,9,10,11,23,12,13,14,15,16,64,17,18,19,24,20,21,62,22,28,26,27,25,29,66,30,31,32,70,33,34,35,63,65].map(v=>v>60?v+15:v)].map(n=>n-1);
assert.deepEqual(sequence.slice().sort((a,b)=>a-b),Array.from({length:90},(_,i)=>i));
const scenes=reel.concat(moments),birthday=1800000000000;
const book=IslandLife.empty(birthday,7);
let sky=null,entry=null;
assert.equal(reel.length,75);
assert.equal(moments.length,15);
for(let i=0;i<sequence.length;i++){
  const n=i+1,r=scenes[sequence[i]],next=scenes[sequence[i+1]];
  // A second visit near the five-hour threshold is simulated for the last two interludes.
  const calendar=birthday+(n<=5?0:n<=11?1:n<=19?2:n<=25?3:n<=31?4:n<=88?5:9)*86400000;
  if(n===89){book.seconds=17997;sky=null}
  sky=IslandLife.forecast(sky,book,r.id,r.seconds,light(total/fps).night>.54);
  const push=(id,frames,route)=>{
    const wall=calendar+total*1000/fps;
    segments.push({n,id,frames,first:total,route,title:r.name,episode:r.number||0,book:{...book},sky,entry,wall,bonus:n>88});
    total+=frames;book.seconds+=frames/fps
  };
  push(r.id,r.seconds*fps,null);
  if(r.number)IslandLife.complete(book,r.id,0,Math.round(calendar+total*1000/fps));
  entry=null;
  if(next&&n!==88){
    const route=beachRoute(scratch,r.id,next.id,total/fps,{...light(total/fps),wind:.35,panorama:false,actorScale:.3},0,0);
    entry={from:r.id,length:route?.seconds??0};
    if(route)push(next.id,Math.round(route.seconds*fps),route)
  }
}
assert.equal(segments.filter(s=>!s.route).length,90);
assert.equal(new Set(segments.filter(s=>!s.route).map(s=>s.id)).size,90);
const groups=[];
for(const seg of segments){
 let steps=Math.ceil(seg.frames/(3*fps));
 let prev=0;
 for(let j=0;j<steps;j++){
   const to=j===steps-1?seg.frames:Math.round((seg.frames/fps)*(j+1)/steps)*fps;
   groups.push({k:groups.length+1,n:seg.n,walk:!!seg.route,first:seg.first+prev,local:prev,count:to-prev,end:(seg.first+to)/fps,filename:String(groups.length+1).padStart(3,'0')+'.jpg'});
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
module.exports={sha,fps,w,h,format,create,segments,groups,make,total,createCanvas};
if(require.main===module){
 fs.writeFileSync('live08/program.json',JSON.stringify(format,null,1));
 console.log(total,total/30,segments.length,groups.length,groups[0],groups.at(-1))
}
