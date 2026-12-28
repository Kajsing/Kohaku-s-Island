const assert=require('node:assert/strict'),fs=require('node:fs'),{createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(__dirname+'/../../..');globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const found=fs.readFileSync('build.cjs','utf8').match(/const scripts=\[([^\]]+)\]/)[1].split("'reef'")[0];
const scripts=found.replaceAll("'","").trim().split(',').filter(Boolean).map(s=>fs.readFileSync('src/'+s+'.js','utf8')).join('\n');
new Function(scripts)();
const world=IslandLife.sample(IslandLife.empty(),240);
const fps=+(process.argv[2]||4);
let ctx=createCanvas(8,8).getContext('2d');
let count=0,cuts=0;
function balance() {
 const m=ctx.getTransform();
 assert.deepEqual([m.a,m.b,m.c,m.d,m.e,m.f],[1,0,0,1,0,0]);
 if(++count%23===0) {
  ctx.getImageData(0,0,1,1);
  ctx=createCanvas(8,8).getContext('2d')
 }
}
for(const actorScale of [.3,.45,.68,1,.25]){
 const opt={wind:actorScale*.96,actorScale,world,night:1,day:0,sunset:0,panorama:actorScale===.45};
 for(let i=75;i<80;i++){
  const p=reel[i];assert.equal(p.number,i+1);assert.equal(p.tone,3);
  const r={x:[2000,0],y:[2000,0]};let close=1e5,when=0;
  for(let f=0;f<=p.seconds*fps;f++){
   const age=Math.min(p.seconds-.001,f/fps),track={};
   playAct(ctx,i,age,age+193.3,{...opt,track});
   assert.ok(track.girl&&track.crab,p.name+' missing cast');
   if(i!==75||age>=17)assert.ok(track.sumi,p.name+' missing Sumi');
   for(const [k,v] of Object.entries(track)){
    const {x,y,s}=v;assert.ok([x,y,s].every(Number.isFinite));
    assert.ok(x>0&&x<1920&&y>0&&y<1080,[p.name,age,actorScale,k,x,y].join(', '));
    r.x=[Math.min(r.x[0],x),Math.max(r.x[1],x)];r.y=[Math.min(r.y[0],y),Math.max(r.y[1],y)];
   }
   if(track.sumi){
    const d=Math.hypot(track.sumi.x-track.crab.x,track.sumi.y-track.crab.y-42*actorScale)/actorScale;
    if(d<close){close=d;when=age}
   }
   balance()
  }
  console.log(p.number,actorScale,'x',r.x.map(Math.round),'y',r.y.map(Math.round),'closest K/S',Math.round(close),'at',when);
  const route=beachRoute(ctx,i,i+1,333,opt,0,0);
  for(let f=0;f<=fps*4;f++){
   if(route)route.age=route.seconds*f/(fps*4);
   playAct(ctx,i+1,route?0:f/fps,333+f/fps,{...opt,source:i,trip:route,carry:i+1});
   balance()
  }
  cuts++
 }
}
console.log('PASS',count,'draws and',cuts,'transitions');

