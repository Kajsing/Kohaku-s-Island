const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events'),{setTimeout:wait}=require('node:timers/promises');
const {performance:perf}=require('node:perf_hooks');
const {sha,fps,w,h,format,create,segments,groups,make,total,createCanvas}=require('./project.cjs');
const trial=process.argv.includes('--trial'),dir=trial?'live06/test/':'live06/frames/';
const target=trial?'live06/test/test.mp4':'live06/visning.mp4';
const atomic=(file,raw)=>{fs.writeFileSync(file+'.part',raw);fs.renameSync(file+'.part',file)};
const json=(f,data)=>atomic(f,JSON.stringify(data));
const shadows=make(320,180),tiny=Array.from({length:30},()=>make(640,360,false));
const actorBounds=(seg,f,light)=>{
 const time=(seg.first+f)/fps;
 const c=shadows;c.setTransform(1/6,0,0,1/6,0,0);c.clearRect(0,0,1920,1080);
 playAct(c,seg.id,seg.route?0:f/fps,time,{...light,trip:seg.route,panorama:false,actorScale:.3,wind:.34+.145*Math.sin(time*.87)+.095*Math.sin(time*1.63)},0);
 const d=c.canvas.data();let minX=320,minY=180,maxX=0,maxY=0;
 for(let y=0;y<180;y++)for(let x=0;x<320;x++){
  if(d[(y*320+x)*4+3]<38)continue;
  if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y
 }
 return [minX*2,minY*2,maxX*2+2,maxY*2+2]
};
const unit=137;
function storyboard(seg,g,rows,d,stats){
 let ax=640,ay=360,bx=0,by=0,used=0;
 return {
 add:(idx,context,light)=>{
   const j=idx%fps,row=Math.floor(idx/fps);
   tiny[j].drawImage(context.canvas,0,0,640,360);
   if(j%10===0||idx===g.count-1){
    const [x,y,right,bottom]=actorBounds(seg,g.local+idx,light);
    ax=Math.min(ax,x);ay=Math.min(ay,y);bx=Math.max(bx,right);by=Math.max(by,bottom)
   }
   if(j===29||idx===g.count-1){
    const width=Math.min(640,Math.ceil(Math.max(144,bx-ax+28,(by-ay+23)*16/9)/16)*16),height=width*9/16;
    const x=Math.round(Math.max(0,Math.min(640-width,(ax+bx-width)/2))),y=Math.round(Math.max(0,Math.min(360-height,(ay+by-height)/2)));
    d.drawImage(tiny[Math.floor(j/2)].canvas,0,row*unit,240,135);
    d.fillStyle='#122039c9';d.fillRect(0,row*unit,45,17);d.fillStyle='#fff';d.font='12px Segoe UI';
    d.fillText((seg.route?'→ ':'')+(g.local/30+row)+' s',3,row*unit+12);
    for(let i=0;i<=j;i++){
     d.drawImage(tiny[i].canvas,x,y,width,height,244+(i%10)*81,row*unit+Math.floor(i/10)*46,80,45);
     used++
    }
    stats.push({frame:g.first+idx-j,num:j+1,x,y,width,height});
    ax=640;ay=360;bx=0;by=0
   }
 },done:()=>{if(used!==g.count)throw Error('Missing '+g.k);return d.canvas.toBuffer('image/jpeg',92)}
 }
}
(async()=>{
 if(!trial&&fs.existsSync(dir+'001.jpg'))throw Error('Screening already exists.');
 const {ctx,draw}=await create();
 const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','veryfast','-threads','6','-g','60','-crf','20','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',target],{stdio:['pipe','ignore','inherit'],windowsHide:true});
 const closed=once(ff,'close');let index=0,segmentIndex=0,stamps=[],metrics=[],stats=[];
 // Warm the graphics paths and encoder process before starting the shared clock.
 for(let f=0;f<6;f++)draw(segments[0],f);
 const started=new Date().toISOString(),zero=perf.now();
 json(dir+'start.json',{started,sha,total,fps});
 const schedule=trial?[groups[0],groups.find(x=>x.n===4&&x.local===180),groups.find(x=>x.n===7&&!x.walk)]:groups;
 for(const g of schedule){
   const seg=segments.find(s=>s.first===g.first-g.local);
   const rows=Math.ceil(g.count/30);
   const d=make(1054,rows*unit,false);d.fillStyle='#101625';d.fillRect(0,0,d.canvas.width,d.canvas.height);
   const sheet=storyboard(seg,g,rows,d,stats);
   const start=perf.now();
   for(let j=0;j<g.count;j++){
     const target=index*1000/fps;
     // Render ahead of the actual screenings, so heavy skies do not stretch time.
     const before=perf.now()-zero;
     const palette=draw(seg,g.local+j);
     const bytes=ctx.canvas.data();
     if(!ff.stdin.write(bytes))await once(ff.stdin,'drain');
     sheet.add(j,ctx,palette);
     stamps.push([index,Number(before.toFixed(2)),Number((perf.now()-zero).toFixed(2))]);index++
   }
   const data=sheet.done();atomic(dir+g.filename,data);
   const row={k:g.k,n:g.n,walk:g.walk,index,ms:Math.round(perf.now()-zero),delta:Math.round(perf.now()-zero-index*1000/fps),avgCost:+((perf.now()-start)/g.count).toFixed(2)};
   metrics.push(row);fs.appendFileSync(dir+'events.jsonl',JSON.stringify(row)+'\n');
   console.log(row.k,row.n,row.walk?'walk':'scene',index,row.ms,row.delta,row.avgCost);
 }
 const elapsed=(perf.now()-zero)/1000;
 ff.stdin.end();
 json(dir+'stamps.json',stamps);json(dir+'boxes.json',stats);
 const [code]=await closed;
 json(dir+'end.json',{index,elapsed,started,finished:new Date().toISOString(),code,sha});
 if(code)throw Error('Encoding '+code);console.log(index,elapsed,'complete');
})().catch(err=>{console.error(err.message.slice(0,180),err.stack.slice(0,480));process.exit(1)})
