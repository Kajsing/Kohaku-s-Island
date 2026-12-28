const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const root = __dirname;
const runName = 'edge-kunde';
const dest = path.resolve(root, 'billeder');
const profile = path.resolve(root, 'lokal-edge');
const src = path.resolve(root, 'Prøve af Ræveøen 0.6 på Windows', 'Raeveoen', 'Raeveoen.html');
const logPath = path.resolve(root, 'kunde.jsonl');
const orderPath = path.resolve(root, 'trin.txt');
const clientStart = Date.now();
const log = (type, info) => {
  const item = {at: new Date().toISOString(), t: (Date.now() - clientStart)/1000, type, info};
  fs.appendFileSync(logPath, JSON.stringify(item)+'\n');
  if (type !== 'visible') console.log(JSON.stringify(item).slice(0,200));
};
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
let ctx, page, navTime;
const shot = async name => {
  const filename = name + '.png';
  await page.screenshot({path: path.resolve(dest,filename),timeout:10000});
  log('screenshot', filename);
};
async function readView(name='visible'){
  const text = await page.locator('body').innerText({timeout:4000});
  log(name,{elapsed:(Date.now()-navTime)/1000, text: text.slice(0,3000)});
}
async function openEdge(){
  ctx = await chromium.launchPersistentContext(profile, {
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless:true, offline:true, acceptDownloads:true,
    args:['--mute-audio','--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],
    downloadsPath:path.resolve(root,'overførsler'),
    viewport:{width:1600,height:900}
  });
  page = ctx.pages()[0] || await ctx.newPage();
  page.setDefaultTimeout(4500);
  log('openEdge',{version:ctx.browser()?.version(),profile});
  page.on('console',m=>{ if(['error','warning'].includes(m.type()))log(m.type(),m.text().slice(0,500)); });
  page.on('pageerror',m=>log('error',m.message));
  page.on('request',req=>{ if (!/^(blob|data):/.test(req.url())) log('request',req.url().slice(0,400)) });
  page.on('requestfailed',req=>log('requestfailed',{url:req.url().slice(0,300),reason:req.failure()?.errorText}));
  await page.goto(pathToFileURL(src).href,{timeout:30000, waitUntil:'load'});
  navTime=Date.now(); log('loaded',{url:page.url(),title:await page.title()});
}
async function closeEdge(){
  if (ctx) { await ctx.close(); log('closed',profile); ctx=null; }
}
const button = (label) => page.getByRole('button',{name:label,exact:true});
async function doTask(t) {
  log('step', t);
  const [action,...parts] = t.split(' ');
  const name = parts.join(' ');
  switch(action){
    case 'read': await readView('status'); return;
    case 'snap': log('aria', (await page.locator('body').ariaSnapshot()).slice(0,15000)); return;
    case 'shot': await shot(name); return;
    case 'move': await page.mouse.move(...parts.map(Number)); return;
    case 'key': await page.keyboard.press(name); return;
    case 'button': await button(name).click(); return;
    case 'text': await page.getByText(name,{exact:true}).click(); return;
    case 'save': {
      const result = await Promise.all([page.waitForEvent('download',{timeout:8000}), button(name).click()]); 
      const d = result[0];
      const filename = path.basename(d.suggestedFilename());
      const file = path.resolve(root,filename);
      await d.saveAs(file);
      log('saved',{filename,size:fs.statSync(file).size});
      return;
    }
    case 'restart': await closeEdge(); await wait(1200); await openEdge(); return;
    case 'wait': await wait(Number(name)); return;
    case 'end': await closeEdge(); return;
    default: throw Error('Ukendt handling '+action);
  }
}
async function main(){
  if (fs.existsSync(profile) || fs.existsSync(logPath)) throw Error('Skal startes med ny profil og log');
  if (!fs.existsSync(src)) throw Error('Mangler HTML fil');
  fs.mkdirSync(dest, {recursive:true});
  fs.writeFileSync(orderPath,'');
  await openEdge();
  await wait(750);
  await page.mouse.move(110,100);
  await wait(200);
  await readView('start');
  await shot('start');
  log('aria',(await page.locator('body').ariaSnapshot()).slice(0,8000));
  let n=0, step=0;
  let tour = true;
  while (ctx && Date.now()-clientStart < 15*60000){
    const tasks = fs.readFileSync(orderPath,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(Boolean);
    if (tasks.length>step) {
      const task = tasks[step++];
      try {
        if (task==='stopTour') {tour=false;log('tourDone',n);}
        else await doTask(task);
      } catch(err){ log('stepError',String(err).slice(0,1500)); }
      await wait(250);
    } else if (tour && Date.now()-navTime >= 2000*(n+1)) {
      n++;
      await page.mouse.move(110+n%8,100+n%5);
      await wait(75);
      await readView();
      if (n%4===0) await shot('oe-'+String(n*2).padStart(3,'0'));
      if (n>106) { tour=false; await page.keyboard.press('h'); await wait(500); await readView('book'); await shot('bog'); }
    } else await wait(150);
  }
}
main().catch(e=>{log('fatal',e.stack);process.exitCode=1;}).finally(closeEdge);
