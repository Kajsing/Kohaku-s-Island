'use strict';
// node test/next10/invitation/check.cjs
// Render the episode poses and their real outgoing walks with the same
// offscreen canvas used by the live player for endpoint measurement.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const read=file=>fs.readFileSync(path.resolve(__dirname,'../../..',file),'utf8');
const scripts=read('build.cjs').split('const scripts=[')[1].split("'sound'")[0].split(',').filter(Boolean);
new Function(scripts.map(s=>read('src/'+s.replaceAll("'",'')+'.js')).join('\n'))();
const scratch=createCanvas(2,2).getContext('2d');
const scenes=reel.slice(90,95);
assert.deepEqual(scenes.map(x=>x.number),[91,92,93,94,95]);
const world=IslandLife.sample(IslandLife.empty(1700000000000,7),7,1700000007000);
let frames=0,steps=0;
for(const {number,id,seconds,still,cues} of scenes){
  assert.equal(number,id+1);
  assert(seconds>=20&&seconds<=32&&still>0&&still<seconds);
  assert(cues.every(([a],i)=>a>=0&&a<seconds&&(i===0||a>=cues[i-1][0])));
  for(const [guestLevel,actorScale] of [.2,.3,.55,.72,1].entries())for(const panorama of [false,true]){
    const options={world:{...world,guestLevel},day:+!panorama,night:+panorama,sunset:0,actorScale,panorama,wind:.25};
    const fps=actorScale===.3||actorScale===1?10:4;
    for(let i=0;i<=seconds*fps;i++){
      const age=Math.min(i/fps,seconds-.001),track={};
      playAct(scratch,id,age,age+9,{...options,track});
      assert(track.girl&&track.crab&&(number===91||track.sumi));
      for(const [role,{x,y,s}] of Object.entries(track)){
        assert(x>0&&x<1920&&y>0&&y<1080&&s>0,[number,actorScale,role,age,x,y].join(' '));
      }
      frames++;
    }
    const trip=beachRoute(scratch,id,id+1,9,options,0,0);
    assert(trip?.seconds>0&&Number.isFinite(trip.seconds));
    for(let i=0;i<=24;i++){
      trip.age=i/24*trip.seconds;
      playAct(scratch,id+1,0,9+trip.age,{...options,trip,source:id});steps++;
    }
    const m=scratch.getTransform();
    assert.deepEqual([m.a,m.b,m.c,m.d,m.e,m.f,scratch.globalAlpha],[1,0,0,1,0,0,1]);
  }
}
// A returning visitor is greeted differently. The later reveal and the
// placement of Kohaku's tails at 100% should be independent of that choice.
const view=createCanvas(640,360),g=view.getContext('2d');
g.scale(1/3,1/3);
function frame(id,age,guestLevel){
  g.clearRect(0,0,1920,1080);
  playAct(g,id,age,age+9,{world:{...world,guestLevel},day:1,wind:.25,actorScale:1});
  return view.toBuffer('image/png')
}
assert(!frame(90,1.8,0).equals(frame(90,1.8,4)));
assert(frame(90,19.64,0).equals(frame(90,19.64,4)));
for(const age of [1.8,2,2.2,2.4,2.6,2.8]){
  frame(93,age,0);
  assert(!g.getImageData(0,0,1,360).data.some((v,i)=>i%4===3&&v>150),'94 left edge '+age);
}
console.log('PASS 91–95',frames,'poses and',steps,'walk frames, greeting and left edge');
