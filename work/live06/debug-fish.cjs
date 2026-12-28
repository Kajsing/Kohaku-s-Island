const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path');
(async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 try{
 for(const cpu of [false,true]){
 const page=await b.newPage({viewport:{width:1540,height:940},offline:true});
 if(cpu)await page.addInitScript(()=>{const a=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return a.call(this,t,t==='2d'?{...o,willReadFrequently:true}:o)}});
 await page.goto(require('node:url').pathToFileURL(path.resolve('live06/test/preview.html')).href);
 await page.waitForSelector('body[data-ready=true]');
 const stats=await page.evaluate(()=>{
 const q=id=>document.querySelector(id);
 const emit=(sel,type,val)=>{q(sel).value=val;q(sel).dispatchEvent(new Event(type))};
 const a=q('#island'),b=q('#newStage');
 const read=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 q('#pairBtn').click();
 emit('#pairChoice','change',11);const out=[];
 for(const at of [0,1,417,421,423,555,640,719,723,753]){
   emit('#pairSeek','input',at);
   emit('#progress','input',Number(b.dataset.frame));
   const u=read(a),v=read(b);
   let count=0,max=0,sum=0,large=0,loc=0;
   for(let i=0;i<u.length;i++){const diff=Math.abs(u[i]-v[i]);if(diff>0)count++;if(diff>=10)large++;if(diff>max)loc=i;max=Math.max(max,diff);sum+=diff}
   out.push([at,max,count,large,+(sum/u.length).toFixed(6), Math.floor(loc/4)%1280,Math.floor(loc/5120)].join(' '))
 }
 return out
 });
 console.log('cpu',cpu,stats)
 await page.close()
 }
 }finally{await b.close()}
})()
