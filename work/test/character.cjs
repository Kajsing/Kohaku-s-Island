const {chromium}=require('playwright-core'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
 const page=await browser.newPage({viewport:{width:1920,height:1080}});
 page.on('pageerror',e=>console.log(e));
 await page.goto(require('url').pathToFileURL(path.resolve('assets/day.png')).href);
 await page.evaluate(()=>{let m=document.images[0];document.body.style="margin:0";m.removeAttribute('style');m.style="width:100%;height:100%;position:absolute;inset:0;";let c=document.createElement('canvas');c.width=1920;c.height=1080;c.style="position:absolute;inset:0";document.body.append(c)});
 for(const file of ['head','kohaku','crab','props'])await page.addScriptTag({path:'src/'+file+'.js'});
 for(const shot of ['stage','hero','poses','stride']){
 await page.evaluate(shot=>{
 const c=document.querySelector('canvas').getContext('2d');c.clearRect(0,0,1920,1080);
 if(shot==='stage'){
 let p=drawKohaku(c,910,810,1.08,1.05,{lead:'spell',near:'hip',mood:'wink',lookY:.48,tilt:.1});
 drawProp(c,'onigiri',p.lead[0]+22,p.lead[1]-81,.98,.18,2);
 drawCrab(c,1320,819,1.26,1,{mood:'surprised',direction:-1});
 }else{
 c.fillStyle='#badedd';c.fillRect(0,0,1920,1080);
 if(shot==='hero'){
 drawKohaku(c,900,1030,1.79,1.5,{lead:'wave',near:'hip',mood:'happy',tilt:-.12});
 drawKohaku(c,1560,1030,1.36,3,{lead:'spell',near:'shy',mood:'smug',tilt:.19});
 }else {
 const poses=[
 {lead:'raise',near:'surprise',jump:24,mood:'surprised',energy:1},
 {lead:'point',near:'hip',lean:.33,tilt:.19,mood:'annoyed'},
 {lead:'cheek',near:'yawn',rest:1,mood:'sleep',tilt:.33},
 {lead:'tea',near:'fan',mood:'curious',tilt:-.18},
 {lead:'wave',near:'out',mood:'wink'},
 {lead:'hang',near:'back',lean:.5,bend:37,mood:'happy'},
 {lead:'grip',near:'waist',tilt:.05,mood:'neutral'},
 {lead:'up',near:'back',lean:-.22,mood:'laugh',bend:7}];
 for(let i=0;i<8;i++)drawKohaku(c,285+(i%4)*473,i<4?512:1040,.84,i*.41+.14,shot==='poses'?poses[i]:{walk:1,step:i*Math.PI/4,mood:'happy'});
 }
 }
 },shot);
 await page.screenshot({path:'test/k-'+shot+'.png'});
 }
 } finally {await browser.close()}
})()
