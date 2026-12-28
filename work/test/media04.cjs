const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve('../outputs/Raeveoen-04/Raeveoen')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 await page.goto(URL+'.webp');await page.waitForFunction(()=>document.images[0]?.naturalWidth===1024);
 await page.screenshot({path:'test/film04-card-sample.png'});
 await page.waitForTimeout(1405);await page.screenshot({path:'test/film04-card-another.png'});
 assert(!fs.readFileSync('test/film04-card-sample.png').equals(fs.readFileSync('test/film04-card-another.png')));
 console.log('Animated WebP plays in Chrome');
 await page.goto(URL+'-panorama.png');await page.waitForFunction(()=>document.images[0]?.naturalWidth===5120&&document.images[0]?.naturalHeight===1440);console.log('Panorama decoded');
 await page.goto(URL+'.mp4',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('video')?.readyState>1);
 const result=await page.evaluate(async()=>{
  const video=document.querySelector('video');video.muted=true;
  const samples=[];
  for(const time of [1.25,22.17,40.31,65.14,90.01,123.9,146.81,171.26,199.63,212.38,251.61]){
   await new Promise((ok,fail)=>{video.onseeked=ok;video.onerror=fail;video.currentTime=time;});
   await video.play();await new Promise(r=>video.requestVideoFrameCallback(r));video.pause();
   samples.push(video.currentTime);
  }
  return {duration:video.duration,width:video.videoWidth,height:video.videoHeight,samples};
 });
 console.log(JSON.stringify(result));assert(Math.abs(result.duration-7691/30)<.04);assert.equal(result.width,1920);assert.equal(result.height,1080);
 console.log('PASS');
}finally{await browser.close()}
})()
