'use strict';
// Run from work with node screen10/trailer.cjs path/to/Kohakus-Island.html.
// Each frame comes from the same renderer as the downloaded HTML. This reel
// is silent and uses six unretimed excerpts, cut directly on movement.
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process'),{once}=require('node:events');
const {chromium}=require('playwright-core');
const html=path.resolve(process.argv[2]||'../outputs/Kohakus-Island-1.0/Kohakus-Island.html');
const docs=path.resolve(__dirname,'../../docs'),out=path.join(docs,'images');
const temp=path.resolve(__dirname,'../test/next10/site');
const fps=30;
// Shot, zero-based scene, entry time, season, lighting, character scale, duration.
const shots=[
 ['magnifier',91,8.95,'spring',1,.65,4.5],
 ['invitation',92,14.18,'spring',1,.60,4.5],
 ['parasol',93,15.10,'summer',1,.46,5.5],
 ['cake',95,14.99,'autumn',2,.51,5],
 ['stars',96,22.94,'winter',3,.46,5],
 ['tea',99,37.91,'spring',2,.47,5.5]
];
const stills=[
 ['morning',99,40.86,'spring',1,.45],
 ['sunset',99,40.86,'summer',2,.45],
 ['night',99,40.86,'winter',3,.45],
 ['flowers',92,17.51,'spring',1,.58],
 ['parasol',93,17.68,'summer',1,.45],
 ['cake',95,16.28,'autumn',2,.53],
 ['stars',96,27.28,'winter',3,.45]
];
async function main(){
 fs.mkdirSync(temp,{recursive:true});fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 let ff;
 try{
   const page=await browser.newPage({offline:true,viewport:{width:1920,height:1080}});
   const errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
   await page.goto(pathToFileURL(html).href+'#studio');
   await page.waitForFunction(()=>window.islandReady);
   await page.evaluate(()=>{
     if(reel.length!==100||moments.length!==25)throw Error('The island must be version 1.0.');
     const boot=IslandLife.empty(1700000000000,7);
     const canvas=document.getElementById('stage');
     const video=document.createElement('canvas'),g=video.getContext('2d',{alpha:false});
     video.width=1280;video.height=720;g.imageSmoothingQuality='high';
     window.shoot=([name,id,from,season,light,size],offset)=>{
       // Set the picnic down at low tide.
       const age=from+(offset||0),sec=(id===99?388.4:83)+age;
       if(age>=reel[id].seconds)throw Error('Shot exceeds '+name);
       const world=IslandLife.sample(boot,sec,boot.birth,null,{});
       Object.assign(world,{season,awayDays:0,wonder:'',event:'',rain:0,afterDark:''});
       illustrate(id,age,sec,{day:+(light===1),sunset:+(light===2),night:+(light===3),world},0,size);
       if(offset==null)return canvas.toDataURL('image/jpeg',.92).split(',')[1];
       g.drawImage(canvas,0,0,video.width,video.height);
       return video.toDataURL('image/jpeg',.96).split(',')[1]
     }
   });
   for(const shot of stills){
     const data=await page.evaluate(opts=>window.shoot(opts),shot);
     fs.writeFileSync(path.join(out,shot[0]+'.jpg'),Buffer.from(data,'base64'));
   }
   await page.setViewportSize({width:2880,height:960});
   await page.waitForFunction(()=>document.getElementById('stage').width===2880);
   for(const shot of stills.slice(0,3)){
     const data=await page.evaluate(opts=>window.shoot(opts),[...shot.slice(0,5),.5]);
     fs.writeFileSync(path.join(out,shot[0]+'-wide.jpg'),Buffer.from(data,'base64'));
   }
   await page.setViewportSize({width:1920,height:1080});
   await page.waitForFunction(()=>document.getElementById('stage').width===1920);
   assert.deepEqual(errors,[]);
   console.log(stills.length+3,'screenshots from',html);
   if(process.argv.includes('--stills'))return;
   const movie=path.join(temp,'trailer.mp4');
   ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0',
     '-an','-vcodec','libx264','-preset','medium','-crf','19','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
     '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-threads','3','-movflags','+faststart',movie],
     {windowsHide:true,stdio:['pipe','ignore','inherit']});
   const closed=once(ff,'close');let n=0;
   for(const shot of shots){
     for(let i=0;i<shot[6]*fps;i++){
       const frame=await page.evaluate(([opts,t])=>window.shoot(opts,t),[shot,i/fps]);
       if(!ff.stdin.write(Buffer.from(frame,'base64')))await once(ff.stdin,'drain');
       n++
     }
     console.log(shot[0],n,'frames')
   }
   ff.stdin.end();assert.equal((await closed)[0],0);ff=null;
   assert.deepEqual(errors,[]);
   const info=JSON.parse(execFileSync('ffprobe',['-v','error','-count_frames','-show_entries','stream=nb_read_frames,codec_type,width,height,avg_frame_rate,duration','-of','json',movie],{windowsHide:true}));
   assert.equal(info.streams.length,1);const v=info.streams[0];
   assert.equal(v.codec_type,'video');assert.equal(v.avg_frame_rate,'30/1');assert.equal(v.width,1280);assert.equal(v.height,720);
   assert.equal(+v.nb_read_frames,n);assert.equal(+v.duration,30);
   fs.copyFileSync(movie,path.join(docs,'trailer.mp4'));
   console.log('Verified',v)
 }finally{
   if(ff)ff.kill();
   await browser.close()
 }
}
main().catch(e=>{console.error(e.stack?.slice(0,800));process.exitCode=1});
