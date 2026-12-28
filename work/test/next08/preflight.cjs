const {create,segments,fps,w,h,format}=require('../../live08/project.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
(async()=>{
 const {draw,ctx}=await create();
 const summary={events:{},bond:[],seconds:format.seconds,samples:0,walks:[],after:{},seen:new Set()};
 let seg;
 try{
 for(seg of segments){
   if(seg.route)summary.walks.push(seg.route.style);
   for(const f of new Set([0,...Array.from({length:Math.floor(seg.frames/60)},(_,i)=>i*60+17),seg.frames-1])){
     const o=draw(seg,f),m=o.world;
     if(!seg.route&&f===0&&seg.n>20&&seg.n<=38)summary.bond.push(m.bond);
     if(m.event)summary.events[m.event]=seg.n;
     if(m.afterDark&&o.night>.7)summary.after[m.afterDark]=seg.n;
     if(m.afterDark&&o.night>.7&&m.afterPhase>.48&&m.afterPhase<.69)fs.writeFileSync('test/next08/'+m.afterDark+'.jpg',ctx.canvas.toBuffer('image/jpeg',90));
     summary.samples++;
   }
 }
 }catch(e){console.error(seg.n,seg.title,seg.route, e.stack.slice(0,800));throw e}
 assert.deepEqual(summary.bond,[0,1,1,1,1,2,2,2,2,2,2,3,3,3,3,3,3,3]);
 console.log('PASS',summary.events,summary.bond,summary.seconds,summary.samples,summary.walks.length,summary.after);
})().catch(err=>{console.error(err.message.slice(0,180),err.stack.slice(0,440));process.exit(1)})
