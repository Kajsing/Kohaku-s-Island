const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve('../outputs/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const page=await browser.newPage({viewport:{width:960,height:540}});
 const issue=[];page.on('pageerror',err=>issue.push(String(err)));
 await page.addInitScript(()=>{
   const ap=HTMLMediaElement.prototype.play,orig=AudioBufferSourceNode.prototype.start;
   window.events=[];
   HTMLMediaElement.prototype.play=function(...args){window.sea=this;return ap.apply(this,args)};
   AudioBufferSourceNode.prototype.start=function(...args){window.events.push([args[1],args[2],this.buffer.duration,this.context.state]);return orig.apply(this,args)};
 });
 const key=k=>page.keyboard.press(k);const wait=n=>page.waitForTimeout(n);
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 await wait(340);
 assert(await page.evaluate(()=>!window.sea&&!events.length));
 await key('m');await page.waitForFunction(()=>window.sea?.currentTime>.46);
 await key('1');
 let playback=await page.evaluate(()=>[sea.paused,sea.loop,sea.duration]);assert(!playback[0]&&playback[1]);console.log('Ambient',playback);
 await wait(780);await key('Space');assert(await page.evaluate(()=>sea.paused));await wait(300);await key('Space');
 await page.waitForFunction(()=>events.length>=5,null,{timeout:21000});
 const cues=await page.evaluate(()=>events);
 console.log('Frokost cues',JSON.stringify(cues));assert.deepEqual(cues.map(v=>v[0]),[0,12,14.97,2.98,14.97]);
 await key('2');await page.waitForFunction(()=>events.length>=6,null,{timeout:6000});await key('m');
 const r=await page.evaluate(()=>[sea.paused,events.length,events.at(-1),sfx.cues.length,sfx.cues.flat(1).length]);console.log('After mute',JSON.stringify(r));assert.equal(r[0],true);assert.equal(r[1],6);assert.equal(r[2][0],9.02);assert.equal(r[2][3],'running');assert.equal(r[3],15);
 await wait(4900);assert(await page.evaluate(()=>events.length===6&&sea.paused));assert.equal(issue.length,0);
 console.log('PASS audio graph, pause, skip, mute');
}finally{await browser.close()}
})()
