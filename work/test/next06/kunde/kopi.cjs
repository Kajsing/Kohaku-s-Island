const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { pathToFileURL } = require('node:url');
const root = __dirname;
const source = path.resolve(root, 'Prøve af Ræveøen 0.6 på Windows', 'Raeveoen', 'Raeveoen.html');
const profile = path.resolve(root, 'lokal-edge-kopi');
const backup = path.resolve(root, 'Raeveoen - mine minder.json');
const record = (type, info) => fs.appendFileSync('kopi.jsonl',JSON.stringify({at:new Date().toISOString(), type, info})+'\n');
async function main(){
  assert(!fs.existsSync(profile));
  const ctx=await chromium.launchPersistentContext(profile, {
    executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless:true, offline:true,
    args:['--mute-audio','--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],
    viewport:{width:1600,height:900}
  });
  try {
    record('start',{profile,version:ctx.browser()?.version()});
    const p = ctx.pages()[0] || await ctx.newPage();
    p.setDefaultTimeout(5000);
    p.on('console',m=>{ if(['error','warning'].includes(m.type())) record(m.type(),m.text().slice(0,500)); });
    p.on('pageerror',m=>record('error',m.message));
    p.on('request',req=>{ if (!/^(blob|data):/.test(req.url())) record('request',req.url().slice(0,400)); });
    const check = async (label)=>{
      await new Promise(resolve=>setTimeout(resolve,300));
      const aria = await p.locator('body').ariaSnapshot();
      record(label,aria);
      await p.screenshot({path:'billeder/'+label+'.png'});
      return aria;
    };
    const click = async name=>{record('click',String(name));await p.getByRole('button',{name}).click()};
    await p.goto(pathToFileURL(source).href,{timeout:30000});
    await p.keyboard.press('h');
    await click(/^Postkort/);
    const empty = await check('tomt-album');
    assert.match(empty,/Fold en båd med Kani/);
    await p.getByText('Tag øen med til en anden browser',{exact:true}).click();
    const [chooser]=await Promise.all([p.waitForEvent('filechooser'),click('Åbn en kopi')]);
    record('select',backup);
    await chooser.setFiles(backup);
    await check('godkend-kopi');
    await click('Brug den valgte ø');
    if (!await p.getByRole('dialog',{name:'Øens minder'}).isVisible()) await p.keyboard.press('h');
    await click(/^Postkort/);
    const after = await check('kopieret-kort');
    assert.match(after,/6 HISTORIER/i);
    assert.match(after,/To på et frimærke/);
    await click('Strandpost');
    const memories = await check('kopieret-bog');
    for (const word of ['Eremitkrebsen','Den foldede båd','Søstjernen']) assert(memories.includes(word));
    record('done','Bekræftet');
  } finally { await ctx.close(); record('closed',profile); }
}
main().catch(e=>{record('test-error',e.message);console.error(e.message);process.exitCode=1;});
