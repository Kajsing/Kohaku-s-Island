const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
const url=require('url').pathToFileURL(path.resolve('../../../../outputs/Raeveoen-06/Raeveoen.html')).href;
const main=async f=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio','--disable-background-networking']});
try {
 const c=await b.newContext({offline:true,viewport:{width:1366,height:768},acceptDownloads:true});
 const init=async (hash='',before)=>{const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',err=>console.log('error',err.message));p.on('request',req=>{if(/^https?:/.test(req.url()))console.log('network',req.url())});if(before)await p.addInitScript(before);await p.goto(url+hash);await p.waitForFunction(()=>window.islandReady);return p};
 const p=await init();const key=(k)=>p.keyboard.press(k),click=(s)=>p.locator(s).click(),wait=(ms)=>p.waitForTimeout(ms),snap=(name)=>p.screenshot({path:name+'.jpg',quality:90,animations:'disabled'}),size=(width,height)=>p.setViewportSize({width,height}),state=(txt)=>p.evaluate(()=>{let a=document.activeElement;return [a.id||a.nodeName,a.matches(':focus-visible'),document.querySelector('#chapter').textContent,document.querySelector('#ui').matches(':focus-within'),document.body.className,getComputedStyle(document.querySelector('#ui')).visibility,getComputedStyle(document.querySelector('#ui')).opacity,document.querySelector('#pause').getAttribute('aria-label'),window.scrollX,document.body.scrollLeft]}).then(r=>console.log(txt,JSON.stringify(r)));
 const raw=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));const upload=async(data)=>{await p.setInputFiles('#islandFile',{name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});await click('#confirmIsland')};const importBook=async(data)=>{await key('h');await click('#transfer summary');await upload(data);await wait(180)};
 await f({p,c,init,key,click,wait,snap,size,state,raw,importBook});
}finally{await b.close()}
};
module.exports=main;
