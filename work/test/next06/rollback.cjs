const assert=require('node:assert/strict'),path=require('node:path'),{chromium}=require('playwright-core');
process.chdir(path.join(__dirname,'../..'));
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'night06/candidate/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try{
 const session=await browser.newContext({viewport:{width:980,height:640},offline:true});
 const page=await session.newPage(),errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 const start=Date.now(),day=86400000;
 await page.goto(url);await page.waitForFunction(()=>window.islandReady);
 const record=await page.evaluate(()=>IslandLife.empty());
 const mark=async()=>page.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
 for(const j of [1,2,3]){
  const m={...record,birth:j===1?start-8*day:start+3*day,revision:j,offset:8,seconds:517,stories:23,builds:3,crown:38,shell:200,castle:181,next:19,boat:214,glow:250,letterAt:start+4*day};
  const raw=JSON.stringify(j===3?{...m,schema:5}:m);
  const a=await page.evaluate(([raw,j])=>{
    localStorage.clear();localStorage.setItem(j===3?'raeveoen.island.05':IslandLife.key,raw);
    return IslandLife.decode(raw)
  },[raw,j]);assert.equal(a,null,'future dates must still be rejected on import');
  // Load a new page in the same context before the old one is hidden.
  const next=await page.context().newPage();
  await next.goto(url);await next.waitForFunction(()=>window.islandReady);
  const now=await mark();assert.equal(now.stories,m.stories);assert.equal(now.next,j===3?null:19);
  assert.equal(now.builds,m.builds);assert.equal(now.crown,38);assert.equal(now.castle,181);
  assert.equal(now.seconds,m.seconds);
  if(j!==3){assert.equal(now.boat,214);assert.equal(now.glow,250);assert(now.letterAt>=start&&now.letterAt<=Date.now())}
  else {assert.equal(now.boat,null);assert.equal(await page.evaluate(()=>localStorage.getItem('raeveoen.island.05')),raw)}
  if(j===1)assert.equal(now.birth,m.birth);else assert(now.birth>=start&&now.birth<=Date.now());
  await next.reload();await next.waitForFunction(()=>window.islandReady);const twice=await mark();
  assert.equal(twice.birth,now.birth);assert.equal(twice.letterAt,now.letterAt);assert.equal(twice.stories,now.stories);
  await next.close();
 }
 assert.deepEqual(errors,[]);console.log('PASS local clock rollback for mail, island and 0.5. Import decoder still rejects future dates.')
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
