// Five visits, each with a separate rhythm for each companion. On a
// return visit they borrow each other's pastimes. No timer owns the actors.
{
 const milk='#fff9da',plum='#512c4e',aqua='#77e6e2';
 function pearl(x,y,s=1){
   if(s<.01)return;
   glow(x,y,54*s,'#63ffff',.51);
   dot(x,y,24*s,'#75bfda',plum,4.2*s);dot(x-3*s,y-5*s,18*s,'#defbf8');dot(x-9*s,y-12*s,7*s,'#fff')
 }
 function sprout(x,y,s,a){
   save(x,y,a,s);
   path('M0 0Q-90 -11 -56 -64Q-19 -72 0 0Q3 -62 60 -69Q70 -7 0 0','#9bd858','#285540',5);
   line('M-42 -46L0 0L45 -50','#3b8c5c',6);end()
 }
 growingShoot=(route,q)=>{
   if(floor((env.world?.shoreDays||0)/4)%5)return;
   const settle=smooth((q-.33)/.67);
   const x=islandX(1012),y=islandY(862);
   const h=198*(1-settle)+14*settle/actorSize;
   save();c.globalAlpha*=1-smooth((q-.74)/.26);
   line('M'+x+' '+y+'v-'+h,'#3f7040',7);
   sprout(x,y-h,1-.48*settle,.15*sin(3*(17+route.age)));end()
 };
 function nap(x,y,w,b){
   const f=fract((t+b)*.43);
   if(w<.01)return;
   save(x+23*sin(5*f),y-84*f);c.globalAlpha*=w*sin(PI*f);
   const north=env.world?.event==='aurora';
   if(north)glow(0,0,99,'#4affbb',.79);
   dot(0,0,9+(north?39:26)*f,north?'#1fffaf88':'#91ffff54',milk,north?6:4);dot(-8,-9,6,milk);end()
 }
 function drum(x,y,d){
   save(x,y,0,.92,1-.16*d);path('M-54 -57L-42 -4Q0 21 42 -4L54 -57','#f45c40',ink,4);
   line('M-44 -53L-28 -5L-9 -52L10 -3L30 -52L42 -7',gold,7);
   e(0,-57,54,18,milk,ink,4);end()
 }
 function regalBounce(){
   return env.glowingCrown?22*arch(15.91,16.18)-48*arch(16.18,16.8):0
 }
 function quietCrab(id,x,y,beat){
   const a=gate(1.09,7.36,.98),b=gate(7.32,15.92,1.3);
   const p={direction:-1,mood:'normal'},q=.5+.5*cos(t*5.7);
   const wave=gate(5.62,8.05,.69)*beat;
   let dx=0,dy=0,paint=()=>{};
   if(id===0){ // a coconut drum, then a late final tap
     const soft=gate(9.64,15.95,.8),caution=gate(9.71,13.72,.69),d=lerp((1-q)*a+.77*ease(11.25,13.43),-.67,caution),z=max(a,ease(1,2)-ease(14,15.5));
     const north=env.world?.event==='aurora'?gate(1.33,15.92,1.2):0;
     p.rim=.82*north;p.direction=soft>.37?1:-1;p.glance=1.46*soft;
     p.lift=max(0,d)*(1-soft)+.57*caution;p.dance=a*.65*(1-caution);p.mood=caution>.6?'surprised':soft>.35?'sly':d>.5?'happy':'normal';
     paint=()=>{save(x-113,y,0,z);
       const lay=ease(11.98,13.61),px=lerp(-10,-52,lay),py=lerp(-129+83*d,-76,lay);
       if(north>0)glow(-12,-79,185,'#56ffcf',.54*north);
       drum(0,0,max(0,d)*(1-lay));
       if(north>0){save();c.globalAlpha*=north;line('M-51 -60Q-18 -86 47 -65','#9dffed',8);end()}
       glow(px,py,132,'#5fffea',max(north*.51,caution*.75));
       line('M'+(63-23*lay)+' '+(-48-14*lay)+'L'+px+' '+py,plum,8);dot(px,py,19,'#e77745','#381a3d',7);dot(px-5,py-5,6,milk);
       if(caution>0||north>0){
         const shine=max(caution,north*.91);
         dot(px-4,py-5,10*shine,'#fcfff5');
         star(px-11,py-16,33*shine,'#94ffdf',.12*u)
       }
       if(d>.61&&t<9)star(-28,-96,33*(d-.61)*2,milk,.22);end();if(t>11.8)nap(x+96,y-122,.5*soft,1.48)}
   }else if(id===1){ // balance a pearl, catch it behind his back
     const f=ease(4.44,6.41),g=ease(10.98,13.12),still=gate(9.55,11.29,.34);
     p.glance=-1.2+2.4*(f-g)-2.36*still;p.lift=a+b;p.mood=win(4.8,7.8)||still>.44?'surprised':'sly';
     p.grip={x:58,y:-85,amount:still};
     const give=arch(6.35,7.01)+arch(13.04,13.72);
     dy=17*give+regalBounce();
     if(env.glowingCrown&&t>15.08){
       p.glance=0;p.lift=max(p.lift,gate(15.94,16.97,.24));p.mood=t<16.15?'surprised':'happy';
     }
     p.balance={f:gate(5.78,11.44,.52),x:89,y:-57+13*give};
     p.pat={amount:gate(1.37,4.76,.66)+gate(12.55,15.22,.53),x:89,y:-57+13*give};
     paint=()=>{
       const px=x+119*(2*(f-g)-1),py=y-97+dy-149*(arch(4.44,6.41)+arch(10.98,13.12));
       pearl(px,py,gate(1.2,15,.71)*1.3);
       const shine=arch(13.14,14.85);
       if(shine>0){
         const q=ease(13.66,14.93),lx=lerp(px,x,q),ly=py-29-102*q-47*sin(PI*q);
         glow(lx,ly,108,gold,.78*shine);
         star(lx,ly,47*shine,gold,t);star(lx,ly,31*shine,cream,t)
       }
     }
   }else if(id===2){ // count the little dunes, finally climb one
     const r=gate(2.2,15.1,2.25),gust=env.crowned?gate(9.02,13.43,1.03):0;
     const catchIt=env.crowned?gate(9.36,11.93,.74):0;
     dx=-173*r+57*gust;dy=-102*r-52*arch(3.21,4.42)-24*arch(12.88,14.01)+31*gust-46*arch(9.06,9.79)*gust;
     p.crownLift=73*catchIt;p.crownTilt=-.44*catchIt;
     p.grip={x:56,y:-129,amount:catchIt};p.lift=catchIt;
     p.walk=arch(2.2,4.45)+arch(12.85,15.1);p.wave=gate(6,9,1.2);p.direction=t>11?1:-1;p.glance=gate(4.21,10.15,1)*1.48;p.mood=win(5.3,7.41)?'surprised':'happy';
     if(gust){
       if(catchIt>.36)p.mood='surprised';
       for(let i=0;i<17;i++){
         const j=phase(8.67+i*.092,10.36+i*.104),a=sin(PI*j);
         if(a>0)dot(x-217+361*j,y-77-77*a+29*seed(i)*j,9*a,'#ffb95a','#c98337',2)
       }
     }
     save(x-176+35*gust,y,0,gate(.5,16,1.5),(1.29-.41*gust)*gate(.5,16,1.5));path('M-121 2Q-72 -28 -52 -61T52 -63L121 1Z','#ffc05d','#a15b3c',5);
     path('M7 -77Q42 -83 53 -64L121 1L11 -11Q42 -44 7 -77Z','#b66332');
     line('M-48 -57Q-3 -93 49 -62',milk,7);end()
   }else if(id===3){ // a shell becomes a hat and wriggles away
     const a=gate(1.84,12.55,2.06),borrow=gate(.42,12.98,1.51),shelf=!!(env.world?.reef&2);
     p.mood=win(6.29,11.67)?'surprised':'sly';p.lift=a;dy=-49*arch(6.33,7.16);
     paint=()=>{
       const f=shelf?borrow:1,fall=sin(PI*f);
       save(lerp(islandX(1571),x-137*(1-a),f),lerp(islandY(698),y+dy-105*a-95*(arch(1.84,3.9)+arch(10.49,12.55)),f)-139*fall,.16*sin(t*4)*f,lerp(.215/actorSize,gate(.1,13.14,.91)*.81,f));
       strandpost.shell(c,0,0,1,u,gate(5.51,11.53,.91));end();shock(x+114,y-156,6.29,1,.76)}
   }else{ // rests with one eye on Sumi
     const doze=gate(1.52,12.29,1.15)*(1-wave);
     p.mood=doze>.3?'sleep':wave>.4?'surprised':'happy';p.glance=wave;p.wave=b*(1-doze);dy=-33*arch(5.83,6.51)*beat;
     paint=()=>nap(x-58,y-87,doze,.6)
   }
   crab(p,x+dx,y+dy,B);paint()
 }
 function quietSumi(id,x,y,beat,stick){
   const a=gate(1.39,15.77,1.65),b=gate(4.13,11.97,1.41),r=sin(t*3);
   const p={lookX:-.6,mood:'happy'};
   let dx=0,dy=0,paint=()=>{};
   if(id===0){ // hold a beach shoot next to her own head
     const plant=stick?.plant,put=plant?ease(12.45,14.39):0,curl=plant?gate(11.62,12.76,.49):0;
     const size=plant?ease(2,5.1):gate(2,15,2.6),top=87+111*size;
     const xx=lerp(x+136+37*curl,islandX(1012),put),yy=lerp(y+27*curl,plant?islandY(862):y,put)-282*sin(PI*put);
     const toss=plant?gate(12.54,13.85,.56):0,follow=plant?gate(12.84,16.83,1.02):0;
     p.lookY=.81-1.6*size+.97*put;p.lookX=1-2*put;
     p.reachR=[lerp(max(x+91,xx),x+92,toss),lerp(yy-69,y-209,toss)];
     if(plant&&t>=13.14)p.reachR=[x+92,y-69-140*(1-ease(13.14,13.93))];
     p.reachL=[x-96-98*follow,y-62-53*follow-79*arch(12.84,13.99)];
     p.squash=-.54*gate(6,10,1.75)+.48*curl-.26*toss;p.tilt=.23*curl-.2*toss;p.mood=win(5,9.7)?'surprised':'happy';
     paint=()=>{save();c.globalAlpha*=max(a,put);if(put>.01)glow(xx,yy-top,137,'#c6fb77',.44*put);line('M'+xx+' '+yy+'v-'+top,'#3f7040',7);sprout(xx,yy-top,1,.15*r);end()}
   }else if(id===1){ // nod off, hear the drum, pick up the rhythm
     const awake=gate(3.48,11.64,1.37),q=-cos(t*5.7);
     p.mood=awake<.43?'sleep':t<5?'surprised':'happy';p.wave=.74*awake;
     p.tilt=.28*(1-awake)+.26*awake*q;p.squash=.59*(1-awake)+.35*q*awake;dy+=16*awake*q;
     paint=()=>nap(x+64,y-97,a*(1-awake),0)
   }else if(id===2){ // fold a paper boat, let it travel a little way
     const f=ease(5.08,7.41),g=ease(10.47,stick?13.52:14.16),lift=gate(2.84,10.98,1.3);
     const heave=gate(9.4,11.52,.8);
     const xx=lerp(x-148,stick?.[0]??x-306,g),shore=stick?.[1]??y-15;
     const bend=v=>stick?-(51/actorSize)*sin(PI*v)*(1+.47*cos(PI*v)):0;
     const yy=lerp(y-68-87*lift,shore+33-36*g,ease(9.71,10.81))+8*r*g+bend(1-g);
     const crease=gate(4.41,7.99,.74),press=smooth((f-.18)/.5);
     p.reachR=[lerp(x+44,x+8-145*press,crease),lerp(y-72,yy-160+119*press,crease)];
     p.squash=.31*arch(5.59,6.6);p.tilt=-.18*crease;
     p.reachL=[lerp(x-126,xx+46,heave),lerp(y-64-73*lift+26*g,yy-5,heave)];p.lookY=.72*g-.68*lift;p.hold=1;p.mood=g>.5?'laugh':'shy';
     paint=()=>{
       const shelf=!!(env.world?.reef&4),away=stick?ease(2.08,3.83)-ease(15.79,16.88):gate(2.08,16.78,1.75);
       const z=shelf?away:gate(2.85,16.22,.81),a=shelf?away:1;
       if(stick){
         const water=gate(9.42,16.34,1.08);
         if(water>0){save();c.globalAlpha*=water;
           const span=x-stick[0]-148,channel=new Path2D();
           const edge=(v,sign)=>[stick[0]+span*v,stick[1]+7+35*v+bend(v)+sign*55];
           channel.moveTo(...edge(0,-1));
           for(let j=1;j<=32;j++)channel.lineTo(...edge(j/32,-1));
           channel.bezierCurveTo(x-25,stick[1]-14,x-26,stick[1]+98,...edge(1,1));
           for(let j=31;j>=0;j--)channel.lineTo(...edge(j/32,1));
           channel.bezierCurveTo(stick[0]-119,stick[1]+62,stick[0]-119,stick[1]-48,...edge(0,-1));
           path(channel,'#36b3bbb7','#93f8f6',4);
           for(let j=0;j<20;j++){const v=seed(j);e(stick[0]+span*v+10*r,stick[1]+35*v+bend(v)-23+62*seed(j+.71),34,3,'#ecffff61')}
           end()}
       }
       const clasp=stick?gate(13.32,15.98,.59):0,read=stick?gate(13.81,15.76,.51):0;
       const boatX=lerp(islandX(1502),lerp(xx,stick?stick[2][0]+102:xx,clasp),a);
       const boatY=lerp(islandY(680),lerp(yy,stick?stick[2][1]+32:yy,clasp),a)-97*sin(PI*a);
       const size=.84+.63*gate(4.18,9.97,.94)+.41*read;
       strandpost.letter(c,boatX,boatY,lerp(.16/actorSize,size*z,a),f*(1-read)*(1-ease(stick?16.32:15.1,stick?16.92:16.32)),1,false);
       if(g>.01)e(xx,yy+12,105*g*z,14*g*z,null,'#fff6d3',4)
     }
   }else if(id===3){ // let one arm sneak up on Kani
     const f=gate(3.89,11.88,2.62);dx=-f*max(0,x-beat-245);
     p.walk=arch(3.89,6.51)+arch(9.26,11.88);p.reachL=[x+dx-118-59*f,y-66-31*f+16*r*f];
     p.tilt=-.32*f;p.mood=f>.92?'laugh':'shy';p.hold=.88;p.moonRim=.91*f;
     paint=()=>{
       const [tx,ty]=p.reachL;
       glow(tx,ty,77,'#98fff7',.47*f);
       heart(x+dx-122,y-147,8.21,1)
     }
   }else{ // a little crescent of starfish
     const spin=phase(1.7,14.7)*PI*1.6;
     p.moonRim=.95*a;p.wave=b;p.lookY=-.91+1.54*gate(11.51,14.35,.61);p.tilt=.16*r;
     const northern=env.world?.event==='aurora'?sin(PI*env.world.phase):0;
     paint=()=>{for(const dir of [-1,1])glow(x+101*dir,y-75,103,'#5edbff',a*(.27+.11*sin(spin+dir)));
       for(let i=-1;i<2;i++){
       const angle=spin+2.09*i;
       const catchIt=i===1?ease(11.57,12.77):0,away=i===1&&env.glowingCrown?ease(13.58,14.86):0;
       const xx=lerp(lerp(x+118*cos(angle),x-84,catchIt),islandX(1307),away);
       const yy=lerp(lerp(y-224+54*sin(angle),y-72,catchIt),islandY(676),away)-214*sin(PI*away);
       const bright=gate(.87+.31*i,16+.2*i,1.7)*.55;
       save(xx,yy,angle,bright*(1-away));
       glow(0,-54,159,'#6be1ff',.35);if(northern>.01)glow(0,-65,176,'#06ff92',.8*northern);
       strandpost.glow(c,0,0,1,u);star(0,-29,49,'#fff',-angle);dot(0,-29,19,'#fff');
       if(northern>.01)star(-16,-109,37*northern,'#8affbd',.25);
       end()}
       if(env.glowingCrown&&t>=14.86){
         const fly=ease(14.86,16.01),cx=lerp(islandX(1307),beat,fly);
         const cy=lerp(islandY(676),islandY(836)+regalBounce()-(76+2*sin(3.8*u))*B,fly)-161*sin(PI*fly);
         globalThis.wearKaniCrown(cx,cy,lerp(.25/actorSize,.78*B,fly),.16*(1-fly)-.38*sin(PI*fly));
         glow(cx,cy,149,'#79efff',.78*(1-ease(15.61,16.57)));star(cx,cy-24,41*arch(14.86,16.49),milk,.44)
       }
     }
   }
   shade(x+dx,y,93,.19);sumi(x+dx,y+dy,p,1.08);paint()
 }
 const pauses=['One More Page','A Sunny Snooze','The Last Breeze','How Deep Is It?','A View of the Sea'];
 for(let id=0;id<5;id++)moment(pauses[id],17,()=>{
   const near=nearCamera(),w=env.world||{};
   const step=gate(1.52,16.75,1.31),rest=gate(1.1,16.53,1.9);
   // One, two and finally three stools. Close-ups let the friends sit
   // beside the rocks, leaving room for Kohaku's tails.
   const seats=w.seats||1,group=id===4;
   const xx=group?lerp(1120,728,near):[627+148*(1-near),844,713,540][id]+near*71;
   const x=islandX(xx),y=islandY(group?832:[834,826,817,865][id]);
   const k=islandX(group?lerp(1260,1192,near):[1022,962+110*near,1040,996][id]+near*102);
   const sy=islandY(group?(seats>=3?830:887):[876,884,811,864][id]);
   const ky=islandY(group?(seats>=2?830:889):[820,836,852,816][id]);
   const s=islandX(group?lerp(1400,1607,near):[1348-142*(1-near),1303,1203,1245][id]+near*244);
   const watch=gate(7.43,11.82,1.45),breeze=sin(t*2.08);
   let readBoat;
   if(id===0){
     const tap=gate(5.42,8.53,.61)*(.5-.5*cos(5.7*t));
     const f=gate(2,15,1.28),page=arch(4.25,5.51)+arch(10.02,11.37);
     const g=girl({rest,lead:mixArm('hang','grip',f*(1-.65*watch)),near:mixArm('hip','shy',f),tilt:.23*f-.27*watch+.26*tap,bend:27*tap,lookY:.93*f-.81*watch,lookX:.37+.84*watch,listen:watch,
       mood:win(8.69,11.13)?'wink':win(4,6)?'curious':'happy'},x,y);
     save(g.lead[0],g.lead[1]+35,-.18+.32*watch,f*.89);
     path('M0 0L-99 -23L-107 -140L0 -112L98 -138L98 -21Z','#e65944',plum,6);
     path('M0 -13L-89 -38L-93 -148L0 -123L89 -148V-37Z',milk,plum,4);
     line('M0 -16V-123M11 -91l67 -17M11 -69l67 -17M11 -47l53 -15','#9b6b68',5);
     star(-41,-84,33,'#f28449',.11);path('M0 -12L'+(83*page)+' -53L'+(81*page)+' -163L0 -123Z','#ffd69c',plum,3);end()
   }else if(id===1){
     const wake=gate(9.58,12.95,.88),d=rest*(1-wake);
     const g=girl({rest,lookX:1.21*wake,lookY:(.47+sin(t*3)*.64)*wake,tilt:.37*d-.32*wake,lean:.18*d+.13*wake,listen:wake,lead:mixArm('hang','cheek',d),mood:d>.54?'sleep':wake>.43?'curious':'happy'},x,y);
     nap(g.head[0]+101,g.head[1]-36,d,.27)
   }else if(id===2){
     const gust=gate(4.64,12.33,2),z=sin(t*5.9);
     const g=girl({lead:mixArm('hang','grip',step),mood:gust>.61?'sleep':'happy',lean:-.13*gust,tilt:-.14*gust,wind:.25+gust,rustle:gate(5.18,13.07,2)+.34*sin(4*t-1.11)*step+.7*arch(.52,2.85),lookX:.43+.55*ease(12.44,14.4),lookY:-.31+1.16*ease(12.44,14.67)},x,y);
     const fanAngle=-.18+.46*z*gust;
     prop('fan',g.lead[0]+36*step*sin(fanAngle),g.lead[1]-36*step*cos(fanAngle),step*.9,fanAngle);
     for(let j=0;j<4;j++){const v=fract(t*.33+j*.23);save(x+133-536*v,y-250-112*sin(v*PI)+j*41,6*v+j,step*sin(v*PI)*.3);
       path('M-48 0Q-11 -64 41 0Q-13 68 -48 0','#ff9a94',plum,3);end()}
   }else if(id===3){
     const f=gate(2,15,1.49);
     e(x+186,y,152*step,32*step,'#62ced3',milk,5);
     const recognise=floor((w.shoreDays||0)/4)%5===0?gate(13.28,15.96,.61):0;
     const g=girl({rest,lead:mixArm(mixArm('hang','reach',f),'grip',recognise),lean:.26*f,tilt:.18*f,lookY:.96-.59*recognise,listen:arch(11.13,13.06),mood:watch>.41?'surprised':recognise>.65?'happy':win(11.17,14.61)?'laugh':'curious'},x,y);
     readBoat=g.lead;if(recognise>.4)heart(x+127,y-432,14.21,.84);
     const bx=g.lead[0],by=g.lead[1];
     if(f>.01){
       save();c.globalAlpha*=f*(1-recognise);line('M'+bx+' '+by+'L'+(x+185)+' '+y,'#633545',9);
       for(let j=0;j<4;j++)e(x+185,y,115*fract(t*.46+j/4),17*fract(t*.46+j/4),null,milk,2);
       pearl(x+185,y-35-169*arch(7.91,9.47),watch);end()
     }
   }else{
     const pivot=gate(2.53,13.9,1.56),twist=arch(2.53,4.09)-arch(12.34,13.9);
     const veil=arch(2.89,4.66)-arch(12.68,14.45);
     girl({rest:rest-.27*abs(twist),back:win(3.3,13.11),sway:-34*pivot+26*twist,
       headTurn:1-.15*abs(twist),pivot:.31*abs(twist),lean:-.13*twist,tailTurn:1-.28*abs(veil),rustle:veil*.8,lookY:-.53,lookX:watch,tilt:.1*breeze*step-.18*veil,lead:mixArm('hang','wave',gate(12.64,15.41,1.1)),mood:step>.6?'happy':'neutral'},x,y);
     if(seats>=3)heart(x+67,y-276,14.64,.86)
   }
   const turn=floor((w.shoreDays||0)/4)%5;
   const job=(id+turn)%5,other=([1,4,0,2,3][id]+2*turn)%5;
   // Kani scrambles up the beach as Sumi opens a channel below his feet.
   const bank=id===3&&other===2?gate(8.06,16.98,1.58):0;
   quietCrab(job,k-46*bank,ky-(71/actorSize+18)*bank-31*sin(PI*bank),other===3?1:0);
   quietSumi(other,s,sy,k,id===3?[x+236,y+1,readBoat]:id===2&&job===2?{plant:true}:null)
 });
}
