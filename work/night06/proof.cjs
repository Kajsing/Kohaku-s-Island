const {chromium}=require('playwright-core'),path=require('path'),fs=require('fs');
const program=process.argv[4]?require('./alternate.cjs').format:JSON.parse(fs.readFileSync(fs.existsSync('night06/pilot/jury/program.json')?'night06/pilot/jury/program.json':'live06/program.json','utf8'));
const work=process.argv[2]||'candidate';
const points=JSON.parse(process.argv[3]);
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
const page=await browser.newPage({viewport:{width:1920,height:1080}});
page.on('pageerror',e=>{throw e});
await page.goto(require('url').pathToFileURL(path.resolve(work==='final'?'../outputs/Raeveoen-06/Raeveoen.html':'night06/'+work+'/Raeveoen.html')).href+'#studio');await page.waitForFunction(()=>window.islandReady);
for(const [ep,x,y,w,h,cols,scale,...ts] of points){
 const s=program.segments.find(k=>!k.route&&k.id===ep-1);
 const buf=await page.evaluate(([s,x,y,w,h,cols,scale,ts])=>{
   const {id,book,first,wall,sky}=s;
   const tone=[...reel,...moments][id]?.tone===3||[4,12,13].includes(id)?3:id===14||id===38?2:0;
   const a=document.createElement('canvas'),g=a.getContext('2d'),img=document.getElementById('stage');
   a.width=cols*w*scale;a.height=Math.ceil(ts.length/cols)*h*scale;
   let j=0;
   for(const t of ts){
    const sec=first/30+t,m=(sec%180),f=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)},d=f((m-45)/20)-f((m-155)/25),n=f((m-86)/20)-f((m-135)/20);
    const world=IslandLife.sample(book,book.seconds+t,wall+t*1000,null,sky);
    illustrate(id,t,sec,{day:tone?+(tone===1):1-d,sunset:tone?+(tone===2):d-n,night:tone?+(tone===3):n,world},0,.3);
    const dx=j%cols*w*scale,dy=Math.floor(j/cols)*h*scale;
    g.drawImage(img,x,y,w,h,dx,dy,w*scale,h*scale);
    g.font='bold 14px sans-serif';g.fillStyle='#13243dda';g.fillRect(dx+1,dy+1,48,18);g.fillStyle='white';g.fillText(t+'s',dx+3,dy+15);
    j++;
   }return a.toDataURL('image/jpeg',.965).split(',')[1]
 },[s,x,y,w,h,cols,scale,ts]);
 fs.writeFileSync('night06/'+work+'-'+ep+'.jpg',Buffer.from(buf,'base64'));
}
}finally{await browser.close()}
})().catch(e=>{console.error(String(e).slice(0,600));process.exitCode=1})
