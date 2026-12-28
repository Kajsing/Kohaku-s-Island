const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
(async()=>{const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage({viewport:{width:5120,height:1440}});
 page.on('pageerror',e=>console.log(e));page.on('console',e=>{if(e.type()==='error')console.log(e.text())});
 await page.goto(require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href+'#studio');
 await page.waitForFunction(()=>window.islandReady,null,{timeout:5500});
 for(const [id,t,phase,zoom] of [[12,20.8,3,1],[6,14.68,2,1],[28,18.65,3,1],[14,14.33,2,0],[30,11.88,1,0],[20,14.84,1,0],[33,15.88,1,0]]){
   const data=await page.evaluate(([i,time,tone,zoom])=>{
    illustrate(i,time,time+i*13,tone);
    const c=document.getElementById('stage');
    const d=document.createElement('canvas');d.width=1600;d.height=450;
    const g=d.getContext('2d');g.drawImage(c,0,0,d.width,d.height);
    return [c.width,c.height,d.toDataURL('image/jpeg',.95).split(',')[1],zoom?c.toDataURL().split(',')[1]:null];
   },[id,t,phase,zoom]);
   console.log(id,data[0],data[1]);fs.writeFileSync('test/pano04-'+id+'.jpg',Buffer.from(data[2],'base64'));if(zoom)fs.writeFileSync('test/pano04-'+id+'.png',Buffer.from(data[3],'base64'));
 }
}finally{await browser.close()}})()
