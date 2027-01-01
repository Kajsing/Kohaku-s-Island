(() => {
'use strict';
const $=id=>document.getElementById(id);
const saver=location.hash==='#saver',studio=location.hash==='#studio';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const modes=['Day and night','Day','Sunset','Night'];
const stages=[0,1,2,3,4,5].map((_,i)=>{const a=new Image();a.src=artwork[i];return a});
const N=reel.length,allScenes=reel.concat(moments);
const probe=document.createElement('canvas');probe.width=probe.height=1;
const probeContext=probe.getContext('2d');
let trip=null,entry=null;
const canvas=$('stage'),ctx=canvas.getContext('2d',{alpha:false});
const active=document.createElement('canvas'),layer=active.getContext('2d');
const snapshot=document.createElement('canvas'),thumbLayer=document.createElement('canvas');
const firstNew=Math.min(N-1,90);
// Several private WebView2 windows may share a storage area. The native
// saver gives each one its own starting point. Only the host merges them.
const nativeView=saver&&location.origin==='https://raeveoen.invalid'&&typeof window.islandSeed==='string';
let storage=null;try{if(!studio&&!nativeView)storage=window.localStorage}catch{}
const logbook=nativeView?(IslandLife.decode(window.islandSeed)??IslandLife.empty()):IslandLife.read(storage);
let settings=IslandYear.settings(nativeView?window.islandSettings:null);
if(!nativeView&&!studio)try{settings=IslandYear.settings(JSON.parse(storage?.getItem('raeveoen.settings.10')))}catch{}
const saveSettings=()=>{try{storage?.setItem('raeveoen.settings.10',JSON.stringify(settings))}catch{}};
let arrival=IslandLife.welcome(logbook);
const markVisit=()=>{if(!studio)logbook.lastVisit=Date.now()};
markVisit();
if(nativeView){
  delete window.islandSeed;
  delete window.islandSettings;
  window.islandSnapshot=()=>({...logbook})
}
let local=studio||nativeView?false:IslandLife.persist(storage,logbook);
let savingAt=logbook.seconds,guest=null,changedElsewhere=false;
if(!studio&&!saver)window.addEventListener('storage',e=>{
  if(e.key!==IslandLife.key)return;
  const incoming=IslandLife.decode(e.newValue);
  if(!incoming||IslandLife.same(incoming,logbook))return;
  changedElsewhere=true;local=false;
  if($('journal').open)$('whereSaved').textContent=changedMessage;
  if(!document.hidden)message(changedMessage)
});
const changedMessage='A different island is open in another tab. Reload this page to visit it.';
function remember(){if(!studio){markVisit();savingAt=logbook.seconds;local=!nativeView&&!changedElsewhere&&IslandLife.persist(storage,logbook)}}
let sky=null, touches={}, volume=2;
function worldNow(){
  const wall=Date.now(),w=IslandLife.sample(logbook,logbook.seconds,wall,guest,sky);
  return {...w,awayDays:arrival.awayDays,...IslandYear.at(w,wall,settings.season)}
}
function planSky(){
  sky=IslandLife.forecast(sky,logbook,current(),allScenes[current()].seconds,light(clock,mode).night>.54)
}
if(!studio)window.addEventListener('pagehide',remember);
let mode=settings.light,scene=saver?Math.floor(Math.random()*(logbook.nightbook?N:logbook.reef?76:logbook.friends?61:46)):studio?0:(logbook.next??firstNew),elapsed=0,clock=saver?Math.random()*180:0;
let version=saver?Math.floor(Math.random()*50):0,paused=false,selected=performance.now()-10000,autoStart=false;
let lastChange=-5000,previous=null,hideTimer,noteTimer;
let lastTick=0,forced=false,muted=true,manual=false;
const startSize=30;
let actorPercent=settings.size;
if(nativeView&&window.islandPreview===true)window.islandPreview=s=>{
 settings=IslandYear.settings(s);
 mode=settings.light;actorPercent=settings.size;resize();forced=true
};
let wild=saver,pauseId=null,deck=[],breaks=[],untilPause=1;
// A returning visitor gets one greeting, then the previously saved story resumes.
let greeting=!studio&&(arrival.awayDays>=3||arrival.milestone);
if(greeting)pauseId=moments[20].id;
function current(){return pauseId??scene}
function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function resetDeck(){
  deck=shuffle(reel.map(a=>a.id).filter(k=>k!==scene));
  breaks=shuffle(moments.map(a=>a.id));untilPause=1;
}
resetDeck();planSky();
let recent=[scene],lastBreak=-1;
const theme=i=>[
  [11,14,23],[28,29,30,31,32,34,43,44],[1,7,18,19,20,21,41,42],
  [0,6,8,33],[15,17,35,36,37,39,40],[45,46,47,48,49],[50,51,52,53,54,55,56],[57,58,59],[60,61,62,63,64],[65,66,67,68,69],[70,71,72,73,74],[75,76,77,78,79],[80,81,82,83,84],[85,86,87,88,89],[90,91,92,93,94],[95,96,97,98,99]
].findIndex(x=>x.includes(i));
// Buckets, shells and hats make related visual jokes, even across themes.
const headwear=new Set([15,17,18,23,42,46,51,55]);
function nextStory(){
  if(!deck.length){deck=shuffle(reel.map(v=>v.id));version++}
  const night=light(clock,mode).night,moon=no=>[4,12,13].includes(no)||reel[no].tone===3;
  // Reserve enough non-hat stories to space the last ones out too.
  const hatsLeft=deck.reduce((sum,id)=>sum+Number(headwear.has(id)),0);
  const hatsDue=hatsLeft>=2&&deck.length<=4*hatsLeft;
  // Shuffle without replacement. Space the airborne and portal jokes further apart.
  function score(no){
    const type=theme(no);
    let s=+(moon(no)===(night>.52))*4;
    if(type!==-1)recent.forEach((v,i)=>{if(type===theme(v))s-=(type===0?[24,13,9,7,5]:[12,3,1,0,0])[i]});
    if(headwear.has(no)&&hatsDue&&!recent.slice(0,2).some(id=>headwear.has(id)))s+=18;
    if(no===23&&recent.slice(0,4).some(v=>headwear.has(v)))s-=30;
    if(headwear.has(no))recent.forEach((v,i)=>{if(headwear.has(v))s-=[20,13,8,4,2][i]});
    if(recent.includes(no))s-=no===scene?200:42;
    if(recent[0]===41&&no===42)s+=12;
    if(recent[0]===43&&no===44)s+=8;
    if(no>=45&&!logbook.friends&&no!==45)s-=58;
    if(no===45&&!logbook.friends)s+=55;
    if(no>=45&&no<50&&no>45&&!(logbook.friends&(1<<(no-46))))s-=21;
    if(no>=45&&no<60&&!(logbook.friends&(1<<(no-45))))s+=4;
    // At low water prefer a short outing, then give the reef a rest.
    if(no>=90){
      // Keep preparations in order while leaving breathing room between visits.
      const first=Math.min(...deck.filter(x=>x>=90));
      if(no!==first)s-=230;
      else if(scene>=90&&recent[1]<90)s+=42;
      else if(scene>=90)s-=18;
      else s+=logbook.friends?9:0
    }
    if(no>=75&&no<90){
      // A late visit can lead to a short nocturnal adventure, in order.
      const first=Math.min(...deck.filter(x=>x>=75&&x<90)),chain=recent.findIndex(x=>x<75||x>=90);
      if(no!==first)s-=104;
      else if(scene>=75&&scene<90&&chain!==-1&&chain<3)s+=76;
      else if(scene>=75&&scene<90)s-=28;
      else s+=night>.45||no>=85&&night<.22?17:-6;
      if(!logbook.friends)s-=74;
      if(!logbook.nightbook&&no>75)s-=122
    }
    if(no>=60&&no<75){
      const onReef=scene>=60&&scene<74;
      const under=(logbook.seconds%214)/214;
      const low=under<.11||under>.81;
      const length=recent.findIndex(x=>x<60||x>=75);
      if(!logbook.reef&&no>60)s-=150;
      if(onReef&&no===scene+1&&length<3&&length>=0)s+=76;
      else if(!onReef&&low&&no===Math.min(...deck.filter(x=>x>=60&&x<75)))s+=45;
      else s-=50;
      if(!logbook.friends)s-=54
    }
    if(no===38&&sky.next.whale<=logbook.seconds+22)s+=13;
    return s
  }
  let best=0;
  for(let i=1;i<deck.length;i++)if(score(deck[i])>score(deck[best]))best=i;
  const id=deck.splice(best,1)[0];recent.unshift(id);recent.length=Math.min(5,recent.length);
  return id
}
function autoCut(now){
  const before=current(),oldVersion=version;
  if(before<N||before>=115){IslandLife.complete(logbook,before,oldVersion);remember();if(!saver)refreshMail()}
  if(greeting){select(scene,true,now)}
  else if(wild){
    if(pauseId===null&&--untilPause<=0){
      untilPause=settings.pace==='quiet'?1:settings.pace==='lively'?5:2+Math.floor(Math.random()*2);
      if(!breaks.length)breaks=shuffle(moments.map(a=>a.id));
      if(breaks.at(-1)===lastBreak)breaks.unshift(breaks.pop());
      pauseId=lastBreak=breaks.pop();capture(now,true);sfx.stop();elapsed=0;identify();
    }else select(nextStory(),true,now)
  }else select(scene+1,true,now);
  trip=beachRoute(probeContext,before,current(),clock,{...light(clock,mode),world:worldNow(),wind:.35,panorama:canvas.width/canvas.height>2.04,actorScale:actorPercent/100},oldVersion,version);
  entry={from:before,length:trip?.seconds||0};
  if(!trip)planSky();
  identify()
}
function changeReel(){
  wild=!wild;recent=[scene];resetDeck();icons();
  message(wild?'Island Life · Shuffled stories with quiet moments in between':'All '+N+' stories in order');
}
if(saver)document.body.classList.add('saver');
const seaSound=new Audio();seaSound.loop=true;seaSound.volume=.88;
const drawIcon=(id,lines)=>$(id).innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+lines+'</svg>';
drawIcon('prev','<path d="M5 5v14"/><path d="M19 5L8.7 12 19 19Z" fill="currentColor"/>');
drawIcon('next','<path d="M19 5v14"/><path d="M5 5l10.3 7L5 19Z" fill="currentColor"/>');
drawIcon('close','<path d="m6 6 12 12M6 18 18 6"/>');
function icons(){
  drawIcon('shuffle','<path d="M3 6h2.5C11 6 13 18 18.5 18H21m-3 3 3-3-3-3M3 18h2.5q2 0 4-3m5-6q2-3 4-3H21m-3-3 3 3-3 3"/>');
  $('shuffle').dataset.active=wild;
  $('shuffle').setAttribute('aria-pressed',String(wild));
  $('shuffle').setAttribute('aria-label',wild?'Play in order (L)':'Island Life · Shuffle stories (L)');
  drawIcon('pause',paused?'<path d="M7 4L20 12 7 20Z" fill="currentColor"/>':'<path d="M9 5V19M15 5V19" stroke-width="3.3"/>');
  $('pause').setAttribute('aria-label',paused?'Play (Space)':'Pause (Space)');
  drawIcon('mute','<path d="M3 9h4l5-4v14l-5-4H3Z"/>'+(muted?'<path d="m16 10 5 5m0-5-5 5"/>':'<path d="M16 8Q20 12 16 16M19 5Q25 12 19 19"/>'));
  $('mute').dataset.active=!muted;
  $('mute').setAttribute('aria-label',muted?'Unmute (M)':'Mute (M)');
  const sun='<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.6 4.6l1.7 1.7m11.4 11.4 1.7 1.7m-14.8 0 1.7-1.7M17.7 6.3l1.7-1.7"/>';
  drawIcon('time',['<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>',sun,'<path d="M3 16h18M6 20h12M7 16a5 5 0 1 1 10 0M12 4v3M5 7l2 2M19 7l-2 2M2 12h2m16 0h2"/>','<path d="M20.9 14.2a9.3 9.3 0 0 1-11.2-11A9.3 9.3 0 1 0 20.9 14.2Z"/><path d="M17 3v6m-3-3h6"/>'][mode]);
  $('time').dataset.phase=mode;
  $('time').setAttribute('aria-label',modes[mode]+' · Change lighting (D)');
  const f=!!document.fullscreenElement;
  drawIcon('full',f?'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>':'<path d="M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"/>');
  $('full').setAttribute('aria-label',f?'Exit full screen (F)':'Full screen (F)');
}
function identify(){
  $('chapter').textContent=trip?(trip.a.sumi||trip.b.sumi?'A Walk for Three':'A Walk with Kani'):allScenes[current()].name;
  [...$('tiles').children].forEach((el,i)=>el.setAttribute('aria-current',String(i===scene)));
}
function light(time,num=0){
  // A full cycle lasts three minutes, including twilight on both sides.
  const a=time%180;
  const dusk=ease((a-45)/20)-ease((a-155)/25),moon=ease((a-86)/20)-ease((a-135)/20);
  return {day:num?+(num===1):1-dusk,sunset:num?+(num===2):dusk-moon,night:num?+(num===3):moon};
}
function liveLight(now){
  const tone=id=>allScenes[id]?.tone===3||[4,12,13,48,100,115,116,119].includes(id)?3:id===14||id===38||id===41||id===42||id===74?2:id===55||id===56?1:id>=60&&id<100?allScenes[id].tone||1:0;
  // Hold a chosen palette through the last pose. The walk provides real
  // transition time. Two successive night scenes share the same night.
  const palette=(no,at)=>no===102&&!mode&&entry?.from===34?light(clock,3):no===105&&!mode&&(entry?.from===28||entry?.from===105&&tone(current())===3)?light(clock,3):no===112&&!mode?{day:0,sunset:1-.73*ease((at-12)/5),night:.73*ease((at-12)/5)}:no===110&&!mode?{day:0,sunset:1-ease(at/14),night:ease(at/14)}:no===74&&!mode ? {day:0,sunset:1-ease((at-16)/9),night:ease((at-16)/9)}:
    light(clock,mode||tone(no));
  const next=palette(current(),trip?0:elapsed);
  if(!mode&&entry){
    const at=trip?trip.age:entry.length+elapsed;
    const breakfast=entry.from===33&&current()===34;
    const delay=breakfast?.7*entry.length:entry.from===105?.82*entry.length:entry.from===74?.65*entry.length:0;
    const blend=breakfast?entry.length+3.68:entry.from===25?entry.length+5.42:entry.from===105?entry.length+5.4:entry.from===74?entry.length+4.18:entry.from===112?entry.length+5.6:entry.from===100?entry.length+3.4:Math.max(4.8,entry.length);
    if(at<blend){
      const old=palette(entry.from,allScenes[entry.from]?.seconds||0),f=ease((at-delay)/(blend-delay));
      for(const name of ['day','sunset','night'])next[name]=old[name]*(1-f)+next[name]*f
    }
  }
  if(!previous||now-lastChange>1250)return next;
  let f=ease((now-lastChange)/1250);
  for(const name of ['day','sunset','night'])next[name]=previous[name]*(1-f)+next[name]*f;
  return next;
}
function render(g,fg,no,age,seconds,palette,edition=0,actorScale=.3){
  const w=g.canvas.width,h=g.canvas.height;
  const o={...palette,actorScale,panorama:w/h>2.04,wind:.34+.145*Math.sin(seconds*.87)+.095*Math.sin(seconds*1.63)};
  // Hold a flood that coincides with the fox's turn until the rider is back at the shore.
  if(no===2&&!o.trip&&o.world?.castle!=null){
    const start=age-o.world.wash;
    if(start>8&&start<16.3){
      const wash=(age-16.3)*7.8/Math.min(5.65,Math.max(3.9,start+7.8-16.3));
      o.world={...o.world,wash,castle:1-ease(wash/7.8),taxiWash:true};
    }
  }
  const world=o.world;
  const rain=o.squall=Math.max(world?.rain||0,o.trip?0:no===56?ease((age-3)/1.8)*(1-ease((age-17.2)/2.86)):allScenes[no].rain?ease((age-2)/2.45)*(1-ease((age-11)/3.2)):0);
  if(world){
    if(no===7&&!o.trip)o.captain=true;
    if(no===99&&!o.trip&&world.wonder==='fireworks')o.teaTime=age;
    // Let Kani start the festival only when its window opens with this story.
    // Joining an ongoing display should never extinguish it.
    if(no===90&&!o.trip&&world.wonder==='hearts'&&world.progress*24-age<=1.2)o.firstHeart=ease((age-18.7)/1.5);
    if(world.afterRescue)o.finishCheer=.5+22*world.phase;
    else if(no===39&&!o.trip&&world.event==='whale')o.finishCheer=age-3.23;
    if(no===1&&!o.trip&&world.event==='meteor')o.petalsFirst=1-ease((age-6.64)/1.82)+ease((age-12.89)/1.77);
    if(no===109&&!o.trip&&world.event==='meteor')o.petalsFirst=ease((age-9.62)/1.62);
    if(no===111&&!o.trip&&world.event==='meteor')o.petalsFirst=1-ease((age-5.73)/2.17);
    if(no===102&&!o.trip&&world.event==='secret')o.waitForWings=ease((age-13.36)/3.31);
    if(no===23&&!o.trip)o.hatGust=age-9.75;
    if(no===117&&!o.trip&&(world.rituals&4)&&(Math.floor((world.sec-age+.1)/19)+Math.max(0,world.nestDays||0)+1)%10===2)o.starTime=age-1.42;
    o.wind=.07+.65*world.breeze+.076*Math.sin(seconds*1.63);
    const moonlight=world.afterglow?(o.trip?1-ease(o.trip.age/o.trip.seconds):1):world.night;
    if(moonlight&&!o.fixedLight){o.day*=1-moonlight;o.sunset*=1-moonlight;o.night+=(1-o.night)*moonlight}
    if(o.waitForWings!=null&&!o.fixedLight){
      const dusk=ease(Math.min(age/4.2,world.phase*9))*(1-o.waitForWings);
      o.day*=1-dusk;o.sunset=o.sunset*(1-dusk)+dusk*.69;o.night=o.night*(1-dusk)+dusk*.31;
    }
    if(world.crown>=0){
      const at=world.crown-(o.trip?o.trip.age:age);
      // A crown that was already on his head stays there across the cut.
      // Keep the crown on the same peg or head until he reaches for it.
      const wears=(id,sec)=>sec>=0&&(id===36||id===38||id>=reel.length&&id<115)&&sec%172<98;
      const fromBucket=(o.source===17&&!world.home||o.source===20||o.source===26)&&at>=0&&Math.floor(at/29)%4===2;
      if(no===26&&!o.trip)o.bellCrown=Math.floor((at+23)/29)%4===2;
      if(no===20&&!o.trip)o.crownOnSand=Math.floor((at+22)/29)%4===2;
      const hung=world.home&&(o.source===101||o.source===105);
      const litCrown=world.home&&Math.floor((world.shoreDays||0)/4)%5===0;
      const withCastle=world.home&&Math.floor(at/29)%4===2;
      if(no===35&&!o.trip&&world.home&&Math.floor((at+24)/29)%4===2){o.castleCrown=true;o.starOffPeg=age>=20.04}
      const before=o.source===35&&withCastle||o.source===15||fromBucket||o.source===111&&litCrown||wears(o.source,at-(allScenes[o.source]?.seconds||0))&&!hung;
      let size=wears(no,at)?1:0;
      if(no===111&&!o.trip&&!size&&litCrown){o.glowingCrown=true;o.starOffPeg=age>=14.86}
      if(no===17&&!world.home&&!o.trip&&Math.floor((at+24)/29)%4===2)size=ease((age-22.47)/.41);
      if(o.trip){
        const left=o.trip.seconds-o.trip.age,after=wears(no,at+o.trip.seconds);
        const byDoor=!world.home||Math.abs(o.trip.a.crab.x-1307)<285;
        const wearIt=byDoor&&!hung&&![83,26,34,52,53,18,30,50,96].includes(o.trip.story)&&(at<10||Math.floor(at/29)%4===2);
        const road=+(before||wearIt||after&&byDoor&&!hung);
        const time=Math.min(1.12,o.trip.seconds*.46);
        o.crownRise=road&&!before;
        size=road+(+before-road)*(1-ease(o.trip.age/time))+(+after-road)*(1-ease(left/time));
        if(world.home&&size>.001&&size<.999&&o.trip.story!==52){
          o.crownFlight=true;
          o.crownRise=road?o.trip.age<time:true
        }
      }
      if(size>.001){o.crowned=true;o.crownSize=size;if((no===101||no===105)&&!o.trip&&world.home){o.hangCrown=no===101?13.46:10.35;if(age>=o.hangCrown+1.28)o.crowned=false}}
    }
  }
  if(rain>0)o.wind+=rain*.34;
  const wide=o.panorama,base=wide?3:0;
  o.season??=world?.season??IslandYear.season(settings.season);
  if(world?.wonder==='eclipse')IslandYear.eclipseLight(o);
  const plates=globalThis.IslandSeasons?.plates(stages,o)??stages;
  const previousPlates=o.previousSeason&&IslandSeasons.plates(stages,{...o,season:o.previousSeason},true);
  // The wide painting is laid out in 2172 × 724 artwork pixels. Registration
  // is independent of the actor space. Only the sky/reef margins are cropped.
  const W=wide?2172:1920,H=wide?724:1080;
  const scale=wide?Math.max(w/W,h/611):w/W;
  const left=wide?(w-W*scale)*.5:0,top=wide?(h-H*scale)*.5:0;
  const background=()=>g.setTransform(scale,0,0,wide?scale:h/H,left,top);
  background();g.globalAlpha=1;
  // Composite two opaque paintings without disturbing the current lighting.
  // The cast and the water keep moving through the change of season.
  const layerAt=(index,alpha,clean=false)=>{
    const source=img=>clean?IslandSeasons.dusk(img):img;
    if(previousPlates){
      const blend=o.seasonMix;
      g.globalAlpha=alpha*(1-blend)/(1-alpha*blend);
      g.drawImage(source(previousPlates[index]),0,0,W,H);
      alpha*=blend
    }
    g.globalAlpha=alpha;
    g.drawImage(source(plates[index]),0,0,W,H)
  };
  if(o.day>.00001)layerAt(base,1);
  const moving=wide?0:ease((1-o.sunset)/.065);
  if(o.sunset>.00001){
    const dusk=o.sunset/(o.day+o.sunset);
    if(moving>0)layerAt(base+1,dusk*moving/(1-dusk*(1-moving)),true);
    if(moving<1)layerAt(base+1,dusk*(1-moving))
  }
  if(moving>0&&o.sunset>.00001){
    // Put the setting disc behind the ridge as the night layer arrives.
    const sink=ease(o.night/.37);
    g.save();
    g.globalAlpha=moving*ease(o.sunset/.49);
    g.clip(new Path2D('M1110 399H1201V495L1186 494L1171 498L1157 501L1137 504L1110 509Z'));
    const y=451+82*sink;
    const halo=g.createRadialGradient(1153,y,18,1153,y,54);
    halo.addColorStop(0,'#fff479ed');halo.addColorStop(1,'#ffbb3600');
    g.fillStyle=halo;g.fillRect(1097,y-56,112,112);
    g.beginPath();g.arc(1153,y,24.3,0,Math.PI*2);g.fillStyle='#fffecc';g.fill();
    g.restore()
  }
  if(o.night>.00001)layerAt(base+2,o.night);
  g.globalAlpha=1;
  if(rain>0){g.fillStyle='rgba(29,43,82,'+(.34*rain)+')';g.fillRect(0,0,W,H)}
  if(!o.trip&&allScenes[no].rain&&age>12)(wide?globalThis.drawPanoRainbow:drawRainbow)?.(g,seconds,o,ease((age-12.5)/2.4)*(1-ease((age-18)/3)));
  if((no===56&&!o.trip&&age>16)||o.trip?.story===57){
    const rainbow=o.trip?.story===57 ? .72*(1-ease(o.trip.age/Math.min(3.55,o.trip.seconds))):
      ease((age-16)/2.3)*(1-.28*ease((age-20)/3));
    (wide?globalThis.drawPanoRainbow:drawRainbow)?.(g,seconds,o,rainbow)
  }
  if(no===115&&!o.trip)o.starTime=age;
  if(no===12&&!o.trip)o.starTime=age-10.61;
  if(no===53&&!o.trip&&age>12)o.starTime=0;
  if(o.trip?.story===54)o.starTime=13.72+o.trip.age-.22;
  (wide?globalThis.drawPanoSea:drawSea)?.(g,seconds,o);
  globalThis.IslandSeasons?.garden(g,seconds,o);
  if(world?.wonder)IslandYear.sky(g,seconds,o);
  if(world){
    const sky=no===106&&!o.trip&&world.event==='meteor'?{...o,world:{...world,phase:Math.min(1,world.phase*1.35)}}:o;
    g.save();globalThis.islandClimate(g,seconds,sky,false);g.restore()
  }
  const a=wide?scale*.565625:scale,b=wide?a:h/1080,tx=wide?w/2-960*a:0,ty=wide?top+65*scale:0;
  const eclipse=world?.wonder==='eclipse'?ease((world.progress-.18)/.28)*ease((.82-world.progress)/.28):0;
  const grade=o.sunset+o.night+rain+eclipse>.001;
  if(grade){fg.setTransform(1,0,0,1,0,0);fg.clearRect(0,0,w,h)}
  const ac=grade?fg:g;ac.setTransform(a,0,0,b,tx,ty);
  const reveal=globalThis.SumiReef.extent(no,age,o);
  o.reefLight=reveal;
  if(world&&reveal>0)globalThis.paintKeepsakes(ac,seconds,o,no,age,true);
  if(world&&reveal<1){
    ac.save();ac.globalAlpha*=1-reveal;
    globalThis.paintKeepsakes(ac,seconds,o,no,age);
    globalThis.Strandspor.paint(ac,seconds,o,no,age);ac.restore()
  }
  o.keepCrown=o.trip?.story===52?o.trip.age<(o.trip.jumpOff?1.02:0)*.17+.83*o.trip.seconds:!o.trip&&(o.starOffPeg||o.crownOnSand||o.bellCrown||[15,51].includes(no)||no===17&&!world?.home);
  if(world)globalThis.KaniHome(ac,seconds,o,no,age);
  if(world&&reveal<1)IslandYear.shore(ac,seconds,o,no,age,1-reveal);
  if(reveal>0)globalThis.SumiReef.draw(ac,seconds,o,no,age,reveal);
  if(eclipse>.001){
    ac.save();ac.globalCompositeOperation='source-atop';
    ac.fillStyle='rgba(12,21,65,'+.63*eclipse+')';ac.fillRect(-1200,-130,4400,1360);ac.restore()
  }
  playAct(ac,no,age,seconds,o,edition);
  if(grade){
    fg.save();fg.globalCompositeOperation='source-atop';
    // The five little lamps throw light back onto their bearers.
    if(no===24&&!o.trip)fg.globalAlpha=1-.67*ease(age/2.5)*ease((22.3-age)/1.7);
    if(no===96&&!o.trip)fg.globalAlpha=1-(.56*ease((age-.64)/4.99)+.22*ease((age-6.64)/5.18))*ease((32.41-age)/7.15);
    if(o.sunset){fg.fillStyle='rgba(255,98,33,'+o.sunset*.114+')';fg.fillRect(-1200,-100,4320,1280)}
    if(o.night+rain>0){
      const gr=fg.createLinearGradient(0,180,0,900);
      gr.addColorStop(0,'rgba(78,98,203,'+(.125*o.night+.1*rain)+')');
      gr.addColorStop(1,'rgba(30,26,99,'+(.365*o.night+.22*rain)+')');
      fg.fillStyle=gr;fg.fillRect(-1200,-100,4320,1280)
    }
    fg.restore();
    g.setTransform(1,0,0,1,0,0);g.drawImage(fg.canvas,0,0)
  }
  background();
  if(world){
    const submerged=o.trip?o.diveMask: no===70?ease((age-6.23)/3.55):no===71?(o.source===70?1:ease((age-1.38)/2.95))*(1-ease((age-20.24)/2.34)):0;
    if(!(submerged>.4)){g.save();globalThis.islandClimate(g,seconds,o,true);g.restore()}
  }
  globalThis.IslandSeasons?.air(g,seconds,o,no,age);
  if(rain>0)(wide?globalThis.drawPanoShower:drawShower)?.(g,seconds,o,rain);
  (wide?globalThis.drawPanoBreeze:drawBreeze)?.(g,seconds,o)
}
function setSize(target,w,h){if(target.width!==w||target.height!==h){target.width=w;target.height=h}}
function resize(){
  const density=window.devicePixelRatio||1;
  const ratio=innerWidth/Math.max(1,innerHeight),wide=ratio>2.05;
  canvas.classList.toggle('pano',wide);
  const target=wide?Math.min(ratio,3.69):16/9;
  const limit=settings.eco?(wide?2304:1280):wide?(saver?3840:5120):2560;
  const width=studio&&!wide?1920:Math.min(limit,Math.max(400,Math.ceil(Math.min(canvas.clientWidth,canvas.clientHeight*target)*density/16)*16));
  for(const el of [canvas,active,snapshot])setSize(el,width,Math.round(width/target));
  // Determine the lowest reachable part of the beach after letterboxing
  // or cropping, rather than assuming a ratio of exactly 16:9.
  const fit=Math.min(canvas.clientWidth/canvas.width,canvas.clientHeight/canvas.height);
  const shore=wide?Math.max(canvas.width/2172,canvas.height/611)*(.565625*944+65-362)
                  :canvas.height*(944/1080-.5);
  const clearance=innerHeight/2-fit*shore;
  document.body.classList.toggle('lift',innerWidth>innerHeight&&(innerHeight<=530||clearance<Math.max(18,innerHeight*.04)+60));
  $('mist').style.backgroundImage=ratio<1.36||ratio>3.69?'url('+artwork[wide?3:0]+')':'';
  selected=-1e5;forced=true
}
function capture(now,auto){
  visits=[];
  const g=snapshot.getContext('2d');g.drawImage(canvas,0,0);selected=now;autoStart=auto
}
let nonce=0,visits=[],inputDelay;
function visit(clientX,clientY){
  if(paused||saver||studio||!$('gallery').hidden)return;
  const r=canvas.getBoundingClientRect(),width=canvas.width,height=canvas.height;
  const wide=width/height>2.04,W=wide?2172:1920,H=wide?724:1080;
  const f=Math.min(r.width/width,r.height/height);
  const x0=width/2+(clientX-r.left-r.width/2)/f,y0=height/2+(clientY-r.top-r.height/2)/f;
  if(x0<0||x0>width||y0<0||y0>height)return;
  const scale=wide?Math.max(width/W,height/611):width/W;
  const x=W/2+(x0-width/2)/scale,y=H/2+(y0-height/2)/scale;
  if(SumiReef.is(current())&&!trip&&SumiReef.extent(current(),elapsed,{})>.72&&
    (!(current()===70||current()===71)||elapsed<3||elapsed>allScenes[current()].seconds-2)&&Math.abs((wide?960+(x-1086)/.565625:x)-1520)<176&&Math.abs((wide?(y-65)/.565625:y)-674)<132){volume=1;openBook(3);return}
  if(!trip&&worldNow().home&&Math.abs((wide?960+(x-1086)/.565625:x)-1258)<82&&Math.abs((wide?(y-65)/.565625:y)-665)<56){volume=2;openBook(3);return}
  const mark=(!SumiReef.is(current()))&&Strandspor.hit({world:worldNow(),no:current(),age:elapsed,actorScale:actorPercent/100,trip},wide?960+(x-1086)/.565625:x,wide?(y-65)/.565625:y);
  if(mark){touches[mark]=clock;return}
  const tree=wide?x>408&&x<985&&y<312:x<739&&y<409;
  const shrine=wide?x>598&&x<905&&y<476:x<536&&y<724;
  const water=wide?y>593||((x<456||x>1683)&&y>375):y>895||((x>1679||x<133)&&y>782);
  const sky=y<(wide?371:519);
  const kind=tree?'tree':shrine?'shrine':water?'sea':sky?'sky':'sand';
  visits.push({x,y,kind,wide,stamp:clock,id:++nonce});if(visits.length>5)visits.shift()
}
function photograph(){
  canvas.toBlob(b=>{
    if(!b)return;
    const a=document.createElement('a');a.href=URL.createObjectURL(b);
    a.download="Kohaku's Island - "+allScenes[current()].name.replace(/[<>:"/\\|?*]/g,'')+'.png';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  },'image/png')
}
function paint(now){
  const world=worldNow();
  // Paused controls and still exports give an immediate preview. A live
  // calendar change (or a new choice during playback) gets a short dissolve.
  if(typeof paused!=='undefined'){
    if(paused)paint.from=null;
    if(paint.season!==world.season){
      paint.from=paused?null:paint.season;
      paint.season=world.season;paint.since=clock
    }
  }
  const outgoing=entry?.seasonFrom??paint.from;
  const mix=ease((entry?.seasonFrom?elapsed:clock-paint.since)/2.58);
  const transition=outgoing&&mix<1?{previousSeason:outgoing,seasonMix:mix}:{};
  render(ctx,layer,current(),elapsed,clock,{...liveLight(now),...transition,trip,source:autoStart?entry?.from:null,carry:autoStart&&!trip&&entry?.length===0?entry.from+1:0,world,fixedLight:mode!==0,touch:Object.fromEntries(Object.entries(touches).map(([k,v])=>[k,clock-v]))},version,actorPercent/100);
  if(visits.length){
    visits=visits.filter(v=>clock-v.stamp<=5.74&&v.wide===(canvas.width/canvas.height>2.04));
    for(const v of visits)touchIsland(ctx,v.kind,v.x,v.y,clock-v.stamp,clock,v.wide,v.id,actorPercent/100,IslandYear.season(settings.season));
  }
  const k=1-ease((now-selected)/(autoStart?270:425));
  if(k>0){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=k;ctx.drawImage(snapshot,0,0);ctx.globalAlpha=1}
}
function select(i,auto=false,now=performance.now()){
  if(!auto)entry={from:current(),length:0};
  greeting=false;trip=null;capture(now,auto);sfx.stop();
  if(i>=N||i<0)version++;
  if((i+N)%N===1&&logbook.boot===null&&version%3===1)version++;
  scene=(i+N)%N;pauseId=null;elapsed=0;identify();
  if(!auto){recent=[scene];resetDeck();sky=null;planSky();gallery(false);if(paused)pause();forced=true}
}
let restLeaf=0,ritualLeaf=0,togetherLeaf=0;
function watchReef(ritual=false){
  greeting=false;trip=null;entry=null;capture(performance.now(),false);sfx.stop();
  if(ritual==='together'){pauseId=moments[20+togetherLeaf].id;togetherLeaf=(togetherLeaf+1)%5}
  else if(ritual){pauseId=moments[15+ritualLeaf].id;ritualLeaf=(ritualLeaf+1)%5}
  else {pauseId=moments[10+restLeaf].id;restLeaf=(restLeaf+1)%5}
  elapsed=0;sky=null;planSky();identify();gallery(false);if(paused)pause();forced=true
}
function tick(now){
  if(manual)return;
  requestAnimationFrame(tick);
  if(document.hidden)return;
  const dt=lastTick?Math.min(.15,(now-lastTick)*.001):0;
  if(lastTick&&!forced&&dt<(settings.eco?1/20:saver||canvas.width>3100?1/30:1/60)-.001)return;
  lastTick=now;
  if(!paused&&$('gallery').hidden&&!$('journal').open){
    clock+=dt;logbook.seconds+=dt;
    if(logbook.seconds-savingAt>8){remember();if(!saver)refreshMail()}
    if(trip){
      trip.age+=dt;
      if(trip.age>=trip.seconds){trip=null;capture(now,true);planSky();identify()}
    }else{
      if(!muted&&pauseId===null)sfx.tick(scene,elapsed,elapsed+dt);
      elapsed+=dt;
      if(elapsed>=allScenes[current()].seconds)autoCut(now)
    }
  }else if(!forced&&now-lastChange>1320&&now-selected>500)return;
  forced=false;paint(now)
}
function message(txt){
  $('note').textContent=txt;$('note').classList.add('lit');clearTimeout(noteTimer);
  noteTimer=setTimeout(()=>$('note').classList.remove('lit'),1400)
}
function reveal(){
  if(saver||studio)return;
  document.body.classList.add('show');clearTimeout(hideTimer);
  if($('gallery').hidden&&$('sizePanel').hidden&&!paused&&!$('journal').open)hideTimer=setTimeout(()=>{
    if(document.querySelector('#ui:focus-within')&&document.activeElement?.matches(':focus-visible'))return;
    if(!document.activeElement?.matches(':focus-visible'))document.activeElement?.blur();
    document.body.classList.remove('show')
  },2400)
}
function sizePanel(open){
  if(!open&&$('sizePanel').contains(document.activeElement))document.activeElement.blur();
  if(open)$('note').classList.remove('lit');
  if(open&&!$('gallery').hidden)gallery(false);
  $('sizePanel').hidden=!open;$('sizeButton').setAttribute('aria-expanded',String(open));reveal()
}
function adjustSize(value){
  if(trip){entry.length=trip.age;trip=null;planSky();identify()}
  actorPercent=Math.max(20,Math.min(100,Math.round(value/5)*5));
  settings.size=actorPercent;saveSettings();
  const label=actorPercent+'%';
  $('sizeValue').textContent=label;$('actorRange').value=actorPercent;
  $('actorRange').setAttribute('aria-valuetext',label);
  if(!$('gallery').hidden)gallery(false);
  if($('sizePanel').hidden)message('Character size · '+label);
  selected=-1e5;forced=true;reveal()
}
function filterGallery(onlyNew){
  $('showNew').setAttribute('aria-pressed',String(onlyNew));
  $('showAll').setAttribute('aria-pressed',String(!onlyNew));
  [...$('tiles').children].forEach((el,i)=>el.hidden=onlyNew&&i<firstNew);
  $('tiles').scrollTop=0
}
function gallery(show){
  if(show&&!$('sizePanel').hidden)sizePanel(false);
  if(show&&$('tiles').childElementCount===0){
    const detail=document.createElement('canvas');
    setSize(detail,528,297);
    reel.forEach(({name,id,still})=>{
      const close=id>=90;
      setSize(thumbLayer,close?528:384,close?297:216);
      const b=document.createElement('button'),v=document.createElement('canvas'),l=document.createElement('span');
      setSize(v,384,216);const when=[1,1,2,2,3,1,2,1,1,1,2,1,3,3,2][id];
      render((close?detail:v).getContext('2d',{alpha:false}),thumbLayer.getContext('2d'),id,still,still+id*13,light(0,reel[id].tone||when||1),0,id<15?.83:id>=45?.36:.44);
      if(close)v.getContext('2d',{alpha:false}).drawImage(detail,-72,-66);
      l.innerHTML='<em>'+String(id+1).padStart(2,'0')+'</em>'+name;
      b.append(v,l);b.title=name;b.onclick=()=>select(id);$('tiles').append(b)
    });
  }
  $('gallery').hidden=!show;$('choose').setAttribute('aria-expanded',String(show));identify();
  if(show){
    filterGallery(false);
    const tile=$('tiles').children[scene];
    if(tile.offsetTop+tile.offsetHeight>$('tiles').clientHeight)$('tiles').scrollTop=tile.offsetTop-8;
  }
  reveal()
}
function sound(){
  if(muted||paused||$('journal').open){seaSound.pause();sfx.stop()}
  else{
    sfx.enable(effects);if(!seaSound.src)seaSound.src=lagoon;
    seaSound.play().catch(()=>{muted=true;icons();message('Couldn’t play the sound')})
  }icons()
}
function pause(){paused=!paused;sound();reveal()}
function lights(){const now=performance.now();previous=liveLight(now);lastChange=now;mode=(mode+1)%4;settings.light=mode;saveSettings();message(modes[mode]);icons();forced=true}
async function full(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{message('Press F11 for full screen')}
}
let tab=0,postal=0,available=0,incoming=null,readThrough=0;
function letterId(){return Math.min(7,worldNow().mailDay)}
function refreshMail(){
  const count=letterId();
  if(count!==available)available=count;
  $('memory').classList.toggle('hasLetter',available>readThrough);
  $('letterCount').textContent=available?String(available):''
}
function turnPage(){
  const empty=!available;
  $('noLetters').hidden=!empty;$('letters').hidden=empty;
  if(empty){Strandkort.envelope($('envelope'));return}
  postal=Math.max(0,Math.min(available-1,postal));
  Strandkort.picture($('postcard'),postal,render,light);
  $('cardIndex').textContent='Card '+(postal+1)+' of '+available;
  const control=document.activeElement;
  $('inscription').textContent=Strandkort.cards[postal].slice(3).join(' ')+'  ·  Kani';
  $('older').disabled=postal===0;$('newer').disabled=postal===available-1;
  if(available>1&&control===$('older')&&control.disabled)$('newer').focus();
  if(available>1&&control===$('newer')&&control.disabled)$('older').focus();
  $('letterHelp').textContent=available===7?'All seven postcards have arrived. Pick a favorite to save at full size.':
    'A new postcard arrives each day for a week, even while you’re away.';
  readThrough=Math.max(readThrough,postal+1);
  try{if(!changedElsewhere)storage?.setItem('raeveoen.opened.10',JSON.stringify([logbook.birth,readThrough,logbook.revision]))}catch{}
  refreshMail()
}
function openLeaf(i){
  tab=i;
  [...$('bookTabs').children].forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(i===j));$(el.getAttribute('aria-controls')).hidden=i!==j
  });
  $('journal').scrollTop=0;
  if(i===2)turnPage();
  if(i===3)Venner.open(worldNow(),render,light,saveAs,volume);
  $('volumes').onclick=()=>{volume=(volume+1)%3;openLeaf(3)}
}
function saveAs(blob,name){
  if(!blob)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function restored(){
  readThrough=0;
  try{
    const seen=JSON.parse(storage?.getItem('raeveoen.opened.10')??storage?.getItem('raeveoen.opened.09')??storage?.getItem('raeveoen.opened.08')??storage?.getItem('raeveoen.opened.07')??storage?.getItem('raeveoen.opened.06'));
    if(seen?.[0]===logbook.birth&&(seen[2]??0)===logbook.revision&&Number.isInteger(seen[1]))readThrough=seen[1]
  }catch{}
  refreshMail()
}
function wireBook(){
  restored();
  for(const name of ['shell','boat','glow'])Strandkort.stampCanvas($(name+'Stamp'),name);
  $('older').onclick=()=>{postal--;turnPage()};$('newer').onclick=()=>{postal++;turnPage()};
  $('saveCard').onclick=()=>{const name="Kohaku's Island - Postcard "+String(postal+1).padStart(2,'0')+' - Kani.png';$('postcard').toBlob(b=>saveAs(b,name),'image/png')};
  $('rituals').onclick=()=>{$('journal').close();watchReef(true)};
  $('stillReef').onclick=()=>{$('journal').close();watchReef()};
  $('bookTabs').onclick=e=>{const el=e.target.closest('button[data-tab]');if(el)openLeaf(+el.dataset.tab)};
  $('journal').addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('#transfer'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      const d=e.key==='ArrowLeft'?-1:1;
      if(e.target.closest('#bookTabs')){openLeaf((tab+4+d)%4);$('bookTabs').children[tab].focus();e.preventDefault()}
      else if(tab===3){$(d<0?'previousPrint':'nextPrint').click();e.preventDefault()}
      else if(tab===2&&available){postal+=d;turnPage();e.preventDefault()}
    }
  });
  $('together').onclick=()=>{$('journal').close();watchReef('together')};
  const welcome=$('copyText').textContent;
  function cancel(txt=welcome){
    incoming=null;$('islandFile').value='';$('importChoice').hidden=true;$('copyText').textContent=txt
  }
  $('saveIsland').onclick=()=>saveAs(new Blob([JSON.stringify(logbook)],{type:'application/json'}),"Kohaku's Island - My Memories.json");
  $('readIsland').onclick=()=>{cancel();$('islandFile').click()};
  $('cancelIsland').onclick=()=>cancel();
  $('islandFile').onchange=async()=>{
    const [file]=$('islandFile').files;if(!file)return;
    try{if(file.size<2048)incoming=IslandLife.decode(await file.text())}catch{}
    if(!incoming){cancel('We couldn’t find an island in that file. Your island is unchanged.');return}
    const count=incoming.stories;
    $('copyText').textContent='Day '+(1+Math.floor(IslandLife.sample(incoming).ageDays))+' · '+count+(count===1?' story. ':' stories. ')+
       'This will replace your current island. Save a copy first if you’d like to keep both.';
    $('importChoice').hidden=false;$('confirmIsland').focus()
  };
  $('confirmIsland').onclick=()=>{
    if(!incoming)return;
    // The transfer always requires an explicit confirmation, even for an empty island.
    const book=incoming;cancel();
    changedElsewhere=false;local=IslandLife.adopt(storage,book);
    Object.assign(logbook,book);arrival=IslandLife.welcome(logbook);guest=null;touches={};sky=null;version=0;clock=0;
    remember();restored();$('journal').close();
    if(wild)changeReel();select(book.next??firstNew);message(local?'Welcome back to your island':'Your island is open in this window')
  };
  $('journal').addEventListener('close',()=>{cancel();$('transfer').open=false;$('guide').open=false})
}


function openBook(leaf){
  if($('journal').open)return;
  gallery(false);sizePanel(false);
  const w=worldNow(),seen=logbook.stories;
  refreshMail();postal=Math.max(0,available-1);
  $('shellText').textContent=w.shell<0?'Someone’s home in the purple shell.':'Look for two tiny eyes at low tide. That little neighbor can still run!';
  $('boatText').textContent=w.boat<0?'A drawing can travel a long way.':'The boat bobs by the shore. Check your postcards.';
  $('glowText').textContent=w.glow<0?'Who turns on all those little lights in the water?':'Tap the blue star by the shore after dark.';
  $('islandStats').textContent='DAY '+(Math.floor(w.ageDays)+1)+' · '+seen+(seen===1?' STORY':' STORIES');
  $('bootText').textContent=w.age<0?'What else might you catch besides fish?':w.age<26?'They left the boot by the steps.':w.bloom<.4?'A tiny sprout peeks out of the boot.':'The boot is a flowerpot now.';
  $('royalText').textContent=w.crown<0?'There’s a secret inside the shell.':'Kani still wears his crown on walks.';
  $('fortText').textContent=!logbook.builds?'Kani is waiting for a quiet moment on the beach.':!w.castle?'The sea took the castle. Kani can build another.':w.wash>0?'Waves are washing over the towers.':'The castle will stand until high tide.';
  $('palmText').textContent=w.ageDays<.13?'A coconut has washed ashore.':w.growth<.21?'Look for the first tiny green shoot.':w.growth<.98?'The leaves grow bigger every day.':'The little palm has coconuts of its own.';
  $('palmAge').textContent=w.growth>.98?'Grew in three days':'Grows while you’re away';
  $('tidetext').textContent=w.tide>.9?'High tide':w.tide<.1?'Low tide':IslandLife.sample(logbook,logbook.seconds+1).tide>w.tide?'Tide coming in':'Tide going out';
  $('tidelevel').style.width=(5+95*w.tide)+'%';
  const gifts=['Kohaku is working up the courage to wave.','Kani has a wave just for you.','Sumi left a shell for you on the shore.','They’ve saved you a cushion by the water.','A hundred days together. Look for the golden garland!'];
  $('welcomeText').textContent=arrival.awayDays>=3?'They missed you! '+gifts[w.guestLevel]:gifts[w.guestLevel];
  $('teaCount').textContent=logbook.picnic.toString(2).split('1').length-1+' / 10';
  $('whereSaved').textContent=changedElsewhere?changedMessage:local?'Memories are saved on this device. Watch a story to the end to leave a little trace on the island.':'Your browser blocks local storage here. Save a copy before closing this window to keep your memories.';
  openLeaf(typeof leaf==='number'?leaf:available>readThrough?2:logbook.friends&&tab===0?3:tab);$('journal').showModal();sound();reveal()
}
function wire(){
  wireBook();
  $('showNew').textContent='New · '+(firstNew+1)+'–'+N;
  $('memory').onclick=openBook;
  $('journal').onclose=()=>{lastTick=0;sound();reveal()};
  $('closeBook').onclick=()=>$('journal').close();
  $('journal').addEventListener('click',e=>{
    const jump=e.target.closest('[data-scene]'),magic=e.target.closest('[data-guest]');
    if(!jump&&!magic)return;
    $('journal').close();
    if(jump){select(+jump.dataset.scene-1);return}
    const kind=magic.dataset.guest;guest={start:logbook.seconds,kind};
    if(kind==='lanterns'||kind==='cometFox'){previous=liveLight(performance.now());mode=3;lastChange=performance.now();icons()}
    if(kind==='aurora'||kind==='meteor'){mode=0;previous=null;icons()}
    if(paused)pause();forced=true;message(magic.textContent.trim())
  });
  $('showAll').textContent='All · '+N;
  $('showNew').onclick=()=>filterGallery(true);
  $('showAll').onclick=()=>filterGallery(false);
  $('actorRange').value=actorPercent;$('sizeValue').textContent=actorPercent+'%';
  $('actorRange').setAttribute('aria-valuetext',actorPercent+'%');
  for(const key of ['season','pace','eco']){
    const el=$(key);
    if(key==='eco')el.checked=settings.eco;else el.value=settings[key];
    el.onchange=()=>{
      settings[key]=key==='eco'?el.checked:el.value;
      if(key==='season')$('tiles').replaceChildren();
      if(key==='eco')resize();
      saveSettings();forced=true;reveal()
    }
  }
  $('sizeButton').onclick=()=>sizePanel($('sizePanel').hidden);
  $('actorRange').oninput=e=>adjustSize(e.target.valueAsNumber);
  $('smaller').onclick=()=>adjustSize(actorPercent-5);
  $('larger').onclick=()=>adjustSize(actorPercent+5);
  $('resetSize').onclick=()=>adjustSize(startSize);
  document.addEventListener('click',e=>{
    if(!$('sizePanel').hidden&&!e.target.closest('#sizePanel,#sizeButton'))sizePanel(false);
    // Pointer input should leave the space bar available to pause the island.
    if(e.detail>0&&document.activeElement?.matches('#ui button')&&!$('journal').open)document.activeElement.blur()
  });
  $('shuffle').onclick=changeReel;
  $('prev').onclick=()=>select(scene-1);$('next').onclick=()=>select(scene+1);
  $('choose').onclick=()=>gallery($('gallery').hidden);$('close').onclick=()=>gallery(false);
  $('pause').onclick=pause;$('time').onclick=lights;$('mute').onclick=()=>{muted=!muted;sound()};$('full').onclick=full;
  canvas.ondblclick=()=>{clearTimeout(inputDelay);full()};canvas.onclick=e=>{
    if(!$('sizePanel').hidden){sizePanel(false);return}
    if(!$('gallery').hidden){gallery(false);return}
    reveal();clearTimeout(inputDelay);
    if(e.detail===1)inputDelay=setTimeout(()=>visit(e.clientX,e.clientY),190)
  };
  document.addEventListener('fullscreenchange',()=>{icons();resize()});
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'&&(e.movementX||e.movementY)&&document.activeElement?.matches('#ui button'))document.activeElement.blur();
    reveal()
  },{passive:true});document.addEventListener('pointerdown',reveal,{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$('journal').open)return;
    const k=e.key.toLowerCase();
    if(k==='tab'){reveal();return}
    if(k===' '&&document.activeElement?.matches('button:focus-visible'))return;
    if(e.target===$('actorRange')&&k.startsWith('arrow'))return;
    if(e.target.matches('select,input[type="checkbox"]')&&k!=='escape')return;
    if(k==='-'||k==='_')adjustSize(actorPercent-5);
    else if(k==='+'||k==='=')adjustSize(actorPercent+5);
    else if(k==='0')adjustSize(startSize);
    else if(k==='arrowleft')select(scene-1);
    else if(k==='arrowright')select(scene+1);
    else if(k===' ')pause();
    else if(k==='n'){if(wild)changeReel();select(firstNew);message('The Fourth Cup · 91–100')}
    else if(k==='l')changeReel();
    else if(k==='h')openBook();
    else if(k==='j')watchReef();
    else if(k==='t')watchReef(true);
    else if(k==='y')watchReef('together');
    else if(k==='s')sizePanel($('sizePanel').hidden);
    else if(k==='v'||k==='r'||k==='k'){volume=k==='k'?2:k==='r'?1:0;openBook(3)}
    else if(k==='m')$('mute').click();
    else if(k==='d')lights();
    else if(k==='f')full();
    else if(k==='p')photograph();
    else if(k==='g')gallery($('gallery').hidden);
    else if(k==='escape'){sizePanel(false);gallery(false)}
    else if(k>='1'&&k<='9'&&k.length===1&&+k<=N)select(+k-1);
    else return;
    e.preventDefault();reveal()
  });
  document.addEventListener('visibilitychange',()=>{
    lastTick=0;if(document.hidden){remember();seaSound.pause();sfx.stop()}else{sound();if(changedElsewhere)message(changedMessage)}
  })
}
Promise.all(stages.map(i=>i.decode())).then(()=>{
  resize();icons();identify();if(!saver&&!studio)wire();
  window.addEventListener('resize',resize);
  paint(performance.now());window.islandReady=true;
  if(studio){
    manual=true;
    window.illustrate=(id,age,seconds=age,tone=0,edition=0,actorScale=.3)=>{
      render(ctx,layer,id,age,seconds,typeof tone==='number'?light(seconds,tone):tone,edition,actorScale)
    }
  }else requestAnimationFrame(tick)
}).catch(err=>{console.error(err);message('Couldn’t open the island')})
})();
