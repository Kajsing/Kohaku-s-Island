'use strict';
const $=id=>document.getElementById(id);
const make=(tag,txt,cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;return el};
const select=(key,txt,v)=>$(key).append(new Option(txt,v));
const press=(key,active)=>$(key).setAttribute('aria-pressed',String(active));
const pad=n=>String(n).padStart(2,'0'),stamp=f=>pad(Math.floor(f/1800))+':'+pad(Math.floor(f/30)%60);
let chapter=0,frame=0,edition=1,both=false,playing=false,tab='per',rate=1,ready=false,focus=1,panX=0,panY=0,pointer;
let last=0,oldFrame=-1,animation,proj=[];
const max=editions[1].chapters.length;
const part=(i=edition)=>editions[i].chapters[chapter];
const limit=()=>both?Math.max(part(0).frames,part(1).frames):part().frames;
const scene=()=>part().scene;
const original=i=>i?'Revised':'First cut';
const stats=i=>editions[i].notes.map(n=>n.chapters[chapter]);
const lines=i=>editions[i].notes.map(j=>({...j,summary:tab==='per'?j.chapters[chapter]:j[tab]}));
const fragment=()=>history.replaceState(null,'','#'+(chapter+1));
function draw(force=false){
 if(!ready)return;
 const pos=Math.floor(frame);
 if(oldFrame===pos&&!force)return;
 oldFrame=pos;
 for(const i of [0,1]){
   if(!both&&i!==edition)continue;
   const pg=part(i),now=Math.min(pos,pg.frames-1),walk=now>=pg.scene.frames;
   const prev=editions[i].chapters[chapter-1];
   const before=walk?pg.scene:(prev?.route??prev?.scene);
   proj[i](walk?pg.route:pg.scene,walk?now-pg.scene.frames:now,before)
 }
 $('time').value=pos;
 $('elapsed').textContent=stamp(pos);
 $('phase').textContent=pos>=scene().frames?'Walk':'';
 const j=$('caption').value;
 let cc='';
 if(j!==''){
  const s=stats(edition)[+j];
  const duration=Math.min(13,Math.max(4,s.opinion.length/15));
  const start=Math.max(0,Math.min(limit()/30-duration,s.at-1.6));
  if(pos/30>=start&&pos/30<start+duration)cc=s.opinion
 }
 $('cc').textContent=cc
}
function jump(target,sec=0){
 chapter=(max+target)%max;
 frame=Math.max(0,Math.min(limit()-1,Math.floor(sec*30)));
 $('chapter').value=chapter;
 $('time').max=limit()-1;
 $('total').textContent=stamp(limit());
 $('edits').hidden=!edits[chapter+1];
 $('edits').replaceChildren(make('strong','After the first screening  '),document.createTextNode(edits[chapter+1]||''));
 fragment();notes();draw(true)
}
function playback(on){
 cancelAnimationFrame(animation);playing=on;last=performance.now();
 $('play').textContent=playing?'Pause':'Play';
 if(playing)animation=requestAnimationFrame(tick)
}
function tick(now){
 if(!playing)return;
 const diff=now-last;if(diff<0){last=now;animation=requestAnimationFrame(tick);return}
 last=now;
 if(!document.hidden)frame+=Math.min(.2,diff/1000)*30*rate;
 if(frame>=limit())jump(chapter+1);
 else draw();
 animation=requestAnimationFrame(tick)
}
function choose(i,pair=false){
 edition=i;both=pair;
 $('film').classList.toggle('compare',both);
 for(let k=0;k<2;k++){
   $('panel'+k).hidden=!both&&k!==i;
   press(['first','revised'][k],!both&&k===i)
 }
 press('both',both);jump(chapter,frame/30)
}
function tag(t,f){const a=make('button',t);a.onclick=f;return a}
function notes(){
 for(const id of ['per','tour','overall'])press(id,tab===id);
 const s=scene(),n=part().scene.n;
 $('title').textContent=tab==='per'?s.title:tab==='tour'?'Arriving on the island':'After the credits';
 const date=s.calendar;
 const cue=s.season==='auto'?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][date[1]]+' '+date[2]:s.season[0].toUpperCase()+s.season.slice(1);
 const earlier=editions[edition].chapters[chapter-1]?.scene;
 const changedDay=earlier&&s.wall-earlier.wall>86400000;
 $('sub').textContent=tab==='per'?('Chapter '+n+' of '+max+' · '+(n>125?'Return visit':s.episode?'Story '+s.episode:'Interlude')+' · '+s.frames/30+'s'+(part().route?' + walk':'')+' · '+cue+(changedDay?' · Later visit':'')):tab==='tour'?'Website, browser controls and Windows setup':'Eight perspectives on the full screening';
 const list=$('notes');list.replaceChildren();list.scrollTop=0;
 const readings=both?[lines(0),lines(1)]:[lines(edition)];
 for(let k=0;k<readings[0].length;k++){
   const article=make('article','');
   for(const [index,set] of readings.entries()){
     const {label,summary:a}=set[k],which=both?index:edition;
     const heading=make('div',both?label+' · '+original(which):label,'author');
     if(a.grade)heading.append(make('span',{favorite:'★ Favorite',works:'Works',adjust:'Adjust'}[a.grade],'grade '+a.grade));
     const p=make('p',a.opinion);
     article.append(heading,p);
     if(a.at!=null){
      const time=tag(a.at+'s  ↗',()=>{playback(false);frame=Math.min(limit()-1,Math.floor(a.at*30));draw(true)});
      time.title='Jump to this moment';p.prepend(time)
     }
     if(a.favorites)for(const num of a.favorites)article.append(tag('★ '+num+' · '+editions[which].chapters[num-1].scene.title,()=>{tab='per';choose(which);jump(num-1)}))
   }
   list.append(article)
 }
}
function zoom(){
 for(const i of [0,1]){
  const el=$('screen'+i);el.style.transform='translate('+panX+'%,'+panY+'%) scale('+focus+')';
  el.style.cursor=focus===1?'zoom-in':'grab'
 }
 $('closeup').textContent=focus===1?'Zoom':'Whole island';
 press('closeup',focus!==1)
}
function toggleZoom(){
 focus=focus===1?2:1;panX=0;panY=focus===1?0:-35;zoom()
}
function dragEvents(i){
 const p=$('panel'+i);
 p.onpointerdown=e=>{
  pointer={x:e.clientX,y:e.clientY,dx:panX,dy:panY};
  p.setPointerCapture(e.pointerId)
 };
 p.onpointermove=e=>{
   if(!pointer||focus===1||!p.hasPointerCapture(e.pointerId))return;
   const cap=x=>Math.min(50,Math.max(-50,x));
   panX=cap(pointer.dx+100*(e.clientX-pointer.x)/p.clientWidth);
   panY=cap(pointer.dy+100*(e.clientY-pointer.y)/p.clientHeight);zoom()
 };
 p.onpointerup=e=>{
   if(pointer&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)<5)toggleZoom();
   pointer=null
 };
 p.onpointercancel=()=>{pointer=null}
}
function connect(){
 for(const [i,c] of editions[1].chapters.entries())select('chapter',String(i+1).padStart(3,'0')+'  ·  '+c.scene.title,i);
 for(const [i,j] of editions[1].notes.entries()){
    select('caption',j.label,i);
    const tr=make('tr','');
    tr.append(make('td',j.label));
    for(const ed of editions){
      const lag=ed.audit?.[j.role];
      tr.append(make('td',lag?(lag.median/1000).toFixed(1)+'s / '+(lag.p95/1000).toFixed(1)+'s':'Pending'))
    }
    $('stats').append(tr)
 }
 $('timing').textContent='Median and 95th percentile across '+editions[0].sheets+' sheets in the first cut and '+editions[1].sheets+' sheets in the revised cut.';
 $('about').onclick=()=>$('info').showModal();
 $('chapter').onchange=()=>jump(+$('chapter').value);
 $('prev').onclick=()=>jump(chapter-1);$('next').onclick=()=>jump(chapter+1);
 $('changed').disabled=!Object.keys(edits).length;
 $('changed').onclick=()=>{for(let k=1;k<=max;k++){const next=(chapter+k)%max;if(edits[next+1]){tab='per';jump(next);return}}};
 $('first').onclick=()=>choose(0);$('revised').onclick=()=>choose(1);$('both').onclick=()=>choose(1,true);
 $('play').onclick=()=>playback(!playing);
 $('speed').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;$('speed').textContent=rate+'×'};
 $('caption').onchange=()=>draw(true);
 $('closeup').onclick=toggleZoom;
 $('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('picture').requestFullscreen();
 $('time').oninput=e=>{frame=+e.target.value;draw(true)};
 for(const id of ['per','tour','overall'])$(id).onclick=()=>{tab=id;notes()};
 document.addEventListener('keydown',e=>{
   if($('info').open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,input'))return;
   if(e.key===' '&&!e.repeat&&!e.target.matches('button:focus-visible'))playback(!playing);
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     playback(false);frame=Math.max(0,Math.min(limit()-1,Math.floor(frame)+(e.key==='ArrowRight'?1:-1)));draw(true)
   }else return;
   e.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{last=performance.now()});
 for(let i=0;i<2;i++)dragEvents(i);
 zoom()
}
(async()=>{
 const pics=await Promise.all(plates.map(async src=>{const img=new Image();img.src=src;await img.decode();return img}));
 for(let i=0;i<2;i++){
   const host=make('iframe','');host.hidden=true;host.title=original(i)+' drawing engine';
   document.body.append(host);
   const env=host.contentWindow;
   new env.Function(editions[i].renderer)();
   proj.push(env.projector($('screen'+i),pics))
 }
 connect();ready=true;
 const start=Number(location.hash.slice(1));
 if(start>0&&start<=max&&Number.isInteger(start))jump(start-1);
 else jump(9,24);
 $('load').hidden=true
})().catch(err=>{$('load').textContent='The drawings could not be opened.';console.error(err)})