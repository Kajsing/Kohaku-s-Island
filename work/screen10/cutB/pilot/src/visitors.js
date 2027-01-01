// Sand between two poses. Sumi takes the wet lane, stops to wave, or
// dives beneath the foam. Her friends notice the weather on the way.
let reefFlower;
function passingCompany(route,q,o,h,p,k){
 const w=env.world||{},a=route.a.sumi,b=route.b.sumi;
 const m=smooth(q/.25)*smooth((1-q)/.21),heat=(env.day||0)*(1-(w.breeze??.3));
 if(!route.jumpOff&&['stroll','wait','tracks'].includes(route.style)&&m>.001){
   if((env.squall||0)>.19){
     o.lead=mixArm(o.lead,'shade',m);o.lockLead=m;o.lean+=m*.15;
     o.bend+=m*21;o.mood=m>.6?'surprised':o.mood;
     o.rustle=-.6*m;h.lift=m
   }else if((w.breeze||0)>.71){
     o.lean+=m*.145;o.rustle=m*.87;o.tilt-=m*.14;
     o.lead=mixArm(o.lead,'cheek',m);o.lockLead=m;h.lift=m
   }else if(heat>.5){
     o.lead=mixArm(o.lead,[.48,2.52,2.57+.52*sin(route.age*13),'open'],m);
     o.lockLead=m;o.tilt-=.13*m;if(m>.6)o.mood='sleep'
   }else if(env.night>.7){
     o.near=mixArm(o.near,'shy',m);o.lead=mixArm(o.lead,'waist',m);
     o.lockLead=m;o.bend+=m*15;o.sway=(o.sway||0)+m*3*sin(route.age*26);
     o.lookY-=.49*m
   }
 }
 if(route.story===52&&route.style==='salute'){
   const shelter=smooth((env.squall||0)/.34)*smooth(q/.1)*smooth((.42-q)/.21);
   o.near=mixArm(o.near,'shade',shelter);o.bend+=18*shelter;
 }
 if(!a&&!b)return;
 const shore=env.panorama?976:941;
 const src=a||{...b,x:lerp(b.x,960,.16),y:shore},dst=b||{...a,x:lerp(a.x,960,.16),y:shore};
 const r=clamp(route.age/route.seconds),f=smooth((r-.01)/.97);
 const x=islandX(lerp(src.x,dst.x,f));
 const lane=(a&&b?51:12)*sin(PI*f)+(route.story===87&&a&&b?75*smooth(r/.24)*smooth((1-r)/.47):0);
 let y=islandY(lerp(src.y,dst.y,f)+lane);
 const dist=hypot(dst.x-src.x,dst.y-src.y);
 const cycle=f*max(2,Math.round(dist/116))*PI,s=lerp(src.s,dst.s,f);
 const g=sin(PI*r),bounce=(a&&b?34:94)*abs(sin(cycle))*g;
 // At a crossing Kani takes the dry, upper path. Sumi keeps to the
 // water. Ease the separation in while the silhouettes are still clear.
 if(a&&b&&k.s>.1){
   const share=smooth((335-abs(x-k.x))/175)*smooth(r/.23)*smooth((1-r)/.23);
   const clear=max(0,164*s+(route.story===64?67:17)-(y-bounce-k.y))*share;
   k.y-=.68*clear;y+=.32*clear
 }
 const dive=!a?smooth(r/.34):!b?smooth((1-r)/.34):1;
 save();
 if(!a||!b){
   const lip=islandY(shore);
   c.beginPath();c.rect(x-580,lip-4800,1160,4800);c.clip();
 }
 shade(x,y,103*s*(1-bounce/200),.19*dive);
 const friend=(w.bond||0)>=2;
 if(friend&&env.crowned&&!route.jumpOff&&k.s>.1){
   const salute=smooth((r-.21)/.15)*smooth((.76-r)/.18)*dive;
   h.lift=max(h.lift||0,salute);h.crownLift=45*salute;h.crownTilt=-.17*salute
 }
 const visitor=sumi(x,y-bounce+(1-dive)*211*s,{walk:g,wave:friend?g:0,tilt:.14*g*sin(2*cycle),
   mood:!friend&&r<.4?'shy':g>.4?'happy':'neutral',squash:.23*g*cos(cycle*2),
   lookX:clamp((k.x-x)/182+.5)*2-1,lookY:-.36*g},s);
 if(route.story===96&&a)picnicCream('sumi',visitor.top,s,q);
 if(route.story===50&&a&&walkStar){
   const keep=1-smooth((r-.54)/.35);
   if(keep>.001)walkStar(visitor.top[0]+52,visitor.top[1]+17-41*(1-keep),-.28+.13*sin(4*(25+route.age)),.61*keep,true)
 }
 if(route.story===64&&a){
   const f=smooth((r-.52)/.38),start=visitor.top,leaf=.89*(1-smooth((r-.89)/.11));
   reefFlower(lerp(start[0],x-181,f),lerp(start[1]+5,islandY(shore-6),f)-82*sin(PI*f),-.19+.13*sin(12*r)+5.16*f,leaf);
   if(r>.89)e(x-181,islandY(shore-6),109*(1-leaf),11,null,'#ccfffd',5*leaf)
 }
 end();
 if(!a||!b){
   const side=a?src:dst,when=a?route.age-route.seconds+.73:route.age;
   splash(islandX(lerp(side.x,960,.16)),islandY(shore),when,.86)
 }
 if(friend){
   const n=smooth((r-.23)/.17)*smooth((.76-r)/.25);
   h.wave=max(h.wave||0,n);o.lookY=lerp(o.lookY||0,.79,n);h.glance=n*Math.sign(x-k.x)*1.13;
   if(w.bond===3&&a&&b&&w.visits===15){
     const d=route.age-route.seconds*.32;
     if(d>0&&d<1.6)littleHeart(x,y-bounce-183-d*51,sin(PI*d/1.6)*1.24)
   }
 }
}

// No timer or randomness is required to replay an island at a given instant.
function quietCoast(index){
 const w=env.world;
 const sky=smooth(((env.night||0)-.5)/.43)*(1-(env.squall||0));
 if(sky>.001&&w.afterDark&&(w.invited||!(index>=75&&index<100||index>=115))){
   worldSpace();
   const later=index===26&&!env.trip&&!w.invited&&w.afterDark==='cometFox'?gate(.21,23,5.36):0;
   const r=w.afterPhase*(1-later),alpha=sky*smooth(r/.15)*smooth((1-r)/.15);
   c.globalAlpha*=alpha;
   if(w.afterDark==='lanterns'){
     if(!env.trip&&!w.invited){
       if(index===54)c.globalAlpha*=1-.96*gate(.32,24.64,1.52);
       if(index===8)c.globalAlpha*=1-gate(.03,20,1.64);
       if(index===2)c.globalAlpha*=1-gate(1.7,17.1,2.21);
       if(index===32)c.globalAlpha*=1-gate(12.37,20.78,1.94);
       if(index===24)c.globalAlpha*=1-.76*gate(4.41,12.31,1.53);
       if(index===48)c.globalAlpha*=1-.88*gate(8.7,20.78,2.39);
       if(index===13)c.globalAlpha*=1-.76*gate(14.86,20.18,1.93);
     }
     // Bright sea jellies carry their own light up from the horizon.
     for(let i=0;i<8;i++){
       const q=clamp((r-.036*i)/.73);if(!q||q>=1)continue;
       const x=621+i*143+45*sin(3*q+i*2.7),v=sin(7*u+i);
       const y=608-527*q+14*cos(3*u+i)*sin(q*PI);
       const hue=i%3?'#5dfbf6':'#ffafce',k=.54+.62*seed(i+11);
       save(x,y,.16*cos(u+i),k);
       c.globalAlpha*=sin(PI*q)**.64;
       glow(0,-10,104,hue,.58);glow(0,0,45,hue,.59);
       for(let j=-2;j<3;j++){
         const a=j*11,b=12*sin(2.82*u+i+j);
         line('M'+a+' 0q'+b+' 19 0 36t'+b+' 30',hue,2.4);
         dot(a+b,66,2.9,cream)
       }
       save(0,-3,0,1+.11*v,1-.115*v);
       path('M-42 2 C-42 -61 41 -61 42 2Q35 15 26 5Q17 14 8 5Q0 15 -8 5Q-16 13 -25 6Q-36 15 -42 2',hue+'96','#ffffdf',3);
       line('M-31 -16Q-24 -35 -3 -35',cream,4.2);
       e(-10,-9,3,5,ink);e(10,-9,3,5,ink);line('M-4 -6Q0 -1 4 -6',ink,2.3);end();end();
       save(x,616);c.globalAlpha*=.37*(1-q);for(let z=0;z<6;z++)e(12*sin(u+z),z*5,25-3*z,1.3,hue);end()
     }
   }else{
     if(index===19&&!env.trip&&!w.invited)c.globalAlpha*=1-gate(5.91,22.87,1.34);
     // A constellation unrolls from the tail. The tip winks before take-off.
     const still=index===44&&!env.trip&&!w.invited;
     const lift=still?0:easeCurve(r,.65,1),x=1090+296*lift*lift,y=223-208*lift;
     if(still)c.globalAlpha*=1-easeCurve(r,.59,.79);
     save(x,y,-.19*lift,.94);
     const ribbon=[[-351,4],[-301,-68],[-246,-71],[-172,6],[-94,30],[-63,-17],[-77,-119],[0,-68],[72,-121],[61,-30],[105,9],[26,68],[-46,57],[-108,90],[-204,86],[-278,43],[-351,4]];
     const count=clamp(r/.51)*(ribbon.length-1);
     for(let j=0;j<count;j++){
       const [a,b]=ribbon[j],[x1,y1]=ribbon[j+1],d=clamp(count-j);
       const edge='M'+a+' '+b+'L'+lerp(a,x1,d)+' '+lerp(b,y1,d);
       line(edge,'#6795ff5a',9);line(edge,'#a8e8ff',2.2);
       glow(a,b,24,'#65e6ff',.85);star(a,b,7+2*sin(3*u+j),'#fcffff',j*.83);
       if(j+1>=count)glow(lerp(a,x1,d),lerp(b,y1,d),45,'#ffb05a',.91)
     }
     if(r>.43){
       save();c.globalAlpha*=smooth((r-.43)/.16);
       for(let a of [-32,27])star(a,-18,13*(a>0?1-.87*Math.exp(-((r-.62)**2)*13500):1),gold);
       dot(58,18,6,cream);line('M-9 10Q8 23 37 15',cream,3.8);end()
     }
     end()
   }
   end()
 }
 if(env.trip||index>=39&&index<100||index>=115||!w.bond||actorSize>.68)return;
 // Sparse independent appearances leave the focus of older scenes alone.
 const list=[0,3,6,8,10,12,17,22,25,26,28,30,34,36,38,100,101,103,105];
 if(!list.includes(index))return;
 const mark=floor((w.sec-t+(w.seed||0)+.02)/22);
 if(((index>=100?index-10:index)+mark)%[13,6,4,3][w.bond]!==0)return;
 if(index===17&&w.bond>1){env.sumiOnFort=true;return}
 if(w.event||w.afterDark&&sky>.2)return;
 const durationAtStart=duration,vis=gate(index===0?8.21:1.7,min(durationAtStart-.28,index===36?17.42:index===34?23.67:16),1.92);
 if(vis<.002)return;
 const east=![3,8,10,25,26,30,36,101,103].includes(index);
 const left=east?index===0?1576:1444:index===36?669:index===101?627+88*(floor(mark/3)%2):382;
 const offset=w.bond===1?0:w.bond===2?56:176;
 const along=(east?-1:1)*offset*(index===0?gate(3,16.01,2.13):gate(3,13.7,3.1));
 const hideout=index===100&&w.home>0;
 const x=islandX((index===34?lerp(1367,691,ease(13.36,18.79)):hideout?1103+29*gate(4.71,12.41,2.63):left+along*(index===101?.42:1)-(index===105?172:index===8?-129:index===103?-124:0))+sin(u*1.7)*3),swell=index===101?gate(5.41,11.31,1.52):0;
 const base=islandY((env.panorama?627:633)+sin(u*2.15)*4-13*swell);
 if(swell)seaLace(x,base-10/actorSize,118,swell,45);
 const size=.78,happy=gate(6,10.7,.77);
 env.sumiVisit=w.bond>1?happy:0;
 save(x,base);
 e(0,3,139*vis,15*vis,'#84ffe031','#b0ffff',2.5);
 c.beginPath();c.rect(-220,-330,440,334);c.clip();
 const level=w.bond===1?109:153;
 const y=166*size-level*size*vis+7*sin(4*u);
 const activity=index===105||index===101?6:w.reef&&w.bond>1?(floor(mark/3)+index)%7:6;
 const pose={noTrack:true,wave:w.bond>1?happy:0,lookX:east?-1:1,mood:w.bond===1?'shy':happy>.4?'happy':'neutral'};
 const time=gate(4,min(13.45,duration-.3),1.48);
 const sway=sin(3*t);
 let sink=0,detail=()=>{};
 if(activity===0){
   // Try to keep the little spout of water balanced on one arm.
   pose.reachL=[-96,y-71];pose.lookY=-.8;pose.lookX=-.9;
   detail=()=>{for(let j=0;j<8;j++){
     const v=fract(t*1.41+j/8);
     dot(-96-93*v,y-70-106*sin(PI*v)+63*v,12*time*(1-v*.42),'#60dff8',cream,2)
   }}
 }else if(activity===1){
   // Peek over a floating leaf.
   sink=(hideout?118:77)*gate(5.3,9.7,1.56);pose.wave=0;pose.mood='shy';
   detail=()=>{save(0,-29+4*sway-(hideout?75*gate(8.43,11.58,1.09):0),.13*sway,time);path('M-97 0Q-43 -38 21 -10Q59 -52 94 -16Q47 27 -97 0','#a6eb55','#21674f',5);
     line('M-84 0Q3 0 64 -19','#398640',5);
     if(hideout&&env.crowned){
       const mimic=gate(9.26,11.44,.42);
       if(mimic>.001){
         save(-6,-9,.04,.94,mimic);
         path('M-68 1L-83 -57L-36 -31L-8 -88L22 -37L69 -71L56 1Z','#ccf658','#236148',7);
         line('M-59 -3L-69 -40M-9 -6L-8 -62M43 -8L58 -45','#6aaa3f',6);
         dot(-11,-28,13,'#fff6ac','#2b815c',4);end()
       }
     }
     end();if(hideout&&env.crowned)star(-21,-47,34*arch(9.35,10.22),cream,.2)}
 }else if(activity===2){
   // Try on a blossom, until the wind takes it.
   const f=ease(4.14,6.51),lift=ease(8.42,11.67);
   pose.lookY=-.9;pose.wave=lift;
   detail=()=>{save(-144+123*f+157*lift,y-131-73*(1-f)-106*lift,1.2*t,time);
     for(let j=0;j<5;j++){c.rotate(TAU/5);e(0,23,16,24,'#ffb8ce','#b94460',3)}
     dot(0,0,15,gold);end()}
 }else if(activity===3){
   // Float on her back.
   pose.wave=0;pose.tilt=1.09*time;pose.squash=.59*time;pose.mood=time>.54?'sleep':'neutral';
   detail=()=>{const r=fract(.66*t);dot(96+27*r,-94-84*r,24*time*sin(PI*r),'#d0fff877',cream,3)}
 }else if(activity===4){
   // An impromptu pair of binoculars.
   pose.wave=0;pose.hold=1;pose.lookX=sway;
   detail=()=>{save(9*sway,y-84,.08*sway,time);
     for(const side of [-1,1]){dot(24*side,0,23,ink,gold,5);dot(24*side,0,15,'#52dce7');dot(24*side-7,-5,7,cream)}end()}
 }else if(activity===5){
   // Put a tiny visitor back into the water.
   const f=ease(4.13,7.21),g=ease(8.72,11.48);
   const px=-101*(1-f)+124*f,py=-2-120*(f-g)-68*arch(4.13,7.21);
   pose.lookX=px/110;pose.reachR=[99,y-44-44*f];
   detail=()=>prop('fish',px,py,.57*time,-.32+g*1.58)
 }
 if(index===105&&w.bond>1){
   const bow=gate(8.43,10.38,.79);
   sink=17*bow;pose.squash=.47*bow;pose.tilt=-.45*bow;pose.wave=1-bow;
   if(bow>.53)pose.mood='sleep'
 }
 if(index===103&&w.bond>1){
   const f=gate(5.71,11.02,.92);
   pose.reachR=[94+107*f,y-61-(143+45*sin(5*t))*f];
   sink-=52*f;pose.moonRim=.81*f
 }
 if(index===101&&w.bond>1){
   const f=gate(6.89,10.49,.6),copy=sin(4.1*(t-.62));
   sink-=9*swell;pose.moonRim=.83*f;
   pose.wave=0;pose.reachL=[-90-34*f,y-64-(109+42*copy)*f];pose.reachR=[90+34*f,y-64-(109-42*copy)*f];
 }
 if(index===36){
   const f=gate(4.5,9.78,.85)+gate(12.51,15.92,.76);
   pose.reachL=[-92,y-70-149*f+22*sin(u*6)*f];pose.reachR=[101,y-68-114*f-26*sin(u*6)*f]
 }
 if(index===34&&t>13.48){
   pose.wave=gate(16.63,23.28,.78);pose.lookY=-.98;
   pose.lookX=t<20?1:-1;pose.mood='happy';
   sink-=76*arch(18.03,19.4)
 }
 if(index===8&&w.bond>1){
   sink-=96*arch(12.41,13.24);
   env.sumiMelon=[x,base+y+sink-52];
   pose.lookX=.96;pose.lookY=-.91*gate(11.02,12.93,.56);
   if(win(12.63,14.26)){pose.mood='laugh';pose.wave=1}
 }
 if(index===0&&w.bond>1){
   sink-=113*arch(12.56,13.41);
   env.sumiLunch=[x,base+y+sink-52];
   pose.lookX=-.91;pose.lookY=1-1.96*gate(11.53,13.3,.57);
   if(win(12.81,14.31)){pose.mood='laugh';pose.wave=1}
 }
 sumi(0,y+sink,pose,size);detail();end();
 if(w.bond===3&&activity===6)heart(x,base-110,7.3,.91)
}
function easeCurve(x,a,b){return smooth((x-a)/(b-a))}

// Quiet moments unique to the new edition.
moment('That’s the Spot!',14,()=>{
 const s=gate(2.06,8.75,1.22),itch=gate(3.43,7.38,.73);
 const tick=sin(17*t)*itch;
 const listenForHim=gate(7.21,12.41,1.05),closer=gate(8.42,11.31,.83);
 const hand=[2.92+.094*tick,3.24+.14*tick,2.74,'loose'];
 const p=girl({mood:pick([0,'neutral'],[1.2,'curious'],[2.75,'surprised'],[3.71,'sleep'],[7.55,'happy'],[9.7,'curious'],[11,'laugh'],[13.1,'neutral']),
   lead:mixArm('hang',hand,s),tilt:.18*s+.07*tick+.45*closer,lean:-.06*s+.44*listenForHim+.29*closer,bend:59*listenForHim+56*closer,rest:.45*closer,listen:arch(.8,2.19)+.42*itch,earLead:arch(10.21,10.72),earNear:arch(10.71,11.24),
   lookY:listenForHim,lookX:.91*listenForHim,rustle:itch*.77});
 if(t>2&&t<9){for(let i=0;i<3;i++){const f=fract((t+i*.18)*1.42);star(p.ear[0]+32+61*f,p.ear[1]-42+i*34,16*sin(f*PI)*itch,gold,i*.6)}}
 const mimic=gate(7.56,9.58,.44),copy=gate(9.27,11.31,.35),nearby=gate(2.42,13.69,1.32);
 const cx=C-97*nearby-63*closer,approach=arch(2.42,3.74)+arch(12.37,13.69);
 crab({walk:approach,mood:copy>.3?'surprised':'happy',wave:gate(4,6),pat:{x:28+4*sin(14*t),y:-68+7*cos(14*t),amount:mimic},lift:copy,balance:{x:37,y:-82+19*sin(9*t),f:copy},glance:-1.3*gate(1,9.4),dance:copy},cx,H-7*copy*abs(sin(14*t)));
 shock(cx,H-123,10.4);heart(cx-16,H-119,11.2,1.39)
});
moment('Mind That Tail!',15,()=>{
 const left=key([0,0],[1,.02],[4.9,1],[6,1],[6.68,1.4],[8.93,1.4],[10.23,1.125],[11.68,1.125],[14.71,0]);
 const trip=arch(5.58,6.52),land=arch(6.31,7.2);
 const gait=gate(.42,4.98,1.16)+gate(8.97,10.26,.45)+gate(11.62,14.88,.75);
 const slide=gate(4.5,8,1.54),tug=gate(7.68,8.67,.35);
 const x=X-left*(481-112*nearCamera()),watch=gate(10.03,11.86,.43);
 const distance=481-112*nearCamera(),stride=distance/(5*S);
 // A print starts to darken when the heel takes weight. Once the foot
 // lifts the print stays at the same coordinate, even after the turn.
 for(let i=0;i<5;i++){
   const appear=smooth(((t>4.9?1:left)*5-i-.08)/.37)*(1-ease(11.15+i*.43,12.16+i*.43));
   if(appear>.01){
     save(X-(i+.5)*distance/5-S*(i%2?-6:6),Y+3+5*(i%2),-.18+.24*(i%2),appear);
     e(0,0,42,15,'#843e49b9','#ffe7b3',5);
     for(const side of [-1,1])line('M-13 '+side*4+'h22','#5c3044',2.4);end()
   }
 }
 const turn=arch(8.27,9.39),notice=gate(7.56,9.58,.53);
 girl({dir:win(.75,8.83)?-1:1,front:turn,pivot:turn,tailAngle:.23*notice,sway:-22*turn,lookX:-notice,walk:gait,step:left*5*PI,lockFeet:gate(.78,5.25,.78),stride,watchStep:watch,lean:.53*trip+.22*land+.22*watch,tilt:.19*trip+.17*watch,
   lookY:gate(3.8,9)+gate(9.33,12.69,.69),bend:38*land+14*watch,jump:87*trip+41*arch(8.36,8.82),tailTurn:1-.63*slide-.41*turn,
   lead:mixArm('hang','reach',slide+watch),near:mixArm('hip','out',trip+watch),
   rustle:-1.57*slide+1.6*arch(8.11,8.85),mood:pick([0,'happy'],[4.46,'curious'],[5.4,'surprised'],[7.3,'curious'],[8.14,'wink'],[9,'wink'],[9.89,'surprised'],[11.23,'happy'])},x,Y);
 shock(x+72,Y-140,5.51);
 const hurry=gate(6,8.72,.52)+gate(8.77,12.8,.64),towardWater=gate(8.74,13.58,1.33);
 shock(x+58,Y-175,8.61);
 const scamper=C-(753-145*nearCamera())*(ease(6,8.47)-ease(8.77,12.8));
 if(tug>.01)shade(scamper,H,58,.17*tug);
 crab({shadow:tug<.08,walk:hurry*(1-tug),grip:{amount:tug,x:40,y:-94},direction:t<8.72?-1:1,mood:win(5.11,9.3)?'surprised':'happy',wave:gate(8.44,10.41)+gate(12.6,14.5),lift:gate(6,8)+tug*(1-gate(6,8))},scamper,H-85*tug-48*arch(5.54,6.12)+74*towardWater)
});
moment('A Nose for Weather',16,()=>{
 const w=env.world||{},p=gate(.42,15.64,1.68),wind=(w.breeze??.4),gust=gate(3,8.18,1.09);
 const rain=env.squall>.18,cold=env.night>.5,blow=wind>.58;
 const shadeHand=rain||blow?'shade':cold?'shy':[.33,2.62,2.41+.38*sin(11*t),'open'];
 const shiver=cold&&!rain?sin(24*t)*p:0;
 const aw=gate(8.93,14.71,1.29),greet=gate(8.67,12.41,.84);
 const tuck=gate(7.31,13.6,1.26);
 if(env.source===59||w.friends&16384){
   const f=ease(.01,15.92);
   strandpost.boat(c,islandX(1145+422*f),islandY(965+149*f+8*sin(u*3)),1-.47*f,u)
 }
 const a=girl({cuddle:tuck,lead:mixArm(mixArm('hang',shadeHand,p),[1.13,2.4,2.78+.48*sin(10*t),'open'],greet),
  near:mixArm('hip',cold?'waist':'out',p),
  tilt:gust*(rain?.17:blow?.21:-.16),lean:.15*gust+.025*shiver+.36*greet,sway:5*shiver,
  bend:p*(cold?28:rain?19:8)+48*greet,mood:gust>.6?'sleep':aw>.4?'happy':'neutral',lookX:.38+greet*.61,lookY:aw-.56*gust,
  listen:aw,rustle:blow?gust:.21*p});
 if(cold&&!rain){
   for(let j=0;j<4;j++){const v=clamp((t-2.6-j*2.3)/1.95);
     e(a.mouth[0]+41+114*v,a.mouth[1]-62*v,44*v,23*v,'rgba(249,252,255,'+.59*sin(v*PI)+')')}
 }else if(!blow&&!rain){
   for(let i=0;i<4;i++){const q=clamp((t-3.1-i*2.1)/1.18);save(a.head[0]+84+34*q,a.head[1]-41+132*q*q,0,sin(q*PI));
     path('M0 -31Q-30 15 0 14Q27 11 0 -31','#5be5fc','#fff8d8',3);end()}
 }
 const snug=gate(6.27,15,2.31),peek=gate(8.81,12.73,.92);
 crab({mood:gust>.4?'surprised':win(11.52,12.41)?'sleep':'happy',lids:gate(10.71,12.93,.79),
   walk:arch(6.27,8.58)+arch(12.69,15),wave:aw*(1-gate(10.63,12.67,.35)),lift:gust,dance:blow?gust:0},
   C-234*snug,H+68*snug-38*tuck-32*peek);
 if(tuck>.003){
   if(env.world?.event==='aurora')glow(C-230,H-79,222,'#34f7ea',.62*tuck);
   save(X-77,Y-102-24*tuck,0,tuck,tuck);
   const v=6*sin(3*u);
   const fur=c.createLinearGradient(0,73,4,172);
   fur.addColorStop(0,'#fffae7');fur.addColorStop(.71,'#eaddf4');fur.addColorStop(1,'#b799ce');
   const cover=new Path2D('M35 -54Q15 63 94 111Q164 141 237 130Q300 126 331 '+(94+v)+'Q390 62 394 '+(38+v)+'Q409 81 387 106L411 91Q405 156 336 168Q291 185 228 162L247 176Q98 180 19 135Q-53 93 -27 -14Q-46 -23 -54 -48Q-12 -37 11 -83L35 -54Z');
   path(cover,fur,ink,4);
   save();c.clip(cover);path('M404 15L448 159L314 195Q374 140 324 148L350 136L291 127L332 123L286 109Z','#ee493d');
   line('M337 117Q395 81 400 52','#ff9664',14);end();
   line('M61 123Q105 151 194 149',cream,8);end()
 }
});
moment('A Petal on Her Nose',15,()=>{
 const d=phase(.4,5.2),ache=gate(5.46,8.01,.97),sneeze=arch(7.92,8.62),f=phase(8,10.68);
 const p=girl({lead:mixArm('hang','cheek',gate(5.67,9.35,.61)),near:mixArm('hip','out',sneeze),
   mood:pick([0,'neutral'],[3.17,'curious'],[6.1,'sleep'],[8.74,'surprised'],[10.2,'laugh'],[13.65,'neutral']),
   lean:-.19*ache+.49*sneeze,tilt:-.14*ache+.07*sneeze,lookY:-.63*(1-d)+.34*d,lookX:.67,listen:ache,
   bend:41*sneeze,jump:32*arch(7.9,8.29),rustle:1.28*sneeze});
 const x=C+72*gate(8.3,12,.61);
 crab({mood:win(8,11.5)?'surprised':'normal',wave:gate(11.26,13)},x,H-64*arch(8.27,8.98));
 const px=lerp(p.mouth[0]+4,x,d===1?f:0)+(-308+105*sin(6*PI*d))*(1-d);
 const py=lerp(p.mouth[1]-27,H-(env.crowned?183:117),f)-387*(1-d)-128*sin(PI*f);
 save(px,py,1+6*d+11*f,1.44*gate(.1,13.5,.57));sakuraPetal(true);end();
 if(t>8&&t<9.6){
   for(let i=0;i<11;i++){const v=phase(8.09+i*.017,8.94+i*.036);
     star(lerp(p.mouth[0]+21,C+115,v),p.mouth[1]+(274*seed(i)-44)*v,13*sin(PI*v),cream)}
 }
 shock(C+63,H-158,8.24);heart(C+2,H-138,11.83)
});

