const {create,segments,format}=require('../../live09/project.cjs');
const assert=require("node:assert/strict");
(async()=>{
 const {draw}=await create();
 const seen=new Set(),walks=new Set();
 for(const r of segments){
    for(const trial of (r.n<=20||r.n>=111?[0,.16,.28,.45,.54,.69,.76,.84,.99]:[.5])){
      let t=Math.floor(r.frames*trial);
      try{
        const {world}=draw(r,t);
        if(!r.route){seen.add(r.id);if(r.n<=20){
          assert.equal(world.home,r.n===1?0:r.n<=3?1:r.n<=6?2:r.n<=10?3:r.n<=15?4:5);
          assert.equal(world.rituals,r.n<=11?0:r.n<=17?16:r.n===18?20:r.n===19?28:29);
          assert.equal(world.seats,1);
          if(r.n===19)assert.equal(world.waveDays,-1);
          if(r.n===20)assert.equal(world.imprintDays,-1);
        }else{
          assert.equal(world.home,5);
          assert.equal(world.nightbook,32767);
          assert.equal(world.rituals,31);
          if(r.n>=111){assert(world.waveDays>=2);assert(world.imprintDays>=2)}
        }}
        else walks.add(r.route.style)
      }catch(e){console.error(r.n,r.title,r.route?.style,t/30);throw e}
    }
 }
 assert.equal(seen.size,110);
 console.log("PASS",format.seconds,seen.size,walks);
})().catch(err=>{console.error(err.stack.slice(0,650));process.exit(1)})
