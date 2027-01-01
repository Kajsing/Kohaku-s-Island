'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const html=path.resolve(process.argv[2]||path.join(__dirname,'../../../../outputs/Kohakus-Island-1.0/Kohakus-Island.html'));
const url=require('node:url').pathToFileURL(html).href;
const sha256=require('node:crypto').createHash('sha256').update(fs.readFileSync(html)).digest('hex');
const folder=path.join(__dirname,'generated',sha256.slice(0,12));
fs.mkdirSync(folder,{recursive:true});
const save=(name,data)=>fs.writeFileSync(path.join(folder,name+'.json'),JSON.stringify(data,null,2),'utf8');

function controlledClock(){
  const real=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=cb=>{
    if(cb.name==='tick'){window.advance=cb;return 0}
    return real(cb);
  };
  window.qaNow=0;
  window.step=(ms=149)=>window.advance(window.qaNow=(window.qaNow||performance.now())+ms);
}
async function run(label,test){
  const report={label,sha256,started:new Date(),passed:[],external:[],errors:[]};
  const pass=(message,notes)=>{report.passed.push({message,notes});console.log('PASS',message,notes??'')};
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND','--mute-audio']});
  report.browser=browser.version();
  try{
    async function create(width,height,clock=true){
      const ctx=await browser.newContext({offline:true,serviceWorkers:'block',acceptDownloads:true,viewport:{width,height}});
      ctx.setDefaultTimeout(45000);
      ctx.on('page',p=>p.on('pageerror',e=>report.errors.push(e.message.slice(0,360))));
      ctx.on('request',req=>{if(/^https?:/.test(req.url()))report.external.push(req.url().slice(0,320))});
      const p=await ctx.newPage();
      if(clock)await p.addInitScript(controlledClock);
      return p
    }
    await test({create,report,pass});
    assert.deepEqual(report.errors,[]);assert.deepEqual(report.external,[]);
    pass('No external requests or uncaught browser errors');
  }catch(e){
    report.error=e.stack?.slice(0,1800);save(label+'-failure-'+Date.now(),report);throw e;
  }finally{
    await browser.close();report.finished=new Date();
    save(label,report);
  }
}
async function open(p,destination=url){
  await p.goto(destination);await p.waitForFunction(()=>window.islandReady);
}
module.exports={open,url,run,html,folder,save,assert};
