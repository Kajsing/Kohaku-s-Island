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
  if(env.source===14&&!light.trip&&!light.track&&index===15)knotCarp(null,1);
  if(!light.track&&((index===0&&!env.trip)||env.source===0)){
    // Crumbs and twin tracks outlast the snack. The sea takes the marks back.
    const arrival=env.source===0,age=arrival?(env.trip?0:t):0;
    const mark=1-smooth((actorSize-.38)/.62),spot=oldMarks[0];
    const px=islandX(lerp(pivotX,spot[0],mark)),py=islandY(lerp(pivotY,spot[1],mark));
    save(px-pivotX,py-pivotY);
    for(let i=0;i<11;i++){
      const left=(arrival?1:ease(10.47+.19*i,10.82+.19*i))*(1-smooth((age-2-.18*i)/2.4));
      if(left>.001){
        save(1525-i*16,H+(i%2?7:-6),.26);c.globalAlpha*=left;
        e(0,0,9,4,'#954740bd');dot(9,1,3.8,cream);end()
      }
    }
    end()
  }
  if(light.trip){env.destination=index;diveWalk(light.trip,index);env.nextFoliage=index===22;travelBetweenScenes(light.trip)}else all[index].draw();
  ctx.restore()
};
})();
