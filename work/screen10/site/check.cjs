'use strict';
// Serve the proposed Pages directory at its actual project prefix. Never
// contact GitHub or overwrite a visitor's browser storage during this test.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const docs=path.resolve(__dirname,'../../../docs');
const play=process.argv[2]?path.resolve(process.argv[2]):path.join(docs,'play.html');
const output=path.resolve(__dirname,'../../test/next10/site');
const root='/Kohaku-s-Island/';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.mp4':'video/mp4'};
const server=http.createServer((req,res)=>{
  const file=req.url.slice(root.length)||'index.html';
  if(!req.url.startsWith(root)||!/^([a-z]+\/)?[a-z-]+\.[a-z0-9]+$/.test(file)){res.writeHead(404).end();return}
  const target=file==='play.html'?play:path.join(docs,file);
  if(!fs.existsSync(target)){res.writeHead(404).end();return}
  const size=fs.statSync(target).size,range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  const start=range?+range[1]:0,end=range?.[2]?+range[2]:size-1;
  const headers={'Content-Type':mime[path.extname(target)],'Content-Length':end-start+1,'Accept-Ranges':'bytes'};
  if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
  res.writeHead(range?206:200,headers);
  const stream=fs.createReadStream(target,{start,end});
  stream.pipe(res);res.on('close',()=>stream.destroy())
});
async function main(){
 fs.mkdirSync(output,{recursive:true});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+root;
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try{
  const errors=[];
  const p=await browser.newPage({viewport:{width:1600,height:960},reducedMotion:'reduce'});
  const shot=async(name,fullPage=false)=>p.screenshot({path:path.join(output,name+'.jpg'),quality:92,fullPage});
  p.setDefaultTimeout(16000);
  p.on('request',req=>{if(/^https?:/.test(req.url())&&!req.url().startsWith(url))errors.push(req.url())});
  p.on('response',res=>{if(res.status()>=400)errors.push([res.status(),res.url()])});
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto(url);
  const loaded=()=>p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('img[src]'),img=>img.decode())));
  await loaded();
  await shot('desktop');
  await shot('desktop-all',true);
  const links=await p.locator('a').evaluateAll(a=>a.map(v=>v.href));
  const release='https://github.com/Kajsing/Kohaku-s-Island/releases/download/v1.0.0/';
  assert(links.includes(release+'Kohakus-Island.html'));
  assert(links.includes(release+'Kohakus-Island-Windows.zip'));
  assert.equal(links.filter(a=>a===url+'play.html').length,2);
  for(const name of ['sunset','night','morning']){
    const b=p.locator('[data-image="'+name+'"]');
    await b.click();
    assert.equal(await b.getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('.island').getAttribute('src'),'images/'+name+'.jpg');
    await loaded();
    if(name!=='morning')await shot(name)
  }
  await p.click('#watch');
  await p.waitForFunction(()=>document.querySelector('video').currentTime>.25);
  assert(await p.locator('dialog img').isHidden());
  assert.equal(await p.locator('video').evaluate(v=>v.duration),30);
  await p.locator('video').evaluate(v=>{v.pause();v.currentTime=16.3});
  await p.waitForFunction(()=>!document.querySelector('video').seeking);
  await shot('trailer');
  await p.keyboard.press('Escape');
  assert(await p.locator('dialog').isHidden());
  await p.goto(url);await loaded();
  for(const [width,height] of [[2560,1080],[1920,640],[1280,575],[1366,768],[1181,720],[1080,768],[1024,768],[912,720],[768,1024],[640,880],[430,926],[390,844],[375,667],[320,568]]){
    await p.setViewportSize({width,height});
    await p.waitForFunction(isWide=>document.querySelector('.island').naturalWidth===(isWide?2880:1920),width>=1181&&width/height>=2);
    const ok=await p.evaluate(()=>{
      const box=el=>document.querySelector(el).getBoundingClientRect();
      const header=box('header'),intro=box('.welcome'),view=box('.view'),wide=innerWidth>=1181&&innerWidth>=2*innerHeight;
      const gap=intro.left>box('.edition').right+8&&intro.right<box('nav').left-8;
      const headingClear=box('h1').top>header.bottom&&intro.x+intro.width/2+150<box('nav').left;
      return document.documentElement.scrollWidth===innerWidth&&(intro.top>header.bottom||gap||headingClear)&&intro.left>=0&&intro.right<=innerWidth&&intro.bottom<view.height*(wide?.375:.435);
    });
    if([2560,1920,1280,1366,912,768,640,390,320].includes(width))await shot(width===390?'mobile':'home-'+width);
    if(!ok)errors.push(['layout',width,await p.locator('.welcome').boundingBox()]);
    if(width===390)await shot('mobile-all',true)
  }
  await p.setViewportSize({width:390,height:844});
  for(const a of await p.locator('.photo').all()){
    await a.click();
    assert(await p.locator('dialog img').isVisible());
    assert(await p.locator('video').isHidden());
    await loaded();
    await p.click('.close')
  }
  await p.evaluate(()=>scrollTo(0,0));await p.click('.save');
  assert(p.url().endsWith('#download'));
  await p.click('details:first-of-type summary');
  assert(await p.locator('details:first-of-type p').isVisible());
  await p.click('footer a:first-child');
  await p.click('.primary');
  await p.waitForFunction(()=>window.islandReady);
  assert.equal(p.url(),url+'play.html');
  assert.deepEqual(await p.evaluate(()=>[reel.length,moments.length]),[100,25]);
  await p.close();
  const phone=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},deviceScaleFactor:2});
  phone.on('pageerror',err=>errors.push(err.message));
  await phone.goto(url);
  assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390);
  await phone.tap('[data-image="night"]');
  await phone.waitForFunction(()=>document.querySelector('.island').currentSrc.endsWith('/night.jpg'));
  await phone.tap('#watch');
  await phone.waitForFunction(()=>document.querySelector('video').currentTime>.25);
  await phone.setViewportSize({width:844,height:390});
  await phone.waitForFunction(()=>window.innerWidth===844&&window.innerHeight===390);
  await phone.screenshot({path:path.join(output,'touch-trailer.jpg'),quality:90});
  const close=await phone.locator('.close').boundingBox();
  assert(close.y>=0&&close.x+close.width<=844,JSON.stringify(close));
  await phone.tap('.close');
  assert(await phone.locator('dialog').isHidden());
  await phone.close();
  const quiet=await browser.newPage({javaScriptEnabled:false});
  await quiet.goto(url);
  assert(await quiet.locator('.times').isHidden());
  assert.equal(await quiet.locator('#watch').getAttribute('href'),'trailer.mp4');
  assert.equal(await quiet.locator('.primary').getAttribute('href'),'play.html');
  await quiet.close();
  assert.deepEqual(errors,[]);
  console.log('PASS desktop and mobile layouts, touch, no-script links, three hero states, four postcards, trailer, FAQ, download destinations and live island.')
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e.stack?.slice(0,1800));process.exitCode=1}).finally(()=>server.close());
