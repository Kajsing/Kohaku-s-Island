// Sand between two poses. Sumi takes the wet lane, stops to wave, or
// dives beneath the foam. Her friends notice the weather on the way.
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
 if(!a&&!b)return;
 const shore=env.panorama?976:941;
 const src=a||{...b,x:lerp(b.x,960,.16),y:shore},dst=b||{...a,x:lerp(a.x,960,.16),y:shore};
 const r=clamp(route.age/route.seconds),f=smooth((r-.01)/.97);
 const x=islandX(lerp(src.x,dst.x,f));
 const lane=(a&&b?51:12)*sin(PI*f);
 const y=islandY(lerp(src.y,dst.y,f)+lane);
 const dist=hypot(dst.x-src.x,dst.y-src.y);
 const cycle=f*max(2,Math.round(dist/116))*PI,s=lerp(src.s,dst.s,f);
 const g=sin(PI*r),bounce=(a&&b?34:94)*abs(sin(cycle))*g;
 const dive=!a?smooth(r/.34):!b?smooth((1-r)/.34):1;
 save();
 if(!a||!b){
   const lip=islandY(shore);
   c.beginPath();c.rect(x-580,lip-4800,1160,4800);c.clip();
 }
 shade(x,y,103*s*(1-bounce/200),.19*dive);
 const friend=(w.bond||0)>=2;
 sumi(x,y-bounce+(1-dive)*211*s,{walk:g,wave:friend?g:0,tilt:.14*g*sin(2*cycle),
   mood:!friend&&r<.4?'shy':g>.4?'happy':'neutral',squash:.23*g*cos(cycle*2),
   lookX:clamp((k.x-x)/182+.5)*2-1,lookY:-.36*g},s);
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
 if(sky>.001&&w.afterDark){
   worldSpace();
   const r=w.afterPhase,alpha=sky*smooth(r/.15)*smooth((1-r)/.15);
   c.globalAlpha*=alpha;
   if(w.afterDark==='lanterns'){
     // Bright sea jellies carry their own light up from the horizon.
     for(let i=0;i<8;i++){
       const q=clamp((r-.036*i)/.73);if(!q||q>=1)continue;
       const x=621+i*143+77*sin(3*q+i*2.7),v=sin(7*u+i);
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
     // A constellation unrolls from the tail. The tip winks before take-off.
     const lift=easeCurve(r,.65,1),x=1218+345*lift,y=223-117*lift;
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
 if(env.trip||index>=39&&index<60||!w.bond||actorSize>.68||w.event||w.afterDark&&sky>.2)return;
 // Sparse independent appearances leave the focus of older scenes alone.
 const list=[0,3,6,8,10,12,17,22,25,26,28,30,34,36,38,60,61,63,65];
 if(!list.includes(index))return;
 const mark=floor((w.sec-t+(w.seed||0)+.02)/22);
 if((index+mark)%[13,6,4,3][w.bond]!==0)return;
 const durationAtStart=duration,vis=gate(1.7,min(durationAtStart-.28,16),1.92);
 if(vis<.002)return;
 const east=![3,8,10,25,26,30,36,61,63].includes(index);
 const left=east?1444:382;
 const offset=w.bond===1?0:w.bond===2?56:176;
 const along=(east?-1:1)*offset*gate(3,13.7,3.1);
 const x=islandX(left+along+sin(u*1.7)*3),base=islandY((env.panorama?627:633)+sin(u*2.15)*4);
 const size=.78,happy=gate(6,10.7,.77);
 save(x,base);
 e(0,3,139*vis,15*vis,'#84ffe031','#b0ffff',2.5);
 c.beginPath();c.rect(-220,-330,440,334);c.clip();
 const level=w.bond===1?109:153;
 sumi(0,166*size-level*size*vis+7*sin(4*u),
     {noTrack:true,wave:w.bond>1?happy:0,lookX:east?-1:1,mood:w.bond===1?'shy':happy>.4?'happy':'neutral'},size);
 end();
 if(w.bond===3)heart(x,base-110,7.3,.91)
}
function easeCurve(x,a,b){return smooth((x-a)/(b-a))}

// Quiet moments unique to the new edition.
moment('Det klør lige dér',14,()=>{
 const s=gate(2.06,8.75,1.22),itch=gate(3.43,7.38,.73);
 const tick=sin(17*t)*itch;
 const hand=[2.92+.094*tick,3.24+.14*tick,2.74,'loose'];
 const p=girl({mood:pick([0,'neutral'],[1.2,'curious'],[2.75,'surprised'],[3.71,'sleep'],[7.55,'happy'],[9.7,'curious'],[11,'laugh'],[13.1,'neutral']),
   lead:mixArm('hang',hand,s),tilt:.18*s+.07*tick,lean:-.06*s+.13*gate(9,12,.8),listen:arch(.8,2.19)+.42*itch,
   lookY:gate(8.9,12.41,.7),rustle:itch*.77});
 if(t>2&&t<9){for(let i=0;i<3;i++){const f=fract((t+i*.18)*1.42);star(p.ear[0]+32+61*f,p.ear[1]-42+i*34,16*sin(f*PI)*itch,gold,i*.6)}}
 const copy=gate(8.26,11.31,.45);
 crab({mood:copy>.3?'surprised':'happy',wave:gate(4,6),lift:copy,glance:-1.3*gate(1,7),dance:copy},C,H-7*copy*abs(sin(14*t)));
 shock(C,H-123,10.4);heart(C-16,H-119,11.2,.96)
});
moment('En hale i vejen',15,()=>{
 const left=key([0,0],[1,.02],[4.9,1],[6,1],[6.68,1.4],[8.93,1.4],[14,0]);
 const trip=arch(5.58,6.52),land=arch(6.31,7.2);
 const gait=gate(.42,4.98,1.16)+gate(9.23,14.4,1.02);
 const slide=gate(4.5,8,1.54);
 const x=X-left*481;
 girl({dir:win(.75,8.83)?-1:1,walk:gait,step:left*13,lean:.53*trip+.22*land,tilt:.19*trip,
   lookY:gate(3.8,9),bend:38*land,jump:87*trip,tailTurn:1-.63*slide,
   lead:mixArm('hang','reach',slide),near:mixArm('hip','out',trip),
   rustle:-1.57*slide,mood:pick([0,'happy'],[4.46,'curious'],[5.4,'surprised'],[7.3,'sad'],[9,'wink'],[10.25,'happy'])},x,Y);
 shock(x+72,Y-140,5.51);
 const hurry=gate(6,8.72,.52)+gate(10.24,14.01,.64);
 crab({walk:hurry,direction:t<9.5?-1:1,mood:win(5.11,9.3)?'surprised':'happy',wave:gate(8.44,10.41),lift:gate(6,8)},C-753*gate(6,14,2.7),H-48*arch(5.54,6.12))
});
moment('Vejret på snuden',16,()=>{
 const w=env.world||{},p=gate(.42,15.64,1.68),wind=(w.breeze??.4),gust=gate(3,8.18,1.09);
 const rain=env.squall>.18,cold=env.night>.5,blow=wind>.58;
 const shadeHand=rain||blow?'shade':cold?'shy':[.33,2.62,2.41+.38*sin(11*t),'open'];
 const shiver=cold&&!rain?sin(24*t)*p:0;
 const aw=gate(8.93,14.71,1.29);
 const a=girl({lead:mixArm('hang',shadeHand,p),near:mixArm('hip',cold?'waist':'out',p),
  tilt:gust*(rain?.17:blow?.21:-.16),lean:.15*gust+.025*shiver,sway:5*shiver,
  bend:p*(cold?28:rain?19:8),mood:gust>.6?'sleep':aw>.4?'happy':'neutral',lookY:aw-.56*gust,
  listen:aw,rustle:blow?gust:.21*p});
 if(cold&&!rain){
   for(let j=0;j<4;j++){const v=clamp((t-2.6-j*2.3)/1.95);
     e(a.mouth[0]+41+114*v,a.mouth[1]-62*v,44*v,23*v,'rgba(249,252,255,'+.59*sin(v*PI)+')')}
 }else if(!blow&&!rain){
   for(let i=0;i<4;i++){const q=clamp((t-3.1-i*2.1)/1.18);save(a.head[0]+84+34*q,a.head[1]-41+132*q*q,0,sin(q*PI));
     path('M0 -31Q-30 15 0 14Q27 11 0 -31','#5be5fc','#fff8d8',3);end()}
 }
 crab({mood:gust>.4?'surprised':'happy',wave:aw,lift:gust,dance:blow?gust:0},C-157*gate(6.27,15,2.31),H)
});
moment('Et fnug på næsen',15,()=>{
 const d=phase(.4,5.2),ache=gate(5.46,8.01,.97),sneeze=arch(7.92,8.62),f=phase(8,10.68);
 const p=girl({lead:mixArm('hang','cheek',gate(5.67,9.35,.61)),near:mixArm('hip','out',sneeze),
   mood:pick([0,'neutral'],[3.17,'curious'],[6.1,'sleep'],[8.74,'surprised'],[10.2,'laugh'],[13.65,'neutral']),
   lean:-.19*ache+.49*sneeze,tilt:-.14*ache+.07*sneeze,lookY:-.63*(1-d)+.34*d,lookX:.67,listen:ache,
   bend:41*sneeze,jump:32*arch(7.9,8.29),rustle:1.28*sneeze});
 const x=C+72*gate(8.3,12,.61);
 crab({mood:win(8,11.5)?'surprised':'normal',wave:gate(11.26,13)},x,H-64*arch(8.27,8.98));
 const px=lerp(p.mouth[0]+4,x,d===1?f:0)+(-308+105*sin(6*PI*d))*(1-d);
 const py=lerp(p.mouth[1]-27,H-(env.crowned?183:117),f)-387*(1-d)-128*sin(PI*f);
 save(px,py,1+6*d+11*f,1.38*gate(.1,13.5,.57));sakuraPetal();end();
 if(t>8&&t<9.6){
   for(let i=0;i<11;i++){const v=phase(8.09+i*.017,8.94+i*.036);
     star(lerp(p.mouth[0]+21,C+115,v),p.mouth[1]+(274*seed(i)-44)*v,13*sin(PI*v),cream)}
 }
 shock(C+63,H-158,8.24);heart(C+2,H-138,11.83)
});

