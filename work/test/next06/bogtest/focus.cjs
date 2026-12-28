require('./common.cjs')(async({p,c,init,key,click,wait,snap,size,state,raw,importBook})=>{
 const old=await raw();const imported={...old,birth:Date.now()-86400000*8,seconds:244,stories:13,boat:43,letterAt:Date.now()-86400000*7,shell:22,next:42};
 await importBook(imported);await key('h');await wait(300);await state('book open');await key('ArrowLeft');console.log('left from close',await p.locator('#cardIndex').textContent());
 await key('Tab');await key('Tab');await key('Tab');await key('Tab');await state('focus nav');
 for(let i=0;i<6;i++)await key('ArrowLeft');
 await state('at first');console.log('index',await p.locator('#cardIndex').textContent());
 await key('ArrowRight');await state('try right again');console.log('index',await p.locator('#cardIndex').textContent());
 await key('Tab');await state('tab');await key('Escape');
 await size(650,350);await p.mouse.move(30,40);await wait(500);await p.hover('#memory');await wait(650);await snap('tip-small');
 await size(1280,720);await wait(400);await p.hover('#memory');await wait(650);await snap('tip-big');
 await key('g');await wait(300);await state('gallery');await key('Tab');await state('gallery tab');await key('Tab');await state('gallery tab2');await key('Tab');await state('gallery tab3');await key('Tab');await state('gallery tab4');await key('ArrowRight');await state('gallery right');await wait(3200);await state('gallery after hide');
 await key('Escape');await key('h');await key('Escape');await wait(1000);
 await click('#memory').catch(()=>{});await click('#closeBook');await key('Space');await state('space after mouse book');console.log('journal open',await p.evaluate(()=>document.querySelector('#journal').open));
}).catch(console.error)
