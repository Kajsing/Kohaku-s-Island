const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
(async()=>{const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage({viewport:{width:5120,height:1440}});
 page.on('pageerror',e=>console.log(e));page.on('console',e=>{if(e.type()==='error')console.log(e.text())});
 await page.goto(require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href+'#studio');
 await page.waitForFunction(()=>window.islandReady,null,{timeout:5500});
 for(const [id,t,phase,zoom] of [[34,11.31,3,1],[20,15.46,1,1],[19,12.93,2,1],[29,16.9,3,0],[16,8.5,1,0],[27,11.11,1,0],[26,14.96,3,0]]){
   const data=await page.evaluate(([i,time,tone,zoom])=>{
    illustrate(i,time,time+i*13,tone);
    const c=document.getElementById('stage');
    const d=document.createElement('canvas');d.width=1600;d.height=450;
    const g=d.getContext('2d');g.drawImage(c,0,0,d.width,d.height);
    return [c.width,c.height,d.toDataURL('image/jpeg',.95).split(',')[1],zoom?c.toDataURL().split(',')[1]:null];
   },[id,t,phase,zoom]);
   console.log(id,data[0],data[1]);fs.writeFileSync('test/pano03-'+id+'.jpg',Buffer.from(data[2],'base64'));if(zoom)fs.writeFileSync('test/pano03-'+id+'.png',Buffer.from(data[3],'base64'));
 }
}finally{await browser.close()}})()
