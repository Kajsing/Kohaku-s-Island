// Compare the 51 story frames from the HTML player against the video export at the motion notes.
const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const root='../outputs/Raeveoen-06/';
const preview=process.argv.includes('--preview');
const film=preview?'live06/visning.mp4':root+'Visningen.mp4',site=preview?'live06/test/preview.html':root+'Dommerpanelet.html';
const program=JSON.parse(fs.readFileSync('live06/program.json','utf8')),frames=program.segments.filter(k=>!k.route).map(k=>k.first+Math.round(30*JSON.parse(fs.readFileSync('live06/notes/motion/'+k.n+'.json','utf8').replace(/^\uFEFF/,'')).at));
const go=async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:1366,height:768}});
  await p.goto(require('node:url').pathToFileURL(path.resolve(site)).href);
  await p.waitForSelector('body[data-ready=true]');
  const rows=[];
  for(const [i,f] of frames.entries()){
   const ref=await p.evaluate(f=>{
    let bar=document.querySelector('#progress');
    bar.value=f;bar.dispatchEvent(new Event('input'));
    const img=document.getElementById('island');
    const bytes=img.getContext('2d').getImageData(0,0,1280,720).data;
    let out='';
    for(let y=0;y<720;y+=4)for(let x=0;x<1280;x+=4){
      let r=0,g=0,b=0;
      for(let j=0;j<4;j++)for(let i=0;i<4;i++){const pos=((y+j)*1280+x+i)*4;r+=bytes[pos];g+=bytes[pos+1];b+=bytes[pos+2]}
      out+=String.fromCharCode(Math.round(r/16),Math.round(g/16),Math.round(b/16))
    }
    return btoa(out)
   },f);
   const html=Buffer.from(ref,'base64');
   const res=spawnSync('ffmpeg',['-hide_banner','-v','error','-ss',String((f-.02)/30),'-threads','2','-i',film,'-map','0:v:0','-frames:v','1','-vf','scale=1280:720:in_color_matrix=bt709','-pix_fmt','rgb24','-f','rawvideo','-'],{windowsHide:true,maxBuffer:6000000});
   assert.equal(res.status,0,String(res.stderr).slice(0,140));
   const bytes=res.stdout;assert.equal(bytes.length,1280*720*3);
   const video=Buffer.alloc(320*180*3);
   let w=0;
   for(let y=0;y<720;y+=4)for(let x=0;x<1280;x+=4)for(let c=0;c<3;c++){
     let sum=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)sum+=bytes[((y+j)*1280+x+i)*3+c];
     video[w++]=Math.round(sum/16);
   }assert.equal(video.length,html.length);
   const diff=Array.from(html,(c,k)=>Math.abs(c-video[k]));
   const mae=diff.reduce((a,t)=>a+t,0)/diff.length;
   const bad=diff.filter(v=>v>20).length/diff.length;
   rows.push({n:i+1,f,mae,bad})
  }
  fs.writeFileSync('live06/comparison.json',JSON.stringify(rows,null,1));
  assert.equal(rows.length,51);console.log('Largest mean RGB difference at',rows.sort((a,b)=>b.mae-a.mae)[0]);
  console.log('Largest fraction over 20 levels at',rows.sort((a,b)=>b.bad-a.bad)[0]);
  assert(rows.every(r=>r.mae<6&&r.bad<.04));console.log('PASS 51 chapter samples matched between MP4 and local HTML.')
 }finally{await b.close()}
};
go().catch(e=>{console.error(String(e.stack).slice(0,360));process.exitCode=1})
