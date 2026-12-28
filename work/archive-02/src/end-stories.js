globalThis.reel=acts.map(({name,seconds,still,rain},id)=>({name,seconds,still,id,rain}));
globalThis.moments=rests.map(({name,seconds},id)=>({name,seconds,id:acts.length+id}));
const all=acts.concat(rests);
globalThis.playAct=(ctx,index,age,seconds,light,edition=0)=>{
  c=ctx;t=age;u=seconds;env=light;variant=edition;duration=all[index].seconds;
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  actorSize=light.actorScale??.4;
  actorTransform(actorSize);
  all[index].draw();ctx.restore()
};
})();
