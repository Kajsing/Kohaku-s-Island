// Extended repertoire. Numbers here are one-based as in the gallery.
// The sand and the horizon are fixed. For close-ups slide the two ends of
// the walkable strip inward, leaving room for Kohaku's ears and tails.
const specials = new Map();
const farewells = new Map();
let walkSunflower=null,walkStar=null,walkLeaf=null,walkPail=null;
function extra(number,name,seconds,draw,still=seconds/2,tone=1,cues=[]){
  if(number<16||number>100||specials.has(number))throw Error('Invalid scene number '+number);
  specials.set(number,{number,name,seconds,draw,still,tone,cues});
}
const nearCamera=()=>smooth((actorSize-.45)/.55);
const roamX=x=>islandX(lerp(x,960+(x-960)*.49,nearCamera()));
const roamY=y=>islandY(lerp(y,805+(y-805)*.53,nearCamera()));

// Preserve each original pantomime's hand-to-prop choreography while
// staging it in a different part of the sand. Some episodes use fixed
// scenery and therefore keep the original origin.
const oldMarks=[[739,789],[934,831],null,[867,756],[1014,818],[784,812],
  [759,800],null,[925,778],[812,805],[1078,785],null,[1126,844],[747,772],[925,811]];
const quietMarks=[[680,788],[1004,772],[789,792],[998,776],null,[695,822],[1154,785],[775,800],[947,779],[818,789]];
function farewell(story,age,seconds=2.78){
  const draw=farewells.get(story),span=min(3.35,.93*seconds);
  if(draw&&age<span)draw(age,age/span)
}
function placeCast(index){
  // Always draw the departing scenery on its own patch of sand, even when
  // the new actors start at the same mark and no walking time was added.
  if(!env.trip&&env.carry&&t<2.78&&farewells.has(env.carry)){
    baseX=pivotX;baseY=pivotY;
    save();actorTransform(actorSize);farewell(env.carry,t);end()
  }
  const spot=env.trip?null:(index<acts.length?oldMarks[index]:quietMarks[index-acts.length]);
  const amount=spot?1-smooth((actorSize-.38)/.62):0;
  baseX=spot?lerp(pivotX,spot[0],amount):pivotX;
  baseY=spot?lerp(pivotY,spot[1],amount):pivotY
}

// Choose once at the cut. The same pair of editions always gets the same
// route, regardless of refresh rate, weather or the order frames are drawn.
function chooseWalk(a,b,from,to,edition,landing){
  const dx=b.girl.x-a.girl.x,dK=b.crab.x-a.crab.x;
  const side=Math.sign(dx),span=min(abs(dx),abs(dK));
  const lead=(a.crab.x-a.girl.x)*side,finish=(b.crab.x-b.girl.x)*side;
  const together=dx*dK>0;
  const chase=abs(lead>0?dx:dK);
  const race=together&&span>245&&abs(lead)<min(span*.6,chase*.409)&&abs(finish)<span*.58;
  const tracks=together&&span>155&&lead>0&&lead<span*.68&&finish>0&&
    abs(a.crab.y-a.girl.y)<37&&abs(b.crab.y-b.girl.y)<37;
  const gap=lead+.78*abs(dK)-.406*abs(dx);
  const wait=together&&span>166&&gap>44&&gap<420;
  const n=from+1;
  if(landing)return 'salute';
  // Carry the mood out of a scene. Let the quiet endings breathe.
  if([5,11,22,26,35,39,75,95,100].includes(n))return 'stroll';
  if(n===16)return tracks&&span>280?'tracks':'stroll';
  if([4,27,38].includes(n))return 'dance';
  if([1,10].includes(n)&&tracks)return 'tracks';
  if([10,15,23].includes(n))return 'breeze';
  if([6,9,28,37].includes(n)&&race)return 'race';
  if(n===30&&(wait||race))return wait?'wait':'race';
  if(n===24&&abs(finish)>460)return 'salute';
  if(from>=acts.length){
    const rest=from-acts.length;
    if(abs(dx)>365){
      if(tracks)return 'tracks';
      if(race)return 'race';
      if(wait)return 'wait';
      return rest===3?'dance':'breeze'
    }
    if([0,2,5].includes(rest))return 'stroll'
  }
  const choices=['stroll','breeze','dance','salute'];
  if(race)choices.push('race');
  if(tracks)choices.push('tracks');
  if(wait)choices.push('wait');
  return choices[(from*17+to*6+(edition||0)*11)%choices.length]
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
  const meet=!!a.sumi!==!!b.sumi,travel=a.sumi&&b.sumi?length('sumi'):0;
  if(longest<53&&!meet&&travel<50)return null;
  const style=chooseWalk(a,b,from,to,oldVersion,jumpOff);
  return {a,b,age:0,jumpOff,style,origin:from,story:from<acts.length?from+1:0,
    seconds:min(8.3,max(meet?2.45:0,1.33+(jumpOff?.8:0)+max(longest,travel*.85)/181))}
};

// A travelling step has an acceleration, a level section and a soft stop.
// Concatenating steps makes real pauses with both feet planted in the sand.
function sandStep(q,a,b,r=.18){
  const z=clamp((q-a)/(b-a));
  return (z<r?z*z/(2*r):z>1-r?1-r-(1-z)**2/(2*r):z-r/2)/(1-r)
}
function walkTempo(style,q,kani,ahead,split){
  switch(style){
    case 'race': // The one behind sprints past, slows to look, then chases again.
      return kani===ahead?sandStep(q,.202,.914):split*sandStep(q,.025,.37)+(1-split)*sandStep(q,.552,.968);
    case 'wait':
      return kani?.78*sandStep(q,.015,.46)+.22*sandStep(q,.683,.971):sandStep(q,.17,.95);
    case 'tracks':return kani?sandStep(q,.018,.85):sandStep(q,.145,.983,.23);
    case 'dance':{
      const z=q-(kani?.043:0);
      return .32*sandStep(z,.01,.309,.25)+.27*sandStep(z,.34,.573,.23)+.41*sandStep(z,.61,.945,.2)
    }
    case 'breeze':{
      const z=q-(kani?.042:0);
      return .33*sandStep(z,0,.358,.25)+.67*sandStep(z,.435,.952,.21)
    }
    case 'salute':return kani?sandStep(q,.122,.967):.39*sandStep(q,.01,.39)+.61*sandStep(q,.549,.975);
    default:return kani?sandStep(q,.048,.984,.21):sandStep(q,.005,.96,.216)
  }
}

function walkCast(route){
  const {a,b,style,age,seconds,jumpOff}=route;
  const hold=jumpOff?1.02:0,run=seconds-hold;
  const q=clamp((age-hold)/run),dx=b.girl.x-a.girl.x;
  const ahead=(a.crab.x-a.girl.x)*dx>0;
  // Measure the head start in sand, not seconds. The chaser first goes
  // one third of the way along the leader's path, whatever their sizes.
  const otherX=abs(b.crab.x-a.crab.x);
  const firstSprint=abs(a.crab.x-a.girl.x)+.334*(ahead?otherX:abs(dx));
  const split=min(.66,max(.39,firstSprint/max(1,ahead?abs(dx):otherX)));
  const water=jumpOff==='swim',hand=jumpOff==='drop'&&(route.story===17||route.story==null);
  const ground=!jumpOff?a.crab:{...a.crab,
    x:hand?a.girl.x+a.girl.dir*a.girl.s*actorSize*177:a.crab.x,
    y:water?835:a.girl.y+6*actorSize};
  function position(kani){
    const start=kani?ground:a.girl,finish=kani?b.crab:b.girl;
    const vx=finish.x-start.x,vy=finish.y-start.y,len=hypot(vx,vy);
    // On the long, uneven walk after the hat, he accompanies her part of
    // the way, waits for a wave, then turns back. Keep the same option on
    // shuffled walks. Both legs must fit a comfortable scuttling speed.
    const escort=kani&&style==='salute'&&abs(dx)>480&&abs(vx)<.57*abs(dx)&&abs(start.x-a.girl.x)<.4*abs(dx);
    const stay=!kani&&route.story>=76&&route.story<=85;
    const bed=!kani&&(env.destination>=76&&env.destination<=85||[87,89].includes(env.destination));
    const tempo=r=>stay||bed?sandStep(r,stay?.26:0,bed?.74:1,.16):escort?.5*(sandStep(r,.038,.452)+sandStep(r,.62,.97)):walkTempo(style,r,kani,ahead,split);
    const f=tempo(q),df=(tempo(q+.001)-tempo(q-.001))/.002;
    const amp=min(1,len/208);
    // Let Kani pass downstage, clear of the trailing tails and sandals.
    const curve=style==='race'||style==='dance'?(kani?20:-34):kani?10:-19;
    const mark=(r,x=lerp(start.x,finish.x,r))=>{
      const y=lerp(start.y,finish.y,r)+amp*(style==='tracks'?-16*sin(TAU*r):curve*sin(r*PI));
      // The southeast corner is the first to flood. Bend the middle of
      // long routes around the inlet without moving either landing mark.
      const inside=smooth((x-951)/338);
      const dry=y-amp*4*r*(1-r)*min(38,max(0,y-842+51*inside));
      return [islandX(x),islandY(dry),lerp(start.s,finish.s,r)]
    };
    let px=lerp(start.x,finish.x,f),speed=df*len/run;
    let dir=abs(vx)<8?finish.dir:Math.sign(vx);
    if(escort){
      const desired=lerp(a.girl.x,b.girl.x,.39)-Math.sign(dx)*min(93,205*actorSize);
      const first=300*run*.414*.82,last=300*run*.35*.82;
      const join=max(start.x-first,finish.x-last,min(desired,start.x+first,finish.x+last));
      const leg=r=>lerp(lerp(start.x,join,sandStep(r,.038,.452)),finish.x,sandStep(r,.62,.97));
      px=leg(q);
      speed=hypot((leg(q+.001)-leg(q-.001))/.002,df*vy)/run;
      dir=Math.sign(q<.57?join-start.x:finish.x-join)||dir
    }
    const [x,y,s]=mark(f,px);
    const walk=q===0||q===1?0:clamp(speed/((kani?246:314)*actorSize));
    const stride=max(len/(3.4*run),141*actorSize*max(.38,min(1,len/(run*245*actorSize))));
    const turn=min(.52,run*.29),out=smooth((age-hold)/turn),back=smooth((age-seconds+turn)/turn);
    const face=lerp(lerp(start.dir,dir,out),finish.dir,back);
    const pivot=clamp(1-abs(face)),headstart=.26*sin(PI*(q<.5?out:back));
    return {x,y,s,dir:Math.sign(face)||dir,turn:pivot,walk,stride:stride/max(.02,s*actorSize),
      swivel:headstart*(start.dir===dir&&q<.5||finish.dir===dir&&q>=.5?0:1),
      step:f*len*PI/stride,f,mark,len}
  }
  const p=position(false),k=position(true);
  if(style==='tracks'&&b.crab.x!==ground.x){
    const r=(p.x-islandX(ground.x))*actorSize/(b.crab.x-ground.x);
    // Put her sandals in his impressions, then peel off to her own mark.
    p.y=lerp(p.y,k.mark(clamp(r))[1],smooth(p.f/.18)*smooth((r+.11)/.18)*smooth((1-p.f)/.25))
  }
  if(age<hold){
    const h=smooth(age/(hand?.692:hold));
    k.x=islandX(lerp(a.crab.x,ground.x,h));k.y=islandY(lerp(a.crab.y,ground.y,h));
    if(water)k.walk=sin(h*PI)
  }
  return {p,k,q,hold,hand,water}
}

// Pairs of little crescent-shaped dents, with a bright lip on the seaward
// side. Each is fixed to the exact path of the crab, even on a seek backwards.
function kaniTracks(k,q){
  const n=min(24,floor(k.len/(99*actorSize))),wet=env.world?.rain||0;
  for(let j=1;j<n;j++){
    const r=j/n,show=smooth((k.f-r)*n)*smooth((1-q)/(.08+.45*(1-r)));
    if(show<.01)continue;
    const [x,y,s]=k.mark(r);
    save(x,y,.085*cos(TAU*r),s);c.globalAlpha*=(.59+.21*wet)*show;
    for(let side of [-1,1]){
      save(side*6,side*12,side*.19);
      path('M-23 0Q-16 -9 -7 -4L-13 3Q-19 6 -23 0ZM-4 -1Q2 -9 10 -3L4 3Q-3 6 -4 -1Z','#874836');
      line('M-19 5Q-11 9 2 6','#fff4ba',3.4);e(18,0,5,3.8,'#844437');end()
    }
    end()
  }
}

function sakuraPetal(featured=false){
  if(featured)line('M-29 1Q-8 -25 19 -14L13 -4L28 -5Q15 17 -29 1Z','#fff2c7',10);
  path('M-29 1Q-8 -25 19 -14L13 -4L28 -5Q15 17 -29 1Z',featured?'#ff88b1':'#ffa4c1',featured?'#85144a':'#ad4868',featured?5.4:2.4);
  line('M-25 1Q-9 0 7 -8','#fff5dc',3)
}

function passingBreeze(p,q,autumn){
  // A loose trio from the cherry tree. In rain the existing shower carries
  // the motion instead. The sleeve, ears and tails still feel the gust.
  const dry=1-(env.world?.rain||0),drift=env.world?.breeze??.4;
  for(let i=0;i<3;i++){
    const d=clamp((q-.11-.067*i)/.52);
    if(!d||d===1)continue;
    const h=sin(d*PI),x=p.x+(d-.5)*(735+128*drift);
    const y=p.y-136-87*i-83*sin(d*TAU+i);
    save(x,y,5*d+i,h*(.78+.1*i));c.globalAlpha*=dry;
    if(autumn){
      // The last three leaves from the pile that blinked.
      path('M0 24L-39 9L-22 4L-40 -18L-12 -11L0 -47L13 -12L36 -19L24 2L38 8Z',
        ['#ffb32a','#f9752f','#ee5536'][i],'#9c392b',3);
      line('M0 39V-28M-14 -4L0 6L17 -6','#873122',3)
    }else sakuraPetal();
    end()
  }
}

let diveWalk,diveMask,dryingBucket,windfall,rollAway,growingShoot;
function travelBetweenScenes(route){
  const {style,age,story}=route;
  const {p,k,q,hold,hand,water}=walkCast(route);
  if(route.origin===112)growingShoot(route,q);
  if(story===17)rollAway(q);
  if(story===15){knotCarp(k,q)}
  if(story===47&&env.destination===47)dryingBucket(q);
  if(story!==23)farewell(story,age,route.seconds);
  if(env.nextFoliage)windfall(q);
  if(env.nextFoliage&&style!=='breeze')passingBreeze(p,(q-.22)/.86,true);
  const during=(a,b,d=.09)=>smooth((q-a)/d)*smooth((b-q)/d);
  const other=2*smooth(.5+(k.x-p.x)/260)-1,look=other*p.dir;
  const o={dir:p.dir,step:p.step,walk:p.walk,energy:.25*p.walk,
    lookY:.18+.45*during(.29,.83,.21)*max(0,look),lean:.046*p.walk,
    tilt:.052*sin(u*2.7),lead:'hang',near:'hip',mood:q>.74?'happy':'neutral',
    tailTurn:1-.42*p.turn,headTurn:1-.16*p.turn,bend:18*p.turn,watchStep:.42*p.turn,sway:-12*p.turn};
  const h={direction:k.dir,walk:k.walk,mood:'normal',rim:.44*(env.night||0)+.18*(env.sunset||0)};
  if(story===15){h.lift=1-smooth((q-.71)/.21);h.balance={x:36,y:-77,f:1-smooth((q-.68)/.1)}}
  if(style==='tracks'){
    kaniTracks(k,q);
    const watch=during(.085,.91,.16);
    o.mood=q<.72?'curious':'happy';o.tilt+=.29*watch;o.lean+=.095*watch;o.lookY=.96;
    o.lead=mixArm('hang',[.68,.74,.7,'point'],watch);o.lockLead=.83*watch;
    h.mood=q<.7?'sly':'happy';h.wave=during(.78,.97);
    if(q>.8&&q<.96)h.direction=-Math.sign(other)||k.dir
  }else if(style==='race'){
    const run=during(.09,.93,.12)*p.walk;
    o.bend+=28*during(.017,.168,.075)+19*during(.88,.996,.055);
    o.lean+=.187*run;o.rustle=.75*run;o.energy+=.48*run;
    o.mood=q<.22?'smug':q<.6?'happy':q<.83?'laugh':'happy';
    o.lookX=.84*look;o.lookY=.65;o.listen=during(.31,.56);
    h.mood=q<.46?'sly':q<.67?'surprised':'happy';h.lift=during(.74,.97);
    h.glance=-1.7*other*during(.34,.62)
  }else if(style==='wait'||style==='salute'){
    const wait=style==='wait',call=wait?during(.326,.611):during(.23,.559,.122);
    const reply=wait?during(.409,.669):during(.307,.619,.099);
    // Choose the answering arm once. The pair may pass each other while
    // the sleeve is still in motion.
    const side=Math.sign(route.b.girl.x-route.a.girl.x)||route.a.girl.dir;
    const back=!wait&&(route.b.crab.x-route.b.girl.x)*side<0;
    h.wave=call;h.mood=call>.04?'happy':'normal';
    if(call>.06)h.direction=back?side:-side;
    o.listen=call;o.lookY=.75*call;o.lookX=look*.81;
    o.tilt+=.14*reply;o.mood=reply>.2?'happy':call>.15?'curious':o.mood;
    // The rear hand answers a call behind her, without turning her feet.
    if(back){
      o.near=mixArm('hip',[-1.95,-2.95,-2.91+.28*sin(age*12),'open'],reply);
      o.rustle=-.91*reply;o.lean-=.082*reply;
      o.headTurn*=(reply>.5?-1:1)*(.68+.32*abs(2*reply-1));
      if(reply>.5)o.lookX=.72;
      o.handFront=reply>.01
    }else{
      o.lead=mixArm('hang',[1.58,2.52,2.47+.4*sin(age*12),'open'],reply);o.lockLead=reply
    }
  }else if(style==='breeze'){
    passingBreeze(p,q,story===23||env.nextFoliage);
    const brace=during(.171,.619,.168),gust=during(.203,.746,.19);
    o.wind=min(1,(env.wind??.28)+.67*gust);o.gust=gust;o.lean+=.17*brace;o.tilt+=.13*brace;
    o.rustle=.83*gust;o.bend+=24*brace;o.mood=brace>.75?'sleep':q>.5?'happy':'neutral';
    o.lead=mixArm('hang','shade',brace);o.lockLead=brace;
    h.mood=brace>.48?'surprised':'happy';h.lift=.94*during(.3,.57)
  }else if(style==='dance'){
    const one=during(.083,.454,.131),two=during(.45,.756,.1);
    const dance=during(.068,.92,.17);
    o.lean+=.17*(one-two);o.tilt+=.13*(one-two);o.sway=18*(two-one);
    o.bend+=26*(during(.246,.383,.062)+during(.517,.675,.073));
    o.lead=mixArm(mixArm('hang','throw',one),'wave',two);
    o.lockLead=dance;o.near=mixArm('hip','out',dance);
    o.mood=two>.18?'laugh':'happy';o.rustle=.68*(one-two);
    h.dance=dance;h.lift=during(.541,.783);h.mood='happy'
  }else{
    o.lookY-=.66*during(.19,.62,.19)*(env.world?.event?1:.33);
    h.glance=-1.46*other*during(.36,.86,.21);
    h.mood=q>.55?'happy':'normal'
  }
  // At match point he is still in her palm. She kneels and sets him down.
  if(hand&&age<1.18){
    const kneel=smooth(age/.65)*smooth((1.18-age)/.49),arm=smooth(age/.64);
    Object.assign(o,{lean:.71*kneel,rest:.81*kneel,bend:29*kneel,tilt:.09*kneel,
      lead:mixArm(mixArm('lift',[.99,.85,1.56,'palm'],arm),'hang',smooth((age-.72)/.46)),
      lockLead:1,lookY:.91,mood:'happy'})
  }
  passingCompany(route,q,o,h,p,k);
  // Separate foot and eye height through a crossing. During the approach,
  // ease onto adjacent paths and curve back to the original landing marks.
  if(age>hold&&(!hand||age>1.18)){
    const width=75*p.s+41*k.s;
    const meet=smooth((width+253-abs(p.x-k.x))/221)*smooth(q/.126)*smooth((1-q)/.117);
    const gap=max(0,98*k.s+max(18,6/actorSize)-(k.y-p.y))*meet;
    const high=(route.a.sumi&&route.b.sumi) ? .93 : .54;
    p.y-=gap*high;k.y+=gap*(1-high)
  }
  if(story===11){
    const yawn=during(.19,.74,.19);
    o.lean-=.14*yawn;o.tilt-=.12*yawn;o.lead=mixArm(o.lead,'up',yawn);o.lockLead=yawn;
    o.near=mixArm(o.near,'yawn',yawn);if(yawn>.42)o.mood='sleep';
  }
  // Face the viewer on the planted foot. Ears, eyes, shoulders and tail
  // have separate timings. Never reduce the body to a vertical line.
  const pivot=smooth(p.turn),reaching=clamp(pivot+1.24*p.swivel);
  o.lockFeet=smooth(p.walk)*.94;
  o.stride=min(181,max(78,p.stride));o.pivot=pivot;o.front=reaching;
  o.lookX=lerp(o.lookX??.4,0,reaching);o.earLead=p.swivel*3.47;
  o.headTurn=lerp(o.headTurn,1,reaching);o.tailTurn=lerp(o.tailTurn,1,pivot);
  o.listen=(o.listen||0)+.39*reaching;
  o.wag=[0,1,2].map(i=>.16*p.walk*sin(p.step*1.52-i*.79)-.11*pivot*i);
  if(style==='stroll'&&q>.31&&q<.56&&p.walk>.28&&story%4===0)o.mood='hush';
  // Never wake the sleeper just to set up the next scene.
  const leave=story>=76&&story<=85||route.origin===119&&env.destination===85,enter=env.destination===119&&story>=76&&story<=85||env.destination>=76&&env.destination<=85||[87,89].includes(env.destination);
  let pts;
  if(leave&&enter){
    pts=napKohaku(islandX(620),islandY(780),{roll:.053*sin(PI*q),mood:'sleep'})
  }else if((leave&&q<.28)||(enter&&q>.72)){
    const rise=leave?smooth(q/.28):smooth((1-q)/.28);
    pts=napKohaku(p.x,p.y,{...o,s:p.s,rise,mood:rise<.4?'sleep':rise<.83?'hush':'happy'})
  }else pts=girl(o,p.x,p.y,p.s);
  if(story===96)picnicCream('girl',pts.head,p.s,q);
  if(env.diveMask)diveMask(pts,env.diveMask);
  // Keep the leaves in front of her sandals until the breeze lifts them.
  if(story===23)farewell(story,age,route.seconds);
  if(story===72&&age<2.2)for(let i=0;i<5;i++){
    const f=smooth((age-.32*i)/.17)*(1-smooth((age-.32*i-.38)/.52));
    if(f>0){
      const x=lerp(islandX(route.a.girl.x),islandX(route.b.girl.x),smooth(.32*i/route.seconds));
      const y=lerp(islandY(route.a.girl.y),islandY(route.b.girl.y),smooth(.32*i/route.seconds));
      e(x,y+6*(i%2),28*f,7*f,'#3476849c','#82c7df',2*f)
    }
  }
  if(hand&&age<hold){
    const follow=smooth(age/.13)*smooth((.705-age)/.112);
    k.x=lerp(k.x,pts.lead[0]+7,follow);k.y=lerp(k.y,pts.lead[1]-3,follow);
    h.shadow=age>.64
  }else if(water&&age<hold){
    splash(k.x,islandY(env.panorama?992:960),age,.91);h.shadow=false
  }
  const bloom=walkSunflower&&story===26?1-smooth((q-.69)/.29):0;
  const crown=env.crowned?(env.crownSize??1):0,heldBloom=bloom*(1-smooth(crown*1.35));
  if(heldBloom)h.lift=heldBloom;
  if(crown>0&&env.crownRise&&!(hand&&age<hold)){
    const settle=smooth(age/.28)*(1-smooth((age-.5)/.43));
    h.lift=max(h.lift||0,settle);h.crownTilt=-.19*(1-crown);
    h.crownLift=21*sin(PI*crown);h.mood=age<.52?'curious':age<1?'happy':h.mood
  }
  if(story===44&&env.world?.glow>=0){
    const afterglow=1-smooth(age/1.82);
    glow(k.x,k.y-28,92,'#38d8ff',.33*afterglow);h.rim+=.29*afterglow
  }
  // Kani carries a small echo of the last game into the walk. These
  // beats follow the claw rather than the camera or Kohaku's stride.
  const trail=story>=61&&story<=74&& !route.jumpOff&&k.s>.2?
    smooth((q-.09)/.24)*smooth((.93-q)/.21):0;
  if(trail>.01){
    if(story===62){
      // A last hop to shake the grit out of a shoe.
      const hop=sin(PI*smooth((q-.3)/.44));
      shade(k.x,k.y,69,.19*hop);k.y-=82*hop;h.shadow=hop<.06;h.lift=hop;
      for(let j=0;j<7;j++){
        const d=clamp((q-.36-.029*j)*2.6);
        dot(k.x-88+174*seed(j),k.y+84*d,9*sin(PI*d),'#ffedb9')
      }
    }
    if(story===63){
      // Rehearse a little signature in mid-air.
      const x=k.x+88*k.s,y=k.y-87*k.s;
      h.lift=trail;h.direction=1;
      save(x,y,.18,trail);
      for(let j=0;j<26;j++){
        const d=clamp((q-.15)*1.6-.013*j),a=d*PI*2;
        dot(52+38*sin(a),-27+24*sin(2*a)-28*d,5-j*.13,j<11?'#c75484':'#ffce87')
      }
      end()
    }
    if(story===66){
      // Discover and chase the small ripples on his toes.
      for(let j=0;j<3;j++){
        const f=fract(age*.79+j/3);
        e(k.x,k.y,94*f,18*f,null,'#ebffff',6*trail*(1-f))
      }
      h.glance=trail*1.41*sin(5*age)
    }
    if(story===70){
      // Puff up like the little fish.
      const air=trail*(.72+.28*sin(6*age));
      k.s*=1+.31*air;h.mood=air>.49?'surprised':'happy';h.lift=air;
      for(let i=0;i<4;i++){const f=fract(age*.66+i*.25);
        dot(k.x+sin(11*f)*85,k.y-83-138*f,16*trail*sin(PI*f),'#a2edfe83',cream,3*trail)}
    }
    if(story===74){
      // Wring out his sea-soaked claws.
      h.wave=trail;h.mood='sly';h.glance=sin(age*8);
      for(let j=0;j<10;j++){
        const f=fract(.97*age+j*.1),d=j%2?1:-1;
        save(k.x+d*(84+97*f),k.y-84+84*f*f-57*sin(PI*f),-.39*d,trail*sin(PI*f));
        path('M0 -21 Q-23 13 0 15 Q23 13 0 -21','#51d3fb',cream,3);end()
      }
    }
  }
  // Jump the moving shell at the actual crossing, allowing for the tide.
  if(story===36&&env.world?.shell>=0){
    const visitor=globalThis.Strandspor.positions(env.world,env.destination,route,actorSize,age).find(p=>p.kind==='shell');
    if(visitor){
      const cross=clamp(1-abs(k.x-islandX(visitor.x))/364);
      const hop=sin(PI*.5*cross)*smooth(q/.17)*smooth((1-q)/.21);
      if(hop>0){
        shade(k.x,k.y,67,.16*hop);k.y-=209*hop;h.lift=hop;h.shadow=hop<.02;h.mood='surprised'
      }
    }
  }
  const found=story===52&&k.s>.15&&!env.crowned;
  if(found)h.lift=smooth(q/.17)*smooth((.65-q)/.21);
  if(env.crownFlight){
    h.park=true;
    const grab=smooth((crown-.43)/.4);
    h.lift=max(h.lift||0,grab);h.glance=1.38*Math.sign(islandX(1307)-k.x)*(1-grab);
    h.grip={amount:grab,x:41,y:-84};h.mood=grab>.65?'happy':'curious'
  }
  if(walkLeaf&&story===53){
    const grip=1-smooth((q-.54)/.38),release=1-grip;
    h.lift=grip;
    walkLeaf([k.x+53+164*release,k.y-101-168*release],-.48+.12*sin(5*age)+1.2*release,.79*grip)
  }
  if(story===93&&q<.44){h.lift=1-smooth((q-.23)/.21);h.grip={amount:h.lift,x:51,y:-77}}
  if(k.s>.001)crab(h,k.x,k.y,k.s);
  if(story===96)picnicCream('crab',[k.x,k.y-76*k.s],k.s,q);
  if(story===93||story===95)invitationCarry(story,q,k,h,age);
  if(env.crownFlight){
    const flight=sin(PI*crown),x=lerp(islandX(1307),k.x,crown);
    const y=lerp(islandY(676),k.y-(76+2*sin(3.8*u))*k.s,crown)-flight*95/actorSize;
    globalThis.wearKaniCrown(x,y,lerp(.25/actorSize,.78*k.s,crown),.16*(1-crown)+.4*flight);
    if(flight>.16)star(x-43,y-61,17*flight,cream,t*2)
  }
  if(found&&q<.83){
    const rise=smooth(q/.23),size=1.16*(1-smooth((q-.54)/.29));
    const fly=env.world?.home?smooth((q-.54)/.29):0,handX=lerp(islandX(route.a.crab.x)+98,k.x,rise);
    const handY=lerp(islandY(route.a.crab.y)-13,k.y-76*k.s,rise)-88*sin(PI*rise);
    globalThis.wearKaniCrown(lerp(handX,islandX(1307),fly),lerp(handY,islandY(676),fly)-103*sin(PI*fly)/actorSize,fly?lerp(1.16,.25/actorSize,fly):size,-.31*sin(PI*rise)+.16*fly)
  }
  if(story===30&&q<.93){
    const flight=smooth((q-.47)/.46),size=(1.23+.46*sin(2.89*u+17)**2)*(1-flight);
    const x=k.x-18+58*sin(5*age)+115*flight,y=k.y-158-11*sin(5*(age+21))-278*flight;
    glow(x,y,58*size,'#ecff52',.8);dot(x,y,10*size,'#ffff94');dot(x,y,4.2*size,cream)
  }
  if(story===18&&walkPail&&env.world?.home&&q<.79){
    const flight=smooth((q-.49)/.29),size=1-smooth((q-.63)/.15);
    walkPail(k.x-113*flight,k.y-117+9*sin(7*age)-101*sin(PI*flight)+123*flight,size,PI+.084*sin(7*age)+PI*flight,flight)
  }
  if(story===34&&q<.99){
    const cake=1-smooth((q-.68)/.31);
    save(k.x,k.y-125-11*sin(6.7*age),.11*sin(4*age),cake);
    e(0,8,94,18,'#b5471f',ink,8);
    e(0,-5,94,18,'#ffb53b','#391639',15);
    e(0,-6,89,14,null,'#fff5a2',7);e(0,-10,66,9,'#df792d');end()
  }
  if(story===50&&walkStar){
    const keep=(1-smooth((q-.54)/.35))*(1-smooth(crown*1.6));
    if(keep>.001){
      const x=k.x+28,y=k.y-131-44*(1-keep);
      glow(x,y,90,'#ffd53d',.73*keep);glow(x,y,40,'#fffa8a',.51*keep);
      walkStar(x,y,-.56+.13*sin(4*(25+age)),.61*keep,true);
      walkStar(pts.head[0]+68,pts.head[1]-56-38*(1-keep),.13*sin(4*(25+age)),.73*keep,true);
      star(x+16,y-14,keep*(8+5*sin(age*7)**2),'#fffae7')
    }
  }
  if(bloom){
    walkSunflower(pts.head[0]-53*o.dir*(1-p.turn),pts.head[1]-57-30*p.turn,.22+.09*sin(age*5),.33*bloom,0,0);
    if(heldBloom)walkSunflower(k.x,k.y-164-49*crown,-.25+.14*sin((21+age)*6),.31*heldBloom,0,0)
  }
}
