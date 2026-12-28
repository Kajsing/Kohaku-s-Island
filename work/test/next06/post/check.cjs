const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../../..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const script=['island','keepsakes','head','kohaku','crab','props','fox','gull','sea','panosea','climate','stories','walk','beach','grove','evening','moments','daily','post','secrets','end-stories','tidemarks'].map(src).join('\n');
new Function(script)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const make=(w,h)=>[createCanvas(w,h).getContext('2d',{alpha:false}),createCanvas(w,h).getContext('2d')];
async function prepare(){
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
 return getRenderer(stages)
}
function test(){
 const ctx=createCanvas(384,216).getContext('2d'),opts=(actorScale,panorama,night)=>({actorScale,panorama,day:+!night,night:+night,wind:.35,track:{}});
 let samples=0,endpoints=0;const strict=+process.env.STRICT||4;
 for(const w of [false,true])for(const s of [.20,.30,.44,.60,.75,.9,1]){
  for(const entry of reel.slice(39)){
   const {id,still,seconds,number,cues}=entry;
   assert.equal(number,id+1);assert(still<seconds&&still>0);assert(cues.every(([t])=>t>=0&&t<seconds));
   let last=null;
   for(let j=0;j<=seconds*strict;j++){
    const o=opts(s,w,j%2),t=Math.min(seconds-.001,j/strict);
    playAct(ctx,id,t,t+id*13,o);
    for(let k of ['girl','crab']){
     const a=o.track[k];assert(a.x>0&&a.x<1920&&a.y>0&&a.y<1080,'Actor out of range '+JSON.stringify([s,id,t,k,a]));
     if(last)assert(Math.hypot(last[k].x-a.x,last[k].y-a.y)<1500/strict,'abrupt motion '+JSON.stringify([s,id,t,k,a,last[k]]));
    }
    last=o.track;assert.equal(ctx.getTransform().a,1);samples++
   }
   const b=beachRoute(ctx,id,(id+1)%reel.length,42,opts(s,w,true),0,0);
   if(b)assert(b.seconds>0&&b.a.crab&&b.b.girl);
   for(let at of [0,seconds-.001]){
     let previous;
     for(let [age,night,tide,wind] of [[0,0,0,.03],[24.38,1,1,.95],[3892.13,0,.4,.59]]){
      const state=opts(s,w,night);state.world={tide};state.wind=wind;
      playAct(ctx,id,at,age,state);
      if(previous)for(let k of ['girl','crab']){
       const a=state.track[k],b=previous[k];assert(Math.hypot(a.x-b.x,a.y-b.y)<.01,'Tide-dependent cut '+JSON.stringify([s,id,k,a,b]));
       endpoints++
      }
      previous=state.track
     }
   }
  }
  for(let each of Object.values(strandpost))each(ctx,undefined,undefined,s,29,1);
  assert.equal(ctx.getTransform().a,1);
 }
 console.log(samples,'samples, 20-100%, both layouts,',endpoints,'cut comparisons');
}
async function produce(...args){
 const {render,light}=await prepare(),a=make(1920,1080),b=make(2560,720);
 for(const raw of args){
  const [n,at,sz,lighting,crop,which]=raw.split(':'),r=reel[+n-1], scale=+sz||.30,tone=+lighting||r.tone||1;
  const times=at?at.split(',').map(Number):Array.from({length:12},(_,i)=>r.seconds*(i+.48)/12);
  const width=crop?556:492,height=width*9/16,rows=Math.ceil(times.length/3);
  const sheet=createCanvas(width*3,Math.ceil(rows*height+(at?0:width*3*9/32))),d=sheet.getContext('2d');
  const im=which==='wide'?b:a;
  for(const [j,t] of times.entries()){
   const world=IslandLife.sample({birth:0,offset:0,boot:0,crown:13,castle:8},25+t);
   Object.assign(world,{shell:1,boat:1,glow:1,ageDays:3});
   render(...im,r.id,t,t+r.id*13,{...light(t,tone),world, fixedLight:true},0,scale);
   let x=(j%3)*width,y=Math.floor(j/3)*height;
   if(crop){const [cx,cy,sw]=crop.split(',').map(Number); d.drawImage(im[0].canvas,cx,cy,sw,sw*9/16,x,y,width,height)}
   else d.drawImage(im[0].canvas,x,y,width,height);
   d.fillStyle='#192439dc';d.fillRect(x,y,62,20);d.fillStyle='#fff';d.font='13px Segoe UI';d.fillText(t.toFixed(2)+' s',x+5,y+14)
  }
  if(!at){
   render(...b,r.id,r.still,r.still+r.id*13,light(r.still,tone),0,scale);
   d.drawImage(b[0].canvas,0,rows*height,width*3,width*3*9/32)
  }
  const file=path.join(__dirname,n+'-'+Math.round(scale*100)+'.jpg');fs.writeFileSync(file,sheet.toBuffer('image/jpeg',96));
  console.log(file,r.name,r.seconds,scale)
 }
}
async function gallery(){
 const {render,light}=await prepare();
 let checked=0;
 for(const wide of [false,true]){
  const [w,h]=wide?[2560,720]:[1920,1080],a=make(w,h);
  const tw=wide?960:656,th=tw*h/w;
  for(const size of [.2,.3,.44,1]){
   const card=createCanvas(tw*2,th*3),d=card.getContext('2d');
   for(let i=0;i<6;i++){
    const r=reel[39+i],clock=306+r.still+i*21;
    const book={birth:0,offset:1,boot:0,crown:13,castle:8};
    const world=IslandLife.sample(book,27+r.still);
    Object.assign(world,{shell:1,boat:1,glow:1,ageDays:3});
    const palette={...light(r.still,r.tone),world,fixedLight:true};
    render(...a,r.id,r.still,clock,palette,0,size);
    d.drawImage(a[0].canvas,tw*(i%2),th*Math.floor(i/2),tw,th);
    checked++
   }
   fs.writeFileSync(path.join(__dirname,'gallery-'+(wide?'wide':'standard')+'-'+Math.round(size*100)+'.jpg'),card.toBuffer('image/jpeg',96));
  }
 }
 console.log(checked,'gallery stills rendered');
}
function repeat(){
 // Random access, including a keepsake drawn on a different context.
 const cv=createCanvas(960,540),ctx=cv.getContext('2d'),other=createCanvas(128,128).getContext('2d');
 const draw=(id,age,scale,wide)=>{
  const light={actorScale:scale,night:.75,sunset:.25,day:0,wind:.34,world:{tide:.44},panorama:wide};
  ctx.setTransform(.5,0,0,.5,0,0);ctx.clearRect(0,0,1920,1080);
  playAct(ctx,id,age,age+38,light);
  assert.equal(ctx.getTransform().a,.5);assert.equal(ctx.globalAlpha,1);
  return Buffer.from(ctx.getImageData(0,0,960,540).data)
 };
 let count=0;
 for(const wide of [false,true])for(const s of [.2,.3,1])for(const r of reel.slice(39)){
  for(const at of [.22*r.seconds,r.still,.89*r.seconds]){
   const first=draw(r.id,at,s,wide);
   draw(r.id===44?39:44,14.18,.44,!wide);
   for(const fn of Object.values(strandpost))fn(other,44,55,.41,18,.75);
   const second=draw(r.id,at,s,wide);
   assert(first.equals(second),'Unexpected order dependence in story '+r.number+' at '+at);
   count++
  }
 }
 console.log(count,'pixel-identical repeated frames with intervening scenes and keepsakes');
}
const args=process.argv.slice(2);
if(args[0]==='test')test();
else if(args[0]==='repeat')repeat();
else if(args[0]==='gallery')gallery().catch(err=>{console.error(err.message,err.stack.slice(0,520));process.exitCode=1});
else produce(...args).catch(err=>{console.error(err.message,err.stack.slice(0,520));process.exitCode=1});

