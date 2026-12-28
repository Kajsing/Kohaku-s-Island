// Verify registration and seeking through the assembled story code.
const {make}=require('./visual.cjs');
const assert=require('node:assert/strict');
const cast=['girl','crab','sumi'];
assert.equal(reel.length,60);
let frames=0,probes=0,walks=0,seeks=0;
const edge=new Map();
const ctx=make(576,324),probe=make(1,1);
for(let id=55;id<60;id++){
 const ep=reel[id];
 assert.equal(ep.number,id+1);
 assert.ok(ep.still>0&&ep.still<ep.seconds&&Number.isInteger(ep.seconds));
 assert.ok(ep.cues.every(([t])=>t>0&&t<ep.seconds));
 for(const panorama of [false,true])for(const actorScale of [.2,.3,.49,.65,.82,1]){
   const light={actorScale,panorama,night:+(id>56),day:+(id<=56),sunset:0,wind:.46};
   for(const at of [0,ep.seconds-.001]){
     const track={};
     playAct(probe,id,at,at+15,{...light,track});
     for(const role of cast){
       const {x,y,s}=track[role];
       assert.ok(x>200&&x<1740&&y>668&&y<850&&s>0);
     }
     probes++;
   }
   const next=beachRoute(probe,id,(id+1)%60,0,light,2,0);
   assert.ok(next&&next.a.sumi&&next.seconds>0);
   if(id<59)assert.ok(next.b.sumi);
   for(const q of [0,.5,1]){
     playAct(probe,id,0,q,{...light,trip:{...next,age:q*next.seconds}});
     walks++;
   }
   const frame=t=>{
     ctx.setTransform(1,0,0,1,0,0);
     ctx.clearRect(0,0,576,324);
     ctx.setTransform(.3,0,0,.3,0,0);
     const track={};
     const bond=panorama?3:0;
     playAct(ctx,id,t,23+t,{...light,world:{bond,friends:bond?32767:0},track},1);
     for(const k of cast)assert.ok(Number.isFinite(track[k].x)&&Number.isFinite(track[k].y));
     assert.ok(Math.abs(ctx.getTransform().a-.3)<.00001);
     frames++;
   };
   frame(ep.still);
   const bytes=ctx.canvas.toBuffer('image/png');
   const fps=actorScale===1?10:1;
   for(let f=0;f<fps*ep.seconds;f++){
     frame(f/fps);
     if(actorScale!==1)continue;
     for(const y of [0,323])if(ctx.getImageData(0,y,576,1).data.some((v,i)=>i%4===3&&v>150)){
       const key=ep.number+' '+y+' '+panorama;
       if(!edge.has(key))edge.set(key,[]);
       edge.get(key).push(f/fps);
     }
   }
   frame(ep.still);assert.ok(bytes.equals(ctx.canvas.toBuffer('image/png')));seeks++;
 }
 console.log(ep.number,ep.name,ep.seconds+'s');
}
console.log({probes,walks,frames,seeks,edge});
