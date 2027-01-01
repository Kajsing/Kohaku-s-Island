'use strict';
// A returning visitor has one cushion. Trace its centre across the scenery,
// the stage, and the walk, including the instant its painter changes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const read=f=>fs.readFileSync(f,'utf8');
const modules=read('build.cjs').split('const scripts=[')[1].split("'sound'")[0].replaceAll("'",'').split(',').filter(Boolean);
const source=modules.map(f=>read('src/'+f+'.js')).join('\n');
const injection='function picnicPillow(x,y,scale=1,angle=0,press=0,fill=1){';
assert(source.includes(injection));
const seats=[];
new Function('trace',source.replace(injection,injection+'trace(c,x,y,scale)'))((ctx,x,y,s)=>{
 const m=ctx.getTransform();
 seats.push([x*m.a+y*m.c+m.e,x*m.b+y*m.d+m.f,s*m.a,ctx.globalAlpha])
});
const probe=createCanvas(8,8).getContext('2d');
const world={...IslandLife.sample(IslandLife.empty(),240),guestLevel:4,progress:0};
let count=0;
for(const actorScale of [.2,.3,.45,.65,1])for(const panorama of [false,true]){
 const options={wind:.24,actorScale,world,panorama};
 const route=beachRoute(probe,97,98,19,options,0,0);
 assert(route);
 function sample(id,t,add={}){
   const o={...options,...add};
   seats.length=0;
   IslandYear.shore(probe,240+t,o,id,t,1);
   playAct(probe,id,t,240+t,o,0);
   assert.equal(seats.length,1,JSON.stringify({id,t,actorScale,panorama,seats}));
   const [x,y,s,a]=seats[0];
   assert(Number.isFinite(x+y+s+a)&&a>.95);
   count++;
   return [x,y,s]
 }
 const palm=sample(97,3);
 assert.deepEqual(palm.slice(0,2),[1512,745]);
 const close=(a,b)=>a.forEach((v,i)=>assert(Math.abs(v-b[i])<.01,[a,b,i].join(' ')));
 close(sample(97,4.42),palm);
 const onStage=sample(97,30.99);
 assert(Math.abs(onStage[0]-940-39*actorScale)<.01);
 const span=Math.min(3.35,.93*route.seconds);
 for(const q of [0,.25,.5,.75,.99999,1]){
    const moving=sample(98,0,{trip:{...route,age:span*q}});
    const straight=sample(98,2.78*q,{carry:98});
    if(!q){close(moving,onStage);close(straight,onStage)}
    if(q>.99){close(moving,palm);close(straight,palm)}
 }
}
console.log('PASS',count,'single cushion frames across sizes, layouts, walks and direct cuts');
// The hermit is opaque while walking. Its hit area disappears under the water.
let previous=0;
for(let step=0;step<=100;step++){
 const w={shell:54,sec:28,tide:step/100};
 const p=Strandspor.positions(w,90,null,.3,14).find(x=>x.kind==='shell');
 if(!p){assert(step>=96);continue}
 assert.equal(p.opacity,1);assert(p.under>=previous);previous=p.under;
 if(p.under>.89)assert.notEqual(Strandspor.hit({world:w,no:90,actorScale:.3,age:14},p.x,p.y),'shell')
}
assert(previous>.99);
console.log('PASS Hermit submerges and ceases to be tappable at high tide');
