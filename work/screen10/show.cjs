const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events'),{setTimeout:wait}=require('node:timers/promises');
const {performance:perf}=require('node:perf_hooks');
const {sha,fps,w,h,format,create,segments,groups,make,total,createCanvas,base}=require('./project.cjs');
const trial=process.argv.includes('--trial'),dir=base+(trial?'temp/':process.argv.includes('--repair')?'repair/':'frames/');
const piece=+(process.argv[2]||0),chunk=Number.isInteger(piece)&&piece>0?piece:null;
const scratch=chunk?dir+'part'+chunk+'/':dir;
fs.mkdirSync(scratch,{recursive:true});
const target=chunk?scratch+'film.mp4':trial?base+'temp/test.mp4':base+'island.mp4';
const atomic=(file,raw)=>{fs.writeFileSync(file+'.part',raw);fs.renameSync(file+'.part',file)};
const json=(f,data)=>atomic(f,JSON.stringify(data));
const shadows=make(320,180),tiny=Array.from({length:30},()=>make(1280,720,false));
const actorBounds=(seg,f,light)=>{
 const time=(seg.first+f)/fps;
 const c=shadows;c.resetTransform();c.clearRect(0,0,320,180);
 const ratio=seg.wide?.565625*320/2172:1/6;
 c.setTransform(ratio,0,0,ratio,160-ratio*960,seg.wide?90-297*320/2172:0);
 playAct(c,seg.id,seg.route?0:f/fps,time,{...light,trip:seg.route,panorama:seg.wide,actorScale:.3,wind:.34+.145*Math.sin(time*.87)+.095*Math.sin(time*1.63)},0);
 const d=c.canvas.data();let minX=320,minY=180,maxX=0,maxY=0;
 for(let y=0;y<180;y++)for(let x=0;x<320;x++){
  if(d[(y*320+x)*4+3]<38)continue;
  if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y
 }
 return [minX*2,minY*2,maxX*2+2,maxY*2+2]
};
const unit=270;
function storyboard(seg,g,rows,d,stats){
 let ax=640,ay=360,bx=0,by=0,used=0;
 return {
 add:(idx,context,light)=>{
   const j=idx%fps,row=Math.floor(idx/fps);
   tiny[j].drawImage(context.canvas,0,0);
   if(j%10===0||idx===g.count-1){
    const [x,y,right,bottom]=actorBounds(seg,g.local+idx,light);
    ax=Math.min(ax,x);ay=Math.min(ay,y);bx=Math.max(bx,right);by=Math.max(by,bottom)
   }
   if(j===29||idx===g.count-1){
    const width=Math.min(640,Math.ceil(Math.max(144,bx-ax+28,(by-ay+23)*16/9)/16)*16),height=width*9/16;
    const x=Math.round(Math.max(0,Math.min(640-width,(ax+bx-width)/2))),y=Math.round(Math.max(0,Math.min(360-height,(ay+by-height)/2)));
    const main=tiny[Math.floor(j/2)].canvas;
    const top=720+row*unit;const px=row?1280:0,py=row===2?360:0;
    const caption=(x,y)=>{d.fillStyle='#122039cf';d.fillRect(x,y,78,26);d.fillStyle='#fff';d.font='18px Segoe UI';
       d.fillText((seg.route?'→ ':'')+(g.local/30+row)+' s',x+6,y+19)};
    d.drawImage(main,px,py,row?640:1280,row?360:720);caption(px,py);
    d.drawImage(main,x*2,y*2,width*2,height*2,0,top+1,480,268);
    caption(0,top+1);
    for(let i=0;i<=j;i++){
     d.drawImage(tiny[i].canvas,x*2,y*2,width*2,height*2,481+(i%10)*144,top+Math.floor(i/10)*90+3,143,81);
     used++
    }
    stats.push({frame:g.first+idx-j,num:j+1,x,y,width,height});
    ax=640;ay=360;bx=0;by=0
   }
 },done:()=>{if(used!==g.count)throw Error('Missing '+g.k);return d.canvas.toBuffer('image/jpeg',92)}
 }
}
(async()=>{
 fs.mkdirSync(dir,{recursive:true});if(!trial&&fs.existsSync(scratch+'end.json'))throw Error('Screening already exists.');
 const {ctx,draw}=await create();
 const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','veryfast','-threads','2','-g','60','-crf','20','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',target],{stdio:['pipe','ignore','inherit'],windowsHide:true});
 const closed=once(ff,'close');let index=0,segmentIndex=0,stamps=[],metrics=[],stats=[];
 // Warm the graphics paths before recording render times.
 for(let f=0;f<6;f++)draw(segments[0],f);
 const started=new Date().toISOString(),zero=perf.now();
 json(scratch+'start.json',{started,sha,total,fps});
 const schedule=trial?[groups[0],groups.find(x=>x.n===3&&!x.walk&&x.local>=300),groups.find(x=>x.n===10&&!x.walk&&x.local>=600),groups.find(x=>x.n===152&&!x.walk&&x.local>=300)]:chunk?groups.filter(x=>x.n>=+process.argv[3]&&x.n<=+process.argv[4]):groups;
 if(chunk&&schedule[0].first){
   const prev=segments.find(z=>z.first+z.frames===schedule[0].first);
   if(!prev)throw Error('Missing previous frame');
   draw(prev,prev.frames-1)
 }
 for(const g of schedule){
   const seg=segments.find(s=>s.first===g.first-g.local);
   const rows=Math.ceil(g.count/30);
   const d=make(1920,720+rows*unit,false);d.fillStyle='#101625';d.fillRect(0,0,d.canvas.width,d.canvas.height);
   const sheet=storyboard(seg,g,rows,d,stats);
   const start=perf.now();
   for(let j=0;j<g.count;j++){

     // Render ahead of the actual screenings, so heavy skies do not stretch time.
     const before=perf.now()-zero;
     const palette=draw(seg,g.local+j);
     const bytes=ctx.canvas.data();
     if(!ff.stdin.write(bytes))await once(ff.stdin,'drain');
     sheet.add(j,ctx,palette);
     stamps.push([g.first+j,Number(before.toFixed(2)),Number((perf.now()-zero).toFixed(2))]);index++
   }
   const data=sheet.done();atomic(dir+g.filename,data);
   const row={k:g.k,n:g.n,walk:g.walk,index,ms:Math.round(perf.now()-zero),delta:Math.round(perf.now()-zero-index*1000/fps),avgCost:+((perf.now()-start)/g.count).toFixed(2)};
   metrics.push(row);fs.appendFileSync(scratch+'events.jsonl',JSON.stringify(row)+'\n');
   console.log(row.k,row.n,row.walk?'walk':'scene',index,row.ms,row.delta,row.avgCost);
 }
 const elapsed=(perf.now()-zero)/1000;
 ff.stdin.end();
 json(scratch+'stamps.json',stamps);json(scratch+'boxes.json',stats);
 const [code]=await closed;
 json(scratch+'end.json',{index,elapsed,started,finished:new Date().toISOString(),code,sha});
 if(code)throw Error('Encoding '+code);console.log(index,elapsed,'complete');
})().catch(err=>{console.error(err.message.slice(0,180),err.stack.slice(0,480));process.exit(1)})
