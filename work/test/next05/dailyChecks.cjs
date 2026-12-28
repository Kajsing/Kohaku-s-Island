const {createCanvas}=require('./daily.cjs');
const assert=require('node:assert/strict');
const canvas=createCanvas(384,216),ctx=canvas.getContext('2d');
const tones=[1,2,3],indices=[35,36,37,38];
let samples=0;
const opts=(actorScale,panorama,tone)=>({actorScale,panorama,day:+(tone===1),sunset:+(tone===2),night:+(tone===3),wind:.35,track:{}});
for(const panorama of [false,true])for(const scale of [.2,.3,.45,.6,.75,1]){
  for(const id of indices){
    const r=reel[id];
    assert.equal(r.number,id+1);assert(r.still<r.seconds);
    for(let i=0;i<=r.seconds*3;i++){
      const opt=opts(scale,panorama,tones[i%3]);
      const age=Math.min(i/3,r.seconds-.001);
      playAct(ctx,id,age,age+i, opt);
      for(const role of ['crab','girl']){
        const a=opt.track[role];assert(a.x>0&&a.x<1920&&a.y>0&&a.y<1080,'Actor out of range '+JSON.stringify([scale,id,i,role,a]));
      }
      assert.equal(ctx.getTransform().a,1);samples++
    }
    const route=beachRoute(ctx,id,(id+1)%39,42,opts(scale,panorama,1),0,0);
    if(route)assert(route.seconds>0&&route.a.crab&&route.b.girl)
  }
  kaniCastle(ctx,1320,825,scale);
  assert.equal(ctx.getTransform().a,1);
}
console.log(samples,'samples, 20-100%, both layouts');
