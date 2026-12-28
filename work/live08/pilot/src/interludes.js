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
 function nap(x,y,w,b){
   const f=fract((t+b)*.43);
   if(w<.01)return;
   save(x+23*sin(5*f),y-84*f);c.globalAlpha*=w*sin(PI*f);
   dot(0,0,9+26*f,'#91ffff54',milk,4);dot(-8,-9,6,milk);end()
 }
 function drum(x,y,d){
   save(x,y,0,.92,1-.16*d);path('M-54 -57L-42 -4Q0 21 42 -4L54 -57','#f45c40',ink,4);
   line('M-44 -53L-28 -5L-9 -52L10 -3L30 -52L42 -7',gold,7);
   e(0,-57,54,18,milk,ink,4);end()
 }
 function quietCrab(id,x,y,beat){
   const a=gate(1.09,7.36,.98),b=gate(7.32,15.92,1.3);
   const p={direction:-1,mood:'normal'},q=.5+.5*cos(t*5.7);
   const wave=gate(6.1,10.22,.84)*beat;
   let dx=0,dy=0,paint=()=>{};
   if(id===0){ // a coconut drum, then a late final tap
     const d=(1-q)*a+arch(10.49,10.88),z=max(a,ease(1,2)-ease(12.2,13));
     p.lift=d;p.dance=a*.65;p.mood=d>.5?'happy':'sly';
     paint=()=>{save(x-113,y,0,z);drum(0,0,d);line('M63 -48L-10 '+(-129+83*d),plum,8);dot(-10,-129+83*d,15,gold,plum,3);
       if(d>.61)star(-28,-96,33*(d-.61)*2,milk,.22);end();shock(x-55,y-166,10.66,-1,.59)}
   }else if(id===1){ // balance a pearl, catch it behind his back
     const f=ease(4.44,6.41),g=ease(9.3,11.44);p.glance=-1.2+2.4*(f-g);p.lift=a+b;p.mood=win(4.8,7.8)?'surprised':'sly';
     dy=-23*arch(6.32,6.92)-24*arch(11.31,12);
     paint=()=>pearl(x+119*(2*(f-g)-1),y-97+dy-149*(arch(4.44,6.41)+arch(9.3,11.44)),gate(1.2,15,.71)*1.3)
   }else if(id===2){ // count the little dunes, finally climb one
     const r=gate(2.2,15.1,2.25);dx=-173*r;dy=-48*r-52*arch(3.21,4.42)-24*arch(12.88,14.01);
     p.walk=arch(2.2,4.45)+arch(12.85,15.1);p.wave=gate(6,9,1.2);p.direction=t>11?1:-1;p.mood='happy';
     save(x-176,y,0,gate(.5,16,1.5));path('M-100 0Q-57 -11 -40 -37T34 -38L95 0Z','#ffc05d','#c27052',4);
     line('M-35 -31Q-3 -59 34 -35',milk,6);end()
   }else if(id===3){ // a shell becomes a hat and wriggles away
     const a=gate(1.84,14.93,2.71);p.mood=win(8.7,12.67)?'surprised':'sly';p.lift=a;dy=-49*arch(8.82,9.42);
     paint=()=>{save(x-137*(1-a),y+dy-105*a-95*(arch(1.84,4.55)+arch(12.22,14.93)),.16*sin(t*4),gate(.1,16,.91)*.81);
       strandpost.shell(c,0,0,1,u,gate(7.06,13.4,1.41));end();shock(x+114,y-156,8.72,1,.76)}
   }else{ // rests with one eye on Sumi
     const doze=gate(1.52,12.29,1.15)*(1-wave);
     p.mood=doze>.3?'sleep':wave>.4?'surprised':'happy';p.glance=wave;p.wave=b*(1-doze);dy=-33*arch(6.46,7.12)*beat;
     paint=()=>nap(x-58,y-87,doze,.6)
   }
   crab(p,x+dx,y+dy,B);paint()
 }
 function quietSumi(id,x,y,beat){
   const a=gate(1.39,15.77,1.65),b=gate(4.13,11.97,1.41),r=sin(t*3);
   const p={lookX:-.6,mood:'happy'};
   let dx=0,dy=0,paint=()=>{};
   if(id===0){ // hold a beach shoot next to her own head
     const size=gate(2,15,2.6),top=87+111*size,xx=x+136;
     p.lookY=.81-1.6*size;p.lookX=1;p.reachR=[xx,y-69];p.squash=-.54*gate(6,10,1.75);p.mood=win(5,9.7)?'surprised':'happy';
     paint=()=>{save();c.globalAlpha*=a;line('M'+xx+' '+y+'v-'+top,'#3f7040',7);sprout(xx,y-top,1,.15*r);end()}
   }else if(id===1){ // nod off, hear the drum, pick up the rhythm
     const awake=gate(3.48,11.64,1.37),q=sin(t*5.7);
     p.mood=awake<.43?'sleep':t<5?'surprised':'happy';p.wave=.74*awake;
     p.tilt=.28*(1-awake)+.19*awake*q;p.squash=.59*(1-awake)+.15*q*awake;
     paint=()=>nap(x+64,y-97,a*(1-awake),0)
   }else if(id===2){ // fold a paper boat, let it travel a little way
     const f=ease(3.92,7.18),g=gate(7.64,14.8,2.04),xx=x-112-g*138,yy=y-67*(1-g)-22+14*r*g;
     p.reachL=[x-104,y-62+42*g];p.lookY=.79;p.hold=1;p.mood=g>.5?'laugh':'shy';
     paint=()=>strandpost.letter(c,xx,yy,a*.68,f*.97,1,false)
   }else if(id===3){ // let one arm sneak up on Kani
     const f=gate(3.89,11.88,2.62);dx=-f*max(0,x-beat-245);
     p.walk=arch(3.89,6.51)+arch(9.26,11.88);p.reachL=[x+dx-118-59*f,y-66-31*f+16*r*f];
     p.tilt=-.32*f;p.mood=f>.92?'laugh':'shy';p.hold=.88;
     paint=()=>heart(x+dx-122,y-147,8.21,1)
   }else{ // a little crescent of starfish
     const spin=phase(1.7,14.7)*PI*1.6;
     p.wave=b;p.lookY=-.91;p.tilt=.16*r;
     paint=()=>{for(let i=-1;i<2;i++){
       const angle=spin+2.09*i;save(x+118*cos(angle),y-224+54*sin(angle),angle,gate(.87+.31*i,16+.2*i,1.7)*.47);
       strandpost.glow(c,0,0,1,u);end()}}
   }
   shade(x+dx,y,93,.19);sumi(x+dx,y+dy,p,1.08);paint()
 }
 const pauses=['En side mere','En lur i solen','Den sidste brise','Hvor dybt er her?','Med udsigt til havet'];
 for(let id=0;id<5;id++)moment(pauses[id],17,()=>{
   const near=nearCamera(),w=env.world||{};
   const step=gate(1.52,16.75,1.31),rest=gate(1.1,16.53,1.9);
   // One, two and finally three stools. Close-ups let the friends sit
   // beside the rocks, leaving room for Kohaku's tails.
   const seats=w.seats||1,group=id===4;
   const xx=group?lerp(1120,728,near):[627,844,713,540][id]+near*71;
   const x=islandX(xx),y=islandY(group?832:[834,826,817,865][id]);
   const k=islandX(group?lerp(1260,1192,near):[1022,1072,1040,996][id]+near*102);
   const sy=islandY(group?(seats>=3?830:887):[876,884,808,864][id]);
   const ky=islandY(group?(seats>=2?830:889):[820,836,852,816][id]);
   const s=islandX(group?lerp(1400,1607,near):[1348,1303,1312,1245][id]+near*244);
   const watch=gate(7.43,11.82,1.45),breeze=sin(t*2.08);
   if(id===0){
     const f=gate(2,15,1.28),page=arch(4.25,5.51)+arch(10.02,11.37);
     const g=girl({rest,lead:mixArm('hang','grip',f),near:mixArm('hip','shy',f),tilt:.23*f-.21*watch,lookY:.93*f-.59*watch,
       mood:win(8.69,11.13)?'wink':win(4,6)?'curious':'happy'},x,y);
     save(g.lead[0],g.lead[1]+35,-.18,f*.89);
     path('M0 0L-99 -23L-107 -140L0 -112L98 -138L98 -21Z','#e65944',plum,6);
     path('M0 -13L-89 -38L-93 -148L0 -123L89 -148V-37Z',milk,plum,4);
     line('M0 -16V-123M11 -91l67 -17M11 -69l67 -17M11 -47l53 -15','#9b6b68',5);
     star(-41,-84,33,'#f28449',.11);path('M0 -12L'+(83*page)+' -53L'+(81*page)+' -163L0 -123Z','#ffd69c',plum,3);end()
   }else if(id===1){
     const wake=gate(9.58,12.95,.88),d=rest*(1-wake);
     const g=girl({rest,tilt:.37*d-.18*wake,lean:.18*d,listen:wake,lead:mixArm('hang','cheek',d),mood:d>.54?'sleep':wake>.43?'curious':'happy'},x,y);
     nap(g.head[0]+101,g.head[1]-36,d,.27)
   }else if(id===2){
     const gust=gate(4.64,12.33,2),z=sin(t*5.9);
     const g=girl({lead:mixArm('hang','grip',step),mood:gust>.61?'sleep':'happy',lean:-.13*gust,tilt:-.14*gust,wind:.25+gust,rustle:gust,lookY:-.31},x,y);
     prop('fan',g.lead[0]+8,g.lead[1]-56,step*.86,-.18+.46*z*gust);
     for(let j=0;j<4;j++){const v=fract(t*.33+j*.23);save(x+133-536*v,y-250-112*sin(v*PI)+j*41,6*v+j,step*sin(v*PI)*.3);
       path('M-48 0Q-11 -64 41 0Q-13 68 -48 0','#ff9a94',plum,3);end()}
   }else if(id===3){
     const f=gate(2,15,1.49);
     e(x+186,y,152*step,32*step,'#62ced3',milk,5);
     const g=girl({rest,lead:mixArm('hang','reach',f),lean:.26*f,tilt:.18*f,lookY:.96,mood:watch>.41?'surprised':'curious'},x,y);
     const bx=g.lead[0],by=g.lead[1];
     if(f>.01){
       save();c.globalAlpha*=f;line('M'+bx+' '+by+'L'+(x+185)+' '+y,'#633545',9);
       for(let j=0;j<4;j++)e(x+185,y,115*fract(t*.46+j/4),17*fract(t*.46+j/4),null,milk,2);
       pearl(x+185,y-35-169*arch(7.91,9.47),watch);end()
     }
   }else{
     girl({rest,back:win(3.3,13.11),lookY:-.53,lookX:watch,tilt:.1*breeze*step,lead:mixArm('hang','wave',gate(12.64,15.41,1.1)),mood:step>.6?'happy':'neutral'},x,y);
     if(seats>=3)heart(x+67,y-276,14.64,.86)
   }
   const turn=floor((w.shoreDays||0)/4)%5;
   const job=(id+turn)%5,other=([1,4,0,2,3][id]+2*turn)%5;
   quietCrab(job,k,ky,other===3?1:0);quietSumi(other,s,sy,k)
 });
}
