// The two projections are offline. Each has its own layer for lighting
// and its own snapshot of the last frame of the previous segment.
{
 const popup=$('#twins'),position=$('#pairSeek'),choice=$('#pairChoice');
 const control=$('#pairPlay'),slow=$('#pairRate');
 let scene=0,who=0,frame=-1,last=0,moving=false,ref=0,at=0,speed=1,request=0,outputs;
 function surface(id,makeProjection,cuts){
   const image=$(id),make=()=>{const el=document.createElement('canvas');el.width=1280;el.height=720;return el};
   const snap=make(),light=make();
   const paint=makeProjection(image.getContext('2d',{alpha:false}),light.getContext('2d'),snap,stages);
   let start,group,limit,segment;
   return {
     set(n){
       start=cuts.findIndex(s=>!s.route&&s.n===n);
       group=cuts[start];segment=-1;
       const next=cuts[start+1];
       limit=group.frames+(next?.route&&next.n===n?next.frames:0);
       return limit
     },
     draw(f){
       const rel=Math.min(f,limit-1);
       const i=start+(rel>=group.frames?1:0),s=cuts[i];
       const local=rel-(i===start?0:group.frames);
       // Also support dragging the slider backward across a cut.
       if(i>0&&local<9){
         const before=cuts[i-1];
         if(segment!==i||!local){
           paint(before,before.frames-1,false);
           snap.getContext('2d').drawImage(image,0,0)
         }
       }
       paint(s,local);segment=i;image.dataset.frame=s.first+local;
     }
   }
 }
 // Both drawings stay at their native resolution. Clip the very same part
 // of the two pictures. Do not feed any pan or zoom back into the renderer.
 const lens=$('#pairLens'),track=$('#trackLens'),screens=$$('.pairView canvas');
 let close=false,bearing=null,center=[50,50],drag=null,ignoreTap=false;
 function follow(){
   const samples=show.focus[scene];
   const i=samples.findIndex(row=>row[0]>=frame);
   if(i<=0)return samples[i===0?0:samples.length-1].slice(1);
   const p=samples[i-1],q=samples[i];
   const t=(frame-p[0])/(q[0]-p[0]);
   // Smooth Hermite interpolation with no overshoot at the ends of a turn.
   return [1,2].map(axis=>{
     const x=p[axis],y=q[axis];
     const tangent=j=>{
       const a=samples[j-1],b=samples[j],c=samples[j+1];
       if(!a||!c)return 0;
       const v=(b[axis]-a[axis])/(b[0]-a[0]),w=(c[axis]-b[axis])/(c[0]-b[0]);
       return v*w>0?2*v*w/(v+w)*(q[0]-p[0]):0;
     };
     return x+(y-x)*t*t*(3-2*t)+t*(1-t)*((1-t)*tangent(i-1)-t*tangent(i));
   })
 }
 function aim(){
   if(!close)return;
   center=bearing||follow();
   const origin=center[0].toFixed(3)+'% '+center[1].toFixed(3)+'%';
   for(const c of screens)c.style.transformOrigin=origin;
 }
 function point(x,y){
   const bound=p=>Math.max(0,Math.min(p,100));
   bearing=[bound(x),bound(y)];track.hidden=false;aim()
 }
 function reset(){
   bearing=drag=null;track.hidden=true;ignoreTap=false;
   const level=show.lensScale[scene];popup.style.setProperty('--lens',String(level));
   $('#lensSize').textContent=String(level).replace('.',',')+'× forstørrelse';
   aim()
 }
 function zoom(on){
   close=on;popup.classList.toggle('zoom',on);
   lens.setAttribute('aria-pressed',String(on));$('#lensHelp').hidden=!on;
   for(const c of screens)c.tabIndex=on?0:-1;
   reset()
 }
 lens.onclick=()=>zoom(!close);
 track.onclick=()=>{reset();lens.focus({preventScroll:true})};
 for(const c of screens){
   c.onpointerdown=e=>{
     ignoreTap=false;
     if(!close||!e.isPrimary||e.button!==0)return;
     const r=c.parentElement.getBoundingClientRect();
     drag={pid:e.pointerId,x:e.clientX,y:e.clientY,origin:center,w:r.width,h:r.height};
     c.setPointerCapture(e.pointerId)
   };
   c.onpointermove=e=>{
     if(!drag||drag.pid!==e.pointerId)return;
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
     if(!ignoreTap&&Math.hypot(dx,dy)<4)return;
     ignoreTap=true;
     const ratio=100/(show.lensScale[scene]-1);
     point(drag.origin[0]-ratio*dx/drag.w,drag.origin[1]-ratio*dy/drag.h)
   };
   c.onpointercancel=c.onlostpointercapture=e=>{if(drag?.pid===e.pointerId)drag=null};
   c.onkeydown=e=>{
     if(!close||e.altKey||e.ctrlKey||e.metaKey)return;
     const key={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
     if(key){e.preventDefault();point(center[0]+key[0]*6,center[1]+key[1]*6)}
     else if(e.key==='Home'){e.preventDefault();reset()}
     else if(e.key==='Enter'){e.preventDefault();move(!moving)}
   }
 }
 function paintBoth(f){
   const pos=Math.max(0,Math.min(last,Math.round(f)));if(frame===pos)return;
   frame=pos;for(const screen of outputs)screen.draw(frame);aim();
   const name=frame>=stories[scene].frames?'Gåtur · ':'';
   position.value=String(frame);const stamp=dt(frame/fps);
   position.setAttribute('aria-valuetext',name+stamp);
   $('#pairTime').textContent=stamp;
 }
 function chronometer(){at=frame;ref=performance.now()}
 function pulse(time){
   if(!moving||!popup.open)return;
   if(document.hidden)chronometer();
   else{
     paintBoth(at+Math.floor(Math.max(0,time-ref)*speed*fps/1000));
     if(frame===last){move(false);return}
   }
   request=requestAnimationFrame(pulse)
 }
 function move(on){
   cancelAnimationFrame(request);moving=on;
   if(on&&frame===last)paintBoth(0);
   control.innerHTML=icon(on?pause:play);
   control.setAttribute('aria-label',on?'Pause begge':'Afspil begge');
   chronometer();if(on)request=requestAnimationFrame(pulse)
 }
 function watch(note){
   paintBoth((note.at-2.25)*fps);move(true);
   popup.scrollTop=0
 }
 const roles=judges.map((j,i)=>{
   const b=btn(j.name,'',()=>{who=i;showNotes()});
   $('#pairRoles').append(b);return b
 });
 function showNotes(){
   const story=stories[scene];
   roles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===who)));
   const item=story.notes[who],cells=$$('#pairOpinions>div');
   const left=cells[0].querySelector('button'),right=cells[1].querySelector('button');
   left.textContent=item.grade?'Forpremiere · '+item.grade+'  ·  ▶ '+dt(item.at):'Forpremiere';
   left.disabled=!item.grade;
   left.onclick=item.grade?()=>watch(item):null;
   cells[0].querySelector('p').textContent=item.opinion;
   const when=story.fixAt??item.at??story.frames/(2*fps);
   right.textContent=(story.change?'Se ændringen':'Se tæt på')+'  ·  ▶ '+dt(when);
   right.onclick=()=>{zoom(true);watch({at:when})};
   cells[1].querySelector('p').textContent=story.change||(show.preview?'I forhåndsvisningen kan de to udgaver stadig være ens.':'Ingen særskilt rettelse i dette kapitel. Du kan trække i billedet og undersøge de små bevægelser i begge udgaver.');
   const extra=story.again?.notes[who];
   $('#pairAgain').hidden=!extra;
   $('#againTitle').textContent=extra?'Gensyn · '+judges[who].name:'';
   $('#pairAgain p').textContent=extra?.opinion||'';
   const jump=$('#againJump');jump.textContent=extra?'▶ Se tæt på ved '+dt(extra.at):'';
   jump.onclick=extra?()=>{zoom(true);watch(extra)}:null
 }
 function selectPair(number,f=0,on=true){
   scene=(number+stories.length)%stories.length;
   choice.value=String(scene);const r=stories[scene];
   last=Math.max(outputs[0].set(r.pilot.n),outputs[1].set(r.n))-1;
   position.max=last;
   frame=-1;reset();paintBoth(f);showNotes();
   const visit=r.day===0?'Første besøg':r.day===1?'Næste dag':r.day+' døgn senere';
   $('#pairAbout').textContent='Kapitel '+two(r.n)+'　·　'+r.title+'　·　'+(r.episode?'Historie '+r.episode:'Mellemspil')+'　·　'+visit;
   move(on);
 }
 for(const [i,s] of stories.entries())choice.add(new Option(two(s.n)+' · '+s.title,String(i)));
 choice.onchange=()=>selectPair(+choice.value);
 $('#pairPrev').innerHTML=icon('M14 5L7 12L14 19');$('#pairNext').innerHTML=icon(back);
 $('#pairPrev').onclick=()=>selectPair(scene-1);
 $('#pairNext').onclick=()=>selectPair(scene+1);
 $('#pairLast').onclick=()=>{paintBoth(stories[scene].frames-fps*3.75);move(true)};
 position.oninput=()=>{move(false);paintBoth(+position.value)};
 slow.onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;chronometer();slow.textContent=String(speed).replace('.',',')+'×'};
 control.onclick=()=>move(!moving);
 for(const c of screens)c.onclick=()=>{if(!ignoreTap)move(!moving);ignoreTap=false};
 popup.addEventListener('keydown',e=>{
   if(e.target.matches('select,button,input')||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key===' '){e.preventDefault();move(!moving)}
 });
 document.addEventListener('visibilitychange',chronometer);
 popup.addEventListener('close',()=>{move(false);zoom(false)});
 function enter(){
   run(false);
   if(!outputs)outputs=[surface('#oldStage',previousProjection,earlierCut),surface('#newStage',projection,segments)];
   if(!popup.open)popup.showModal();
   popup.scrollTop=0
 }
 const clips=stories.filter(r=>r.again);
 $('#againNext').onclick=()=>{
   const at=clips.findIndex(r=>r.n===stories[scene].n);
   openAgain(clips[(at+1)%clips.length].n-1)
 };
 openAgain=i=>{
   const note=stories[i].again.notes[who];
   go(i,Math.max(0,note.at-2.25),false);
   enter();
   selectPair(i,now-stories[i].first,false);
   zoom(true);move(true);
   control.focus({preventScroll:true})
 };
 $('#pairBtn').onclick=()=>{
   if(!isReady)return;
   enter();
   selectPair(index,now-stories[index].first,false)
 };
}
