// Five visits the island can remember. A second telling uses the saved
// date, so reopening a browser and skipping frames never rerolls the cast.
{
const azure='#92fff8',deep='#47304d',orchid='#c969d3',blue='#25799c';
const lift=(a,b)=>{const x=phase(a,b);return 4*x*(1-x)};
function shimmer(x,y,f,r=46){
  if(f<=.001)return;
  glow(x,y,r,azure,.78*f);star(x,y,.23*r*f,cream,t*1.6)
}
function waveMark(x,y,turn,side){
  const px=x+side*(83+13*sin(5*t))*turn,py=y-67-174*turn;
  return [px,py]
}
moment('Doing the Wave',20,()=>{
  const back=env.world?.waveDays>=2;
  const x=islandX(1050+233*nearCamera()),y=roamY(817),kx=roamX(866),ky=roamY(808);
  const sx=islandX(616-156*nearCamera()+(back?139*(1-nearCamera()):0)),sy=roamY(807);
  const wait=gate(1.42,7.36,1.58),call=lift(1.04,2.85)+lift(3.63,5.17);
  const show=back?ease(7.46,9.23):1,beach=back?ease(8.67,11.3):1;
  const wu=back?6.24:2.01,sequence=i=>lift(wu+i*.24,wu+1.5+i*.24)+lift(15.09-i*.24,16.5-i*.24);
  const arms=Array.from({length:8},(_,i)=>sequence(i));
  const l=sequence(8.8)+(back?call:0)+lift(12.1,13.43);
  const paws=lift(wu+2.35,wu+3.79)+lift(10.98,12.32);
  const fan=[0,1,2].map(i=>lift(wu+2.67+.27*i,wu+3.99+.27*i)+(back?0:lift(9.03+i*.36,10.43+i*.36)));
  const r=gate(.42,19.5,1.25);
  const shore=islandY(903),spot=lerp(shore,sy,beach),undulate=14*sin(t*4);
  if(back&&beach<1){
    const v=gate(5.41,10.4,.74);
    e(sx,shore,222*v,15*v,'#138bba77',azure,5);
    for(let i=0;i<8;i++){
      const a=i/7,high=gate(5.87+i*.24,9.05,.68);
      if(!high)continue;
      const bx=sx-173+346*a;
      const d=new Path2D();d.moveTo(bx,shore);
      d.bezierCurveTo(bx+38,shore-28*high,bx-32,shore-75*high,bx+19*cos(t*7+i),shore-high*(119+43*sin(i*2.7)));
      c.lineCap='round';line(d,ink,34*high);line(d,orchid,25*high);line(d,'#f8aad5',9*high)
    }
  }
  save();c.beginPath();c.rect(sx-800,shore-3600,1600,3610);c.clip();
  const py=spot+(1-show)*282+undulate*(1-beach)-147*lift(8.7,11.25)*(+back);
  sumi(sx,py,{lookX:1,mood:arms.some(a=>a>.51)?'laugh':'happy',
    moonRim:.88*r,walk:back?arch(8.71,11.37):0,ripple:arms.slice(1,7),
    reachL:waveMark(sx-30,py,arms[0],-1),reachR:waveMark(sx+30,py,arms[7],1),
    squash:.18*sin(5*t)*r,tilt:-.14*sin(t*2.4)*r},1.22);end();
  if(back)splash(sx,shore,t-8.74,.94);
  if(!show&&env.track)locate('sumi',sx,sy,1,1);
  const panic=back?gate(5.64,8.48,.5):0;
  shade(kx,ky,92);crab({shadow:false,direction:t<wu+1.9||t>13?-1:1,glance:-wait,lift:l,
    mood:panic>.3?'surprised':r?'happy':'normal',wave:gate(17.31,18.86)},kx,ky-82*l-27*panic,1.42);
  // She arrives last when Kani remembers, otherwise they learn it together.
  const join=back?ease(4.66,9.42):1;
  girl({dir:-1,rest:r*(back?ease(9.26,10.43):join),lead:mixArm('hip','up',paws),near:mixArm('hang','out',paws),listen:wait,
    lookY:.63,lookX:.9,walk:back?gate(4.62,9.43,.68):0,step:t*7.7,
    energy:.08*r,lean:.18*paws,tilt:.24*panic,front:.43*r,tailTurn:1+.16*r,
    wag:fan.map(a=>a*.88),mood:panic>.4?'curious':paws>.21||win(16,18.81)?'laugh':'happy'
  },lerp(roamX(1612),x,join),y);
  if(!back)for(let i=0;i<3;i++)shimmer(x+203+98*i,y-143-70*i,arch(4.54+.33*i,5.45+.33*i),49);
});
// The lights remember three different silhouettes, even if a high tide
// has taken the actual dents in the sand. The friends follow them home.
let tidalWash;
moment('Three Prints in the Sand',23,()=>{
 const later=env.world?.imprintDays>=2;
 const dy=later?16:0;
 const x=roamX(688),y=roamY(836-dy),kx=roamX(1014),ky=roamY(832-dy);
 const sx=roamX(1251+nearCamera()*169),sy=roamY(819-dy);
 const ash=gate(later?.63:7.95,later?22.81:18.49,1.3);
 const colour=later?'#edffff':'#ffe19a';
 const hue=later?'#339ded97':'#682b4a9e';
 function dent(px,py,a,id){
   save(px,py,0,a);c.globalAlpha*=ash;
   if(later)glow(0,0,id?179:392,'#23ffff',.67);
   if(id===1){
     for(const i of [-1,1]){e(i*(later?99:75),later?-34:-19,27,19,hue,colour,later?10:5,.3*i);for(let z=0;z<3;z++)e(i*((later?86:67)-6*z),z*14,18,6,hue,colour,later?6:3,.18*i)}
     e(0,0,66,34,hue,colour,6)
   }else if(id===2){
     for(let i=0;i<8;i++)e((later?107:88)*cos(PI*i/4),(later?55:31)*sin(PI*i/4),39,12,hue,colour,later?9:4,later?PI*i/4:.26*sin(2*i));
     e(0,0,81,39,hue,colour,6)
   }else{
     for(let j=0;j<3;j++)path('M0 0Q-166 '+(-168+52*j)+' -342 '+(-91+53*j)+'Q-249 '+(28+43*j)+' 0 0Z',hue,colour,5);
     e(87,3,179,46,hue,colour,5);e(237,-4,69,39,hue,colour,5)
   }
   for(let j=0;j<8;j++)if(later)shimmer((seed(j)*2-1)*(id?94:243),seed(2*j+7)*62-30,(1+cos(4*u+j))*.42,36);
   end()
 }
 if(ash){dent(x,y,1,0);dent(kx,ky,1,1);dent(sx,sy,1,2)}
 const water=later?0:gate(15.71,20.69,2.18);
 if(water>0){
    worldSpace();save();c.globalAlpha*=water;
    // Each new tongue of water curls back along the shape of the beach.
    const edge=x=>{
      const curve=(x-955)/708;
      const lip=(env.panorama?951:905)-(env.panorama?91:48)*curve*curve;
      const cap=20+111*water+7*sin(x*.016+t*2)+4*sin(.057*x+t*4)+1.4*cos(.15*x-5*t);
      return lip+7-cap*smooth((x-258)/354)*smooth((1596-x)/288)
    };
    const p=new Path2D(),sea=new Path2D();let j=0;
    for(let x=256;x<=1596;x+=5){
      const y=edge(x);
      for(const path of [p,sea]){if(j)path.lineTo(x,y);else path.moveTo(x,y)}
      j++
    }
    for(let x=1596;x>=256;x-=5){
      const weight=smooth((x-256)/295)*smooth((1596-x)/282);
      sea.lineTo(x,edge(x)+(1014-edge(x))*weight)
    }
    const foam=c.createLinearGradient(256,0,1596,0);
    for(const [f,v] of [[0,'#e5ffff00'],[.11,'#ddffff57'],[.28,'#f4fff8ef'],[.62,'#feffff'],[.85,'#d7ffff92'],[1,'#e2ffff00']])foam.addColorStop(f,v);
    // Fade the wash independently at both banks. Masking the actor
    // canvas here would erase the three impressions along with the wave.
    const soft=tidalWash??=(typeof OffscreenCanvas==='function'?new OffscreenCanvas(1360,366):
      Object.assign(document.createElement('canvas'),{width:1360,height:366}));
    const surf=soft.getContext('2d');
    surf.setTransform(1,0,0,1,-247,-724);
    surf.clearRect(247,724,1360,366);
    const depth=surf.createLinearGradient(0,766,0,env.panorama?1045:1004);
    for(const [a,b] of [[0,'#83f5f4b8'],[.32,'#339cc5e5'],[.56,'#095189e1'],[.71,'#13507b79'],[1,'#2273a200']])depth.addColorStop(a,b);
    surf.fillStyle=depth;surf.fill(sea);
    const opacity=surf.createLinearGradient(256,0,1596,0);
    for(const [a,b] of [[0,'#fff0'],[.12,'#fff2'],[.27,'#fff'],[.72,'#fff'],[.86,'#fff3'],[1,'#fff0']])opacity.addColorStop(a,b);
    surf.save();surf.globalCompositeOperation='destination-in';surf.fillStyle=opacity;
    surf.fillRect(247,724,1360,366);surf.restore();
    c.drawImage(soft,247,724);line(p,foam,3.8);
    for(let i=0;i<8;i++){
      const n=521+140*i+15*sin(u*1.1+i);
      shimmer(n,edge(n)+3,.51+.43*sin(t*4.4+i*3.1),29)
    }
    save();c.globalAlpha*=.25;line(p,foam,8);end();
    save();c.clip(sea);
    for(let i=0;i<174;i++){
      const x=276+1280*seed(i*9.3),v=fract(t*.27+seed(i+2));
      e(x+26*v,854+v*153+(env.panorama?39:0),6+46*seed(i*6.4),1.2*sin(v*PI),
        i%3?'#1cb2b040':'#69dfd94f',null,0,.033*sin(i+3*t))
    }
    end();
    for(let i=0;i<130;i++){
      const x=388+1081*seed(i+.2),v=fract(t*.77+seed(i+4));
      const f=sin(v*PI),h=edge(x)+v*v*(14+seed(i)*43);
      e(x,h,1+7*f,.6+1.6*f,i%3?'#edffffbc':'#99fafe89')
    }
    end();end()
 }
 const retreat=.24*ease(9.73,11.16)+.42*ease(11.18,12.46)+.34*ease(12.56,13.87);
 const fox=later?ease(8.07,12.97):1-retreat,drop=later?ease(12.01,13.86)-.24*ease(20.21,21.02)-.76*ease(21.57,22.94):gate(.65,10.88,1.49);
 const foxX=lerp(roamX(361),x,fox);
 const nap=napKohaku(foxX,y-(1-fox)*281,{rise:1-drop,roll:later?.38*gate(20.26,22.05,.64):0,walk:later?gate(8.1,12.72,.87):gate(10.45,13.79,.57),step:later?fox*24:(foxX-x)*PI/105,
    lockFeet:later?0:gate(10.48,13.82,.47),stride:105,lean:later?0:-.19*gate(10.29,13.84,.5),
    mood:drop>.48?'sleep':later&&t<7?'curious':'happy',listen:arch(4.12,6.12)});
 const open=later?ease(3.2,6.36):1-ease(10.7,14.01);
 const drift=later?ease(6.7,11.09):1-ease(10.79,14.41);
 const cx=lerp(roamX(805),kx,open),cy=ky-253*(1-open);
 const ox=lerp(roamX(1537),sx,drift),oy=sy-202*(1-drift);
 const fold=later?gate(7.03,22.03,1.73):gate(2.16,9.76,1.44);
 const wake=later?gate(11.9,22.41,1.57):gate(3.63,10.12,1.5);
 const smile=later?0:gate(17.06,22.64,.8);
 crab({direction:!later&&t<17.45?-1:1,glance:smile*1.25,mood:smile>.46?'happy':fold>.6?'sleep':open<.4?'surprised':'happy',wave:gate(5.65,7.3)*Number(later)+gate(17.44,20.06)*Number(!later),walk:4*open*(1-open)},cx,cy+21*fold,1.38);
 sumi(ox,oy+12*wake,{tilt:-.23*wake-.32*smile,walk:4*drift*(1-drift),lookX:-1,wave:gate(18.9,21.87,.6)*smile,mood:smile>.66?'laugh':wake>.52?'sleep':'happy',squash:.85*wake},1.13);
 if(!later&&t>13.3){
    for(let i=0;i<17;i++){const f=fract((t-14)*.4+i/17);shimmer(x+(sx-x)*seed(i+4),y-149*f,gate(15.1,19.72,.93)*sin(f*PI),37)}
 }
});


// Thirty independent habits. Each has a separate onset and recovery.
// Pick at entry from the island clock, never at render frequency.
function blossom(x,y,r,tilt=0){
 if(r<.01)return;
 save(x,y,tilt,r);
 for(let i=0;i<5;i++){c.rotate(TAU/5);e(0,-16,11,16,'#ffb8cd',ink,2)}
 dot(0,0,9,gold);end()
}
function thread(x,y,b,z,col){
 const q=new Path2D();q.moveTo(x,y);q.quadraticCurveTo(x,y+47,b,z);line(q,col,6)
}
function mindFox(id,x,y,beat,scene){
 const f=gate(.59,8.48,1.08),v=sin(t*5.7),high=gate(3.43,6.27,.83);
 const o={mood:'happy',tilt:.09*v*f,lookY:.23+.41*f,
   lead:'hang',near:'hip',earLead:arch(.28,1.08)};
 let paint=()=>{};
 if(id===0){ // Retie the red band in the heat.
   o.lead=mixArm('hang','shade',f);o.near=mixArm('hip',[-1.95,-3.63,-3.87,'fist'],f);
   o.mood=high>.43?'sleep':'happy';o.tilt=.24*f;o.lean=.14*f;
   o.tie=f;o.rustle=high;
   paint=p=>{const [a,b]=p.head;
     save(a-47,b+8+32*high,.52*sin(t*4),f);
     path('M0 0Q-66 -49 -53 29Q-43 53 0 0Q36 51 42 13Q43 -43 0 0Z','#f2494e',ink,4);
     dot(0,0,10,gold);end()}
 }else if(id===1){ // Cool the back of her neck.
   o.lead=mixArm('hang','fan',f);o.near=mixArm('hip','shy',high);o.lookY=-.44;
   o.gust=f*(.57+.39*v);o.mood=high>.4?'sleep':'happy';
   paint=p=>prop('fan',p.lead[0],p.lead[1]-27,.77*f,-.59+.47*sin(t*8))
 }else if(id===2){ // Doze off in the middle of counting.
   o.rest=f;o.near=mixArm('hip','yawn',f);o.mood=high>.45?'sleep':'curious';
   o.tilt=.32*high+.16*v*f;o.bend=74*high;o.lean=.31*high;
   o.lead=mixArm('hang','point',f*(1-high));o.earLead=arch(6.23,6.65);
 }else if(id===3){ // Follow a petal around the tip of her nose.
   o.tilt=.19*v*f;o.lookX=sin(2.42*t);o.lookY=.96*cos(t*2.42);
   o.lean=.17*cos(2*t);o.mood=high>.43?'pout':'happy';
   paint=p=>blossom(p.head[0]+87*sin(2.42*t),p.head[1]+87*cos(2.42*t),f*.73,t)
 }else if(id===4){ // Try walking sideways like Kani.
   const duet=scene===117?gate(10.27,15.78,1.12):0;
   o.lead=mixArm('surprise','out',duet);o.near='out';o.pivot=f;o.front=f+.71*duet;o.lookX=lerp(v,.91,duet);
   o.walk=f*.65;o.step=2.2*t;o.bend=65*f;o.lean=.13*v*f+.27*duet;o.sway=49*f*v;
   o.tilt+=.24*duet;o.mood=duet>.37?'happy':'smug'
 }else if(id===5){ // Tail swats her cheek as she nods off.
   o.rest=f;o.cuddle=f;o.mood=win(4.62,5.57)?'surprised':f>.7?'sleep':'neutral';
   o.wag=[0,.23*f,.52*lift(3.81,5.1)];o.jump=37*lift(4.58,5.16);
   const flick=lift(3.95,5.47);
   o.near=mixArm('hip','cheek',f*flick);o.lead=mixArm('hang','shy',.65*flick);
   paint=p=>{
     if(!f)return;
     const a=85-41*flick,b=-12-169*flick+5*v;
     save(x-96,y-95-o.jump,0,f);
     const tail=new Path2D();
     tail.moveTo(0,0);tail.bezierCurveTo(57,-79,118,-11+43*flick,a+91,b-26);
     tail.quadraticCurveTo(a+153,b+49,146,67);tail.quadraticCurveTo(45,104,0,0);
     path(tail,'#fff2eb',ink,5);
     c.clip(tail);save(a+91,b-26,-.98*flick);c.translate(-91,26);
     path('M33 -78L189 -64L202 148L58 151L61 48L85 59L67 27L105 44L66 8L45 20Z','#e8424e');end();
     line('M9 10Q58 84 127 61','#ffc7bd',9);end()
   }
 }else if(id===6){ // Stretch one foot and inspect the sandal.
   o.watchStep=f;o.sway=-21*f;o.lean=.29*f;o.bend=43*high;o.lookY=.99;
   o.near=mixArm('hip','out',f);o.lead=mixArm('hang','point',high);o.mood='curious'
 }else if(id===7){ // Pretend to photograph the other two.
   o.lead=mixArm('hang','shade',f);o.near=mixArm('hip','cheek',f);o.mood=high>.5?'wink':'happy';o.tilt=.17*f;
   paint=p=>{if(f){const [a,b]=p.head;save(a+38,b+9,.16,1.21*f);line('M-55 -13V-38H-29M54 12V39H31',cream,7);end();
     shimmer(a+68,b,arch(4.57,5.19),64)}}
 }else if(id===8){ // A shell at her ear.
   const shell=Strandspor.positions(env.world,scene,false,actorSize,t).find(p=>p.kind==='shell');
   o.earLead=high;o.mood=win(3.41,shell?6.6:7.35)?'sleep':'hush';
   if(!shell){
     o.lead=mixArm('hang','cheek',f);o.listen=f;o.tilt=-.21*f;
     paint=p=>{save(p.lead[0]-19*f,p.lead[1]-7*f,.47,-.74*f,.74*f);strandpost.shell(c,0,0,1,u,.07);end()}
   }else{
     const px=islandX(shell.x),py=islandY(shell.y),s=shell.s/actorSize,h=shell.lift;
     const approach=ease(.23,1.52),back=ease(8.58,9.91),stay=approach-back;
     const turn=lift(.07,.61)+lift(1.05,1.69),crouch=ease(1.39,2.1)-ease(7.96,8.74);
     const kneel=crouch-h,dx=x-px+202+78*s;
     o.dir=win(.34,1.37)?-1:1;o.pivot=turn;o.front=turn;
     o.walk=gate(.2,1.56,.36)+gate(8.54,9.96,.36);o.step=(approach+back)*PI*dx/154;
     o.lockFeet=smooth(o.walk);o.stride=154;o.tailTurn=1-.25*nearCamera()*stay;
     x-=dx*stay;y=lerp(y,py-23+12*s,stay)-43*sin(stay*PI);
     o.rest=.91*kneel;o.lean=.715*kneel;o.bend=19*kneel;
     o.lead=mixArm(mixArm('hang',[1.13,1.27,1.52,'palm'],crouch),'cheek',h);
     o.lookY=lerp(.23+.74*stay,.32,h);o.listen=h;o.tilt=.18*kneel-.21*h;
     if(h)paint=p=>{
       // Her palm supports the rim as she turns the opening towards her ear.
       const side=cos(PI*smooth((h-.19)/.56)),depth=1-side*side;
       const ax=p.lead[0]+lerp(78*s,-18,h)-19*s*depth,ay=p.lead[1]+lerp(12*s,-5,h)+9*s*depth;
       const catchUp=smooth(h/.06);
       save(lerp(px,ax,catchUp),lerp(py,ay,catchUp),.47*h,s);
       if(depth>.01){
         // Even edge on, the whorl has a rounded back.
         save(-19*side,-58,0,.81+.19*depth,1);c.globalAlpha*=smooth(depth/.66);
         const pink=c.createLinearGradient(0,-62,0,62);
         pink.addColorStop(0,'#fff5e3');pink.addColorStop(.33,'#ffc4d8');pink.addColorStop(.76,'#df83ce');pink.addColorStop(1,'#9f4ab3');
         e(0,0,63,61,pink,ink,5);
         line('M-54 15Q-21 56 41 23','#893d82',6);line('M-53 10Q-21 51 41 18','#ffeed5',4);
         e(-16,-37,17,6,cream,null,0,-.38);end()
       }
       c.globalAlpha*=smooth(abs(side)/.71);c.scale(side,1);
       strandpost.shell(c,0,0,1,u,lerp(shell.peek,.07,h));end()
     }
   }
 }else{ // A private little tea ceremony.
   o.rest=f;o.lead=mixArm('hang','tea',f);o.sip=high;o.tilt=-.14*high;o.mood=high>.2?'sleep':'happy';
   paint=p=>prop('teacup',p.lead[0]+5,p.lead[1]-19,.64*f,-.42*high)
 }
 const notice=id===3?gate(13.71,17.92,.74):0; const peek=beat+notice; o.lookX=lerp(o.lookX??.4,.94,peek);o.listen=max(o.listen||0,peek);o.tilt-=.13*peek;
 if(peek>.6)o.mood='curious';
 if(notice){o.tilt+=.38*notice;o.lean+=.17*notice;o.lookY=.81*notice;if(notice>.9)o.mood='happy'}
 if(id===0&&scene===117){
   const royalBow=lift(12.77,14.95);
   o.lean=.53*royalBow;o.tilt=.24*royalBow;o.bend=22*royalBow;
   o.lead=mixArm(o.lead,'tea',royalBow);o.lookY=.8*royalBow;
   if(royalBow>.45)o.mood='shy'
 }
 const p=girl(o,x,y);
 if(id===8)glow(p.head[0]+37,p.head[1]+16,196,'#ffc075',.46*gate(1.34,8.36,.71));
 if(id===9)glow(p.lead[0],p.lead[1]-21,85,'#d7eaff',.57*f);
 paint(p)
}
function mindKani(id,x,y,wait,duetX){
 const f=gate(4.53,13.95,1.18),z=5*t,b=sin(z),v=gate(7.5,11.44,.68);
 let dx=0,dy=0,art=()=>{},sand=0;
 const o={direction:-1,mood:'normal',wave:wait,glance:wait};
 if(id===0){ // Polish the crown. The glint makes him blink.
   const answer=gate(13,17.26,.39),polished=gate(3.92,18.82,.79);
   const sidle=gate(12.79,18.32,1.41);
   x+=min(274,94/actorSize)*sidle;
   o.walk=gate(12.79,14.2,.36)+gate(16.91,18.32,.36);
   o.lift=f;o.mood=v>.51?'sleep':'happy';
   o.wave=answer*(.5-.5*cos(2*PI*(t-9.16)*9/7.8));o.direction=t<13?-1:1;
   o.glance=1.36*answer;
   art=()=>{globalThis.wearKaniCrown(x,y-139,1.21*polished,.17*b*f);
     save(x+59*sin(9*t),y-136+22*b,.29*b,f);
     path('M-32 -22Q3 -34 42 -11L21 23L-33 10Z','#9ae3ff',ink,3);end();
     shimmer(x+41,y-177,arch(11.02,12.41),117);shimmer(x-7,y-166,arch(16.48,17.68),123)}
 }else if(id===1){ // One claw counts pebbles, then loses the count.
   const count=phase(5.71,11.31)*5,index=min(4,floor(count)),tap=sin(PI*fract(count));
   const march=gate(4.5,13.95,1.12);
   dx=lerp(-185,35,count/5)*march;o.walk=.82*march*(1-tap);
   o.balance={x:59,y:-36+39*tap,f};o.glance=1.6;o.mood=win(10.2,12)?'surprised':'normal';
   art=()=>{for(let i=0;i<5;i++){
     const roll=i===index?tap:0;
     e(x-103+i*54+12*roll,y+14-6*roll,23*f,13*f,i%2?azure:cream,ink,3,.38*roll)
   }}
 }else if(id===2){ // Halfway through a shuffle, he falls asleep.
   dx=f*82*sin(2*min(t,8.28));o.walk=f*(1-v);o.mood=v>.44?'sleep':'sly';dy=9*v;
   art=()=>{const r=fract(t*.74);e(x+76,y-104-r*98,23*v*sin(PI*r),21*v*sin(PI*r),'#88dcee8c',cream,3)}
 }else if(id===3){ // Fan sand away with a leaf.
   const drop=ease(10.72,11.68),answer=gate(11.62,16.98,.8);
   o.wave=f*(1-drop);o.direction=drop>.61?1:-1;o.glance=1.42*drop;
   o.lift=answer*(.79+.21*sin(5.71*t));o.mood=answer>.4?'happy':'normal';
   dy=-44*lift(12.79,13.42)-52*lift(14.1,14.85);
   art=()=>{save(x-73-77*drop,y-94+101*drop,.43*b*(1-drop)-1.44*drop,f);path('M0 0Q-66 -84 -17 -146Q61 -123 0 0Z','#81e054',ink,5);line('M0 4L-11 -128','#427540',4);end()}
 }else if(id===4){ // Creep up on a wayward crumb.
   dx=f*(72+105*v);o.walk=f*(1-.79*v);dy=-47*lift(9.46,10.06);o.mood='sly';o.direction=1;
   art=()=>dot(x+231,y-15,19*f*(1-ease(9.78,10.18)),gold,ink,4)
 }else if(id===5){ // Copy the fox's ears.
   o.lift=f;o.dance=1-f;o.mood='happy';
   art=()=>{for(const side of [-1,1]){
     const tap=gate(8.66,17.92,1.13)*max(0,side*sin(5.71*t))**2;
     save(x+side*52,y-127+7*tap,side*(.24+.12*b+.72*tap),f);path('M-29 0L0 -87L29 0Z',cream,ink,4);path('M-20 0L0 -56L18 0Z','#ff9aa1');end()}}
 }else if(id===6){ // Face an imaginary orchestra.
   const rest=gate(10.47,13.93,.74),cue=duetX?gate(9.54,13.91,.73):0;
   o.wave=f*(1-rest);o.dance=.4*o.wave;o.glance=lerp(1.38*b,1.43,rest);o.direction=b>0||rest>.45?1:-1;dy=-17*o.wave*abs(b);
   if(cue>.2){o.direction=1;o.glance=1.44+wait;o.mood=win(10.39,11.67)?'surprised':'happy'}
   art=()=>{
     const point=lerp(x-61,x+63,cue),h=y-87+41*rest;
     save(point,h,lerp(lerp(b*.46,-1.34,rest),1.9+.43*rest,cue),f);
     line('M0 5L-63 -114',ink,15);line('M0 5L-63 -114',cream,7);line('M0 5L-21 -35','#743237',12);glow(-63,-114,85,'#ffe05c',.97-.48*rest);dot(-63,-114,19,gold);dot(-64,-115,8,cream);end();
     if(!duetX||!win(10.25,11.89))return;
     // A stray glint arcs over the little audience. She ducks and peeks.
     for(let i=3;i>=0;i--){
       const q=phase(10.25+i*.042,11.74+i*.042),s=(1-i*.22)*gate(10.25+i*.042,11.74+i*.042,.15);
       const xx=lerp(x+189,duetX+189,q),yy=lerp(y-110,y-168,q)-128*sin(PI*q);
       if(i===0)glow(xx,yy,85*s,'#ffb31e',.81*s);
       if(s>0)dot(xx,yy,21*s,i?'#fa761e':cream,'#91353c',4*s)
     }
   }
 }else if(id===7){ // Dig two small cooling holes.
   o.lift=.53*f*(1+b);o.mood='happy';dy=12*v;
   if(duetX){
     const sink=gate(13.13,15.88,.46),wink=gate(15.91,17.92,.34);
     if(t>12.85){o.direction=1;o.glance=1.3;o.wave=wink;o.lift=max(.85*wink,o.lift)}
     if(sink>.001){
       sand=sink;dy+=147*sink-86*gate(14.11,15.78,.41);o.shadow=false;
       e(x,y+3,119*sink,17*sink,'#813a3455');
       c.save();c.beginPath();c.rect(x-350,y-690,700,696);c.clip();
     }
     dy-=63*arch(15.83,16.47)
   }
   art=()=>{for(const i of [-1,1]){
     e(x+81*i,y+7,36*f,8*f,'#994731');const a=fract(1.7*t+.3*i);dot(x+i*(79+73*a),y-97*sin(PI*a),10*f,gold)}}
 }else if(id===8){ // Look through a shell telescope.
   const turn=gate(10.98,14.01,.71);o.direction=turn>.46?1:-1;o.glance=1.34*turn;o.lift=f;o.grip={x:46,y:-39-16*b,amount:f};o.mood='surprised';art=()=>{save(x-24+48*turn,y-74,.26+.36*b,(1-2*turn)*f,f);path('M0 -13H-77L-149 -22V22L-77 13H0Z',gold,ink,4);e(-147,0,9,24,azure,ink,5);end()}
 }else{ // Tiptoe past a sleeping hermit.
   o.walk=f;o.mood='sly';dx=-137*f;dy=-33*abs(b)*f;
   art=()=>{save(x+97,y+5,.1,f);strandpost.shell(c,0,0,.62,t,0);end()}
 }
 o.glance-=wait;crab(o,x+dx,y+dy,1.36);
 if(sand){
   c.restore();const size=sand;
   for(let j=0;j<14;j++)e(x-103+j*16,y+5+5*sin(j),12*size,(6+4*seed(j))*size,j%2?'#f7b478':'#ffce99')
 }
 art()
}
function mindSumi(id,x,y){
 const f=gate(8.66,17.92,1.13),g=gate(10.32,15.78,1.12),r=sin(5.71*t);
 const pose={lookX:-1,mood:'happy',tilt:.1*r*f};
 let paint=()=>{},under=()=>{},dx=0,dy=0;
 if(id===0){ // Count to eight, then check the first arm again.
   const pos=phase(9.1,16.9)*9,n=floor(pos)%8;
   const beat=j=>f*smooth((pos-j+.16)/.49)*smooth((j+1.17-pos)/.47);
   pose.ripple=Array.from({length:6},(_,i)=>beat(i+1));
   pose.rippleCurl=sin(PI*fract(pos))*1.12;pose.lookX=n<4?-1:1;
   pose.reachL=waveMark(x,y,beat(0)+beat(8),-1);pose.reachR=waveMark(x,y,beat(7),1);
   paint=()=>{for(let j=0;j<=n;j++){
     const px=x-193+j*45,py=y-258-36*sin(PI*j/7);
     glow(px,py,42*f,'#ffb314',j===n?.93:.54);
     dot(px,py,(j===n?18:14)*f,'#ffb01c',ink,3);dot(px,py-2,7*f,'#fffdae');
     if(j===n)shimmer(px,py,Math.sin(PI*fract(pos))*f,131)
   }}
 }else if(id===1){ // Draw a fox face in the wet sand.
   // The fingertip is also the growing end of the line. Two small
   // peaks make the ears. Sumi adds the eyes with two distinct taps.
   // Sumi smooths a place for the drawing with two strokes before Kohaku spots the flower.
   const sweep=gate(.37,4.59,.66),px=x-151+89*sin(3.2*t);
   const z=phase(9.52,14.48),tip=v=>{
     const angle=TAU*v;
     const ear=max(0,1-abs(v-.636)/.044,1-abs(v-.864)/.044);
     return [x-215+147*cos(angle),y-98+54*sin(angle)-54*ear]
   };
   const eye1=gate(14.48,15.54,.46),eye2=gate(15.54,16.87,.51);
   const [a,b]=tip(z);
   const pen=[a-198*eye1-96*eye2,b-2*(eye1+eye2)-38*sin(PI*(eye1+eye2))];
   const draw=gate(8.66,17.14,.86);
   dx=-59*draw*(1-cos(TAU*z));pose.tilt=-.21*draw;pose.lookX=-.9;
   pose.reachL=[lerp(lerp(x-87,px,sweep),pen[0],draw),lerp(y-60+55*sweep,pen[1],draw)];pose.lookY=.95;
   if(sweep)paint=()=>{for(let j=0;j<14;j++){
     const v=fract(j/14+t*1.35);
     dot(px-84*v*cos(3.2*t),y+9-(17+42*seed(j))*sin(PI*v),sweep*(9-6*v),j%2?cream:gold)
   }};
   under=()=>{
     const shine=gate(13,18.51,.59),hold=1-ease(17.99,18.38);
     if(!z)return;
     save();c.globalAlpha*=hold;
     glow(x-215,y-99,215,'#96fcff',.37*shine);
     const q=new Path2D();q.moveTo(...tip(0));
     for(let j=1;j<z*128;j++)q.lineTo(...tip(j/128));q.lineTo(...tip(z));
     line(q,'#70364b',10);
     dot(x-266,y-99,12*ease(14.91,15.07),ink);
     dot(x-164,y-99,12*ease(16.03,16.18),ink);
     c.translate(0,-6);c.globalAlpha*=.85*shine;line(q,cream,6);end();
     // A tongue of foam washes the drawing away, behind Sumi's arms.
     const tide=gate(17.16,18.97,.78);
     if(tide){
       const shore=islandY(env.panorama?946:897),depth=(shore-y+212)*tide;
       save(x-215,shore,0,2.36*Math.sqrt(tide),depth/300);
       const ridge=[];
       for(let j=0;j<=96;j++){
         const v=(j-48)/48,h=Math.cos(v*PI*.5)**3,top=-295+9*sin(31*v-8*t)+6*sin(55*v+7*t)+13*cos(13*v+3*t);
         ridge.push((j?'L':'M')+(v*418)+' '+top*h)
       }
       const edge=ridge.join('');
       const w=c.createLinearGradient(0,-302,0,23);
       w.addColorStop(0,'#e1fffed4');w.addColorStop(.24,'#42dce5b5');w.addColorStop(1,'#08c7ea00');
       const foam=c.createLinearGradient(-407,0,407,0);
       for(const [a,b] of [[0,'#83ecf900'],[.21,'#adffff8c'],[.43,'#eaffffda'],[.68,'#edffffc4'],[.84,'#afffff63'],[1,'#adffff00']])foam.addColorStop(a,b);
       path(edge+'Z',w);line(edge,foam,8);
       for(let j=0;j<82;j++){
         const v=(j-41)/48,h=Math.cos(v*PI*.5)**3,top=-295+9*sin(31*v-8*t)+6*sin(55*v+7*t)+13*cos(13*v+3*t);
         e(v*418,top*h+7+6*sin(5*t+j),4+seed(j)*4,6+seed(j+7)*8,null,foam,2.4)
       }
       for(let j=0;j<21;j++)dot(-92+seed(j+19)*185,seed(j)*92-231+12*sin(5*t+j),1.2+3.1*seed(j+24),'#f1ffffd9');
       end()
     }
   }
 }else if(id===2){ // Juggle three bubbles.
   pose.wave=f;pose.lookY=-.91;pose.squash=.22*r*f;
   paint=()=>{for(let j=0;j<3;j++){const v=TAU*(j/3+.39*t);const d=j===0?gate(9.54,14.71,1.45):0;const bx=lerp(x+139*cos(v),roamX(887),d),by=lerp(y-172-173*abs(sin(v)),y-144-177*arch(10.86,14.71),d);const size=(26+16*d)*f;
     if(!size)continue;
     save(bx,by,0,size/26);
     e(0,0,26,26,'#5fe7ff9a','#385d95',5);
     line('M-21 -9Q-14 -26 6 -22','#ffe571',6);dot(14,-15,4,cream);end()}}
 }else if(id===3){ // A pink flower masquerades as an umbrella.
   pose.hold=f;pose.mood=g>.5?'shy':'happy';
   paint=()=>blossom(x+19*r,y-172+37*r,2.4*f,.7*t)
 }else if(id===4){ // Knot two arms together and spring apart.
   pose.reachL=[x-106+191*g,y-81-39*g];pose.reachR=[x+106-191*g,y-81-26*g];
   pose.squash=.72*g;pose.mood=g>.34?'surprised':'laugh';dy=-99*lift(15.53,16.39)
 }else if(id===5){ // Tap out a beat on a coconut.
   pose.reachL=[x-118,y-38-47*(1+r)*f];pose.reachR=[x+118,y-38-47*(1-r)*f];
   paint=()=>{for(let j of [-1,1]){e(x+j*114,y+4,56*f,31*f,'#873e31',ink,4);e(x+j*114,y-17,57*f,22*f,cream,ink,3)}}
 }else if(id===6){ // Sudden hiccups.
   const hop=lift(9.11,9.52)+lift(11.72,12.15)+lift(15.25,15.83);
   dy=-136*hop;pose.squash=-.59*hop;pose.mood=hop>.1?'surprised':'happy';
   paint=()=>{for(let j of [9.13,11.74,15.28])shock(x+81,y-205,j,.64)}
 }else if(id===7){ // Mimic Kani's claws in two empty shell halves.
   pose.wave=f;pose.walk=g;pose.lookX=r;
   paint=p=>{for(let pt of [p.left,p.right]){save(...pt,.18*r,f);path('M-35 2L-32 -36L-7 -16L22 -37Q56 28 -21 19Z','#fa603d',ink,4);end()}}
 }else if(id===8){ // Drift off on a makeshift raft.
   pose.squash=.69*f;pose.mood=g>.54?'sleep':'happy';pose.tilt+=.51*f;
   dx=r*26*f;dy=-26*g;paint=()=>e(x,y-6,176*f,24*f,'#76bf68',ink,4,.02*r)
 }else{ // Pin a shell in her hair.
   const offer=ease(8.66,9.96),don=ease(10.49,11.67),letGo=ease(11.71,12.67);
   const swing=offer*(1-don),reach=offer*(1-letGo),tilt=.32*r*don;
   pose.wave=f;pose.mood=don>.83?'shy':'happy';pose.lookX=lerp(-1,1,swing);pose.lookY=-.8*reach;
   pose.reachL=[x-111-67*swing+75*reach*don,y-75-146*swing-122*reach*don-61*arch(10.49,11.67)];
   pose.lookX=-.91*swing;
   paint=p=>{
     const seat=ease(11.29,11.7);
     save(lerp(p.left[0],p.top[0]-13,seat),lerp(p.left[1]-18,p.top[1],seat),tilt-.21*seat,1.3*f);
     path('M-48 5Q-55 -41 -18 -54Q23 -69 44 -25L66 2Q17 18 -48 5Z',cream,ink,5);
     line('M-35 3C-53 -48 29 -68 29 -19Q25 4 2 -4Q-14 -13 -1 -26Q9 -31 13 -21','#e7a458',8);
     line('M-46 6Q11 17 64 1','#f5b88b',6);end()
   }
 }
 under();shade(x,y,88);const p=sumi(x+dx,y+dy,pose,1.16);paint(p)
}
for(const [id,title] of ['Just Five Minutes','Just Like You'].entries())moment(title,19,()=>{
 const w=env.world||{};
 // The clock is sampled just once per story. A hot day prompts a hair tie.
 const n=floor(((w.sec??u)-t+.1)/19),later=!!(w.rituals&(4<<id));
 const home=max(0,w.nestDays||0),shift=later?(n+home+1)%10:0;
 const a=roamX(672-142*nearCamera()),b=roamX(984),d=roamX(1396+178*nearCamera());
 const low=roamY(810),listen=gate(9.4,11.7,.6);
 const tentacles=(shift*7+id)%10;
 // On repeat visits, let Sumi start the game. Keep duets, borrowed props
 // and the tide on their shared clock. Each solo still plays at full speed.
 const swap=!id&&(shift===5||shift===6);
 const earlier=!id&&shift===3;
 const play=(offset,fn)=>{
   const age=t;
   try{t=clamp((age+offset)/19)*19;fn()}finally{t=age}
 };
 play(swap?-8.16:earlier?-2.01:0,()=>mindFox((shift+id*4)%10,a,low,listen,117+id));
 mindKani((shift*3+id*5)%10,b,low,listen,[3,4].includes(tentacles)?d:0);
 play(swap?8.13:0,()=>mindSumi(tentacles,d-(tentacles===2?268*(1-nearCamera())/actorSize:0),low+27))
});
moment('A Light in the Window',19,()=>{
 const sleep=env.source>=75&&env.source<85;
 const stay=sleep?1:gate(2.06,17.96,2);
 const x=roamX(620),y=roamY(780),door=islandX(1258),mat=islandY(717);
 const peer=gate(6.66,12.76,.92),ask=gate(9.8,12.44,.62),reply=gate(15.15,17.97,.56);
 napKohaku(x,y,{rise:1-stay,mood:stay>.51?'sleep':'happy',earLead:ask});
 const f=ease(.67,4.36)-ease(13.55,17.81),s=1.31-.38*f;
 const cx=lerp(roamX(932),door,f),cy=lerp(roamY(818),mat,f);
 // Kani only appears in one place. His shadow crosses the curtain inside.
 const hide=gate(4.23,13.74,.34);
 save();c.globalAlpha*=1-hide;
 crab({direction:t<12?1:-1,walk:4*f*(1-f),wave:reply,mood:ask>.46?'surprised':'happy'},cx,cy,s);end();
 const step=gate(4.54,16.14,1.78),ox=roamX(1510)-step*(roamX(1510)-islandX(1345));
 const oy=roamY(827)-74*step;
 shade(ox,oy,83);sumi(ox,oy-43*lift(9.86,10.47),{lookX:-.93,lookY:-.69*peer,walk:4*step*(1-step),hold:peer*(1-ask),wave:ask,mood:peer>.61?'shy':'happy'},1.16);
 if(ask>.01)for(let i of [0,1,2]){const v=fract(t*.77-i/3);e(ox-86-45*v,oy-173-121*v,16*(1-v)*ask,16*(1-v)*ask,'#9ccfff7c',azure,3)}
});
}

