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
function bunting(x,y,w,r){
 if(r<.002)return;
 save(x,y);c.globalAlpha*=r;
 for(const side of [-1,1]){
   line('M'+side*w+' 14v-328','#732b44',12);dot(side*w,-314,18,gold,ink,4)
 }
 line('M'+(-w)+' -292Q0 -175 '+w+' -292',pearl,6);
 for(let j=0;j<=12;j++){
   const v=j/12;
   save(w*(2*v-1),-292+234*v*(1-v),.3-.6*v+.17*sin(3*u+j));
   path('M-25 -5H25L4 53Z',[petal,gold,aqua][j%3],ink,3);dot(1,12,6,pearl);end()
 }
 end()
}
moment('A Place for You',21,()=>{
 const w=env.world||{},level=w.guestLevel||0,missed=w.awayDays>=3;
 const f=gate(.42,20.78,1.34),wave=gate(3.88,10.36,1.39),show=gate(10.21,19.71,1.79);
 const come=missed?ease(.64,4.27):0;
 const x=roamX(827)-(missed?260*(1-come):0);
 const y=roamY(790),k=roamX(1073)+81*nearCamera(),sy=roamY(816);
 const s=roamX(1392)+111*nearCamera(),greet=level>=1?gate(5.3,14.81,1):gate(9.46,13.03,1);
 const invite=gate(11.13,18.42,1.3),high=level>=4;
 if(high)bunting((x+s)/2,y-183,(s-x)*.5+239,f);
 const jump=missed?116*bow(3.33,4.29):0,notice=bow(2.44,3.54);
 const girlPose={mood:jump>3?'laugh':wave>.12?(level?'happy':'shy'):show>.5?'wink':'happy',
   lookX:.7-.72*f+.49*show,lookY:.21+.46*show,lean:.16*notice+.21*show,bend:25*show,
   walk:missed?gate(.54,4.13,.53):0,step:t*9,jump,tilt:.16*notice-.14*wave+.046*sin(t*4)*wave,
   lead:mixArm(mixArm('hang',[1.43+.4*sin(7*t),2.85+.22*sin(t*7),2.88+.62*sin(t*7),'open'],wave),'out',invite),
   near:mixArm('hip',level?'waist':'shy',wave),earLead:notice,listen:wave,energy:.17*wave,leadFront:true};
 const p=girl(girlPose,x,y);
 const hop=level>=1||missed?bow(5.32,6.09)+.53*bow(6.09,6.65):0;
 const cx=lerp(k,level<1?x-149:k-64,gate(1.02,6.11,1.42)),ky=sy-123*hop;
 shade(cx,sy,81);
 crab({shadow:false,direction:1,walk:bow(.92,2.52)+bow(4.62,6.19),lift:greet,wave:greet,
   mood:notice>.6?'surprised':greet>.32?'happy':'normal',glance:sin(t)*.56},cx,ky,1.39);
 const shell=level>=2?ease(7.81,9.3):0,lay=ease(11.17,13.25),down=bow(10.65,14.2);
 const reach=gate(7.6,14.19,.76);
 const arm=[s-108-108*down,sy-62-151*shell*(1-lay)+63*down];
 shade(s,sy,104);
 const friend=sumi(s,sy,{wave:gate(5.4,8.03,.96),reachL:track([s-106,sy-52],arm,reach),
   lookX:-.68+.72*wave,tilt:-.14*down,lookY:.53*down,mood:wave>.23?'happy':'shy',squash:.36*down},1.22);
 if(shell){
   const [px,py]=track(friend.left,[s-241,sy+53],ease(12.13,13.26));
   memento(px,py,1.02*shell*(1-ease(19.2,20.7)),.26-.45*lay);
   star(px+27,py-92,21*bow(9.13,10.52),pearl,t)
 }
 if(level>=3)picnicPillow(k-67,sy+146,1.13*show,.083);
 if(high){confetti(cx,ky,5.58,1.37);confetti(s,sy,13.18,1.2)}
 if(missed||high)heart(p.head[0]+87,p.head[1]-116,6.32,1.2);
 if(level>=1)heart(cx,ky-125,14.39,.94)
});
moment('Just a Crumb',18,()=>{
 const x=roamX(831),y=roamY(805),bx=roamX(1373)+87*nearCamera(),by=roamY(834);
 const down=gate(2.23,16.37,2),lean=gate(4.45,11.44,1.18),dab=gate(6.37,9.27,.64);
 const scrub=sin(t*12)*dab,notice=bow(1.26,2.62),sneeze=bow(10.25,10.91);
 const p=girl({rest:down,tilt:.14*notice-.13*lean+.018*scrub,lookX:.9,lookY:.92,bend:32*lean,
   lean:.43*lean-.23*sneeze,mood:sneeze>.1?'surprised':win(10.96,15.7)?'laugh':lean>.4?'hush':'curious',
   leadFront:true,lead:mixArm('hang',[.59+.09*scrub,.47,.53,'loose'],lean),near:mixArm('hip','cheek',sneeze)},x,y);
 const base=roamX(1043),approach=gate(2.54,14.58,2.31);
 const k=lerp(base,p.lead[0]+57,approach);
 const h=lerp(by,p.lead[1]+75,lean)-92*sneeze;
 shade(k,by,72);crab({walk:bow(2.34,4.71)+bow(12.36,14.64),shadow:false,direction:-1,lift:sneeze,
   glance:-1.3,mood:dab>.17?'sleep':sneeze>.02?'surprised':'happy'},k,h,1.49);
 const fly=phase(10.51,11.57),attention=gate(10.02,16.65,.71);
 const so=sumi(bx,by,{lookX:-1+.93*fly,lookY:.37-.96*attention,tilt:-.26*lean+.22*fly,
   wave:gate(13,16,.47),mood:win(11.3,13.56)?'surprised':fly>.87?'laugh':'happy'},1.22);
 const [cx,cy]=track([k-36,h-58],so.top,fly),hump=sin(PI*fly);
 const crumb=gate(.14,16.98,.59);
 e(cx,cy-233*hump,26*crumb,19*crumb,pearl,ink,4,-.14+fly*9);
 dot(cx-6,cy-235*hump-3,7*crumb,'#bc5556');
 if(lean>.005){
   save(...p.lead,.37+.22*scrub,lean);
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
 const stride=ease(.83,11.43),pickUp=gate(10.49,14.51,.94),turn=bow(10.17,11.8);
 const fox=girl({dir:t<10.96?1:-1,pivot:turn,tailTurn:1-.81*turn,lean:.18+.14*pickUp,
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
 const kx=lerp(roamX(1124)+75*nearCamera(),x+108,nest),sx=lerp(roamX(667)-110*nearCamera(),x-226,nest);
 const cut=gate(13.13,15.9,.45),flit=bow(14.19,14.82);
 const p=girl({rest:lower,cuddle:nest,lean:.1*lower+.03*breathe*quiet,tilt:.12*quiet-.16*flit,
   lookY:.55,lead:'hang',near:mixArm('waist','yawn',yawn),rustle:.15*breathe*nest,listen:cut,
   earLead:flit,tailTurn:1-.54*nest,wind:.15,energy:.02,mood:quiet>.41?(flit>.35?'curious':'sleep'):'happy'},x,b);
 const doze=gate(5.44,20.1,1.3);
 const snore=doze*(.5+.5*sin(u*1.72-.41));
 crab({walk:bow(2.18,5.08)+bow(18.31,21.21),direction:-1,mood:doze>.34?'sleep':'happy',
    lift:.25*snore,glance:-.52},kx,b+35-7*snore,1.38);
 const settle=gate(6.41,19.75,1.95);
 shade(sx,b+41,94);const so=sumi(sx,b+41,{squash:.35*settle+.1*snore,walk:4*nest*(1-nest),
    mood:settle>.4?'sleep':'shy',tilt:.21*settle,lookX:.72,hold:1},1.18);
 // A tiny snore bubble goes looking for somewhere softer to land.
 const q=phase(8.43,14.31),rise=sin(PI*q);
 if(q>0&&q<1){
   const f=smooth((q-.19)/.81),[bx,by]=track([kx-16,b-38],p.ear,f);
   const r=(17+48*rise)*min(1,q*9);
   e(bx,by-176*rise,r,r,'#adebff7d',pearl,4);dot(bx-r*.41,by-176*rise-r*.53,.22*r,pearl)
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
 const edge=(x,y,n,changed,tag)=>{
   const hop=bow(4.79+n,6.43+n)+bow(17.2+n,19.21+n),z=gate(7.21,16.11,1.68);
   const bob=sin(t*6.32+n*2.9),dir=tag?1:-1;
   const walk=gate(8.3,14.46,1.82),d=sin(phase(8.3,14.46)*PI);
   const dx=x+dir*min((s-k)*.25,192)*d,dy=y-127*hop-42*z*abs(bob);
   const fade=1-smooth((hop-.78)/.22);
   shade(dx,y,113,.21*(1-.83*hop));
   save();c.globalAlpha*=fade;
   if(changed){
     const fox=drawFox(c,dx,dy,tag?.97:1.13,u+n,{dir,walk,step:t*9,tilt:-.14+.26*z*bob,mood:'happy',shadow:false});
     if(tag){
       for(const side of [-1,1]){const cx=fox.head[0]+side*63;
         dot(cx,fox.head[1]+17,15,'#ed352a',ink,3);dot(cx-4,fox.head[1]+11,5,pearl)}
     }else memento(fox.head[0]+33,fox.head[1]-43,.49,-.41);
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
   for(let j of [5.26,17.94])burst(x,y-142,t-j-n,207,!tag)
 };
 edge(k,y,0,win(5.6,18.21),true);edge(s,y,1.08,win(6.69,19.29),false);
 shock(a.head[0]+114,a.head[1]-112,6.41);heart(k,y-122,20.78);heart(s,y-196,21.41)
});
}
