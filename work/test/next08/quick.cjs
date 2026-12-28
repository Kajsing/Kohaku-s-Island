const {create,segments,format}=require('../../live08/project.cjs');
const assert=require("node:assert/strict");
(async()=>{
 const {draw}=await create();
 const seen=new Set(),walks=new Set();
 for(const r of segments){
    for(const trial of (r.n<=20?[0,.16,.28,.45,.54,.69,.76,.84,.99]:[.5])){
      let t=Math.floor(r.frames*trial);
      try{
        const {world}=draw(r,t);
        if(!r.route){seen.add(r.id);if(r.n<=20)assert.equal(world.seats,r.n<6?1:r.n<20?2:3)}
        else walks.add(r.route.style)
      }catch(e){console.error(r.n,r.title,r.route?.style,t/30);throw e}
    }
 }
 console.log("PASS",format.seconds,seen.size,walks);
})().catch(err=>{console.error(err.stack.slice(0,650));process.exit(1)})
