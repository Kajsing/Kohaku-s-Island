const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve('../outputs/Raeveoen-02/Raeveoen')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 await page.goto(URL+'.webp');await page.waitForFunction(()=>document.images[0]?.naturalWidth===1280);
 await page.screenshot({path:'test/small-card-sample.png'});
 await page.waitForTimeout(1405);await page.screenshot({path:'test/small-card-another.png'});
 assert(!fs.readFileSync('test/small-card-sample.png').equals(fs.readFileSync('test/small-card-another.png')));
 console.log('Animated WebP plays in Chrome');
 await page.goto(URL+'-panorama.png');await page.waitForFunction(()=>document.images[0]?.naturalWidth===5120&&document.images[0]?.naturalHeight===1440);console.log('Panorama decoded');
 await page.goto(URL+'.mp4',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('video')?.readyState>1);
 const result=await page.evaluate(async()=>{
  const video=document.querySelector('video');video.muted=true;
  const samples=[];
  for(const time of [0.76,18,32,49,61.2,72.05]){
   await new Promise((ok,fail)=>{video.onseeked=ok;video.onerror=fail;video.currentTime=time;});
   await video.play();await new Promise(r=>video.requestVideoFrameCallback(r));video.pause();
   samples.push(video.currentTime);
  }
  return {duration:video.duration,width:video.videoWidth,height:video.videoHeight,samples};
 });
 console.log(JSON.stringify(result));assert.equal(result.duration,72.5);assert.equal(result.width,1920);assert.equal(result.height,1080);
 console.log('PASS');
}finally{await browser.close()}
})()
