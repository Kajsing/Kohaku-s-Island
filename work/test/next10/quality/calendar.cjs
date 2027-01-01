'use strict';
const {open,run,assert,url}=require('./browser.cjs');
const day=86400000;
run('calendar',async({create,pass})=>{
  const p=await create(1000,700);
  await open(p);
  const calendar=await p.evaluate(()=>{
    const day=86400000,wall=new Date(2026,1,16,12).getTime(),book=IslandLife.empty(wall,7);
    const levels=[];
    for(const d of [3,7,30,100]){
      book.lastVisit=wall+(d-1)*day;
      const a=IslandLife.welcome(book,wall+d*day-1),b=IslandLife.welcome(book,wall+d*day);
      book.lastVisit=wall+d*day;
      const c=IslandLife.welcome(book,wall+d*day+1);
      levels.push([a.guestLevel,a.milestone,b.guestLevel,b.milestone,c.guestLevel,c.milestone])
    }
    const at=(sec,now=wall,choice='auto')=>IslandYear.at(IslandLife.sample(book,sec,now),now,choice);
    const specials=[];
    for(const [month,date] of [[0,1],[1,14],[9,31],[11,24],[11,25]]){
      const now=new Date(2027,month,date,12,0,0).getTime();
      specials.push([at(300,now).wonder,at(312,now).progress,at(324,now).wonder])
    }
    const midnight=new Date(2027,0,1,0,0,0).getTime();
    const wonders=[];
    for(const [kind,start,period,duration] of [['bottle',4260,7331,34],['turtles',8030,12019,32],['skyFox',12640,17417,24],['eclipse',16249,29927,38]]){
      const s=start-book.offset;
      wonders.push([kind,at(s-.01).wonder,at(s).wonder,at(s+duration/2).progress,at(s+duration).wonder,at(s+period).wonder])
    }
    return {levels,specials,wonders,
      midnight:[at(451,midnight-1).wonder,at(451,midnight).wonder,at(451,midnight+30000).progress,at(451,midnight+59999).wonder,at(451,midnight+60000).wonder],
      calendars:Array.from({length:12},(_,i)=>at(12,new Date(2026,i,15).getTime()).season),
      invalid: IslandYear.settings({size:42,pace:'fast',light:4,eco:'true',season:'lilac'}),
      secret:IslandLife.sample(book,18000,wall).event}
  });
  assert.deepEqual(calendar.levels,[0,1,2,3].map(i=>[i,false,i+1,true,i+1,false]));
  assert.deepEqual(calendar.specials,['fireworks','hearts','pumpkins','lanterns','lanterns'].map(w=>[w,.5,'']));
  assert.deepEqual(calendar.midnight,['','fireworks',.5,'fireworks','']);
  assert.deepEqual(calendar.wonders,['bottle','turtles','skyFox','eclipse'].map(w=>[w,'',w,.5,'',w]));
  assert.deepEqual(calendar.calendars,['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter']);
  assert.equal(calendar.secret,'secret');
  assert.deepEqual(calendar.invalid,{size:30,season:'auto',pace:'normal',eco:false,light:0});
  pass('Four anniversaries, 12 months, five calendar dates, the midnight boundary, repeating visitors and the five-hour visit');
  const merge=await p.evaluate(()=>{
    const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
    const I=IslandLife,now=Date.now(),a=I.empty(now-1e8,5);a.lastVisit=now-123;
    const b={...a,lastVisit:now-50};
    I.complete(a,90);I.complete(b,99);
    I.persist(storage,b);I.persist(storage,a);
    const merged=I.read(storage);
    return [merged.lastVisit===b.lastVisit,merged.picnic,merged.nightbook,merged.nestAt]
  });
  assert.deepEqual(merge,[true,513,0,null]);
  pass('Concurrent progress keeps both picnic bits and the later visit');
  await p.context().close();
  for(const [age,gap,shouldGreet,level] of [[0,0,false,0],[3,1,true,1],[7,1,true,2],[30,1,true,3],[100,1,true,4],[12,3,true,2],[12,2,false,2]]){
    const q=await create(800,450);
    await q.addInitScript(({age,gap,day})=>{
      const wall=new Date(2026,5,16,12).getTime();Date.now=()=>wall;
      if(!localStorage.getItem('raeveoen.island.10'))localStorage.setItem('raeveoen.island.10',JSON.stringify({schema:10,picnic:1,lastVisit:wall-gap*day,
        nightbook:0,nestAt:null,rituals:0,imprintAt:null,waveAt:null,reef:0,shoreAt:null,friends:0,met:null,
        revision:0,birth:wall-age*day,offset:7,seconds:50,stories:1,boot:null,crown:null,castle:null,builds:0,
        shell:null,boat:null,glow:null,letterAt:null,next:91}))
    },{age,gap,day});
    await open(q);
    const result=await q.evaluate(()=>{
      const previous=playAct;
      const seen=[];
      window.playAct=(...args)=>{
        const [c,id,t,clock,o]=args;
        if(c.canvas.width>1&&!o.trip&&seen.at(-1)?.[0]!==id)seen.push([id,o.world.guestLevel,o.world.awayDays]);
        return previous(...args)
      };
      for(let j=0;j<197&&seen.at(-1)?.[0]!==91;j++)step();
      return seen
    });
    assert.deepEqual(result,shouldGreet?[[120,level,gap],[91,level,gap]]:[[91,level,gap]]);
    await q.reload();await q.waitForFunction(()=>window.islandReady);
    assert.equal(await q.textContent('#chapter'),'The Invisible Guest');
    await q.context().close()
  }
  pass('Age and absence greetings resume the saved story exactly once');
  const saver=await create(1344,504);
  await saver.addInitScript(()=>{
    window.islandSettings={season:'summer',size:80,pace:'lively',eco:false,light:2};
    window.islandSeed='{}';window.islandPreview=true;
    localStorage.setItem('raeveoen.settings.10',JSON.stringify({season:'spring',size:25,pace:'quiet',eco:true,light:1}));
    window.mediaStarts=0;
    HTMLMediaElement.prototype.play=()=>{mediaStarts++;return Promise.resolve()}
  });
  await open(saver,url+'#saver');
  for(const k of ['m','g','h','n','y','s','f'])await saver.keyboard.press(k);
  await saver.mouse.click(100,100);
  const status=await saver.evaluate(()=>{
    const actual=window.playAct;let active=null;
    window.playAct=(...args)=>{
      const [c,id,t,clock,o]=args;
      if(c.canvas.width>1)active=[o.panorama,o.season,o.actorScale,o.day];
      return actual(...args)
    };
    for(let i=0;i<70;i++)step();
    return {active,starts:mediaStarts,host:typeof window.islandSnapshot,preview:typeof window.islandPreview,
      age:JSON.parse(localStorage.getItem(IslandLife.key)).seconds,hidden:['ui','journal','gallery','sizePanel'].every(k=>!document.getElementById(k).getClientRects().length)}
  });
  assert.deepEqual(status.active,[true,'spring',.25,1]);assert.equal(status.starts,0);
  assert.equal(status.host,'undefined');assert.equal(status.preview,'boolean');
  assert(status.age>=8&&status.hidden);
  pass('Browser #saver stays silent, ignores hotkeys and native settings, hides controls and advances memories');
}).catch(e=>{console.error(e.stack.slice(0,1700));process.exitCode=1});
