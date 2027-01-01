'use strict';
const {base,cut}=require('./config.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const pilot=base+'pilot/',html=fs.readFileSync(pilot+'Kohakus-Island.html','utf8');
const sha=crypto.createHash('sha256').update(html).digest('hex');
const src=f=>fs.readFileSync(pilot+'src/'+f+'.js','utf8');
const list=fs.readFileSync(pilot+'build.cjs','utf8').match(/const scripts=\[([^\]]+)\]/)[1].replaceAll("'","").split(',');
const code=list.slice(0,list.indexOf('sound')).map(src).join('\n');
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
assert.equal(reel.length,100);assert.equal(moments.length,25);
const scenes=reel.concat(moments),birthday=new Date(2026,1,16,12).getTime(),day=86400000;
const book=IslandLife.empty(birthday,7);
const inherited=require('../live09/program.json').segments.filter(r=>!r.route).map(r=>r.id>=90?r.id+10:r.id);
const sequence=[...Array.from({length:10},(_,i)=>90+i),120,121,122,123,124,...inherited];
assert.deepEqual(sequence.slice(0,125).sort((a,b)=>a-b),scenes.map(s=>s.id));
const habits=['A Fan and Two Borrowed Claws','The Conductor and the Knot','A Petal on the Nose','Sailing in Your Sleep','Drums and Rabbit Ears','The Sailor’s Bubbles','A Group Photo','A Hiccup in a Shell','Tea Under the Flower Umbrella'];
const later=[
 ...[3,7,30,100,107].map((days,i)=>({id:120,title:i===4?'A Week Away':'Day '+days,days,away:i===4?7:1,season:['spring','summer','autumn','winter','summer'][i]})),
 {id:123,title:'A Message Afloat',time:4260-7,season:'summer',pair:true},
 {id:103,title:'A Message Afloat · The Shore',season:'summer'},
 {id:96,title:'The Turtle Family',time:8030-7,season:'spring',mode:3,pair:true},
 {id:123,title:'The Turtle Family · The Last Hatchling',season:'spring',mode:3},
 {id:90,title:'The Sky Fox',time:12640-7,mode:3,season:'autumn'},
 {id:92,title:'An Eclipse',time:16249-7,mode:1,season:'spring',pair:true},
 {id:121,title:'An Eclipse · Sunlight Returns',mode:1,season:'spring'},
 {id:90,title:'Valentine’s Day',time:18900,date:[2027,1,14,19],mode:2},
 {id:124,title:'Halloween',time:19800,date:[2027,9,31,20],mode:3},
 {id:97,title:'Christmas Eve',time:20700,date:[2027,11,24,18],mode:3},
 {id:99,title:'Midnight on the Island',time:21300,date:[2028,0,1,0],mode:3,pair:true,wide:true},
 {id:123,title:'A New Year Begins',mode:3,wide:true}
];
const ordinary=sequence.length;
sequence.push(...later.map(b=>b.id));
let sky=null,entry=null,wall=0;
for(let i=0;i<sequence.length;i++){
 const n=i+1,r=scenes[sequence[i]],next=scenes[sequence[i+1]],extra=later[i-ordinary],v=n-15;
 const calendar=birthday+(v<=3?0:v<=6?1:v<=10?2:v<=15?3:v<=25?5:v<=31?6:v<=39?7:v<=45?8:v<=51?9:v<=108?10:v<=110?14:17)*day;
 const season=extra?.season??(extra?'auto':['spring','summer','autumn','winter'][Math.floor(i/13)%4]);
 if(!extra)wall=calendar+total*1000/fps;
 else if(extra.days){
    wall=birthday+extra.days*day;book.lastVisit=wall-extra.away*day;
 }else if(extra.date)wall=new Date(...extra.date).getTime();
 if(extra?.time!=null)book.seconds=extra.time;
 if(v===109){book.seconds=17997;sky=null}
 if(v===113){book.seconds=18107.25;sky=null}
 if(v>=113&&!extra)assert.equal((Math.floor((book.seconds+.1)/19)+17+1)%10,v-112);
 sky=extra?{}:IslandLife.forecast(sky,book,r.id,r.seconds,light(total/fps).night>.54);
 const mode=extra?.mode||0,wide=extra?.wide||false;
 const title=extra?.title||(v>112?habits[v-113]:r.name);
 // The date jump is a staged live calendar switch at the first new frame.
 if(cut!=='cutA'&&n===124)entry={from:34,length:0};
 if(cut!=='cutA'&&n===131)entry={from:117,length:0};
 if(cut!=='cutA'&&!extra&&entry&&segments.at(-1)?.season!==season)entry={...entry,seasonFrom:segments.at(-1).season};
 const push=(id,frames,route)=>{
    segments.push({n,id,frames,first:total,route,title,episode:r.number||0,book:{...book},sky,entry,wall,season,mode,wide,bonus:n>125});
    total+=frames;book.seconds+=frames/fps;wall+=frames*1000/fps
 };
 push(r.id,Math.round(r.seconds*fps),null);
 IslandLife.complete(book,r.id,0,Math.round(wall));book.lastVisit=Math.round(wall);
 entry=null;
 if(next&&((v<112&&v!==108&&v!==110)||extra?.pair)){
    const world=IslandLife.sample(book,book.seconds,wall,null,sky);
    Object.assign(world,IslandYear.at(world,wall,season));
    const route=beachRoute(scratch,r.id,next.id,total/fps,{...light(total/fps,mode),world,wind:.35,panorama:wide,actorScale:.3},0,0);
    entry={from:r.id,length:route?.seconds??0};
    if(route)push(next.id,Math.round(route.seconds*fps),route)
 }
}
assert.equal(new Set(segments.filter(s=>!s.route).map(s=>s.id)).size,125);
const groups=[];
for(const seg of segments){
 let steps=Math.ceil(seg.frames/(3*fps)),prev=0;
 for(let j=0;j<steps;j++){
   const to=j===steps-1?seg.frames:Math.round((seg.frames/fps)*(j+1)/steps)*fps;
   groups.push({k:groups.length+1,n:seg.n,walk:!!seg.route,first:seg.first+prev,local:prev,count:to-prev,end:(seg.first+to)/fps,filename:String(groups.length+1).padStart(4,'0')+'.jpg'});
   prev=to
 }
}
const format={sha,fps,w,h,total,seconds:total/fps,chapters:sequence.length,segments,groups};
const create=async()=>{
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map((name,i)=>{
  const file=path.resolve('assets/'+name+'.png');assert(fs.readFileSync(file).equals(Buffer.from(art[i].split(',')[1],'base64')));
  return loadImage(file)
 }));
 const ctx=make(w,h,false);
 function camera(wide){
  const width=wide?2160:w,canvas=wide?make(width,h,false):ctx,layer=make(width,h),snapshot=createCanvas(width,h);
  const init='const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),current=()=>id,touches={},visits=[],actorPercent=30,version=0,previous=null,autoStart=true,settings={season:"auto"}; let mode=0,trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000;';
  const render='let world;const worldNow=()=>world;return (seg,f)=>{const wall=seg.wall+f*1000/30;world=IslandLife.sample(seg.book,seg.book.seconds+f/30,wall,null,seg.sky);Object.assign(world,IslandYear.at(world,wall,seg.season));if(!f&&seg.first&&seg.entry){snapshot.getContext("2d").drawImage(ctx.canvas,0,0);selected=seg.first*1000/30}entry=seg.entry;trip=seg.route;id=seg.id;mode=seg.mode;clock=(seg.first+f)/30;elapsed=trip?0:f/30;if(trip)trip.age=f/30;paint(clock*1000);return {...liveLight(clock*1000),world,season:world.season}}';
  const draw=new Function('ctx','layer','snapshot','stages',init+renderer+'\n'+paint+'\n'+render)(canvas,layer,snapshot,stages);
  return (seg,f)=>{
    const info=draw(seg,f);
    if(wide){ctx.resetTransform();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#061521';ctx.fillRect(0,0,w,h);ctx.drawImage(canvas.canvas,0,(h-w/3)/2,w,w/3)}
    return info
  }
 }
 const normal=camera(false),wide=camera(true);
 return {ctx,draw:(seg,f)=>(seg.wide?wide:normal)(seg,f)}
};
module.exports={sha,fps,w,h,format,create,segments,groups,make,total,createCanvas,view,base,cut};
if(require.main===module){
 fs.writeFileSync(base+'program.json',JSON.stringify(format,null,1));
 console.log(sha,total,total/30,'seconds',segments.length,groups.length,format.chapters,'chapters')
}
