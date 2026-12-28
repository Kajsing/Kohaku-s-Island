// Ræveøen 0.5. The sand follows active time. The palm follows the calendar.
// Only this small record is persisted. Painting a frame never unlocks a memory.
(()=>{
'use strict';
const key='raeveoen.island.05',day=86400000,pi=Math.PI,cycle=214;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const windowed=(age,length,fade)=>ease(age/fade)*ease((length-age)/fade);
const durations={aurora:32,whale:22,meteor:18,secret:30,rain:26};
const empty=(now=Date.now(),seed=0)=>({schema:5,birth:now,offset:seed,seconds:0,stories:0,boot:null,crown:null,castle:null,builds:0});
function read(store,now=Date.now()){
 const fresh=empty(now,Math.floor(Math.random()*29));
 try{
  const data=JSON.parse(store.getItem(key));
  if(!data||data.schema!==5||!Number.isFinite(data.seconds)||data.seconds<0||data.seconds>1e11||
   !Number.isSafeInteger(data.birth)||data.birth<1||data.birth>now+day||!Number.isInteger(data.offset)||data.offset<0||data.offset>28)return fresh;
  for(const s of ['stories','builds'])if(!Number.isSafeInteger(data[s])||data[s]<0)return fresh;
  for(const s of ['boot','crown','castle'])if(data[s]!==null&&(!Number.isFinite(data[s])||data[s]<0||data[s]>data.seconds))return fresh;
  for(const field of Object.keys(fresh))fresh[field]=data[field]
 }catch{}
 return fresh
}
function persist(store,book){
 try{
  const existing=read(store);
  // A second WebView on another monitor can have the same island open.
  // Never sum the time from the two windows or undo a discovery on a late write.
  if(existing.birth===book.birth){
    book.seconds=Math.max(book.seconds,existing.seconds);
    book.stories=Math.max(book.stories,existing.stories);
    book.builds=Math.max(book.builds,existing.builds);
    for(const k of ['boot','crown'])if(existing[k]!=null&&(book[k]==null||existing[k]<book[k]))book[k]=existing[k];
    if(existing.castle!=null&&(book.castle==null||existing.castle>book.castle))book.castle=existing.castle
  }
  store.setItem(key,JSON.stringify(book));return true
 }catch{return false}
}
function complete(book,index,edition){
 book.stories++;
 if(index===1&&edition%3!==1&&book.boot==null)book.boot=book.seconds;
 if(index===15&&book.crown==null)book.crown=book.seconds;
 if(index===35){book.castle=book.seconds;book.builds++}
}
// The leading edge of each high tide reaches the castle just before the peak.
function flood(at){
 const start=cycle*(.5-Math.acos(.76)/(2*pi));
 return start+cycle*Math.ceil((at+12-start)/cycle)
}
function sample(book,sec=book.seconds,wall=Date.now(),visit=null){
 const ageDays=Math.max(0,(wall-book.birth)/day);
 const sea=sec+book.offset,tide=.5-.5*Math.cos(2*pi*sec/cycle);
 const breeze=clamp(.42+.23*Math.sin(sea/38)+.18*Math.sin(sea/9.3)+.09*Math.sin(sea/3));
 const shower=(sea+337)%532;
 let rain=.67*windowed(shower,32,8),event='',phase=0;
 const rare=sec%18000;
 if(sec>=18000&&rare<durations.secret){
   event='secret';phase=rare/durations.secret
 }else{
   // Stagger the visits so that they keep drifting relative to the day and the stories.
   for(const [name,first,gap] of [['aurora',246,1217],['meteor',663,1567],['whale',87,939]]){
     const x=sea-first;
     if(x>=0&&x%gap<durations[name]){event=name;phase=x%gap/durations[name];break}
   }
   if(visit&&sec>=visit.start&&sec<visit.start+durations[visit.kind]){
     const age=sec-visit.start;
     event=visit.kind;phase=age/durations[event];
     if(event==='rain'){rain=.96*windowed(age,durations.rain,4);event=''}
   }
 }
 const night=(event==='secret'||event==='meteor'||event==='aurora')?windowed(phase,1,.19):0;
 if(event)rain*=1-windowed(phase,1,.12);
 const age=book.boot==null?-1:sec-book.boot;
 const crown=book.crown==null?-1:sec-book.crown;
 const wash=book.castle==null?999:sec-flood(book.castle);
 return {tide,breeze,rain,event,phase,night,sec,ageDays,age,crown,wash,seed:book.offset,
    castle:book.castle==null?0:1-ease(wash/7.8),arrival:ease((sec-2)/6),
    growth:ease((ageDays-.13)/2.87),sprout:ease((age-26)/22),bloom:ease((age-96)/16)}
}
globalThis.IslandLife={empty,key,read,persist,complete,sample,flood,durations};
})();
