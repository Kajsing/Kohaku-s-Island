const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {createCanvas,Path2D}=require("@napi-rs/canvas");
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
process.chdir(path.join(__dirname,'../../..'));
const build=fs.readFileSync('build.cjs','utf8');
const parts=new Function('return '+build.split('const scripts=')[1].split('.map(')[0])();
const code=parts.slice(0,parts.indexOf('end-stories')+1).map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n');
new Function(code)();
const snapshot=c=>{const {a,b,c:x,d,e,f}=c.getTransform();return [a,b,x,d,e,f,c.lineWidth,c.lineCap,c.lineJoin,c.globalAlpha]};
const ctx=createCanvas(384,216).getContext('2d');
const scratch=createCanvas(1,1).getContext('2d');
ctx.lineWidth=7;ctx.lineJoin='miter';ctx.lineCap='butt';ctx.fillStyle='#fdcc88';ctx.strokeStyle='#532910';
ctx.globalAlpha=.72;ctx.translate(14,32);ctx.rotate(.152);
// @napi-rs/canvas reports the last CSS string after restore(), even when
// the correct fill and stroke are used. Compare the rendered swatch.
function swatch(){
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,50,50);
 ctx.beginPath();ctx.rect(10,10,30,30);ctx.fill();ctx.stroke();ctx.restore();
 return Buffer.from(ctx.getImageData(0,0,50,50).data)
}
const initial=snapshot(ctx),paints=swatch();
for(const mood of ['shy','happy','laugh','sleep','surprised','sad','neutral']){
 for(const s of [.2,.3,1,1.3,3]){
  const o={mood,tilt:.28,walk:.45,wave:.17,reachR:[241,85],reachL:[74,17],lookX:-1,lookY:.75,squash:.3};
  const anchors=drawSumi(ctx,153,131,s,3.98,{...o,measure:true});
  assert.deepEqual(drawSumi(ctx,153,131,s,3.98,o),anchors);assert.deepEqual(anchors.left,o.reachL);
  assert.deepEqual(anchors.right,o.reachR);assert.ok(anchors.top.every(Number.isFinite));
  assert.deepEqual(initial,snapshot(ctx));assert.equal(Buffer.compare(paints,swatch()),0);
 }
}
let count=0,probes=0,walks=0,compared=0;
for(const r of reel.slice(45,50)){
 const {id,number,seconds,still}=r;
 assert.ok(seconds>=20&&seconds<=26&&Number.isInteger(seconds));
 for(const actorScale of [.2,.3,.49,.8,1]){
  const settings={actorScale,day:0,night:.9,sunset:.1,wind:.42,world:{bond:3,friends:32767},panorama:actorScale===1||actorScale===.2};
  for(let f=0;f<=seconds*5;f++){
   const age=f/5,track={};
   playAct(scratch,id,age,age+13.41,{...settings,track});
   assert.ok(track.girl&&track.crab);
   for(const role of Object.values(track)){
    assert.ok(role.s>0&&role.x>0&&role.x<1920&&role.y>0&&role.y<1080,'actor bounds '+JSON.stringify({number,age,actorScale,role}))
   }
   count++;
   if(f===0||f===seconds*5){assert.equal(!!track.sumi,number>=49||(number===48&&age===seconds));probes++}
  }
  for(const other of [44,45,46,47,48,49,50,59]){
   if(other>=reel.length||other===id)continue;
   const trip=beachRoute(scratch,id,other,110.8,settings,0,0);
   if(!trip)continue;
   assert.ok(Number.isFinite(trip.seconds)&&trip.seconds>0);
   for(const fraction of [0,.5,1]){
    playAct(scratch,other,0,110.8+trip.seconds*fraction,{...settings,trip:{...trip,age:fraction*trip.seconds}});
    walks++;
   }
  }
  const draw=age=>{
   ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
   ctx.clearRect(0,0,384,216);ctx.scale(.2,.2);
   const before=snapshot(ctx);
   playAct(ctx,id,age,age+32.8,settings);
   assert.deepEqual(snapshot(ctx),before);
   return Buffer.from(ctx.getImageData(0,0,384,216).data)
  };
  const expected=draw(still);draw(seconds-1.11);draw(1.37);
  assert.equal(Buffer.compare(expected,draw(still)),0,'seek '+number+' '+actorScale);compared++;
 }
 console.log(number,r.name,'OK')
}
console.log({rigPoses:35,frames:count,endpoints:probes,transitionSamples:walks,seekComparisons:compared});

