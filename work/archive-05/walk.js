// Extended repertoire. Numbers here are one-based as in the gallery.
// The sand and the horizon are fixed. For close-ups slide the two ends of
// the walkable strip inward, leaving room for Kohaku's ears and tails.
const specials = new Map();
function extra(number,name,seconds,draw,still=seconds/2,tone=1,cues=[]){
  if(number<16||number>39||specials.has(number))throw Error('Invalid scene number '+number);
  specials.set(number,{number,name,seconds,draw,still,tone,cues});
}
const nearCamera=()=>smooth((actorSize-.45)/.55);
const roamX=x=>islandX(lerp(x,960+(x-960)*.49,nearCamera()));
const roamY=y=>islandY(lerp(y,805+(y-805)*.53,nearCamera()));

// Preserve each original pantomime's hand-to-prop choreography while
// staging it in a different part of the sand. Some episodes use fixed
// scenery and therefore keep the original origin.
const oldMarks=[[739,789],[1284,814],null,[867,756],[1187,818],[784,812],
  [759,800],null,[1230,755],[812,805],[1401,782],null,[1126,844],[747,772],[925,811]];
const quietMarks=[[680,788],[1178,756],[789,792],[1300,752],null,[613,822]];
function placeCast(index){
  const spot=env.trip?null:(index<acts.length?oldMarks[index]:quietMarks[index-acts.length]);
  const amount=spot?1-smooth((actorSize-.38)/.62):0;
  baseX=spot?lerp(pivotX,spot[0],amount):pivotX;
  baseY=spot?lerp(pivotY,spot[1],amount):pivotY
}

// Read the endpoints with the very same pose functions as the renderer.
// Only two offscreen probes per cut, never a pixel readback.
globalThis.beachRoute=(scratch,from,to,clock,options,oldVersion,newVersion)=>{
  function endpoint(id,age,edition){
    const track={};
    playAct(scratch,id,age,clock,{...options,track},edition);
    return track
  }
  const a=endpoint(from,all[from].seconds-.001,oldVersion),b=endpoint(to,0,newVersion);
  if(!a.girl||!b.girl||!a.crab||!b.crab)return null;
  // Close shots can put feet below y=900 even on dry sand.
  const waterline=options.panorama?976:949;
  const jumpOff=a.crab.y>waterline?'swim':a.crab.y<a.girl.y-37?'drop':null;
  const length=k=>hypot(a[k].x-b[k].x,a[k].y-b[k].y);
  const longest=max(length('girl'),.86*length('crab'));
  if(longest<53)return null;
  return {a,b,age:0,jumpOff,seconds:min(8.3,1.33+(jumpOff?.8:0)+longest/181)}
};
function travelBetweenScenes(route){
  const {a,b,age,seconds}=route;
  const q=clamp(age/seconds);
  function position(role){
    const landing=role==='crab'&&route.jumpOff;
    const start=landing?{...a.crab,y:route.jumpOff==='swim'?835:a.girl.y+11,x:a.crab.x+(b.crab.x<a.crab.x?-78:78)}:a[role],finish=b[role];
    const delay=role==='girl'?0:landing?.92/seconds:.085;
    const r=clamp((q-delay)/(1-delay)),ramp=.148;
    const f=(r<ramp?r*r/(2*ramp):r>1-ramp?1-ramp-(1-r)**2/(2*ramp):r-ramp/2)/(1-ramp);
    const dx=finish.x-start.x,dy=finish.y-start.y,len=hypot(dx,dy);
    const x=lerp(start.x,finish.x,f);
    const sway=min(1,len/212)*sin(f*PI);
    const y=lerp(start.y,finish.y,f)+(role==='girl'?-29:15)*sway;
    const dir=abs(dx)<.1?finish.dir:Math.sign(dx);
    const walk=min(1,len/(seconds*349*actorSize))*min(1,r/ramp,(1-r)/ramp);
    const step=f*len*PI/(141*actorSize);
    if(landing&&age<.92){
      const k=clamp(age/.92),water=route.jumpOff==='swim',j=water?89:45;
      if(water)splash(islandX(a.crab.x),islandY(env.panorama?992:960),age,1.32);
      return {x:islandX(lerp(a.crab.x,start.x,k)),y:islandY(lerp(a.crab.y,start.y,water?k:k*k)-4*j*k*(1-k)),s:a.crab.s*(water?smooth(k/.17):1),dir,walk:0,inAir:true}
    }
    return {x:islandX(x),y:islandY(y),s:lerp(start.s,finish.s,f),walk,dir,step}
  }
  const p=position('girl'),k=position('crab');
  const lead=(p.x-k.x)*p.dir;
  girl({dir:p.dir,step:p.step,walk:p.walk,energy:.31*p.walk,lookY:.14+.39*(lead<0),
        tilt:.056*sin(u*2.7),lean:.08*p.walk,lead:'hang',near:'hip',
        mood:q>.78?'happy':'neutral'},p.x,p.y,p.s);
  if(k.s>.001)crab({direction:k.dir,walk:k.walk,shadow:!k.inAir,wave:sin(PI*q)**4,mood:'happy'},k.x,k.y,k.s)
}
