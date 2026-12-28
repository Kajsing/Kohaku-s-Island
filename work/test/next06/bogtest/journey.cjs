require('./common.cjs')(async({p,c,init,key,click,wait,snap,size,state,raw,importBook})=>{
 await state('initial');await key('Tab');await wait(300);await state('Tab');await key('Enter');await wait(200);await state('Enter');await key('Tab');await state('Tab');await key('Escape');await key('h');await key('Escape');await wait(3000);await state('h-esc');
 await p.mouse.move(1,1);await wait(350);await click('#memory');await click('#closeBook');await state('closed mouse');await wait(3000);await state('closed mouse timeout');
 await p.mouse.move(1,3);await wait(350);await click('#next');await state('next by mouse');await key('Space');await state('space');await key('Space');await state('space x2');await wait(3000);await state('after 3');
 const old=await raw();const other=await init();const imported={...old,birth:Date.now()-86400000*8,seconds:244,stories:13,boat:43,letterAt:Date.now()-86400000*7,shell:22,next:42};
 await importBook(imported);console.log('after import',await raw());await other.close();await wait(600);console.log('after second tab closes',await raw());await p.reload();await p.waitForFunction(()=>window.islandReady);console.log('after refresh',await raw());
 await key('h');await state('h key');await snap('after-reload');await click('[data-tab="2"]');await key('ArrowLeft');console.log('tab focus after ArrowLeft',await p.evaluate(()=>document.activeElement.textContent));await click('[data-tab="2"]');await key('Tab');await state('tab away');await key('ArrowLeft');console.log('card after ArrowLeft',await p.locator('#cardIndex').textContent());await key('ArrowRight');await state('after ArrowRight');
 await key('Escape');await wait(3000);await state('esc and wait after mouse')
}).catch(console.error)
