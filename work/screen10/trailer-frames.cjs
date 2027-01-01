'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {createCanvas,ImageData}=require('@napi-rs/canvas');
const {base}=require('./config.cjs');
const dir=base+'tour/',video=dir+'trailer.mp4';
fs.mkdirSync(dir+'frames',{recursive:true});
fs.copyFileSync('../docs/trailer.mp4',video,fs.constants.COPYFILE_EXCL);
const sha=crypto.createHash('sha256').update(fs.readFileSync(video)).digest('hex');
const fps=30,w=1280,h=720,total=900,size=w*h*4,groups=[];
const frame=createCanvas(w,h),c=frame.getContext('2d');
const sheet=createCanvas(1920,1530),g=sheet.getContext('2d');
let count=0,left=Buffer.alloc(0);
const bytes=Buffer.allocUnsafe(size);let filled=0;
function add(){
 const local=count%90,row=Math.floor(local/30),j=local%30,top=720+row*270;
 if(!local){g.fillStyle='#061521';g.fillRect(0,0,1920,1530)}
 c.putImageData(new ImageData(new Uint8ClampedArray(bytes.buffer,bytes.byteOffset,size),w,h),0,0);
 if(j===15){
    g.drawImage(frame,row?1280:0,row===2?360:0,row?640:1280,row?360:720);
    g.drawImage(frame,160,169,960,540,0,top+1,480,268)
 }
 g.drawImage(frame,160,169,960,540,481+j%10*144,top+Math.floor(j/10)*90+3,143,81);
 count++;
 if(count%90===0){
   const k=count/90,filename=String(k).padStart(4,'0')+'.jpg';
   fs.writeFileSync(dir+'frames/'+filename,sheet.toBuffer('image/jpeg',93));
   groups.push({k,n:0,walk:false,first:count-90,local:count-90,count:90,filename})
 }
}
const ff=spawn('ffmpeg',['-v','error','-xerror','-i',video,'-an','-f','rawvideo','-pix_fmt','rgba','pipe:1'],{windowsHide:true,stdio:['ignore','pipe','inherit']});
ff.stdout.on('data',data=>{
 let pos=0;
 while(pos<data.length){
  const n=Math.min(size-filled,data.length-pos);data.copy(bytes,filled,pos,pos+n);pos+=n;filled+=n;
  if(filled===size){add();filled=0}
 }
});
ff.on('close',code=>{
 assert.equal(code,0);assert.equal(count,900);assert.equal(filled,0);
 fs.writeFileSync(dir+'frames/end.json',JSON.stringify({code,sha,index:count}));
 fs.writeFileSync(dir+'trailer.json',JSON.stringify({sha,fps,w,h,total,groups,chapters:1}));
 console.log(count,groups.length,sha)
})
