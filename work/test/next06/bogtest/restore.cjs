require('./common.cjs')(async({p,c,init,key,click,wait,snap,size,state,raw,importBook})=>{
 const old=await raw();const other=await init();const imported={...old,birth:Date.now()-86400000*8,seconds:244,stories:13,boat:43,letterAt:Date.now()-86400000*7,shell:22,next:42};
 await importBook(imported);console.log('after import',await raw());await p.close();await waitForPage(other);await other.close();const re=await init();console.log('after reopening',await re.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key))));
 async function waitForPage(pp){await pp.waitForTimeout(500)}
}).catch(console.error)
