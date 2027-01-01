'use strict';
// A separate real-clock start in Chrome. No simulated date, RAF override,
// changes to the timeline, or manual scene selection in this run.
const {open,run,assert}=require('./browser.cjs');
run('autoplay',async({create,pass,report})=>{
  const p=await create(1280,720,false);
  await open(p);
  await p.evaluate(()=>{
    const title=document.getElementById('chapter'),t0=performance.now();
    const events=window.qaEvents={chapters:[],clicks:[],hidden:0,maxGap:0,ticks:0};
    const observe=()=>events.chapters.push([title.textContent,+((performance.now()-t0)/1000).toFixed(3)]);
    observe();new MutationObserver(observe).observe(title,{childList:true});
    const actual=window.touchIsland;
    const ids=new Set();
    window.touchIsland=function(...args){
      const [,kind,x,y,age,time,wide,id,scale]=args;
      if(!ids.has(id)){ids.add(id);events.clicks.push([kind,wide,scale])}
      return actual(...args)
    };
    let last=t0;
    requestAnimationFrame(function check(now){
      events.ticks++;if(document.hidden)events.hidden++;
      events.maxGap=Math.max(events.maxGap,now-last);last=now;
      if(events.chapters.length<3)requestAnimationFrame(check)
    })
  });
  const click=async(x,y,n)=>{
    await p.mouse.click(x,y);
    await p.waitForFunction(count=>qaEvents.clicks.length>=count,n,{timeout:8000});
  };
  await click(190,163,1);
  await click(696,633,2);
  await p.waitForFunction(()=>document.getElementById('chapter').textContent===reel[91].name,null,{timeout:90000});
  const result=report.firstRun=await p.evaluate(()=>({...qaEvents,book:JSON.parse(localStorage.getItem(IslandLife.key)),duration:reel[90].seconds}));
  const titles=result.chapters.map(r=>r[0]);
  assert.equal(titles[0],'Someone’s Watching');
  assert.match(titles[1],/^A Walk/);
  assert.equal(titles[2],'The Invisible Guest');
  assert(result.chapters[2][1]>result.duration-.5);
  assert.equal(result.hidden,0);
  assert.deepEqual(result.clicks,[['tree',false,.3],['sea',false,.3]]);
  assert.deepEqual([result.book.picnic,result.book.stories,result.book.next],[1,1,91]);
  pass('Chrome real-clock first story, walk and journal update',result.chapters);
  await p.keyboard.press('-');await p.keyboard.press('-');
  await click(710,166,3);
  await p.setViewportSize({width:1800,height:600});
  await p.waitForFunction(()=>document.getElementById('stage').width===1808);
  await p.keyboard.press('0');await p.keyboard.press('=');
  await click(250,462,4);
  const clicks=await p.evaluate(()=>qaEvents.clicks);
  assert.deepEqual(clicks.slice(2),[['sky',false,.2],['sea',true,.35]]);
  pass('Tree, water and sky interactions follow size and layout')
}).catch(e=>{console.error(e.stack.slice(0,1700));process.exitCode=1});
