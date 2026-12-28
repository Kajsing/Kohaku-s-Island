require('./common.cjs')(async({p,c,init,key,click,wait,snap,size,state,raw,importBook})=>{
 const old=await raw();const imported={...old,birth:Date.now()-86400000*8,seconds:244,stories:13,boat:43,letterAt:Date.now()-86400000*7,shell:22,next:42};
 await importBook(imported);await key('Space');await key('g');
 const measure=async(label,selectors)=>{const a=await p.evaluate(selectors=>Object.fromEntries(selectors.map(s=>{const el=document.querySelector(s),r=el.getBoundingClientRect();return [s,[Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom),el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight].join(' ')]})),selectors);console.log(label,a)};
 const views=[[320,520],[360,720],[375,500],[400,400],[472,600],[481,688],[500,420],[569,320],[690,400],[781,360],[905,490],[1024,640],[1280,720],[3440,1440],[5120,1440]];
 for(const [w,h] of views){
  await size(w,h);await wait(150);await measure('gallery '+ w,['#ui','#full','#gallery','#close','#tiles']);
  if([320,400,472,481,569,781,3440].includes(w))await snap('gallery'+w);
 }
 await key('Escape');await key('h');
 for(const [w,h] of views){
  await size(w,h);await wait(100);await measure('Book '+ w,['#journal','#postcard','#cardIndex','#saveCard']);if([320,360,400,569,781,3440].includes(w))await snap('book'+w);
 }
 await key('Escape');await wait(500);await click('#sizeButton');for(const [w,h] of views){
  await size(w,h);await wait(100);if([320,360,400,569,781,3440].includes(w))await snap('size'+w);await measure('size '+ w,['#sizePanel','#ui','#full']);
 }
}).catch(console.error)
