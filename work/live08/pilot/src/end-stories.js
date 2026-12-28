if(typeof specials!=='undefined')acts.push(...Array.from(specials.values()).sort((a,b)=>a.number-b.number));
globalThis.reel=acts.map(({name,seconds,still,rain,tone,cues,number},id)=>({name,seconds,still,id,rain,tone,cues,number:number??(id+1)}));
globalThis.moments=rests.map(({name,seconds},id)=>({name,seconds,id:acts.length+id}));
const all=acts.concat(rests);
globalThis.playAct=(ctx,index,age,seconds,light,edition=0)=>{
  c=ctx;t=age;u=seconds;env=light;variant=edition;duration=all[index].seconds;
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  actorSize=light.actorScale??.3;
  placeCast(index);
  actorTransform(actorSize);
  if(!light.track&&env.world) quietCoast(index);
  if(env.source===8&&!light.track)melonVisit();
  if(light.trip){env.nextFoliage=index===22;travelBetweenScenes(light.trip)}else all[index].draw();
  ctx.restore()
};
})();
