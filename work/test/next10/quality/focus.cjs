'use strict';
// A user can close settings and press D within one paint interval. Chrome
// may still report the hidden selector as active until the next layout.
const {open,run,assert}=require('./browser.cjs');
run('focus',async({create,pass,report})=>{
  const p=await create(1024,720,false);
  await open(p);
  const regressions=report.focusChecks=[];
  for(const name of ['season','pace','eco','actorRange']){
    await p.keyboard.press('s');
    await p.focus('#'+name);
    const result=await p.evaluate(()=>{
      const key=k=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
      const mode=()=>Number(document.getElementById('time').dataset.phase);
      const before=mode();key('Escape');
      const focus=document.activeElement.id;
      key('d');
      return {focus,closed:document.getElementById('sizePanel').hidden,before,after:mode()}
    });
    regressions.push({name,...result});
    await p.waitForFunction(()=>!document.activeElement.closest('#sizePanel'))
  }
  assert.deepEqual(regressions.filter(r=>!r.closed||r.after!==(r.before+1)%4),[],'Escape then D should also work within a single frame');
  pass('Keyboard focus leaves hidden settings immediately')
}).catch(e=>{console.error(e.stack.slice(0,1200));process.exitCode=1});
