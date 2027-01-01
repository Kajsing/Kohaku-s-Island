'use strict';
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core');
const {base}=require('./config.cjs');
const url=require('node:url').pathToFileURL(path.resolve(base+'pilot/Kohakus-Island.html')).href;
const assert=require('node:assert/strict');
const out=base+'tour/';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try{
 const errors=[];
 const page=await b.newPage({offline:true,viewport:{width:1600,height:940}});
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,200))});
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>page.keyboard.press(k);
 const shot=async n=>{await page.waitForTimeout(300);await page.screenshot({path:out+n+'.jpg',quality:94})};
 page.setDefaultTimeout(50000);
 await page.goto(url);await page.waitForFunction(()=>window.islandReady);
 await page.mouse.move(900,600);await shot('start');
 await key('s');await shot('settings');
 await page.selectOption('#season','autumn');await key('Escape');
 if(process.env.CUT==='cutB')await page.waitForTimeout(3600);
 await key('g');await page.click('#showNew');await shot('gallery');
 await key('Escape');await key('h');await shot('book');await key('Escape');
 await page.goto('about:blank');await page.goto(url+'#studio');await page.waitForFunction(()=>window.islandReady);
 await page.setViewportSize({width:2100,height:700});
 await page.waitForFunction(()=>document.getElementById('stage').width===2112);
 await page.evaluate(()=>illustrate(93,17.46,89,{day:1,sunset:0,night:0,season:'summer'},0,.3));
 await shot('wide');
 assert.deepEqual(errors,[]);
 console.log('PASS',out);
 }finally{await b.close()}
 const {loadImage,createCanvas}=require('@napi-rs/canvas');
 for(const [i,name] of ['website','mobile','native'].entries()){
  if(!process.argv[i+2])continue;
  const pic=await loadImage(process.argv[i+2]),c=createCanvas(pic.width,pic.height);
  c.getContext('2d').drawImage(pic,0,0);fs.writeFileSync(out+name+'.jpg',c.toBuffer('image/jpeg',96))
 }
})().catch(err=>{console.error(err.stack?.slice(0,740));process.exitCode=1})
