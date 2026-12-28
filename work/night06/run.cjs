// Observe an unmodified local demo while it runs in an isolated browser.
const path=require('node:path'),fs=require('node:fs'),url=require('node:url'),{chromium}=require('playwright-core'),crypto=require('node:crypto');
process.chdir(path.join(__dirname,'..'));
const [edition='06',name='trial',duration='120',width='1280',height='720',extra='']=process.argv.slice(2);
const target=path.resolve(process.env.NIGHT06_DEV||'../outputs/Raeveoen-'+edition+'/Raeveoen.html');
const digest=()=>crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex');
const folder='night06/'+name;fs.mkdirSync(folder,{recursive:true});
const save=(k,v)=>fs.writeFileSync(folder+'/'+k+'.json',JSON.stringify(v));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
const begin=digest();
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio','--no-default-browser-check']});
const errors=[];const log=[];
try{
const p=await b.newPage({viewport:{width:+width,height:+height},offline:true});
p.on('pageerror',err=>errors.push(String(err).slice(0,320)));
p.on('crash',()=>errors.push('Renderer stopped'));
p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
await p.addInitScript(seed=>{
 const t={frames:0,pauses:0,prev:0,bins:[0,0,0,0,0],max:0,version:'',seq:[],events:{},seen:new Set()};
 if(seed && seed!=='clean')localStorage.setItem('raeveoen.island.06',seed);
 const call=CanvasRenderingContext2D.prototype.drawImage;
 CanvasRenderingContext2D.prototype.drawImage=function(...args){
  if(this.canvas.id==='stage'&&args[0] instanceof Image){
    const stamp=performance.now();
    if(stamp-t.prev>7){
     if(t.prev){const d=stamp-t.prev; t.bins[d<22?0:d<40?1:d<60?2:d<100?3:4]++;t.max=Math.max(t.max,d);if(d>160)t.pauses++}
     t.frames++;t.prev=stamp;
    }
  }
  return Reflect.apply(call,this,args)
 };
 window.__watch=t;
},extra&&extra!=='clean'?fs.readFileSync(extra,'utf8'):'');
await p.goto(url.pathToFileURL(target).href+'#saver',{waitUntil:'load'});
await p.waitForFunction(()=>window.islandReady===true,null,{timeout:35000});
const start=Date.now();
await p.evaluate(()=>{
 const t=window.__watch;
 const record=()=>{const title=document.getElementById('chapter').textContent;if(t.seq.at(-1)?.[1]!==title)t.seq.push([Math.round(performance.now()),title])};record();new MutationObserver(record).observe(document.getElementById('chapter'),{subtree:true,childList:true});
 const core=window.islandClimate;window.islandClimate=(c,sec,o,front)=>{if(!front&&o.world){const kind=o.world.event||'';if(kind&&t.kind!==kind)t.events[kind]=1+(t.events[kind]||0); t.kind=kind;t.sec=o.world.sec;if(o.trip?.style)t.seen.add(o.trip.style)}
 return core(c,sec,o,front)};
});
save('start',{edition,name,start,duration,width,height,begin});
let count=0,nextImage=0;
do{
 const row=await p.evaluate(()=>{
  const t=window.__watch; return {seconds:performance.now()/1000,frames:t.frames,bins:t.bins,max:t.max,pauses:t.pauses,events:t.events,styles:[...t.seen],heap:performance.memory?.usedJSHeapSize,seq:t.seq.length,now:t.seq.at(-1),visible:document.visibilityState,sec:t.sec,book:JSON.parse(localStorage.getItem(IslandLife.key)),canvas:[document.getElementById('stage').width,document.getElementById('stage').height]}
 });
 row.wall=(Date.now()-start)/1000;log.push(row);save('last',{...row,errors});
 fs.appendFileSync(folder+'/samples.jsonl',JSON.stringify(row)+'\n');
 if(row.wall>=nextImage){await p.screenshot({path:folder+'/at'+Math.floor(nextImage)+'.jpg',quality:92,timeout:12000});nextImage+=180}
 if(++count%12===1)console.log(row.wall,row.sec,row.frames,row.now,row.styles,row.events,errors.length);
 if(row.wall>=+duration||fs.existsSync(folder+'/stop.txt'))break;
 await pause(Math.min(10000,Math.max(1,(+duration-row.wall)*1000)));
}while(true);
const end=log.at(-1),first=log.find(r=>Number.isFinite(r.sec)),elapsed=end.wall-first.wall;
const seq=await p.evaluate(()=>window.__watch.seq);
save('chapters',seq);
const result={sha:begin,unchanged:digest()===begin,elapsed,active:end.sec-first.sec,frames:end.frames-first.frames,fps:(end.frames-first.frames)/elapsed,heapRange:[Math.min(...log.map(k=>k.heap)),Math.max(...log.map(k=>k.heap))],chapters:new Set(seq.map(x=>x[1])).size,errors,end};
save('result',result);console.log(result);
if(errors.length||!result.unchanged||!(result.active>=.90*elapsed))process.exitCode=2;
}finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
