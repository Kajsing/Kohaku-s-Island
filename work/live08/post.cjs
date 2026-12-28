// An animated postcard using the same poses, sea, boats and island renderer as the live show.
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events'),{spawn}=require('node:child_process'),assert=require('node:assert/strict');
const {create,segments,createCanvas}=require('./project.cjs');
(async()=>{
 const w=1024,h=576,fps=20,n=365,fade=26;
 const a=await create(),b=await create();
 const c=createCanvas(w,h).getContext('2d',{alpha:false});
 const file='../outputs/Raeveoen-08/Naar-havet-traekker-sig.webp';
 const scene=segments.find(s=>!s.route&&s.episode===71);
 // A later visit with a palm on the right, no castle to rebuild at the seam.
 const shot={...scene,wall:scene.wall+3*86400000,book:{...scene.book,castle:null,builds:0}};
 const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libwebp_anim','-lossless','0','-quality','83','-compression_level','4','-loop','0',file],{stdio:['pipe','ignore','inherit'],windowsHide:true});
 const close=once(ff,'close');
 const paint=(proj,s)=>{proj.draw(shot,30*(s/fps+4.57));c.drawImage(proj.ctx.canvas,0,0,w,h)};
 for(let i=0;i<n;i++){
   const j=(i+170)%n;
   paint(a,j);if(j>n-fade){
     const d=(j-n+fade)/fade;c.globalAlpha=d*d*(3-2*d);paint(b,j-n);c.globalAlpha=1
   }
   if(!i)fs.writeFileSync('live08/test/post.jpg',c.canvas.toBuffer('image/jpeg',96));
   if(!ff.stdin.write(c.canvas.data()))await once(ff.stdin,'drain')
 }
 ff.stdin.end();const [code]=await close;assert.equal(code,0);
 const bytes=fs.readFileSync(file);
 let k=12,count=0,ms=0;
 while(k<bytes.length){
  const type=bytes.toString('ascii',k,k+4),length=bytes.readUInt32LE(k+4);
  if(type==='ANMF'){count++;ms+=bytes.readUIntLE(k+20,3)}
  k+=8+length+(length%2)
 }
 assert.equal(count,n);assert.equal(ms,1000*n/fps);console.log('PASS animated postcard',count,ms,bytes.length)
})().catch(err=>{console.error(String(err.stack||err).slice(0,320));process.exitCode=1})
