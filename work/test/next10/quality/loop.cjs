'use strict';
// Leave the product renderer and the time cap intact. Feed its actual RAF callback
// synthetic timestamps and let Chrome paint every requested frame. This is a
// functional test, separate from the independent real-time film screenings.
const {open,run,save,assert}=require('./browser.cjs');
const pano=process.argv.includes('--wide');
const label=pano?'loop-wide':'loop-standard';
run(label,async({create,pass,report})=>{
  const p=await create(pano?600:480,pano?200:270);
  await p.addInitScript(()=>{
    let seed=69163;
    Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    localStorage.setItem('raeveoen.settings.10',JSON.stringify({season:'winter',pace:'quiet'}));
  });
  await open(p);
  await p.evaluate(()=>{
    const real=window.playAct,plan=window.beachRoute;
    window.routes=[];window.historyLog=[];window.frames=0;
    window.beachRoute=function(...args){
      const [,from,to]=args,route=plan(...args);
      routes.push({from,to,seconds:route?.seconds??0,style:route?.style??'matched',samples:0});
      return route
    };
    window.playAct=function(...args){
      const [c,id,t,clock,o]=args;
      if(c.canvas.width>1){
        if(!Number.isFinite(t)||!Number.isFinite(clock)||o.actorScale!==.3||o.season!=='winter')throw Error('Invalid production state at '+id);
        if(o.trip){
          const walk=routes.at(-1);
          if(o.trip.origin!==walk.from||id!==walk.to||o.trip.age>walk.seconds)throw Error('Wrong walk '+JSON.stringify(walk));
          walk.samples++;
        }else{
          if(historyLog.at(-1)?.id!==id){
            const {stories,next,met,shoreAt,nestAt,friends,reef,nightbook,picnic,rituals}=JSON.parse(localStorage.getItem(IslandLife.key));
            historyLog.push({id,stories,next,met,shoreAt,nestAt,friends,reef,nightbook,picnic,rituals,panorama:o.panorama,samples:0});
          }
          historyLog.at(-1).samples++
        }
        frames++
      }
      return real(...args)
    };
    window.simulate=async count=>{
      for(let j=0;j<320&&historyLog.length<count;j++){
        step();
        if(j%24===23)await new Promise(r=>requestAnimationFrame(r))
      }
      return [historyLog.length,routes.length,frames]
    };
  });
  async function advance(count){
    let last=0;
    for(let i=0;i<110;i++){
      const [shown,cuts,frames]=await p.evaluate(n=>simulate(n),count);
      if(shown>=last+10||shown===count){console.log('Checked',shown,'scenes,',cuts,'cuts,',frames,'draws');last=shown}
      assert.deepEqual(report.errors,[]);
      if(shown===count)return;
    }
    throw Error('Playback stopped before scene '+count)
  }
  const read=()=>p.evaluate(()=>({historyLog,routes,frames,book:JSON.parse(localStorage.getItem(IslandLife.key)),durations:reel.concat(moments).map(x=>x.seconds)}));
  await advance(101);
  const a=await read();save(label+'-ordered',a);
  const ordered=Array.from({length:101},(_,i)=>(i+90)%100);
  assert.deepEqual(a.historyLog.map(x=>x.id),ordered);
  const {book}=a;
  assert.equal(book.schema,10);assert.equal(book.stories,100);assert.equal(book.next,90);
  assert(book.boot>0&&book.crown>0&&book.castle>0&&book.shell>0&&book.boat>0&&book.glow>0);
  assert(book.met<book.shoreAt&&book.shoreAt<book.nestAt);
  let flags={friends:0,met:null,reef:0,shoreAt:null,nightbook:0,nestAt:null,picnic:0,rituals:0};
  for(const [j,item] of a.historyLog.entries()){
    const {id,samples,...status}=item;
    assert.deepEqual(status,{panorama:pano,stories:j,next:j?id:null,...flags},'History after '+j+' stories');
    if(id>=90)flags.picnic|=1<<(id-90);
    else if(id>=75){flags.nightbook|=1<<(id-75);flags.nestAt??=book.nestAt}
    else if(id>=60){flags.reef|=1<<(id-60);flags.shoreAt??=book.shoreAt}
    else if(id>=45){flags.friends|=1<<(id-45);flags.met??=book.met}
  }
  assert.equal(a.routes.find(r=>r.from===98&&r.to===99).seconds,0,'The fourth cup continues directly from the gift');
  pass('Ordered playback and persistent memories for 100 stories',a.frames);
  await p.keyboard.press('l');
  await advance(151); // quiet pace alternates stories and interludes
  const b=await read();save(label+'-complete',b);
  assert.equal(b.routes.length,150);
  const rests=b.historyLog.slice(101).filter((_,i)=>i%2===0).map(x=>x.id);
  assert.deepEqual(rests.sort((x,y)=>x-y),Array.from({length:25},(_,j)=>j+100));
  assert.equal(b.book.rituals,31);assert.equal(b.book.stories,125);
  for(const [i,route] of b.routes.entries()){
    const item=b.historyLog[i];
    assert.deepEqual([route.from,route.to],[item.id,b.historyLog[i+1].id]);
    assert(item.samples>=Math.floor(b.durations[item.id]/.149)-1,'Incomplete scene '+item.id);
    assert(route.samples>=Math.floor(route.seconds/.149),'Incomplete walk '+i);
    if(!route.seconds)assert.equal(route.samples,0)
  }
  pass('All 25 interludes and 150 continuous cuts',{draws:b.frames,walks:b.routes.filter(r=>r.seconds).length});
}).catch(e=>{console.error(e.stack.slice(0,1500));process.exitCode=1});
