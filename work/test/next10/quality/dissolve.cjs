'use strict';
const {open,run,assert}=require('./browser.cjs');
run('dissolve',async({create,pass})=>{
 for(const [w,h] of [[1440,810],[1800,600]]){
   const p=await create(w,h);
   await open(p);
   const live=await p.evaluate(()=>{
     const el=id=>document.getElementById(id);
     const cv=el('stage'),wide=cv.width/cv.height>2;
     const c=new OffscreenCanvas(25,25).getContext('2d',{willReadFrequently:true});
     const sample=()=>{
       c.drawImage(cv,-Math.floor(cv.width*(wide?.322:.17)),-Math.floor(cv.height*(wide?.251:.175)));
       const stamp=c.getImageData(0,0,25,25).data;
       return [0,1,2].map(k=>Math.round(stamp.reduce((s,n,i)=>s+(i%4===k?n:0),0)/625))
     };
     const choose=season=>{
       el('season').value=season;el('season').dispatchEvent(new Event('change'));
       step(100);
       return sample()
     };
     const middle=()=>{for(let i=0;i<10;i++)step(129);return sample()};
     step(100);el('time').click();el('pause').click();
     choose('spring');step(120);
     const first=sample();el('pause').click();
     return [first,choose('summer'),middle(),middle(),choose('winter'),middle(),middle()]
   });
   for(const i of [1,4])for(let k=0;k<3;k++){
     assert(Math.abs(live[i-1][k]-live[i][k])<6,'Jump at a change of season '+JSON.stringify(live));
     assert(Math.abs((live[i][k]+live[i+2][k])/2-live[i+1][k])<7,'No midpoint in live season transition '+JSON.stringify(live))
   }
   assert(Math.abs(live[1][1]-live[3][1])>20&&Math.abs(live[4][2]-live[6][2])>65,JSON.stringify(live));
   pass('Live spring to summer and summer to winter dissolves at '+w+' x '+h,live);
   await p.close()
 }
}).catch(e=>{console.error(e.stack.slice(0,1000));process.exitCode=1});
