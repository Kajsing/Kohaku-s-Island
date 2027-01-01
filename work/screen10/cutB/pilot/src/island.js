// Island memories. Only simple, validated numbers travel between visits.
// Age of the palm and the mail follow the calendar. Waves use active time.
(()=>{
'use strict';
const key='raeveoen.island.10',legacy='raeveoen.island.09',day=86400000,pi=Math.PI,cycle=214;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const windowed=(age,length,fade)=>ease(age/fade)*ease((length-age)/fade);
const durations={aurora:32,whale:22,meteor:18,secret:30,rain:26,lanterns:23,cometFox:18};
const empty=(now=Date.now(),seed=0)=>({schema:10,picnic:0,lastVisit:null,nightbook:0,nestAt:null,rituals:0,imprintAt:null,waveAt:null,reef:0,shoreAt:null,friends:0,met:null,revision:0,birth:now,offset:seed,seconds:0,stories:0,boot:null,crown:null,castle:null,builds:0,shell:null,boat:null,glow:null,letterAt:null,next:null});
const goodTime=(n,now)=>Number.isSafeInteger(n)&&n>=1&&n<=now+day;
function decode(raw,now=Date.now()){
 try{
  if(typeof raw!=='string'||raw.length>2048)return null;
  let m=JSON.parse(raw);
  if(!m||typeof m!=='object'||![5,6,7,8,9,10].includes(m.schema))return null;
  if(m.schema===5)m={...m,schema:6,shell:null,boat:null,glow:null,letterAt:null,next:null};
  if(m.schema===6){
    if(m.next!==null&&(!Number.isInteger(m.next)||m.next<0||m.next>44))return null;
    m={...m,schema:7,met:null,friends:0};
  }
  if(m.schema===7){
    if(m.next!==null&&(!Number.isInteger(m.next)||m.next<0||m.next>59))return null;
    m={...m,schema:8,reef:0,shoreAt:null}
  }
  if(m.schema===8){
    if(m.next!==null&&(!Number.isInteger(m.next)||m.next<0||m.next>74))return null;
    m={...m,schema:9,nightbook:0,nestAt:null,rituals:0,imprintAt:null,waveAt:null}
  }
  if(m.schema===9){
    if(m.next!==null&&(!Number.isInteger(m.next)||m.next<0||m.next>89))return null;
    m={...m,schema:10,picnic:0,lastVisit:null}
  }
  if(!Number.isInteger(m.picnic)||m.picnic<0||m.picnic>1023||
     m.lastVisit!==null&&!goodTime(m.lastVisit,now))return null;
  if(!Number.isInteger(m.nightbook)||m.nightbook<0||m.nightbook>32767||
    (m.nightbook===0)!==(m.nestAt===null)||m.nestAt!==null&&!goodTime(m.nestAt,now))return null;
  if(!Number.isInteger(m.rituals)||m.rituals<0||m.rituals>31)return null;
  for(const [k,bit] of [['waveAt',1],['imprintAt',2]])if(!!(m.rituals&bit)!==(m[k]!==null)||m[k]!==null&&!goodTime(m[k],now))return null;
  if(!Number.isInteger(m.reef)||m.reef<0||m.reef>32767||(m.reef===0)!==(m.shoreAt===null)||
     m.shoreAt!==null&&!goodTime(m.shoreAt,now))return null;
  if(!Number.isInteger(m.friends)||m.friends<0||m.friends>32767||
    (m.friends===0)!==(m.met===null)||m.met!==null&&!goodTime(m.met,now))return null;
  if(m.revision===undefined)m.revision=0;
  if(!Number.isSafeInteger(m.revision)||m.revision<0||m.revision>2147483647)return null;
  if(!Number.isFinite(m.seconds)||m.seconds<0||m.seconds>1e11||!goodTime(m.birth,now)||
    !Number.isInteger(m.offset)||m.offset<0||m.offset>28)return null;
  for(const s of ['stories','builds'])if(!Number.isSafeInteger(m[s])||m[s]<0||m[s]>999999999)return null;
  if(m.builds>m.stories||(m.next!==null&&(!Number.isInteger(m.next)||m.next<0||m.next>99)))return null;
  for(const s of ['boot','crown','castle','shell','boat','glow'])if(m[s]!==null&&(!Number.isFinite(m[s])||m[s]<0||m[s]>m.seconds))return null;
  if((m.boat===null)!==(m.letterAt===null)||m.letterAt!==null&&!goodTime(m.letterAt,now))return null;
  const book=empty();for(const field of Object.keys(book))book[field]=m[field];return book
 }catch{return null}
}
function read(store,now=Date.now()){
 try{
   for(const name of [key,legacy,'raeveoen.island.08','raeveoen.island.07','raeveoen.island.06','raeveoen.island.05']){
     const raw=store.getItem(name);
     const m=decode(raw,now);if(m)return m;
     // A clock correction must not replace a private island with a blank one.
     // Only stored records get this fallback. File imports stay strict.
     const old=decode(raw,4102444800000-day);
     if(old){
       if(old.birth>now+day)old.birth=now;
       for(const k of ['shoreAt','nestAt','imprintAt','waveAt','lastVisit'])if(old[k]>now+day)old[k]=now;
       if(old.met>now+day)old.met=now;
       if(old.letterAt>now+day)old.letterAt=now;
       return old
     }
   }
 }catch{}
 return empty(now,Math.floor(Math.random()*29))
}
function same(a,b){return !!(a&&b&&a.birth===b.birth&&a.revision===b.revision)}
// Only the confirmed import may replace a different island, including a
// previous copy of this island. A stale pagehide must never undo a transfer.
function adopt(store,book){
 try{
  const prev=decode(store.getItem(key));
  book.revision=((prev?.revision??0)+1)%2147483648;
  store.setItem(key,JSON.stringify(book));return true
 }catch{return false}
}
function persist(store,book){
 try{
  const existing=decode(store.getItem(key));
  if(existing&&!same(existing,book))return false;
  if(existing){
    if(existing.stories>book.stories)book.next=existing.next;
    for(const k of ['seconds','stories','builds'])book[k]=Math.max(book[k],existing[k]);
    for(const k of ['boot','crown','shell','boat','glow','letterAt','met','shoreAt','nestAt','waveAt','imprintAt'])if(existing[k]!=null&&(book[k]==null||existing[k]<book[k]))book[k]=existing[k];
    if(existing.lastVisit!=null)book.lastVisit=Math.max(existing.lastVisit,book.lastVisit??0);
    book.picnic|=existing.picnic;
    book.friends|=existing.friends;book.reef|=existing.reef;book.nightbook|=existing.nightbook;book.rituals|=existing.rituals;
    if(existing.castle!=null&&(book.castle==null||existing.castle>book.castle))book.castle=existing.castle
  }
  store.setItem(key,JSON.stringify(book));return true
 }catch{return false}
}
function complete(book,index,edition=0,wall=Date.now()){
 if(index>=100){
   if(index>=115&&index<120){
     book.rituals|=1<<(index-115);
     if(index===115)book.waveAt??=wall;
     if(index===116)book.imprintAt??=wall
   }
   return
 }
 book.stories++;book.next=(index+1)%100;
 if(index>=90)book.picnic|=1<<(index-90);
 if(index>=75&&index<90){book.nightbook|=1<<(index-75);book.nestAt??=wall}
 if(index===82)book.crown??=book.seconds;
 if(index>=60&&index<75){book.reef|=1<<(index-60);book.shoreAt??=wall}
 if(index>=45&&index<60){book.friends|=1<<(index-45);book.met??=wall}
 if(index===1&&edition%3!==1&&book.boot==null)book.boot=book.seconds;
 if(index===15&&book.crown==null)book.crown=book.seconds;
 if(index===35){book.castle=book.seconds;book.builds++}
 if(index===39||index===40)book.shell??=book.seconds;
 if(index===41||index===42){book.boat??=book.seconds;book.letterAt??=wall}
 if(index===43||index===44)book.glow??=book.seconds
}
function flood(at){
 const start=cycle*(.5-Math.acos(.76)/(2*pi));
 return start+cycle*Math.ceil((at+12-start)/cycle)
}
// Let the sky wait its turn. The plan is made only upon entering a scene,
// so even random access to a frame (gallery, film, photo) remains pure.
const schedule=[['whale',87,939],['aurora',246,1217],['meteor',663,1567]];
function forecast(previous,book,index,length,night=false){
 const now=book.seconds,n=index+1,offset=book.offset;
 const next={...(previous?.next||{})};
 for(const [name,first,gap] of schedule){
   if(next[name]===undefined){
     const due=first-offset;
     next[name]=now<due?due:due+Math.ceil((now-due-120)/gap)*gap;
     next[name]=Math.max(due,next[name])
   }
 }
 const sky={next,kind:'',start:now,duration:0};
 if(previous?.kind&&previous.start+previous.duration>now+.04)return {...previous,next};
 const rare=now%18000;
 if(now>=18000&&rare<30||rare>17965)return sky;
 // Never put bright arcs over the turtles, the two foxes or a magic trick.
 if([1,4,5,6,7,9,10,12,13,14,15,17,18,19,21,24,25,27,28,29,30,31,32,33,34,35,38,42,43,44,45].includes(n))return sky;
 if(n>=46&&n<=100||n===104||n>=116)return sky;
 const quiet=n===39||n>100;
 const due=schedule.filter(([name])=>next[name]<=now+(quiet?32:4)&&
     (name==='whale'?length>=20:quiet||night||now-next[name]>92));
 due.sort(([a],[b])=>next[a]-next[b]);
 if(!due.length)return sky;
 const [kind,,gap]=due[0];
 sky.kind=kind;sky.duration=Math.min(durations[kind],length-.6);
 sky.start=now+(length-sky.duration)/2;
 // The whales answer the rescue. Let the last dive play across the walk.
 if(n===22&&kind==='whale'){sky.start=now+4.34;sky.rescue=true}
 do{next[kind]+=gap}while(next[kind]<=now);
 return sky
}
function friendship(book,wall=Date.now()){
 const friends=book.friends||0,visits=friends.toString(2).split('1').length-1;
 const days=book.met==null?0:Math.floor(Math.max(0,wall-book.met)/day);
 const bond=!visits?0:visits>=9&&days>=2?3:visits>=4&&days>=1?2:1;
 return {friends,visits,days,bond}
}
function welcome(book,wall=Date.now()){
 const days=Math.max(0,(wall-book.birth)/day);
 const gap=book.lastVisit==null?0:Math.max(0,(wall-book.lastVisit)/day);
 const prev=book.lastVisit==null?-1:(book.lastVisit-book.birth)/day;
 const stage=d=>Number(d>=3)+Number(d>=7)+Number(d>=30)+Number(d>=100);
 return {guestLevel:stage(days),awayDays:Math.floor(gap),milestone:stage(days)>stage(prev)}
}
function sample(book,sec=book.seconds,wall=Date.now(),visit=null,sky=null){
 const ageDays=Math.max(0,(wall-book.birth)/day);
 const sea=sec+book.offset,tide=.5-.5*Math.cos(2*pi*sec/cycle);
 const breeze=clamp(.42+.23*Math.sin(sea/38)+.18*Math.sin(sea/9.3)+.09*Math.sin(sea/3));
 const shower=(sea+337)%532;
 let rain=.67*windowed(shower,34.6,8),event='',phase=0;
 const rare=sec%18000;
 const invited=!!visit&&sec>=visit.start&&sec<visit.start+durations[visit.kind];
 if(sec>=18000&&rare<durations.secret){
   event='secret';phase=rare/durations.secret
 }else{
   if(sky){
     if(sky.kind&&sec>=sky.start&&sec<sky.start+sky.duration){event=sky.kind;phase=(sec-sky.start)/sky.duration}
   }else for(const [name,first,gap] of schedule){
     const x=sea-first;
     if(x>=0&&x%gap<durations[name]){event=name;phase=x%gap/durations[name];break}
   }
   if(invited){
     const age=sec-visit.start;
     event=visit.kind;phase=age/durations[event];
     if(event==='rain'){rain=.96*windowed(age,durations.rain,4);event=''}
   }
 }
 // The nocturnal guests appear at the same tide phase when a day gets long.
 // Their light can only be seen when night really falls.
 const turn=(sea+239)%720;
 let afterDark='',afterPhase=0;
 if(event==='lanterns'||event==='cometFox'){
   afterDark=event;afterPhase=phase;event='';phase=0
 }else if(!event&&rain<.03){
   if(turn>=338&&turn<361){afterDark='lanterns';afterPhase=(turn-338)/23}
   const fox=(sea+247)%720;
   if(fox<18){afterDark='cometFox';afterPhase=fox/18}
 }
 // Remain under the stars until the next walk can blend into its own light.
 const afterglow=sky&&['aurora','meteor'].includes(sky.kind)&&sec>sky.start+sky.duration*.56&&sec<sky.start+sky.duration+10;
 const night=(event==='secret'||event==='meteor'||event==='aurora')?windowed(phase,1,.21):0;
 if(event)rain*=1-windowed(phase,1,.12);
 const since=k=>book[k]==null?-1:sec-book[k];
 const age=since('boot'),crown=since('crown'),wash=book.castle==null?999:sec-flood(book.castle);
 const reef=book.reef||0,shoreDays=book.shoreAt==null?0:Math.floor(Math.max(0,wall-book.shoreAt)/day);
 const seats=1+Number(shoreDays>=1)+Number(shoreDays>=3);
 const daysSince=k=>book[k]==null?-1:Math.floor(Math.max(0,wall-book[k])/day);
 const nestDays=daysSince('nestAt'),home=nestDays<0?0:1+Number(nestDays>=1)+Number(nestDays>=2)+Number(nestDays>=3)+Number(nestDays>=5);
 return {...friendship(book,wall),...welcome(book,wall),picnic:book.picnic,nightbook:book.nightbook||0,nestDays,home,rituals:book.rituals||0,
   imprintDays:daysSince('imprintAt'),waveDays:daysSince('waveAt'),reef,shoreDays,seats,tide,breeze,rain,event,phase,night,afterRescue:event==='whale'&&!!sky?.rescue&&!invited,afterglow,afterDark,afterPhase,invited:invited&&visit.kind===afterDark,sec,ageDays,age,crown,wash,seed:book.offset,
    shell:since('shell'),boat:since('boat'),glow:since('glow'),
    mailDay:book.letterAt==null?0:1+Math.max(0,Math.floor((wall-book.letterAt)/day)),
    castle:book.castle==null?0:1-ease(wash/7.8),arrival:ease((sec-2)/6),
    growth:ease((ageDays-.13)/2.87),sprout:ease((age-26)/22),bloom:ease((age-96)/16)}
}
globalThis.IslandLife={empty,key,decode,read,same,adopt,persist,complete,friendship,welcome,sample,forecast,flood,durations};
})();
