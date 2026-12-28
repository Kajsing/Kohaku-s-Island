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
moment('Stadionbølgen',20,()=>{
  const back=env.world?.waveDays>=2;
  const x=islandX(1050+233*nearCamera()),y=roamY(817),kx=roamX(866),ky=roamY(808);
  const sx=islandX(616-156*nearCamera()),sy=roamY(807);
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
    walk:back?arch(8.71,11.37):0,ripple:arms.slice(1,7),
    reachL:waveMark(sx-30,py,arms[0],-1),reachR:waveMark(sx+30,py,arms[7],1),
    squash:.18*sin(5*t)*r,tilt:-.14*sin(t*2.4)*r},1.22);end();
  if(back)splash(sx,shore,t-8.74,.94);
  if(!show&&env.track)locate('sumi',sx,sy,1,1);
  const panic=back?gate(5.64,8.48,.5):0;
  shade(kx,ky,92);crab({shadow:false,direction:t<wu+1.9||t>13?-1:1,glance:-wait,lift:l,
    mood:panic>.3?'surprised':r?'happy':'normal',wave:gate(17.31,18.86)},kx,ky-82*l-27*panic,1.42);
  // She arrives last when Kani remembers, otherwise they learn it together.
  const join=back?ease(4.66,9.42):1;
  girl({dir:-1,rest:r*join,lead:mixArm('hip','up',paws),near:mixArm('hang','out',paws),listen:wait,
    lookY:.63,lookX:.9,walk:back?gate(4.62,9.43,.68):0,step:t*7.7,
    energy:.08*r,lean:.18*paws,tilt:.24*panic,front:.43*r,tailTurn:1+.16*r,
    wag:fan.map(a=>a*.88),mood:panic>.4?'curious':paws>.21||win(16,18.81)?'laugh':'happy'
  },lerp(roamX(1612),x,join),y);
  if(!back)for(let i=0;i<3;i++)shimmer(x+203+98*i,y-143-70*i,arch(4.54+.33*i,5.45+.33*i),49);
});
// The lights remember three different silhouettes, even if a high tide
// has taken the actual dents in the sand. The friends follow them home.
moment('De tre aftryk',23,()=>{
 const later=env.world?.imprintDays>=2;
 const x=roamX(688),y=roamY(836),kx=roamX(1014),ky=roamY(832);
 const sx=roamX(1251+nearCamera()*169),sy=roamY(819);
 const ash=gate(later?.63:8.36,later?22.81:17.3,1.7);
 const colour=later?'#a1ffff':'#ca7c49';
 const hue=later?'#339ded97':'#94274656';
 function dent(px,py,a,id){
   save(px,py,0,a);c.globalAlpha*=ash;
   if(later)glow(0,0,id?179:392,'#23ffff',.67);
   if(id===1){
     for(const i of [-1,1]){e(i*75,-19,27,19,hue,colour,5,.3*i);for(let z=0;z<3;z++)e(i*(67-6*z),z*14,18,6,hue,colour,3,.18*i)}
     e(0,0,66,34,hue,colour,6)
   }else if(id===2){
     for(let i=0;i<8;i++)e(88*cos(PI*i/4),31*sin(PI*i/4),39,12,hue,colour,4,.26*sin(2*i));
     e(0,0,81,39,hue,colour,6)
   }else{
     for(let j=0;j<3;j++)path('M0 0Q-166 '+(-168+52*j)+' -342 '+(-91+53*j)+'Q-249 '+(28+43*j)+' 0 0Z',hue,colour,5);
     e(87,3,179,46,hue,colour,5);e(237,-4,69,39,hue,colour,5)
   }
   for(let j=0;j<8;j++)if(later)shimmer((seed(j)*2-1)*(id?94:243),seed(2*j+7)*62-30,(1+cos(4*u+j))*.42,36);
   end()
 }
 if(ash){dent(x,y,1,0);dent(kx,ky,1,1);dent(sx,sy,1,2)}
 const water=later?0:gate(14.5,19.65,2.17);
 if(water>0){
    worldSpace();save();c.globalAlpha*=water;
    const r=953-water*173,p=new Path2D();
    p.moveTo(255,940);p.bezierCurveTo(339,r-63,717,r+15,886,r+13);p.bezierCurveTo(1030,r-14,1261,r-41,1591,933);
    const g=c.createLinearGradient(0,r,0,954);g.addColorStop(0,'#2fd6eac2');g.addColorStop(1,'#089cd600');
    path(p,g,'#f6fff8',3.3);line(p,'#eeffffa3',7);
    for(let i=0;i<60;i++){
      const f=seed(i+.2),v=fract(t*1.7+i*.29);
      e(455+946*f,r+14+v*72+43*(1+sin(f*9))*.5,9*(1-v),2*(1-v),'#edffff')
    }
    end();end()
 }
 const fox=later?ease(8.07,12.97):1-ease(9.73,13.87),drop=later?gate(12.01,22.94,1.85):gate(.65,10.88,1.49);
 const foxX=lerp(roamX(361),x,fox);
 const nap=napKohaku(foxX,y-(1-fox)*281,{rise:1-drop,walk:later?gate(8.1,12.72,.87):gate(10.85,13.79,.63),step:fox*24,
    mood:drop>.48?'sleep':later&&t<7?'curious':'happy',listen:arch(4.12,6.12)});
 const open=later?ease(3.2,6.36):1-ease(10.7,14.01);
 const drift=later?ease(6.7,11.09):1-ease(10.79,14.41);
 const cx=lerp(roamX(805),kx,open),cy=ky-253*(1-open);
 const ox=lerp(roamX(1537),sx,drift),oy=sy-202*(1-drift);
 const fold=later?gate(7.03,22.03,1.73):gate(2.16,9.76,1.44);
 const wake=later?gate(11.9,22.41,1.57):gate(3.63,10.12,1.5);
 crab({mood:fold>.6?'sleep':open<.4?'surprised':'happy',wave:gate(5.65,7.3)*Number(later)+gate(17.44,20.06)*Number(!later),walk:4*open*(1-open)},cx,cy+21*fold,1.38);
 sumi(ox,oy+12*wake,{tilt:-.23*wake,walk:4*drift*(1-drift),lookX:-1,mood:wake>.52?'sleep':'happy',squash:.85*wake},1.13);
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
function mindFox(id,x,y,beat){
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
   o.lead='surprise';o.near='out';o.pivot=f;o.front=f;o.lookX=v;
   o.walk=f*.65;o.step=2.2*t;o.bend=65*f;o.lean=.13*v*f;o.sway=49*f*v;o.mood='smug'
 }else if(id===5){ // Tail swats her cheek as she nods off.
   o.rest=f;o.cuddle=f;o.mood=win(4.62,5.57)?'surprised':f>.7?'sleep':'neutral';
   o.wag=[0,.23*f,.52*lift(3.81,5.1)];o.jump=37*lift(4.58,5.16);
   paint=p=>{
     if(!f)return;
     save(x-93,y-136,-.17+1.18*lift(3.79,5.65),f);
     path('M-177 26Q-133 -97 14 -87Q96 -97 138 -166Q169 -31 36 14Q-101 51 -177 26Z','#fff2eb',ink,5);
     path('M53 -97Q109 -114 136 -163Q159 -69 91 -26L89 -51L64 -26L72 -64L40 -61L61 -87Z','#e8424e');end()
   }
 }else if(id===6){ // Stretch one foot and inspect the sandal.
   o.watchStep=f;o.sway=-21*f;o.lean=.29*f;o.bend=43*high;o.lookY=.99;
   o.near=mixArm('hip','out',f);o.lead=mixArm('hang','point',high);o.mood='curious'
 }else if(id===7){ // Pretend to photograph the other two.
   o.lead=mixArm('hang','shade',f);o.near=mixArm('hip','cheek',f);o.mood=high>.5?'wink':'happy';o.tilt=.17*f;
   paint=p=>{if(f){const [a,b]=p.head;save(a+38,b+9,.16,1.21*f);line('M-55 -13V-38H-29M54 12V39H31',cream,7);end();
     shimmer(a+68,b,arch(4.57,5.19),64)}}
 }else if(id===8){ // A shell at her ear.
   o.lead=mixArm('hang','cheek',f);o.earLead=high;o.listen=f;o.mood='hush';o.tilt=-.21*f;
   paint=p=>{save(...p.lead,.37,.74*f);strandpost.shell(c,0,0,1,u,.07);end()}
 }else{ // A private little tea ceremony.
   o.rest=f;o.lead=mixArm('hang','tea',f);o.sip=high;o.tilt=-.14*high;o.mood=high>.2?'sleep':'happy';
   paint=p=>prop('teacup',p.lead[0]+5,p.lead[1]-19,.64*f,-.42*high)
 }
 const peek=beat; o.lookX=lerp(o.lookX??.4,.94,peek);o.listen=max(o.listen||0,peek);o.tilt-=.13*peek;
 if(peek>.6)o.mood='curious';
 const p=girl(o,x,y);paint(p)
}
function mindKani(id,x,y,wait){
 const f=gate(4.53,13.95,1.18),z=5*t,b=sin(z),v=gate(7.5,11.44,.68);
 let dx=0,dy=0,art=()=>{};
 const o={direction:-1,mood:'normal',wave:wait,glance:wait};
 if(id===0){ // Polish the crown. The glint makes him blink.
   o.lift=f;o.mood=v>.51?'sleep':'happy';
   art=()=>{globalThis.wearKaniCrown(x,y-121,1.13*f,.17*b);
     save(x+59*sin(9*t),y-136+22*b,.29*b,f);
     path('M-32 -22Q3 -34 42 -11L21 23L-33 10Z','#9ae3ff',ink,3);end();
     shimmer(x+41,y-177,arch(11.02,12.41),117)}
 }else if(id===1){ // One claw counts pebbles, then loses the count.
   o.grip={x:51+24*sin(2*t),y:-9-17*b,amount:f};o.glance=1.6*sin(2*t);o.mood=win(10.2,12)?'surprised':'normal';
   art=()=>{for(let i=0;i<5;i++)e(x-74+i*39,y+16,16*f,8*f,i%2?azure:cream,ink,3)}
 }else if(id===2){ // Halfway through a shuffle, he falls asleep.
   dx=f*82*sin(2*min(t,8.28));o.walk=f*(1-v);o.mood=v>.44?'sleep':'sly';dy=9*v;
   art=()=>{const r=fract(t*.74);e(x+76,y-104-r*98,23*v*sin(PI*r),21*v*sin(PI*r),'#88dcee8c',cream,3)}
 }else if(id===3){ // Fan sand away with a leaf.
   o.wave=f;art=()=>{save(x-73,y-94,.43*b,f);path('M0 0Q-66 -84 -17 -146Q61 -123 0 0Z','#81e054',ink,5);line('M0 4L-11 -128','#427540',4);end()}
 }else if(id===4){ // Creep up on a wayward crumb.
   dx=f*(72+105*v);o.walk=f*(1-.79*v);dy=-47*lift(9.46,10.06);o.mood='sly';o.direction=1;
   art=()=>dot(x+231,y-15,19*f*(1-ease(9.78,10.18)),gold,ink,4)
 }else if(id===5){ // Copy the fox's ears.
   o.lift=f;o.dance=1-f;o.mood='happy';
   art=()=>{for(const side of [-1,1]){save(x+side*52,y-127,side*(.29+.12*b),f);path('M-29 0L0 -87L29 0Z',cream,ink,4);path('M-20 0L0 -56L18 0Z','#ff9aa1');end()}}
 }else if(id===6){ // Face an imaginary orchestra.
   o.wave=f;o.dance=.4*f;o.glance=1.38*b;o.direction=b>0?1:-1;dy=-17*f*abs(b);
   art=()=>{save(x-61,y-87,b*.46,f);line('M0 5L-63 -114',cream,7);dot(-63,-114,12,gold);end()}
 }else if(id===7){ // Dig two small cooling holes.
   o.lift=.53*f*(1+b);o.mood='happy';dy=12*v;
   art=()=>{for(const i of [-1,1]){
     e(x+81*i,y+7,36*f,8*f,'#994731');const a=fract(1.7*t+.3*i);dot(x+i*(79+73*a),y-97*sin(PI*a),10*f,gold)}}
 }else if(id===8){ // Look through a shell telescope.
   o.lift=f;o.mood='surprised';art=()=>{save(x-24,y-73,.26+.36*b,f);path('M0 -13H-77L-149 -22V22L-77 13H0Z',gold,ink,4);e(-147,0,9,24,azure,ink,5);end()}
 }else{ // Tiptoe past a sleeping hermit.
   o.walk=f;o.mood='sly';dx=-137*f;dy=-33*abs(b)*f;
   art=()=>{save(x+97,y+5,.1,f);strandpost.shell(c,0,0,.62,t,0);end()}
 }
 o.glance-=wait;crab(o,x+dx,y+dy,1.36);art()
}
function mindSumi(id,x,y){
 const f=gate(8.66,17.92,1.13),g=gate(10.32,15.78,1.12),r=sin(5.71*t);
 const pose={lookX:-1,mood:'happy',tilt:.1*r*f};
 let paint=()=>{},dx=0,dy=0;
 if(id===0){ // Count to eight, then check the first arm again.
   const n=floor(phase(9.1,16.9)*9)%8;
   pose.ripple=Array.from({length:6},(_,i)=>f*Number(i===n-1));pose.lookX=n<4?-1:1;
   pose.reachL=waveMark(x,y,n===0?f:0,-1);pose.reachR=waveMark(x,y,n===7?f:0,1);
   paint=()=>{for(let j=0;j<=n;j++)dot(x-119+j*34,y-247,11*f,j===n?gold:cream,ink,2)}
 }else if(id===1){ // Draw a fox face in the wet sand.
   const z=phase(10.01,15.83),a=x-151+99*cos(TAU*z),b=y+12+32*sin(TAU*z);
   pose.reachL=[lerp(x-87,a,f),lerp(y-60,b,f)];pose.lookY=.95;
   paint=()=>{if(!f)return;
     const q=new Path2D();q.ellipse(x-151,y+12,99,32,0,0,TAU*z);line(q,'#974135',7*f);
     if(z>.8){line('M'+(x-226)+' '+(y-12)+'l8 -30 29 24m75 0 23 -24 9 31','#974135',6*f);
       for(const i of [-1,1])dot(x-151+i*34,y+11,7*f,ink)}
   }
 }else if(id===2){ // Juggle three bubbles.
   pose.wave=f;pose.lookY=-.91;pose.squash=.22*r*f;
   paint=()=>{for(let j=0;j<3;j++){const v=TAU*(j/3+.39*t);e(x+139*cos(v),y-172-173*abs(sin(v)),26*f,26*f,'#5fe7ff88',cream,3)}}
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
   pose.wave=f;pose.mood=g>.3?'shy':'happy';paint=p=>{save(...p.top,.2*r,f);strandpost.shell(c,0,26,.36,u,.21);end()}
 }
 shade(x,y,88);const p=sumi(x+dx,y+dy,pose,1.16);paint(p)
}
for(const [id,title] of ['Bare fem minutter','Jeg gør ligesom dig'].entries())moment(title,19,()=>{
 const w=env.world||{};
 // The clock is sampled just once per story. A hot day prompts a hair tie.
 const n=floor(((w.sec??u)-t+.1)/19),later=!!(w.rituals&(4<<id));
 const home=max(0,w.nestDays||0),shift=later?(n+home+1)%10:0;
 const a=roamX(672-142*nearCamera()),b=roamX(984),d=roamX(1318+147*nearCamera());
 const low=roamY(810),listen=gate(9.4,11.7,.6);
 mindFox((shift+id*4)%10,a,low,listen);
 mindKani((shift*3+id*5)%10,b,low,listen);
 mindSumi((shift*7+id*1)%10,d,low+27)
});
moment('Lys i vinduet',19,()=>{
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

