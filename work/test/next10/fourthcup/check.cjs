'use strict';
// node test/next10/fourthcup/check.cjs [96..100] [scale] [seconds...]
// With no arguments, probe all five stories plus the adjoining walks.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const read=f=>fs.readFileSync(f,'utf8');
const modules=read('build.cjs').split('const scripts=[')[1].split("'sound'")[0].replaceAll("'",'').split(',').filter(Boolean);
const source=modules.map(f=>read('src/'+f+'.js')).join('\n');
new Function(source)();
const view=read('src/view.js');
const render=new Function('stages','const settings={season:"spring"},allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+view.slice(view.indexOf('function render('),view.indexOf('function setSize'))+';return render');
const make=(x=1920,y=1080)=>createCanvas(x,y).getContext('2d');
const episodes=reel.filter(k=>k.number>=96&&k.number<=100);
const args=process.argv.slice(2);
if(!args.length){
 const probe=make(3,3);
 assert.deepEqual(episodes.map(e=>e.number),[96,97,98,99,100]);
 let frames=0,walks=0;
 const handoff=new Map();
 for(const episode of episodes){
   assert.equal(episode.number,episode.id+1);
   assert(episode.still>0&&episode.still<episode.seconds);
   const measurements=[];
   for (const actorScale of [.2,.3,.45,.65,1]){
     for(let f=0;f<=episode.seconds*30;f+=3){
       const track={},t=f/30;
       playAct(probe,episode.id,t,t+1,{wind:.25,actorScale,track,world:null},0);
       const m=probe.getTransform();
       assert.deepEqual([m.a,m.b,m.c,m.d,m.e,m.f],[1,0,0,1,0,0]);
       for(const k of ['girl','sumi','crab']){
         const p=track[k];assert(p,episode.name+' '+k+' '+t);assert(Number.isFinite(p.x+p.y+p.s));
         assert(p.x>=30&&p.x<=1890&&p.y>=100&&p.y<=1040,[episode.number,actorScale,t,k,p.x,p.y].join(' '));
       }
       if(!f||f===episode.seconds*30)measurements.push(track);
       if(episode.number===99&&f===episode.seconds*30)handoff.set(actorScale,track);
       if(episode.number===100&&!f)assert.deepEqual(track,handoff.get(actorScale),'Gift handoff at '+actorScale);
       frames++;
     }
     const next=episode.number%100;
     const o={wind:.24,actorScale,world:IslandLife.sample(IslandLife.empty(),240)};
     const route=beachRoute(probe,episode.id,next,19,o,0,0);
     if(episode.number===99){
       assert.equal(route,null,'No walk between the gift and the cup');
       playAct(probe,next,.25,19.25,{...o,carry:99},0);
       continue
     }
     assert(route,'Expected walk after '+episode.number+' at '+actorScale);
     assert(Number.isFinite(route.seconds)&&route.seconds>0);
     for(const q of [0,.03,.37,.74,.995]){
       route.age=q*route.seconds;
       playAct(probe,next,0,19+route.age,{...o,trip:route},0)
     }
     walks++;
   }
   console.log(episode.number,episode.name,episode.seconds,episode.still,measurements.length,'cast endpoints')
 }
 console.log('PASS',frames,'sampled frames,',walks,'walks and',handoff.size,'seamless handoffs')
}else(async()=>{
 const n=+args.shift(),sc=+args.shift()||.3;
 const a=episodes.find(x=>x.number===n);
 const wide=!!process.env.WIDE;
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage('assets/'+f+'.png')));
 const paint=render(stages);
 const walk=!!process.env.WALK;
 const probe=make(3,3);
 const route=walk&&beachRoute(probe,a.id,a.number%100,89,{wind:.25,actorScale:sc,panorama:wide},0,0);
 const g=wide?make(2880,810):make(),l=make(g.canvas.width,g.canvas.height);
 const times=args.length?args.map(Number):Array.from({length:12},(_,i)=>(i+.5)*(walk?1:a.seconds)/12);
 const col=times.length<3?1:2,w=times.length>2?656:1180;
 const span=+process.env.SPAN||Math.min(g.canvas.width,wide?1340:sc>.55?1920:sc>.36?1200:1030);
 const h=Math.round(w*(+process.env.RATIO||(sc>.54?.535:.43)));
 const mid=+process.env.MID||g.canvas.width*.5,H=span*h/w,cy=+process.env.Y||Math.min(g.canvas.height-H/2,wide?485:sc>.66?542:sc>.45?662:715);
 const coll=make(w*col,h*Math.ceil(times.length/col));
 const world=IslandLife.sample(IslandLife.empty(),240);
 Object.assign(world,{afterDark:'',rain:0,event:'',phase:0,night:0,home:5,growth:1,nestDays:5,age:132,boot:83,bloom:1});
 for(const [i,t] of times.entries()){
  const age=route?t*route.seconds:t;
  const previous=walk?{source:a.id,trip:route?{...route,age}:null,carry:route?0:n}:{};
  paint(g,l,walk?a.number%100:a.id,route?0:age,89+age,{day:+(a.tone===1),sunset:+(a.tone===2),night:+(a.tone===3),world:{...world,sec:240+age},...previous},0,sc);
  const x=w*(i%col),y=h*Math.floor(i/col);
  coll.drawImage(g.canvas,mid-span*.5,cy-H*.5,span,H,x,y,w,h);
  coll.fillStyle='#452448';coll.fillRect(x,y,59,23);coll.fillStyle='#ffffe3';coll.font='16px sans-serif';coll.fillText(t.toFixed(2),x+6,y+17)
 }
 fs.writeFileSync(path.join(__dirname,'story'+n+'.jpg'),coll.canvas.toBuffer('image/jpeg',96));
})().catch(err=>{console.error(err.stack?.slice(0,800));process.exitCode=1});
