const fs=require('fs'),{create,segments,createCanvas}=require('../../live09/project.cjs');
const assert=require('node:assert/strict');
(async()=>{
 const seg=segments.find(z=>!z.route&&z.id===72);
 assert.equal(seg.frames,26*30);
 const {ctx,draw}=await create();
 let touched=[];
 for(let i=11*30;i<14*30;i++){
    draw(seg,i);
    const x=656,y=519,w=68,h=45,data=ctx.getImageData(x,y,w,h).data;
    const active=new Set();for(let j=0;j<w*h;j++){
      const [r,g,b]=data.subarray(j*4,j*4+3); if (r>90 && r>g+45 && r>b+30 && g<164)active.add(j);
    }
    const seen=new Set(),queue=[];
    for(const j of active) if ((j%w)<23)queue.push(j);
    while(queue.length){const j=queue.pop(); if(!active.has(j)||seen.has(j))continue; seen.add(j);
       for(const d of [-w,w,1,-1,-w+1,-w-1,w+1,w-1]) if(Math.abs((j+d)%w-j%w)<=1)queue.push(j+d);
    }
    if([...seen].some(j=>j%w>53))touched.push(i);
 }
 console.log('Duration frames',seg.frames,'arm and claw joined by red outlines at frames',touched);
 for(let i=367;i<=390;i++)assert(touched.includes(i),String(i)+' missing');
 assert(!touched.includes(360));assert(!touched.includes(414));
})().catch(err=>{console.error(err.stack.slice(0,480));process.exitCode=1})
