'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const {Path2D,createCanvas,loadImage}=require('@napi-rs/canvas');
Object.assign(globalThis,{Path2D,OffscreenCanvas:function(w,h){return createCanvas(w,h)}});
const source=path.resolve(__dirname,'../../../src');
const files='head kohaku crab props fox gull stories walk beach grove evening moments daily post sumi arrival playmates trio visitors ebb pools diving interludes secrets end-stories tidemarks reef'.split(' ');
const code=files.map(name=>fs.readFileSync(path.join(source,name+'.js'),'utf8')).join('\n');
vm.runInThisContext(code);
const next=reel.filter(r=>r.number>=71);
const test=current=>{
  let count=0;
  const canvas=createCanvas(66,36),ctx=canvas.getContext('2d');
  ctx.scale(1/30,1/30);
  for(const a of [.2,.3,.56,.8,1]){
    for(const seats of [1,2,3]){
      const light={world:{seats,bond:3},actorScale:a,night:.24,sunset:.17,day:.59,panorama:a===.56};
      const route=beachRoute(createCanvas(1,1).getContext('2d'),current.id,next[(next.indexOf(current)+1)%next.length].id,42,light,0,0);
      if(next.length===5&&route){
        for(const target of [route.a,route.b])for(const who of ['girl','sumi','crab']){
          assert(Number.isFinite(target[who]?.x)&&Number.isFinite(target[who]?.y));
          assert(target[who].x>=0&&target[who].x<1920&&target[who].y>=0&&target[who].y<949);
        }
      }
      for(const age of [0,current.seconds-.001]){
        const track={};const tmp=createCanvas(1,1).getContext('2d');
        playAct(tmp,current.id,age,age+1,{...light,track});
        for(const who of ['girl','sumi','crab'])assert(Number.isFinite(track[who]?.x)&&Number.isFinite(track[who]?.y));
        if(a===.3&&seats===1)console.log(current.number,age,track);
      }
      if(seats!==1&&current.number!==75)continue;
      for(let k=0;k<current.seconds*4;k++){
        const age=k/4;
        playAct(ctx,current.id,age,age+1,light);
        count++;
        const m=ctx.getTransform();
        assert(Math.abs(m.a-1/30)<.00001&&m.e===0&&m.f===0,'leaked transform');
      }
    }
  }
  console.log('PASS',current.number,count)
};
const shot=async([number,a,seats,wide,cols,...times])=>{
  const current=next.find(r=>r.number===number);
  const W=wide?3840:1920,H=1080;
  const dx=800/W,dy=dx*H;
  const canvas=createCanvas(800*cols,Math.ceil(dy*times.length/cols));
  const ctx=canvas.getContext('2d');
  const bg=await loadImage(path.join(source,'../assets/'+(wide?'pano':'day')+'.png'));
  const evening=await loadImage(path.join(source,'../assets/'+(wide?'pano-':'')+'sunset.png'));
  const night=await loadImage(path.join(source,'../assets/'+(wide?'pano-':'')+'night.png'));
  let n=0;
  for(let age of times){
    const dark=number===75?Math.min(1,Math.max(0,(age-16)/8)):0;
    const light={world:{seats,bond:3},actorScale:a,night:dark,sunset:1-dark,day:0,panorama:!!wide};
    ctx.save();ctx.translate(n%cols*800,Math.floor(n/cols)*dy);ctx.scale(dx,dx);ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
    ctx.drawImage(number===75?evening:bg,0,wide?-100:0,W,wide?1280:H);
    if(dark){ctx.globalAlpha=dark;ctx.drawImage(night,0,wide?-100:0,W,wide?1280:H);ctx.globalAlpha=1}
    if(wide)ctx.translate(960,15);
    light.world.reef=16383;
    const reveal=SumiReef.extent(current.id,age,light);
    if(reveal>0)SumiReef.draw(ctx,age+1,light,current.id,age,reveal);
    playAct(ctx,current.id,age,age+1,light);
    ctx.restore();n++
  }
  fs.writeFileSync(path.join(__dirname,number+'-'+a+'.jpg'),canvas.toBuffer('image/jpeg',93))
};
function compareFrames(){
  const probe=createCanvas(1,1).getContext('2d');
  assert.deepEqual(next.map(e=>e.number),[71,72,73,74,75]);
  function snapshot(entry,sec,light){
    const W=light.panorama?960:480,H=270;
    const target=createCanvas(W,H),ctx=target.getContext('2d');
    ctx.scale(.25,.25);
    if(light.panorama)ctx.translate(960,15);
    const reveal=SumiReef.extent(entry.id,sec,light);
    if(reveal>0)SumiReef.draw(ctx,sec+1,light,entry.id,sec,reveal);
    playAct(ctx,entry.id,sec,sec+1,light);
    const data=ctx.getImageData(0,0,W,H).data;
    assert(data.some(v=>v>0),'Empty frame');
    if([71,72].includes(entry.number)&&sec===entry.still){
      for(const i of [3,4*W-1,4*W*(H-1)+3,4*W*H-1])assert(data[i]===255,'Underwater frame does not cover viewport');
    }
    return Buffer.from(data)
  }
  let pairs=0,steps=0;
  for(const [i,entry] of next.entries())for(const actorScale of [.2,.3,.67,1])for(const panorama of [false,true]){
    const light={world:{seats:1+i%3,bond:3,reef:16383},actorScale,panorama,night:.24,sunset:.17,day:.59};
    const route=beachRoute(probe,entry.id,next[(i+1)%next.length].id,42,light,0,0);
    if(route){
      for(const key of ['girl','sumi','crab'])for(const end of [route.a,route.b]){
        assert(Number.isFinite(end[key]?.x)&&Number.isFinite(end[key]?.y));
        if(entry.number===75&&end===route.a)assert(Math.abs(end[key].y-819)<.002)
      }
      for(const r of [.001,.28,.59,.9,.999]){
        playAct(probe,next[(i+1)%next.length].id,0,2,{...light,trip:{...route,age:route.seconds*r}});
        steps++
      }
    }
    const a=snapshot(entry,entry.still,light);
    snapshot(entry,entry.seconds-.001,light);
    snapshot(entry,0,light);
    const b=snapshot(entry,entry.still,light);
    assert(a.equals(b),'Seek mismatch scene '+entry.number);
    pairs++
  }
  console.log('PASS',pairs,'repeat seeks with reef,',steps,'walking poses')
}
const args=process.argv.slice(2).map(Number);
if(process.argv[2]==='compare')compareFrames();
else if(args.length)shot(args).catch(e=>{console.error(e);process.exitCode=1});
else for(const current of next)test(current);
