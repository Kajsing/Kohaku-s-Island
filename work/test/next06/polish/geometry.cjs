// Probe the actual prop calls in the animator. No scene instrumentation is shipped.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const parts=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','secrets','end-stories'];
if(process.env.CURRENT)parts.splice(parts.indexOf('secrets'),0,'post');
const src=f=>fs.readFileSync((process.env.CURRENT||['stories','beach','grove','evening','daily'].includes(f)?'src':'archive-05')+'/'+f+'.js','utf8');
let code=parts.map(src).join('\n'),measurements;
for(const name of ['summerHat','teaBowl','umbrella','cake']){
  const start=code.indexOf('function '+name+'(');assert(start>=0);
  const brace=code.indexOf('{',start)+1;
  code=code.slice(0,brace)+'probe("'+name+'",c.getTransform(),...arguments);'+code.slice(brace)
}
new Function('probe',code)((name,m,...args)=>(measurements[name]??=[]).push([m,...args]));
const ctx=createCanvas(1,1).getContext('2d');
let count=0;
const point=(m,x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];
const minima=new Map();
function record(key,value,...coords){
  if(!minima.has(key)||value<minima.get(key)[0])minima.set(key,[value,...coords])
}
function play(n,t,s,panorama,offset=0){
  const o={actorScale:s,panorama,sunset:1,night:0,day:0,wind:.47,track:{}};
  measurements={};
  playAct(ctx,n-1,t,t+13*n+offset,o,0);
  count++;
  return o.track
}
for(const s of Array.from({length:17},(_,j)=>(20+5*j)/100)){
  for(const wide of [false,true]){
    play(7,5.25,s,wide);
    const before=measurements.umbrella[0][3];
    const pose=play(7,14.48,s,wide);
    const [[m,p,size,a]]=measurements.umbrella;
    assert(a>before+.22);
    const tip=point(m,p[0]+size*(169*Math.cos(a)+129*Math.sin(a)),p[1]+size*(169*Math.sin(a)-129*Math.cos(a)));
    record('Cover',tip[0]-pose.crab.x,s,wide);
    const [left,right]=measurements.teaBowl;
    const dx=Math.abs(right[1]-left[1])-23*(left[3]+right[3]);
    assert(Math.abs(dx)<3&&Math.abs(right[2]-left[2])<.1);
    // At full scale the castle begins 150 units to the left of its centre.
    const start=play(7,.5,s,wide);
    record('Castle',1320-150*s-start.crab.x-67*s,s,wide);
    for(let i=0;i<65;i++){
      const t=8.35+Math.min(i/30,2.13);
      play(34,t,s,wide);
      const [[m,x,y,k]]=measurements.cake;
      const [px,py]=point(m,x,y);
      // Conservative radius. A thin pancake occupies less of the disc.
      const sun=wide?[1151,414,43]:[1151,451,25];
      const separation=Math.hypot(px-sun[0],py-sun[1])-sun[2]-102*s*k;
      record(wide?'Pancake wide':'Pancake normal',separation,s,t,px,py);
    }
  }
  for(let i=0;i<=174;i++){
    const t=8.1+i/30;
    play(24,t,s,false);
    const [[m,x,y,a,k,d]]=measurements.summerHat;
    const [px,py]=point(m,x,y);
    for(const [u,v] of [[-146,0],[146,0],[0,-96],[-248,-17],[-241,36]]){
      const yHat=py+k*s*(u*d*Math.sin(a)+v*Math.cos(a));
      record('Hat top',yHat,s,t,px,py,a,u,v);
    }
  }
}
console.log(count,'measured frames. Smallest margins in 1920 × 1080 sand coordinates');
for(const [key,mark] of minima)console.log(key,mark.map(v=>Number(v).toFixed(2)).join(', '));
for(const [key,[margin]] of minima)assert(margin>0,key+' '+margin);
