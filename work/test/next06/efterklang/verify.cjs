// Run from any directory. The baseline was captured before editing the candidate.
const assert=require('node:assert/strict');
const {ns,make,scenes,tripTo,track,snapshotRoutes,options}=require('./render.cjs');
const {before,after}=snapshotRoutes();
assert.deepEqual(JSON.parse(JSON.stringify(after)),before);
let walked=0,direct=0,frames=0;
const clock=139;
const floors={23:1,25:1,26:1,27:1};
function delta(a,b,start=null){
  let count=0,same=0;
  for(let i=0;i<a.length;i+=4){
    const changed=Math.abs(a[i+3]-b[i+3])>=10||Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>30;
    if(!changed||Math.max(a[i+3],b[i+3])<10)continue;
    count++;
    if(start&&start[i+3]>5&&Math.abs(start[i]-a[i])+Math.abs(start[i+1]-a[i+1])+Math.abs(start[i+2]-a[i+2])<70)same++;
  }
  return {count,same:same/count}
}
for(const wide of [false,true]){
  const h=270,w=wide?960:480,ctx=make(w,h);
  const a=wide?w*.565625/2172:w/1920;
  const tx=wide?w/2-960*a:0,ty=wide?h/2-(362-65)*w/2172:0;
  ctx.setTransform(a,0,0,a,tx,ty);
  const matrix=ctx.getTransform().toString();
  for(let size=20;size<=100;size+=5){
    const scale=size/100,base=options(scale,wide,clock);
    const shot=(id,t,overrides={},read=true,at=clock)=>{
      ctx.clearRect(-1100,-200,4200,1600);
      playAct(ctx,id,t,at,{...base,...overrides});
      assert.equal(ctx.getTransform().toString(),matrix,'transform escaped scene');
      assert.equal(ctx.globalAlpha,1,'alpha escaped scene');frames++;
      if(read)return ctx.getImageData(0,0,w,h).data
    };
    for(const n of ns){
      const dur=scenes[n-1].seconds,tag=n+' at '+size+'% '+(wide?'wide':'standard');
      const trip=tripTo(n,n,scale,wide);
      assert.deepEqual(trip,before[size][n].route,tag+' route');
      walked++;
      const last=shot(n-1,dur);
      const walk=(age,on=true)=>shot(n,0,{trip:{...trip,age,story:on?n:0}});
      const first=walk(0),diff=delta(first,walk(0,false),last);
      if(n!==28){
        assert(diff.count>45,tag+' expected scenery at handoff');
        floors[n]=Math.min(floors[n],diff.same);
        assert(diff.same>.75,tag+' first frame drift '+diff.same);
        assert(delta(walk(.47),walk(.47,false)).count>10,tag+' no sustained exit');
      }
      assert.equal(delta(walk(trip.seconds-.02),walk(trip.seconds-.02,false)).count,0,tag+' left pixels after walk');
      assert.deepEqual(first,walk(0),tag+' walk seek order');
      if(n===26){
        const mid={...trip,age:trip.seconds*.52};
        const beforeCrown=shot(n,0,{trip:mid});
        const newCrown=shot(n,0,{trip:mid,crowned:true,crownSize:.002});
        assert(delta(beforeCrown,newCrown).count<30,tag+' flower disappeared under arriving crown');
        for(const t of [16.4,16.75,16.99,17.26,17.54])shot(n-1,t,{},false,t+70)
      }
      if(n===28){
        const [arriving,hit,jump,rest,freed]=[16.78,17.1,17.36,18.67,20.33].map(t=>track(27,t,scale,wide).crab);
        assert(arriving.x-hit.x>20&&jump.x-hit.x>16&&rest.x-hit.x>70&&jump.y<hit.y,tag+' root impact, lift, rollback');
        assert(Math.abs(freed.x-before[size][n].track.crab.x)<.001,tag+' landing');
        // Same absolute clock freezes ordinary breathing. The poses and props
        // must already have settled well before the walk starts.
        assert.equal(delta(last,shot(27,22.41)).count,0,tag+' unsettled before walk');
        for(const t of [8.4,9.12,9.82,10.64,11.9,12.81,14.4,16.75,17.04,17.13,17.31,17.78,18.43,19.22,19.73,20.18,20.67,21.14,21.93,22.58])shot(27,t,{},false,t+70)
      }
    }
    const checks=[[23,14],[23,31],[26,9],[26,21],[26,47],[27,9],[27,47],[27,50]];
    for(const [n,id] of checks){
      if(tripTo(n,id,scale,wide))continue;
      direct++;
      const tag=n+' -> '+(id+1)+' at '+size+'%';
      const last=shot(n-1,scenes[n-1].seconds);
      const at=t=>delta(shot(id,t,{carry:n}),shot(id,t),last);
      const start=at(0);
      assert(start.count>45&&start.same>.56,tag+' no-walk handoff '+JSON.stringify(start));
      assert(at(.5).count>12,tag+' no-walk sustained');
      assert.equal(at(2.6).count,0,tag+' left pixels after direct cut');
    }
    if(size===30){
      for(const [n,from] of [[23,16.6],[25,14.3],[26,19.3],[27,16.58],[28,8.48]]){
        const len=scenes[n-1].seconds,trip=tripTo(n,n,scale,wide);
        for(let i=Math.ceil(from*30);i<len*30;i++)shot(n-1,i/30,{},false,i/30+80);
        for(let i=0;i<trip.seconds*30;i++)shot(n,0,{trip:{...trip,age:i/30}},false,len+i/30+80)
      }
    }
  }
}
assert(direct>30);
console.log('PASS', {frames,walked,direct,minRetainedFractionAtWalk:floors});
