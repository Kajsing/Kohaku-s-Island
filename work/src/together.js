// Little unscripted-looking visits, animated at the same scale as the stories.
// Where a hand or an arm holds a prop, draw it from the actual joint position.
{
const pearl='#fff6d2',petal='#ff8da7',aqua='#85ffe0';
const bow=(a,b)=>{const f=phase(a,b);return 4*f*(1-f)};
const track=(a,b,q)=>[lerp(a[0],b[0],q),lerp(a[1],b[1],q)];
globalThis.visitorSeat=(ctx,x,y,time)=>{
  const prior=c,age=t;c=ctx;t=time;
  try{picnicPillow(x,y,.27,-.061)}finally{c=prior;t=age}
};
function memento(x,y,k,turn){
 if(k<.005)return;
 save(x,y,turn,k);
 const shell='M0 4Q-7 12 -23 5L-18 -9Q-82 -39 -57 -74Q-50 -86 -37 -82Q-30 -105 -11 -96Q2 -117 21 -94Q39 -99 44 -82Q68 -83 65 -56Q63 -32 18 -8L24 3Q10 10 0 4Z';
 const g=c.createLinearGradient(0,-95,0,9);
 g.addColorStop(0,pearl);g.addColorStop(.42,petal);g.addColorStop(1,'#c24c7a');
 path(shell,g,ink,5);
 for(let i=-2;i<=2;i++)line('M0 -7Q'+17*i+' -46 '+24*i+' '+(-91+8*abs(i)),pearl,4);
 dot(0,-9,12,'#fcfff5','#a65687',3);end()
}
function confetti(x,y,begin,amount){
 const k=phase(begin,begin+4.4);
 for(let i=0;i<36;i++){
   const h=fract(.618*i),f=clamp((k-h*.15)/.81),s=amount*sin(PI*f);
   if(s<.01)continue;
   const a=x+(h-.5)*1000*f+14*sin(i+18*f),b=y-(236+seed(i)*232)*4*f*(1-f)+37*f;
   e(a,b,(2+abs(9*cos(i+13*f)))*s,14*s,[gold,petal,aqua,pearl][i%4],null,0,6*f+i)
 }
}
function bunting(x,y,w,r,shake,lift){
 if(r<.002)return;
 save(x,y);c.globalAlpha*=r;
 for(const side of [-1,1]){
   line('M'+side*w+' '+(167+lift)+'V-346','#732b44',12);dot(side*w,-346,18,gold,ink,4)
 }
 line('M'+(-w)+' -326Q0 -248 '+w+' -326',pearl,6);
 for(let j=0;j<=12;j++){
   const v=j/12;
   save(w*(2*v-1),-326+156*v*(1-v),.3-.6*v+.17*sin(3*u+j)+.48*shake*sin(13*t-j*.38));
   path('M-25 -5H25L4 53Z',[petal,gold,aqua][j%3],ink,3);dot(1,12,6,pearl);end()
 }
 end()
}
moment('A Place for You',21,()=>{
 const w=env.world||{},level=w.guestLevel||0,missed=w.awayDays>=3;
 const f=gate(.42,20.78,1.34),show=gate(10.21,19.71,1.79);
 const summer=level===2&&!missed,seat=level===3&&!missed,party=level===4&&!missed;
 const wave=missed?gate(4.63,9.74,.94):party?gate(5.36,8.76,.94):seat?gate(2.34,6.42,.97):summer?gate(4.16,7.88,1.12):gate(3.88,10.36,1.39);
 const come=missed?ease(.64,4.27):0;
 const close=nearCamera(),x=roamX(827)-207*close-(missed?260*(1-come):0);
 const y=roamY(790),k=roamX(1073)+56*close,sy=roamY(816)-28*close;
 const s=roamX(1392)+268*close,greet=level>=1?gate(5.3,14.81,1):gate(9.46,13.03,1);
 const invite=gate(11.13,18.42,1.3);
 const leap=party?bow(5.51,6.72):0;
 const spring=party?bow(5.04,5.51)+.67*bow(6.72,7.28):0;
 const height=194*(1-nearCamera())+105*nearCamera();
 if(party)bunting((x+s)/2,y-334-height,(s-x)*.5+239,f,gate(6.71,8.11,.25),height);
 const jump=missed?116*bow(3.33,4.29):137*leap,notice=bow(2.44,3.54);
 const girlPose={mood:jump>3?'laugh':wave>.12?(level?'happy':'shy'):show>.5?'wink':'happy',
   lookX:.7-.72*f+.49*show-(level?0:.89*notice),lookY:.21+.46*show+.63*notice,
   lean:(level?.16:-.12)*notice+.21*show,bend:25*show+22*notice+49*spring,
   walk:missed?gate(.54,4.13,.53):0,step:t*9,jump,tilt:.16*notice-.14*wave+.046*sin(t*4)*wave,
   lead:mixArm(mixArm('hang',[1.43+.4*sin(7*t),2.85+.22*sin(t*7),2.88+.62*sin(t*7),'open'],wave),'out',invite),
   near:mixArm('hip',level?'waist':'shy',wave),earLead:notice,listen:wave,energy:.17*wave+.62*leap,rustle:leap-.66*spring,leadFront:true};
 const p=girl(girlPose,x,y);
 const inspect=summer?ease(10.21,13.07)-ease(16.1,19.44):0;
 const perch=seat?ease(13.13,14.27)-ease(17.16,18.3):0;
 const landing=seat?bow(14.27,14.81)+.44*bow(14.81,15.25):0;
 const chase=missed?ease(1.74,5.21)-ease(7.14,10.64):0;
 const hop=missed?bow(2.03,2.81)+.76*bow(2.81,3.63)+bow(3.63,4.42)+.45*bow(4.42,5.21):
   party?1.39*leap:seat?1.34*bow(13.13,14.27)+.86*bow(17.16,18.3):summer?.39*bow(12.37,13.16):
   level===1?bow(5.32,6.09)+.53*bow(6.09,6.65):0;
 const padX=k-255+70*close,padY=sy+52-4*close;
 if(level>=3)picnicPillow(padX,padY,1.13*show,.083,landing+.19*perch);
 const origin=lerp(k,level<1?x-149:k-64,gate(1.02,6.11,1.42));
 const cx=lerp(lerp(origin,max(k,s-398),inspect),padX,perch)+(296-211*close)*chase;
 const ground=sy+31*inspect+chase*(islandY(867)-sy)+perch*(padY-73-sy+28*landing);
 const ky=ground-123*hop+19*spring;
 shade(cx,ground,81);
 crab({shadow:false,direction:summer&&t>17.35||missed&&t>5.51?-1:1,walk:clamp(bow(.92,2.52)+bow(4.62,6.19)+sin(PI*inspect)+sin(PI*chase)),
   lift:summer?greet*(1-inspect):party?leap:seat?perch:greet,wave,
   balance:summer?{x:60,y:-38,f:gate(13.23,17.35,1.34)}:undefined,
   mood:notice>.6||landing>.34?'surprised':greet>.32||inspect>.4||perch>.45?'happy':'normal',
   glance:sin(t)*.56+.86*inspect},cx,ky,1.39);
 const shell=level>=2?ease(7.81,9.3):0,lay=ease(11.17,13.25),down=bow(10.65,14.2);
 const reach=gate(7.6,14.19,.76);
 const arm=[s-108-108*down,sy-62-151*shell*(1-lay)+63*down];
 shade(s,sy,104);
 const friend=sumi(s,sy-153*leap+22*spring,{wave:gate(5.4,8.03,.96),reachL:track([s-106,sy-52-153*leap+22*spring],arm,reach),
   lookX:-.68+.72*wave,tilt:-.14*down,lookY:.53*down,mood:wave>.23?'happy':'shy',squash:.36*down+.61*spring-.41*leap},1.22);
 if(shell){
   const [px,py]=track(friend.left,[s-241,sy+53],ease(12.13,13.26));
   const carry=summer?ease(19.23,20.81):0;
   const gift=summer?gate(13.23,17.35,1.34):0;
   const [mx,my]=track([px,py],[cx+84,ky-49],gift);
   memento(mx+69*carry,my+carry*68/actorSize-63*sin(PI*gift),1.02*shell*(1-ease(19.36,20.72)),.26-.45*lay+.72*carry);
   if(summer)seaLace(px,py-39/actorSize,168,.8*gate(12.89,14.53,.61)+gate(18.64,20.98,.83),122);
   star(px+27,py-92,21*bow(9.13,10.52),pearl,t)
 }
 if(party)confetti(k,sy-116,5.21,1.72);
 if(missed||party)heart(p.head[0]+87,p.head[1]-116,6.32,1.2);
 if(level>=1)heart(cx,ky-125,14.39,level===1?1.64:1.04)
});
moment('Just a Crumb',18,()=>{
 const x=roamX(831),y=roamY(805),bx=roamX(1373)+87*nearCamera(),by=roamY(834);
 const down=gate(2.23,16.37,2),lean=gate(4.45,11.44,1.18),dab=gate(6.37,9.27,.64);
 const scrub=sin((t-6.37)*8.6)*dab,notice=bow(1.26,2.62),sneeze=bow(10.25,10.91);
 // Anchor Kani at the middle of the stroke while the cloth moves over him.
 const pose=(stroke,measure=false)=>({measure,rest:down,tilt:.14*notice-.13*lean+.018*stroke,lookX:.9,lookY:.92,bend:32*lean,
   lean:.43*lean-.23*sneeze,mood:sneeze>.1?'surprised':win(10.96,15.7)?'laugh':lean>.4?'hush':'curious',
   leadFront:true,lead:mixArm('hang',[.59+.26*stroke,.47+.19*stroke,.53,'loose'],lean),near:mixArm('hip','cheek',sneeze)});
 const p=girl(pose(scrub),x,y),middle=dab?girl(pose(0,true),x,y):p;
 const base=roamX(1043),approach=gate(2.54,14.58,2.31);
 const k=lerp(base,middle.lead[0]+55,approach);
 const h=lerp(by,middle.lead[1]+75,lean)-92*sneeze;
 shade(k,by,72);crab({walk:bow(2.34,4.71)+bow(12.36,14.64),shadow:false,direction:-1,lift:sneeze,
   glance:-1.3,mood:dab>.17?'sleep':sneeze>.02?'surprised':'happy'},k,h,1.49);
 const fly=phase(10.51,11.57),attention=gate(10.02,16.65,.71);
 const so=sumi(bx,by,{lookX:-1+.93*fly,lookY:.37-.96*attention,tilt:-.26*lean+.22*fly,
   wave:gate(13,16,.47),mood:win(11.3,13.56)?'surprised':fly>.87?'laugh':'happy'},1.22);
 const [cx,cy]=track([k-36,h-58],so.top,fly),hump=sin(PI*fly),height=261*hump;
 const crumb=gate(.14,16.98,.59);
 e(cx,cy-height,(26+13*hump)*crumb,(19+13*hump)*crumb,pearl,ink,5+9*hump,-.14+fly*9);
 dot(cx-6,cy-height-3,8*crumb,'#bc5556');
 if(lean>.005){
   save(...p.lead,.18-.43*scrub,.88*lean);
   path('M-13 -21Q35 -45 48 -13L39 49Q8 23 -16 42Z','#ecfff9','#755376',4);
   line('M-11 24Q6 10 43 32','#ff7480',6);end()
 }
 shock(bx+111,by-207,11.57);heart(k,h-131,13.35,.86)
});
function shellPrint(x,y,turn,k,colour){
 if(k<.005)return;
 save(x,y,turn,k);
 e(0,0,26,15,colour,'#fff5b4',2.4);
 for(let i=0;i<4;i++)e(-23+i*15,-19+4*abs(1.5-i),6,9,colour,pearl,1.8);
 end()
}
moment('Following the Prints',19,()=>{
 const back=(env.world?.imprintDays??-1)>=2;
 const l=roamX(598),r=roamX(1480),y=roamY(842),colour=back?'#57e5e6':'#974752';
 const pos=q=>[lerp(l,r,q),y+53*sin(3*PI*q)-66*q];
 const lead=ease(1,12),hunt=ease(3.2,15.2),catchUp=ease(5.36,17.26);
 const [x,b]=pos(.11+.83*lead),[a,h]=pos(.055+.73*hunt),[sx,sy]=pos(.58*catchUp);
 for(let i=0;i<15;i++){
   const u=i/15,at=pos(u);
   const v=gate(.42+i*.18,14.4+i*.29,1.27),f=1-smooth(abs(u-.73*hunt)/.13);
   if(back)glow(at[0],at[1],88,aqua,.44*f*v);
   shellPrint(at[0],at[1]+(i%2?25:-17),1.41+.34*cos(3*PI*u),v*(1.16+.38*f),f>.21?aqua:colour)
 }
 const wipe=phase(13.13,18.76);
 const [washX,washY]=pos(wipe);
 seaLace(washX,washY-31-4/actorSize,366,gate(12.62,18.96,.68),141);
 const stride=ease(.83,11.43),pickUp=gate(10.49,14.51,.94),turn=bow(10.17,11.8);
 const fox=girl({dir:t<10.96?1:-1,pivot:turn,tailTurn:1-.09*turn,tailAngle:.21*turn,lean:.18+.14*pickUp,
   mood:win(11,14)?'surprised':t>14?'laugh':'curious',walk:gate(.95,12,1.3),step:stride*PI*17,watchStep:pickUp,
   lookY:.91,lookX:.92,lead:mixArm('hang','point',pickUp),near:'hip',lockLead:pickUp},x,b-105);
 const jump=gate(3.21,15.2,1.2)*abs(sin(hunt*PI*12));
 shade(a,h+8,78,.22-.17*jump);
 crab({direction:1,mood:jump>.78?'surprised':'happy',wave:gate(14.86,17.42),lift:jump,walk:jump,shadow:false},a,h+8-105*jump,1.41);
 const shift=sin(catchUp*PI*17),pounce=gate(5.36,17.26,1)*abs(shift);
 shade(sx,sy+84,96);
 const so=sumi(sx,sy+84-pounce*58,{walk:pounce,mood:t>15?'laugh':'happy',tilt:.16*shift,lookX:.96,
   lookY:.68,wave:gate(16.34,18.55,.61)},1.12);
 if(back)star(so.top[0],so.top[1]-59,31*bow(14.48,17.94),aqua,t);
 shock(fox.head[0]-137,fox.head[1]-74,11.86);heart(a,h-106,16.58,.85)
});
moment('Three Slow Breaths',23,()=>{
 const x=roamX(941),b=roamY(811),lower=gate(.48,22.58,2.4),quiet=gate(4.46,19.81,2.05);
 const yawn=bow(2.23,4.35),nest=gate(2.18,21.21,2.9),breathe=sin(u*1.72);
 const wake=gate(16.34,18.55,.61),nudge=bow(17.16,18.12),startle=bow(17.83,18.48);
 const stay=ease(2.18,5.08)-ease(19.21,21.73);
 const first=ease(2.18,5.08)-ease(18.14,20.36);
 const kx=lerp(roamX(1124)+75*nearCamera(),x+108,stay),sx=lerp(roamX(667)-110*nearCamera(),x-226,first);
 const cut=gate(13.13,15.9,.45),flit=bow(14.19,14.82);
 const p=girl({rest:lower,cuddle:nest,lean:.1*lower+.03*breathe*quiet,tilt:.12*quiet-.16*flit,
   lookY:.55,lead:'hang',near:mixArm('waist','yawn',yawn),rustle:.15*breathe*nest,listen:cut,
   earLead:flit,tailTurn:1-.54*nest,wind:.15,energy:.02,mood:quiet>.41?(flit>.35?'curious':'sleep'):'happy'},x,b);
 const doze=gate(5.44,18.42,1.03);
 const snore=doze*(.5+.5*sin(u*1.72-.41));
 crab({walk:bow(2.18,5.08)+bow(19.21,21.73),direction:-1,mood:startle>.14?'surprised':doze>.34?'sleep':'happy',
    lift:.25*snore+.61*startle,glance:-.52},kx,b+35-7*snore-36*startle,1.38);
 const settle=gate(6.41,17.04,1.44);
 const wakeHand=track([sx+38,b-27],[kx-55,b+2],nudge);
 shade(sx,b+41,94);const so=sumi(sx+18*wake,b+41,{squash:.35*settle+.1*snore,walk:4*first*(1-first),
    reachR:wake?wakeHand:null,mood:settle>.4?'sleep':wake>.23?'happy':'shy',tilt:.21*settle-.21*wake,lookX:.72,hold:1},1.18);
 // A tiny snore bubble goes looking for somewhere softer to land.
 const q=phase(8.43,14.31),rise=sin(PI*q);
 if(q>0&&q<1){
   const f=smooth((q-.19)/.81),[near,by]=track([kx-16,b-38],p.ear,f);
   const r=(17+48*rise)*min(1,q*9),bx=near+113*rise;
   if(env.world?.season==='spring'&&env.world.guestLevel>=2){
     const fall=1-q;
     save(p.ear[0]+(296+127*sin(13*q))*fall,p.ear[1]-543*fall-12*sin(14*q),6*q,1.61*smooth(q*7));
     sakuraPetal(true);end()
   }else{
     save(bx,by-176*rise,0,r/60);
     e(0,0,60,60,'#adebff92','#2867b8',8);
     line('M-51 -12Q-39 -54 7 -51',pearl,9);dot(27,-38,7,'#fff');end()
   }
 }
 burst(...p.ear,t-14.27,99,true);
 for(let i=0;i<3;i++)heart(...[[so.top[0],so.top[1]-41],[p.head[0],p.head[1]-147],[kx,b-112]][i],16.2+i*.34,.78)
});
moment('A Little Too Much Magic',24,()=>{
 const x=roamX(681),b=roamY(789),k=roamX(1058),s=roamX(1422)+114*nearCamera(),y=roamY(826);
 const focus=gate(.73,6.12,1.71),surprise=bow(5.6,7.53),undo=gate(15.6,20.78,1.83);
 const wand=focus+undo;
 const a=girl({mood:surprise>.25?'surprised':win(9.4,15.43)?'laugh':undo>.12?'hush':'happy',lookX:1,
   lead:mixArm('hip','spell',wand),near:mixArm('hang','surprise',surprise),
   tilt:-.23*surprise+.08*sin(t*4)*wand,lean:.13*wand-.19*surprise,lookY:.42,energy:.1*wand},x,b);
 const spooky=env.world?.festival==='pumpkins';
 const gap=max(0,(s-k-(spooky?243:252))*.5);
 const scare=spooky?gate(11.16,13.43,.67):0;
 let friendX;
 const edge=(x,y,n,changed,tag)=>{
   const hop=bow(4.79+n,6.43+n)+bow(17.2+n,19.21+n),z=gate(7.21,16.11,1.68);
   const bob=sin(t*6.32+n*2.9),dir=tag?1:-1;
   const crouch=bow(8.08+.36*n,9.42+.36*n);
   const reach=ease(9.12+n*.41,11.02+n*.41),retreat=ease(12.9+n*.26,14.82+n*.26);
   const walk=gate(9.1+n*.41,11.05+n*.41,.36)+gate(12.88+n*.26,14.84+n*.26,.31);
   const flinch=spooky?0:bow(12.14+.09*n,12.86+.09*n);
   const distance=gap*(reach-retreat)-108*(spooky?0:gate(12.14+.09*n,14.18,.69));
   const dx=x+dir*distance,dy=y-127*hop-108*flinch-31*bow(7.23+n*.23,7.99+n*.23)-(spooky&&tag?76*bow(11.71,12.44):0);
   if(tag)friendX=dx;
   const wave=gate(11.57,12.99,.28);
   const fade=1-smooth((hop-.78)/.22);
   shade(dx,y,113,.21*(1-.83*hop));
   save();c.globalAlpha*=fade;
   if(changed){
     if(spooky)glow(dx,dy-93,216,'#ff8b23',.88*z);
     const fox=drawFox(c,dx,dy,tag?.97:1.13,u+n,{dir,walk,step:distance*TAU/(112*(tag?.97:1.13)),crouch,seaFriend:!tag,
       wave:tag?0:wave,tilt:-.14+.21*z*bob+.41*crouch-.16*flinch,mood:flinch>.24?'surprised':'happy',shadow:false});
     if(tag){
       for(const side of [-1,1]){
         save(fox.head[0]+side*87,fox.head[1]+12-14*wave,side*(.29+.17*bob),side,1);
         line('M-25 16L-13 12L0 0',ink,11);line('M-25 16L-13 12L0 0','#e94831',7);
         path('M-19 -23L-2 -10L13 -31C40 8 4 25 -15 12Q-28 1 -19 -23Z','#ff4727',ink,4);
         dot(-11,-1,5,pearl);end()
       }
     }else{
       memento(fox.head[0]+33,fox.head[1]-43,.49,-.41);
       if(scare>.01){
         // A magical fourth tail flicks around the two sets of paws.
         save(dx+31,y-42,0,scare*(dx+31-friendX)/273,scare);
         const plume='M3 -2C-35 42 -146 -17 -235 0Q-316 12 -330 -38Q-344 -75 -317 -82Q-372 -82 -363 -11C-352 78 -219 48 -139 47Q-28 55 3 -2Z';
         path(plume,'#9840be',ink,5);
         save();c.clip(new Path2D(plume));
         path('M-397 -108H-262V-37L-328 -6L-311 3L-378 13Z','#ffebbb');end();
         line('M-343 -4Q-340 49 -211 31','#edbafb',9);end()
       }
     }
     if(spooky)glow(fox.head[0]+8,fox.head[1]+13,112,'#ffb747',.32*z);
   }else if(tag)crab({direction:1,shadow:false,lift:hop,wave:gate(19.65,22.43),mood:hop>.08?'surprised':'happy'},dx,dy,1.47);
   else sumi(dx,dy,{wave:gate(20.27,23.18),mood:hop>.08?'surprised':'happy',lookX:-1},1.24);
   end();
   const start=(t<12?3.11:15.74)+n,fly=phase(start,start+2.42);
   if(fly>0&&fly<1){
     for(let i=0;i<24;i++){
       const f=clamp(fly-i*.011),[cx,cy]=track(a.lead,[x,y-131],f);
       const ly=cy-176*sin(f*PI);
       star(cx,ly+(i?sin(i+u*5)*22:0),(i?9:35)*sin(PI*f),tag?gold:aqua,u+i)
     }
   }
   for(let j of [5.26,17.94]){
     if(spooky){
       const flash=bow(j+n-.16,j+n+.76);
       glow(x,y-118,282,tag?'#ffcd70':'#f8baff',.9*flash);
       star(x,y-119,107*flash,pearl,u+n)
     }
     burst(x,y-142,t-j-n,spooky?281:207,!tag)
   }
 };
 edge(k,y,0,win(5.6,18.21),true);edge(s,y,1.08,win(6.69,19.29),false);
 shock(a.head[0]+114,a.head[1]-112,6.41);heart(k,y-122,20.78);heart(s,y-196,21.41)
});
}
