// Standalone frame/pose probes. Run from work with node test/next08/ebb/check.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const stages='head kohaku crab props fox gull reef stories walk beach grove evening moments daily post sumi arrival playmates trio visitors ebb secrets end-stories'.split(' ');
new Function(stages.map(name=>fs.readFileSync('src/'+name+'.js','utf8')).join('\n'))();
const ctx=createCanvas(1920,1080).getContext('2d');
const probes={
  61:[.1,4,7.3,9.3,11.9,13,14.4,15.2,17.1,19.1,21.5,23.3],
  62:[.15,2.1,3.8,5.7,8.35,9.8,11.4,12.85,13.8,15.2,17.2,19.45,21.43,23.8],
  63:[.3,3,5.25,7.2,9,10.5,12.5,14.7,16.9,19,21,24],
  64:[.4,3.4,5.1,6.1,7.5,9.6,11.7,13.4,15.1,16.2,17.5,18.1,19,20.2,22,24],
  65:[.2,3,5.1,6.1,8,10,11.1,13.4,15.1,16.2,17.5,18.1,19,20.2,22,24]
};
assert.deepEqual(reel.filter(s=>s.number>=61&&s.number<=65).map(s=>s.number),[61,62,63,64,65]);
const sweep=process.argv.includes('--sweep');
const scratch=createCanvas(1,1).getContext('2d');
function draw(num,age,unit,track){
  ctx.fillStyle='#A7E9FF';ctx.fillRect(0,0,1920,1080);
  ctx.fillStyle='#FFC991';ctx.fillRect(0,730,1920,250);
  const o={actorScale:unit,track,wind:.25,world:{reef:2**(num-61)-1,seats:1}};
  SumiReef.draw(ctx,age+1.41,o,num-1,age,SumiReef.extent(num-1,age,o));
  playAct(ctx,num-1,age,age+21.75*(num-61),o,0);
  assert.equal(ctx.getTransform().a,1)
}
for(const shot of reel.filter(s=>s.number>=61&&s.number<=65)){
  const {number,seconds,still}=shot;
  assert(seconds>=21&&seconds<=27&&still<seconds);
  if(process.argv.length===2||sweep){
    for(let unit of [.2,.3,.45,.6,.75,1]){
      for(let age of [0,still,seconds-.001]){
        let track={};draw(number,age,unit,track);
        for(let id of ['girl','crab','sumi']){
          const v=track[id];
          assert(v&&v.x>0&&v.x<1920&&v.y>0&&v.y<=1080&&v.s>0,JSON.stringify({number,unit,id,age,v}));
        }
      }
      const options={actorScale:unit,wind:.24,world:{reef:0}};
      const route=beachRoute(ctx,number-2,number-1,150,options,0,1);
      if(route)for(let side of ['a','b'])assert(route[side].sumi)
      if(sweep&&[.2,.3,.6,1].includes(unit)){
        let last=null;
        for(let i=0;i<seconds*5;i++){
          const track={};
          playAct(scratch,number-1,i/5,21+i/5,{...options,track,crowned:unit===.6,panorama:unit===.2});
          for(let id of ['girl','sumi','crab']){
            const v=track[id];
            assert(v&&v.x>0&&v.x<1920&&v.y>0&&v.y<=1080&&v.s>0,JSON.stringify({number,unit,id,t:i/5,v}));
            if(last)assert(Math.hypot(last[id].x-v.x,last[id].y-v.y)<295,JSON.stringify({number,unit,id,t:i/5,v}));
          }
          last=track
        }
      }
    }
    console.log('ok',number,shot.name);
    continue
  }
  const [chapter,unit=.3,x=960,y=540,w=1920,...override]=process.argv.slice(2).map(Number);
  if(chapter!==number)continue;
  const times=override.length?override:probes[number];
  const out=createCanvas(1200,338*Math.ceil(times.length/2)).getContext('2d');
  for(let [i,age] of times.entries()){
    draw(number,age,unit,{});
    const a=600*(i%2),b=338*(i>>1);
    out.drawImage(ctx.canvas,x-w/2,y-w*9/32,w,w*9/16,a,b,600,338);
    out.fillStyle='#293148';out.fillRect(a,b,58,22);out.font='16px Segoe UI';out.fillStyle='white';out.fillText(age,a+5,b+17)
  }
  fs.writeFileSync(path.join(__dirname,number+'-'+unit+'.jpg'),out.canvas.toBuffer('image/jpeg',96));
}
