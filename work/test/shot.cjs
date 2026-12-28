const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
const page=await browser.newPage({viewport:{width:1920,height:1080}});
page.on('pageerror',e=>console.log(e));page.on('console',e=>{if(e.type()==='error')console.log(e.text())});
await page.goto(require('url').pathToFileURL(path.resolve('Raeveoen.html')).href+'#studio');
await page.waitForFunction(()=>window.islandReady,null,{timeout:5000});
console.log(await page.evaluate(()=>reel.map(o=>o.name)));
for(const arg of process.argv.slice(2)){
 const [name,desc]=arg.split('=');
 const result=await page.evaluate(desc=>{
  const [col,rw,...req]=desc.split('/');const w=Number(rw),h=w/16*9;const c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false});
  c.width=w*Number(col);c.height=h*Math.ceil(req.length/Number(col));
  const image=document.getElementById('stage');
  req.forEach((v,i)=>{const [id=0,age,phase=1,ver=0]=v.split(',').map(Number);
    const t=age??reel[id].still;
    illustrate(id,t,t+id*13,phase,ver);
    g.drawImage(image,w*(i%col),h*Math.floor(i/col),w,h)
  });return c.toDataURL('image/png').split(',')[1]
 },desc);fs.writeFileSync('test/'+name+'.png',Buffer.from(result,'base64'));
}
}finally{await browser.close()}
})()
