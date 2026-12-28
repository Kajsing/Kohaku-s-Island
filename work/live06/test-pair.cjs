const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const preview=process.argv.includes('--preview'),quick=process.argv.includes('--quick');
const url=file=>require('node:url').pathToFileURL(path.resolve(file)).href;
const target=url(preview?'live06/test/preview.html':'../outputs/Raeveoen-06/Dommerpanelet.html');
const pilot=url('night06/pilot/Dommerpanelet.html'),errors=[];
const vfs=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const roles=['art','motion','audience','long'],archive='night06/pilot/jury/';
const films=['live06/',archive].map(dir=>vfs(dir+'program.json').segments);
const getShot=async(page,id)=>page.evaluate(async id=>{
  const c=document.querySelector(id),g=c.getContext('2d');
  const data=g.getImageData(0,0,c.width,c.height).data;
  const digest=await crypto.subtle.digest('SHA-256',data);
  return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')
},id);
(async()=>{
 // willReadFrequently alone does not force the entire rasterization path
 // to run on the CPU. Compare all raw pixels on one backend. The optional
 // --mixed probe retains the old bounds for investigating driver variation.
 const mixed=process.argv.includes('--mixed');
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:mixed?['--mute-audio']:['--mute-audio','--disable-gpu']});
 try{
 const context=await b.newContext({viewport:{width:1540,height:940},offline:true});
 // Canvas readbacks can switch one surface from GPU to software midway.
 // For byte-level comparison use one rasterization path from the first draw.
 await context.addInitScript(()=>{
   const acquire=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(t,o){
     return acquire.call(this,t,t==='2d'?{...o,willReadFrequently:true}:o)
   }
 });
 const p=await context.newPage(),old=await context.newPage();
 for(const [page,file] of [[old,pilot],[p,target]]){
   page.setDefaultTimeout(5800);
   page.on('pageerror',err=>{errors.push(err.message);console.log(String(err.stack||err.message).slice(0,260))});
   page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
   await page.goto(file);await page.waitForSelector('body[data-ready=true]')
 }
 const select=async i=>p.selectOption('#pairChoice',String(i));
 const jump=(page,id,frame)=>page.evaluate(([id,f])=>{const el=document.querySelector(id);el.value=f;el.dispatchEvent(new Event('input'))},[id,frame]);
 const shot=async label=>p.screenshot({path:'live06/test/'+label+'.jpg',quality:90});
 await p.click('#pairBtn');
 await p.waitForSelector('#twins[open]');
 assert.equal(await p.locator('#pairChoice option').count(),51);
 await select(4);
 await jump(p,'#pairSeek',Math.round(30*16.36));await shot('reply-pair');
 await p.click('#pairPrev');await p.waitForFunction(()=>+document.getElementById('pairSeek').value>5);await p.click('#pairPlay');
 assert.equal(await p.inputValue('#pairChoice'),'3');
 await p.click('#pairNext');const raw=await p.evaluate(()=>{
   document.querySelector('#pairLast').click();document.querySelector('#pairPlay').click();
   return +document.querySelector('#pairSeek').value
 });
 assert.equal(raw,Math.round(30*(26-3.75)));
 await p.click('#pairRate');assert.equal(await p.textContent('#pairRate'),'0,5×');await p.click('#pairRate');await p.click('#pairRate');
 await p.locator('#pairRoles button').nth(1).click();
 const point=await p.evaluate(()=>{
   document.querySelector('#pairOpinions button').click();
   const marker=+document.querySelector('#pairSeek').value;
   document.querySelector('#pairPlay').click();return marker
 });
 assert.equal(point,Math.round((12.6-2.25)*30));
 for(const [width,height] of [[320,680],[390,824],[760,400],[1024,768],[1600,450],[1440,840]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(100);
   const widths=await p.evaluate(()=>{const el=document.getElementById('twins');return [el.clientWidth,el.scrollWidth,document.documentElement.clientWidth,document.documentElement.scrollWidth]});
   assert(widths[1]<=widths[0]+1&&widths[3]<=widths[2]+1,JSON.stringify([width,widths]));
   if([390,1440].includes(width))await shot('pair-'+width)
 }
 let count=0,notes=0,rounded=0,peakPixels=0,totalDiff=0;
 const readPixels=async(page,id)=>{
   const png=await page.evaluate(id=>document.querySelector(id).toDataURL('image/png').split(',')[1],id);
   const {createCanvas,loadImage}=require('@napi-rs/canvas');
   const image=await loadImage(Buffer.from(png,'base64'));
   const cv=createCanvas(1280,720);cv.getContext('2d').drawImage(image,0,0);
   return Buffer.from(cv.data())
 };
 for(const seg of films[0].filter(x=>!x.route)){
   if(quick&&![5,23,48].includes(seg.n))continue;
   console.log('Comparing chapter',seg.n,Date.now());
   const earlier=films[1].find(x=>x.id===seg.id&&!x.route);
   const mainFrame=await p.evaluate(({n,at})=>{
     const select=document.querySelector('#pairChoice');select.value=String(n-1);select.dispatchEvent(new Event('change'));
     const input=document.querySelector('#pairSeek');
     input.value=at;input.dispatchEvent(new Event('input'));
     return +input.value
   },{n:seg.n,at:0});
   assert.equal(mainFrame,0);
   for(const [j,key] of roles.entries()){
     const before=vfs(archive+'notes/'+key+'/'+earlier.n+'.json');
     const note=await p.evaluate(j=>{
       document.querySelectorAll('#pairRoles button')[j].click();
       return [...document.querySelectorAll('#pairOpinions p')].map(e=>e.textContent)
     },j);
     assert.equal(note[0],before.opinion);
     if(!preview)assert.equal(note[1],vfs('live06/notes/'+key+'/'+seg.n+'.json').opinion);
     notes++;
   }
   const offsets=[1,Math.floor(seg.frames*.58),seg.frames-1];
   if(seg.n!==49&&seg.n!==51)offsets.push(seg.frames+3,seg.frames+33);
   for(const at of offsets){
     await jump(p,'#pairSeek',at);
     const ids=await p.evaluate(()=>['#newStage','#oldStage'].map(q=>+document.querySelector(q).dataset.frame));
     for(const [j,r,page,canvas] of [[0,seg,p,'#newStage'],[1,earlier,old,'#oldStage']]){
       const last=films[j].filter(t=>t.n===r.n).at(-1);
       assert.equal(ids[j],Math.min(r.first+at,last.first+last.frames-1));
       await jump(page,'#progress',ids[j]);
       const master=await getShot(page,'#island');
       const pair=await getShot(p,canvas);
       if(pair!==master){
         // Some overlapping translucent paths in Chromium, e.g. the aurora,
         // have rounding differences of one channel in a few pixels.
         const [a,b]=await Promise.all([readPixels(page,'#island'),readPixels(p,canvas)]);
         let changed=0,absolute=0,peak=0;
         for(let k=0;k<a.length;k+=4){
           const v=Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2]);
           absolute+=v;if(v>0)changed++;peak=Math.max(peak,v)
         }
         console.log('variation',seg.n,at,j,changed,absolute,peak);
         // Fewer than 256 of 921,600 pixels. Together less than 480 steps
         // over all three channels. Avoid masking a single bright discrepancy.
         assert(changed<256&&absolute<480&&peak<64,'different pixels '+r.title+' '+at+' '+canvas+' '+changed+' px, abs '+absolute+' peak '+peak)
         rounded++;peakPixels=Math.max(peakPixels,changed);totalDiff+=absolute
       }
       count++;
     }
   }
 }
 await p.keyboard.press('Escape');assert.equal(await p.isVisible('#twins'),false);
 assert.deepEqual(errors,[]);
 console.log({mixed,rounded,peakPixels,totalDiff});
 if(!mixed)assert.equal(rounded,0,'Expected exact equality in software.');
 console.log('PASS '+notes+' comparisons of notes. '+count+' full-size drawings matched the two individual players. Six screen sizes and controls passed.');
 }finally{await b.close()}
})().catch(err=>{console.error(String(err.stack||err).slice(0,700));process.exitCode=1})
