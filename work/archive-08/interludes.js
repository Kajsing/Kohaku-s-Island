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
     const soft=gate(10.07,15.95,1.42),d=(1-q)*a+.77*ease(11.25,13.43),z=max(a,ease(1,2)-ease(14,15.5));
     p.direction=soft>.37?1:-1;p.glance=1.46*soft;
     p.lift=d*(1-soft);p.dance=a*.65;p.mood=soft>.35?'sly':d>.5?'happy':'normal';
     paint=()=>{save(x-113,y,0,z);drum(0,0,d);line('M63 -48L-10 '+(-129+83*d),plum,8);dot(-10,-129+83*d,19,'#e77745','#381a3d',7);dot(-15,-134+83*d,6,milk);
       if(d>.61&&t<9)star(-28,-96,33*(d-.61)*2,milk,.22);end();if(t>11.8)nap(x+96,y-122,.5*soft,1.48)}
   }else if(id===1){ // balance a pearl, catch it behind his back
     const f=ease(4.44,6.41),g=ease(10.98,13.12),still=gate(9.55,11.29,.34);
     p.glance=-1.2+2.4*(f-g)-2.36*still;p.lift=a+b;p.mood=win(4.8,7.8)||still>.44?'surprised':'sly';
     p.grip={x:58,y:-85,amount:still};
     dy=-23*arch(6.32,6.92)-24*arch(12.99,13.68);
     paint=()=>pearl(x+119*(2*(f-g)-1),y-97+dy-149*(arch(4.44,6.41)+arch(10.98,13.12)),gate(1.2,15,.71)*1.3)
   }else if(id===2){ // count the little dunes, finally climb one
     const r=gate(2.2,15.1,2.25);dx=-173*r;dy=-48*r-52*arch(3.21,4.42)-24*arch(12.88,14.01);
     p.walk=arch(2.2,4.45)+arch(12.85,15.1);p.wave=gate(6,9,1.2);p.direction=t>11?1:-1;p.mood='happy';
     save(x-176,y,0,gate(.5,16,1.5));path('M-100 0Q-57 -11 -40 -37T34 -38L95 0Z','#ffc05d','#c27052',4);
     line('M-35 -31Q-3 -59 34 -35',milk,6);end()
   }else if(id===3){ // a shell becomes a hat and wriggles away
     const a=gate(1.84,12.55,2.06),borrow=gate(.42,12.98,1.51),shelf=!!(env.world?.reef&2);
     p.mood=win(8.7,11.67)?'surprised':'sly';p.lift=a;dy=-49*arch(8.82,9.42);
     paint=()=>{
       const f=shelf?borrow:1,fall=sin(PI*f);
       save(lerp(islandX(1571),x-137*(1-a),f),lerp(islandY(698),y+dy-105*a-95*(arch(1.84,3.9)+arch(10.49,12.55)),f)-139*fall,.16*sin(t*4)*f,lerp(.215/actorSize,gate(.1,13.14,.91)*.81,f));
       strandpost.shell(c,0,0,1,u,gate(7.06,11.53,1.36));end();shock(x+114,y-156,8.72,1,.76)}
   }else{ // rests with one eye on Sumi
     const doze=gate(1.52,12.29,1.15)*(1-wave);
     p.mood=doze>.3?'sleep':wave>.4?'surprised':'happy';p.glance=wave;p.wave=b*(1-doze);dy=-33*arch(6.46,7.12)*beat;
     paint=()=>nap(x-58,y-87,doze,.6)
   }
   crab(p,x+dx,y+dy,B);paint()
 }
 function quietSumi(id,x,y,beat,stick){
   const a=gate(1.39,15.77,1.65),b=gate(4.13,11.97,1.41),r=sin(t*3);
   const p={lookX:-.6,mood:'happy'};
   let dx=0,dy=0,paint=()=>{};
   if(id===0){ // hold a beach shoot next to her own head
     const size=gate(2,15,2.6),top=87+111*size,xx=x+136;
     p.lookY=.81-1.6*size;p.lookX=1;p.reachR=[xx,y-69];p.squash=-.54*gate(6,10,1.75);p.mood=win(5,9.7)?'surprised':'happy';
     paint=()=>{save();c.globalAlpha*=a;line('M'+xx+' '+y+'v-'+top,'#3f7040',7);sprout(xx,y-top,1,.15*r);end()}
   }else if(id===1){ // nod off, hear the drum, pick up the rhythm
     const awake=gate(3.48,11.64,1.37),q=-cos(t*5.7);
     p.mood=awake<.43?'sleep':t<5?'surprised':'happy';p.wave=.74*awake;
     p.tilt=.28*(1-awake)+.26*awake*q;p.squash=.59*(1-awake)+.35*q*awake;dy+=16*awake*q;
     paint=()=>nap(x+64,y-97,a*(1-awake),0)
   }else if(id===2){ // fold a paper boat, let it travel a little way
     const f=ease(5.48,7.73),g=ease(7.72,12.25),lift=gate(2.84,8.35,1.3);
     const xx=lerp(x-148,stick?.[0]??x-306,g),yy=lerp(y-68-87*lift,stick?.[1]??y-15,g)+13*r*g;
     p.reachL=[x-126-96*arch(7.38,8.87),y-64-73*lift+26*g];p.lookY=.72*g-.68*lift;p.hold=1;p.mood=g>.5?'laugh':'shy';
     paint=()=>{
       const shelf=!!(env.world?.reef&4),away=gate(2.08,16.78,1.75);
       const z=shelf?away:gate(2.85,16.22,.81),a=shelf?away:1;
       const boatX=lerp(islandX(1502),xx,a),boatY=lerp(islandY(680),yy,a)-97*sin(PI*a);
       strandpost.letter(c,boatX,boatY,lerp(.16/actorSize,.84*z,a),f*(1-ease(15.1,16.32)),1,false);
       if(g>.1)e(xx,yy+3,105*g*z,14*g*z,null,'#fff6d3',4)
     }
   }else if(id===3){ // let one arm sneak up on Kani
     const f=gate(3.89,11.88,2.62);dx=-f*max(0,x-beat-245);
     p.walk=arch(3.89,6.51)+arch(9.26,11.88);p.reachL=[x+dx-118-59*f,y-66-31*f+16*r*f];
     p.tilt=-.32*f;p.mood=f>.92?'laugh':'shy';p.hold=.88;
     paint=()=>heart(x+dx-122,y-147,8.21,1)
   }else{ // a little crescent of starfish
     const spin=phase(1.7,14.7)*PI*1.6;
     p.wave=b;p.lookY=-.91;p.tilt=.16*r;
     const northern=env.world?.event==='aurora'?sin(PI*env.world.phase):0;
     paint=()=>{for(let i=-1;i<2;i++){
       const angle=spin+2.09*i;save(x+118*cos(angle),y-224+54*sin(angle),angle,gate(.87+.31*i,16+.2*i,1.7)*.47);
       if(northern>.01)glow(0,-65,176,'#06ff92',.8*northern);
       strandpost.glow(c,0,0,1,u);
       if(northern>.01)star(-16,-109,37*northern,'#8affbd',.25);
       end()}}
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
   const sy=islandY(group?(seats>=3?830:887):[876,884,811,864][id]);
   const ky=islandY(group?(seats>=2?830:889):[820,836,852,816][id]);
   const s=islandX(group?lerp(1400,1607,near):[1348,1303,1203,1245][id]+near*244);
   const watch=gate(7.43,11.82,1.45),breeze=sin(t*2.08);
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
     const g=girl({rest,tilt:.37*d-.18*wake,lean:.18*d,listen:wake,lead:mixArm('hang','cheek',d),mood:d>.54?'sleep':wake>.43?'curious':'happy'},x,y);
     nap(g.head[0]+101,g.head[1]-36,d,.27)
   }else if(id===2){
     const gust=gate(4.64,12.33,2),z=sin(t*5.9);
     const g=girl({lead:mixArm('hang','grip',step),mood:gust>.61?'sleep':'happy',lean:-.13*gust,tilt:-.14*gust,wind:.25+gust,rustle:gate(5.18,13.07,2)+.34*sin(4*t-1.11)*step+.7*arch(.52,2.85),lookY:-.31},x,y);
     prop('fan',g.lead[0]+8,g.lead[1]-56,step*.86,-.18+.46*z*gust);
     for(let j=0;j<4;j++){const v=fract(t*.33+j*.23);save(x+133-536*v,y-250-112*sin(v*PI)+j*41,6*v+j,step*sin(v*PI)*.3);
       path('M-48 0Q-11 -64 41 0Q-13 68 -48 0','#ff9a94',plum,3);end()}
   }else if(id===3){
     const f=gate(2,15,1.49);
     e(x+186,y,152*step,32*step,'#62ced3',milk,5);
     const g=girl({rest,lead:mixArm('hang','reach',f),lean:.26*f,tilt:.18*f,lookY:.96,listen:arch(11.13,13.06),mood:watch>.41?'surprised':win(11.17,14.61)?'laugh':'curious'},x,y);
     const bx=g.lead[0],by=g.lead[1];
     if(f>.01){
       save();c.globalAlpha*=f;line('M'+bx+' '+by+'L'+(x+185)+' '+y,'#633545',9);
       for(let j=0;j<4;j++)e(x+185,y,115*fract(t*.46+j/4),17*fract(t*.46+j/4),null,milk,2);
       pearl(x+185,y-35-169*arch(7.91,9.47),watch);end()
     }
   }else{
     const pivot=gate(2.53,13.9,1.56),twist=arch(2.53,4.09)-arch(12.34,13.9);
     const veil=arch(2.89,4.66)-arch(12.68,14.45);
     girl({rest:rest-.27*abs(twist),back:win(3.3,13.11),sway:-29*pivot+17*twist,lean:.19*twist-.08*pivot,
       headTurn:1-.63*abs(twist),tailTurn:1-.42*abs(veil),rustle:veil*.8,lookY:-.53,lookX:watch,tilt:.1*breeze*step-.18*veil,lead:mixArm('hang','wave',gate(12.64,15.41,1.1)),mood:step>.6?'happy':'neutral'},x,y);
     if(seats>=3)heart(x+67,y-276,14.64,.86)
   }
   const turn=floor((w.shoreDays||0)/4)%5;
   const job=(id+turn)%5,other=([1,4,0,2,3][id]+2*turn)%5;
   quietCrab(job,k,ky,other===3?1:0);quietSumi(other,s,sy,k,id===3?[x+236,y+1]:null)
 });
}
