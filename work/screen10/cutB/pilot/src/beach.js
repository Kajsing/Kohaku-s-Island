// The beach. Prop sizes and grip points live in actor space, while paths
// across the island and the water line use the fixed painting as a reference.
{
const seaLevel=()=>islandY(env.panorama?976:949);
const arc=(a,b)=>{const f=phase(a,b);return 4*f*(1-f)};
const go=(x,y,walk,pose={})=>girl({
  step:(x-X)*(pose.dir||1)*PI/142,walk,energy:walk*.37,...pose
},x,y);
function enamel(y0,y1,...colors){
  const g=c.createLinearGradient(0,y0,0,y1);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function grains(x,y,start,size=1,salt=0){
  const f=phase(start,start+.86);
  if(!f||f===1)return;
  for(let i=0;i<26;i++){
    const h=seed(i+11+salt),v=seed(i+44+salt);
    e(x+(i%2?-1:1)*size*f*(75+165*v),y-size*4*f*(1-f)*(29+142*h),
      size*(7+11*v)*(1-f),size*(8+13*h)*(1-f),i%2?'#ffe9b0':'#e69b59','#ad6044',.9,f*i);
  }
}

// 16. The shell snaps shut on the explorer. His coronation is a surprise.
function scallop(open){
  const q='M-153 0 Q-203 -65 -171 -91 Q-170 -151 -115 -154 Q-91 -207 -44 -191 Q1 -238 46 -191 Q97 -201 116 -153 Q169 -150 171 -93 Q204 -57 153 0Z';
  save(0,-85,0,1,.05+open*1.1);
  path(q,enamel(-220,0,'#ffe9d4','#ff83b6','#994aa4'),ink,6);
  save(0,-8,0,.92,.89);
  path(q,enamel(-220,0,'#fff6f1','#daacea','#453080'),cream,4);
  for(const [x,y] of [[-170,-89],[-115,-154],[-44,-191],[46,-191],[116,-153],[171,-93]]){
    line('M0 0Q'+.73*x+' '+.58*y+' '+x+' '+y,'#964799',9);
    line('M0 -4Q'+(.73*x+6)+' '+.58*y+' '+(x+3)+' '+(y+5),'#ffecd9',4);
  }
  end();end();
  e(0,-78,180,51,'#f9b9e2',ink,5);e(0,-82,159,36,'#863488','#fff5eb',5);
}
function shellLip(open){
  path('M-177 -76Q-120 -25 0 -33Q129 -29 177 -76Q162 -18 109 -16Q85 6 45 -4Q0 21 -45 -4Q-90 4 -104 -16Q-160 -22 -177 -76Z',
    enamel(-76,3,'#ffb2b7','#ed639f','#98398a'),ink,5);
  line('M-155 -61Q-92 -23 0 -27Q95 -28 159 -63',cream,5);
  const f=1-open;if(f<.004)return;
  save(0,-68,0,1,f);
  path('M-176 -7C-173 -119 -78 -158 0 -157C93 -154 175 -101 177 -7Q156 10 119 6Q94 29 59 20Q25 37 0 31Q-35 36 -57 21Q-91 29 -123 6Q-158 10 -176 -7Z',
    enamel(-161,28,'#ffd9a1','#ffaebf','#ea5992','#ae3971'),ink,6);
  for(let i=-2;i<=2;i++){
    const x=i*59;
    line('M'+x+' '+(18-i*i*3)+'Q'+x*1.18+' -89 '+x*.36+' -142','#c15189',8);
    line('M'+(x+4)+' '+(14-i*i*3)+'Q'+(x*1.18+8)+' -92 '+(x*.36+4)+' -142','#ffdcd3',5)
  }
  e(-63,-111,27,8,'#fff3c9',null,0,-.52);dot(-99,-80,8,cream);end()
}
function littleCrown(x,y,s,tilt=0){
  if(s<.015)return;
  save(x,y,.035*sin(t*4)+tilt,s);
  path('M-48 5L-67 -68L-25 -37L0 -88L27 -37L65 -69L47 5Q0 18 -48 5Z',
    enamel(-87,9,'#fff888','#ffc119','#ea7724'),ink,5);
  for(const [a,b] of [[-67,-68],[0,-88],[65,-69]])dot(a,b,10,cream,'#a04c37',3);
  line('M-46 -7Q0 3 48 -7','#fff8b0',9);
  path('M0 -54L15 -30L0 -13L-15 -30Z','#00c7cb',ink,3);dot(-3,-34,4,'#fff');end()
}
globalThis.wearKaniCrown=littleCrown;
extra(16,'King of the Shells',21,()=>{
  const open=gate(2.17,6.18,.6)+gate(10.73,18.05,.86);
  const trapped=gate(5.87,11.38,.29);
  const rumble=sin(t*34)*gate(6.41,10.48,.61);
  const sx=roamX(1146)+12*rumble,sy=roamY(808)-abs(rumble)*21;
  const approach=ease(.16,5.25),retreat=gate(5.96,9.12,.96);
  const near=min(roamX(1170),roamX(1146)-344);
  const x=lerp(roamX(474),near,approach)-186*retreat-325*ease(16.95,20.72);
  const walk=gate(.17,5.23,.54)+gate(5.98,6.92,.17)+gate(8.15,9.13,.18)+gate(16.94,20.7,.45);
  const p=go(x,roamY(795),walk,{
    lead:arm([0,'hang'],[2.2,'point'],[5.46,'point'],[6.22,'wave'],[8.3,'hang'],[9.66,'spell'],[10.68,'lift'],[11.51,'raise'],[12.64,'wave'],[15.48,'wave'],[16.31,'hang'],[20.59,'wave']),
    near:arm([0,'hip'],[5.56,'hip'],[6.07,'surprise'],[7.93,'shy'],[9.85,'waist'],[12.31,'hip'],[14.06,'shy'],[16.42,'hip']),
    mood:pick([0,'happy'],[2.14,'curious'],[5.96,'surprised'],[7.69,'annoyed'],[9.12,'smug'],[11.27,'surprised'],[12.17,'laugh'],[16,'happy']),
    lookY:.69,lean:.22*gate(4.79,5.97)+.26*gate(9.27,11.78)-retreat*.2,
    tilt:.25*gate(6.74,9),jump:68*arc(5.84,6.58),rest:.76*gate(13,16.79,.96)
  });
  const inside=gate(4.32,16.81,1.14),royal=ease(11.34,11.83);
  const outside=lerp(max(roamX(1560),roamX(1146)+257),sx-469,ease(16.59,20.8));
  const cx=lerp(outside,sx,inside),cy=lerp(roamY(813),sy-55,inside)-272*arc(4.32,5.46)-276*arc(15.67,16.81);
  shade(sx,roamY(811),146,.28);
  save(sx,sy);scallop(open);end();
  if(t>=16.81){save(sx,sy);shellLip(open);end()}
  if(royal)glow(sx,sy-148,220,'#ffdf69',.3*open);
  if(trapped<1){
    const s=(1-trapped)*1.44;
    crab({mood:pick([0,'sly'],[2.73,'surprised'],[4.2,'happy'],[5.49,'surprised'],[11.74,'happy'],[15,'sly'],[16.87,'happy']),
      shadow:!inside,balance:{x:58+17*sin(5*t),y:-98,f:gate(12.32,15.29,.49)},wave:gate(2.4,4)+gate(11.66,15.46),dance:.38*gate(13,15)+gate(20,21),walk:gate(16.65,20.85)},cx,cy,s);
    littleCrown(cx,cy-75*s,royal*s*.78)
  }
  if(t<16.81){save(sx,sy);shellLip(open);end()}
  shock(p.head[0]+71,p.head[1]-65,5.91,1,1.52);doubt(sx,sy-288,7.29);
  const k=ease(9.99,10.79);
  magic(lerp(p.lead[0]+17,sx,k),lerp(p.lead[1]-48,sy-233,k)-131*arc(9.99,10.79),1.25*gate(9.34,11,.3));
  burst(sx,sy-154,t-10.74,231,true);burst(sx,sy-211,t-11.65,176);
  halo(sx,sy-178,194,gate(11.61,15.83));heart(cx+46,cy-259,13.21,1.82);
  grains(sx,sy,6.01);grains(cx,roamY(813),16.81,.61)
},13.75,2,[[2.24,'bell'],[4.35,'hop'],[6.01,'pop'],[9.42,'magic'],[11.69,'bell'],[15.66,'hop']]);

// 17. On match point the wrong player goes over the net.
function beachBall(x,y,r,spin,squash){
  save(x,y,0,r*(1+squash*.36),r*(1-squash));
  dot(0,0,1,'#fffae8',ink,.056);save(0,0,spin);
  for(const [i,tone] of ['#ff4e3e','#10bfc3','#ffbd1f'].entries()){
    save(0,0,i*TAU/3);
    path('M0 0Q.28 -.52 .88 -.47A1 1 0 0 1 .846 .527Q.43 .57 0 0',tone);end()
  }
  dot(0,0,.189,cream,'#a74654',.028);dot(0,0,.119,'#ff7667');end();
  const g=c.createRadialGradient(-.36,-.4,.28,0,0,1);
  g.addColorStop(0,'#ffffff00');g.addColorStop(.71,'#a438710b');g.addColorStop(1,'#7927577c');
  dot(0,0,1,g,ink,.047);
  e(-.42,-.57,.28,.112,'#ffffffcf',null,0,-.55);dot(-.68,-.31,.069,'#fff');end()
}
function volleyballNet(x,y){
  save(x,y);
  const a=sin(4*t);
  for(let i=0;i<2;i++){
    save(105-i*210,-82+i*87);
    shade(0,0,37);
    line('M0 0V-236',ink,18);line('M0 0V-236','#12b6c1',12);
    for(let j=0;j<4;j++)line('M0 '+(-j*64-11)+'v-25',cream,12);
    dot(0,-242,12,'#ff4d40',ink,3);
    if(!i)path('M0 -231Q22 '+(-247+a*12)+' 75 '+(-214+a*17)+'L0 -189Z','#ff4545',ink,3);
    end()
  }
  path('M-105 -202L105 -289L105 -157L-105 -70Z','#20547786',ink,6);
  for(let i=0;i<7;i++){
    const x=-105+210*i/6,y=-202-87*i/6;
    line('M'+x+' '+y+'v132',cream,5);
    line('M-105 '+(-202+i*22)+'l210 -87',cream,i===0||i===6?8:4)
  }
  line('M-105 -202L105 -289','#422142',17);
  line('M-105 -207L105 -294','#ffe3ae',5);
  end()
}
rollAway=q=>{
  const start=max(roamX(1585),max(roamX(1030)+302,roamX(1251))+362);
  const f=smooth(q),r=1-smooth((q-.67)/.29),x=lerp(start,islandX(1864),f);
  const wet=smooth((q-.19)/.27);
  const y=lerp(roamY(795)-105,islandY(1065),f)-37*sin(PI*f)+32*sin(4*PI*f)*wet;
  if(r>.001){
    if(wet>0){
      save(x,y+79*r);c.globalAlpha*=r*wet;
      for(let j=0;j<3;j++){
        const d=fract(q*2.7+j/3);
        e(-133*d,-73*d,101+91*d,17+11*d,null,'#e0fffc',5*(1-d))
      }
      end()
    }
    shade(x,y+104*r,87*r,.18*(1-wet));beachBall(x,y,103*r,1.12*15.61-1+8*f,0)
  }
}
extra(17,'A Surprise Serve',19,()=>{
  const net=roamX(1030),gy=roamY(795),nY=roamY(823);
  const lx=a=>min(net-350,roamX(a)),rx=a=>max(net+302,roamX(a));
  const smashX=lx(646);
  const gx=key([0,lx(648)],[2.43,lx(648)],[4.28,lx(884)],[7.11,smashX],[7.98,smashX],[11.52,lx(844)],[13.17,lx(844)],[15.8,lx(734)],[17.04,lx(734)],[18.91,lx(912)]);
  const walk=gate(2.4,4.24,.35)+gate(4.4,7.1,.42)+gate(7.98,11.56,.53)+gate(13.23,15.77,.61)+gate(17.22,18.92,.34);
  const leap=arc(6.96,7.88),oops=arc(12.9,13.74);
  const p=go(gx,gy,walk,{
    lead:arm([0,'spell'],[1.23,'spell'],[1.81,'tea'],[2.26,'lift'],[2.53,'up'],[3.65,'hang'],[6.39,'grip'],[7.06,'reach'],[7.39,'lift'],[7.91,'up'],[8.91,'hang'],[10.86,'shade'],[11.36,'reach'],[13.13,'spell'],[14.12,'tea'],[16.48,'spell'],[18.5,'lift']),
    near:arm([0,'hip'],[1.76,'shy'],[2.49,'out'],[3.24,'hip'],[7.09,'out'],[8.43,'hip'],[12.27,'surprise'],[13.54,'shy'],[15.33,'hip']),
    lockLead:gate(11.04,19.5),jump:96*leap+42*oops,
    bend:26*arch(6.68,7)+26*arch(7.9,8.35)+31*arch(13.68,14.31),
    lean:.19*gate(2.13,3.14)+.13*leap-.23*oops,tilt:.11*sin(1.7*t),
    lookY:.63-.98*(gate(2,4.51)+gate(4.92,7.37)+gate(7.46,10.18)+gate(11.21,13.24)),
    mood:pick([0,'happy'],[1.53,'smug'],[2.21,'wink'],[3.1,'curious'],[6.3,'annoyed'],[7.17,'laugh'],[8.5,'happy'],[10.51,'surprised'],[13.97,'curious'],[15.23,'laugh'],[17.4,'happy'])
  });
  const a=2.26,b=4.67,d=7.39,f=10.27,launch=11.15,catchAt=13.21;
  const x1=rx(1410),x3=rx(1251),x2=max(rx(1585),x3+362);
  const cx=key([0,x1],[2,x1],[4.49,x2],[5.01,x2],[7.34,x1],[9.95,x3]);
  const cy=gy-133*arc(4.16,5.18)-58*arc(10.08,10.46);
  const returnTrip=phase(launch,catchAt);
  const kx=lerp(cx,p.lead[0]+7,returnTrip);
  const ky=lerp(cy,p.lead[1]-3,returnTrip)-min(islandY(810)-islandY(370),562)*arc(launch,catchAt);
  const impact=gate(f,launch,.21),flat=1-.6*impact;
  const lift=gate(3.43,5.61,.39)+gate(9.13,11.44,.38);
  const air=gate(launch,catchAt,.39),spread=gate(f,catchAt,.19);
  volleyballNet(net,nY);
  if(returnTrip<1)shade(kx,gy,57,.15);
  // Compress from the feet. Once released, tumble about the shell centre.
  const stretch=1+.13*air;
  const signal=gate(10.47,11.15,.225);
  save(kx,ky);
  if(signal>0){
    // The left claw alone slips out around the ball. Replace that forearm
    // while the rest of the crab is still compressed against the sand.
    const ex=-1.42*(63+13*impact)*(1+.2*impact),ey=-1.42*68*flat;
    const x=lerp(ex,-148,signal),y=lerp(ey,-205,signal);
    const arm='M-50 '+(-46*flat)+'Q'+(-151-19*signal)+' '+(-12*flat)+' '+x+' '+y;
    line(arm,ink,16);line(arm,'#ed4826',10);line(arm,'#ff9348',4);
    save(x,y,.22+.38*signal,1+.25*signal);
    path('M-3 15C-28 11 -23 -24 -8 -27L-4 -8L13 -23Q32 6 -3 15Z','#fe4a22',ink,3.8);
    path('M-17 1Q-6 10 16 -1Q10 19 -3 13Q-14 11 -17 1','#cf2426');
    line('M-14 -14Q-19 -3 -12 4','#ffcb71',4);dot(11,-10,2.4,'#ffec91');end();
    c.beginPath();c.rect(-59,-352,370,520);c.rect(-87,-14*flat,32,28*flat);c.clip()
  }
  save(0,-56*flat,-TAU*ease(launch,catchAt),(1+.2*impact)*stretch,flat*stretch);
  crab({lift,rim:spread,grip:{x:63+13*impact+6*sin(12*t)*air,y:-68+13*cos(12*t)*air,amount:spread},
    shadow:false,walk:gate(2.26,4.48)+gate(5.2,9.78),wave:gate(14.03,18.78),
    mood:pick([0,'happy'],[3.77,'sly'],[8.88,'surprised'],[10.26,'angry'],[11.16,'surprised'],[13.8,'happy'])},0,56,1.42);end();end();
  const hand=[p.lead[0]+16,p.lead[1]-103],h=min(522,145/actorSize);
  const serve=[lerp(hand[0],lx(648)+192,ease(a,a+.33)),lerp(hand[1],gy-561,ease(a,a+.33))];
  const touch=gate(7.11,7.66,.19);
  const smash=[lerp(smashX+180,hand[0],touch),lerp(gy-661,hand[1],touch)];
  const high=[x2,gy-351],low=[x3,gy-280];
  function lob(t0,t1,from,to,height){
    const l=phase(t0,t1);
    return [lerp(from[0],to[0],l),lerp(from[1],to[1],l)-height*arc(t0,t1)]
  }
  const kick=197*ease(11.02,11.44);
  let x,y;
  if(t<a)[x,y]=hand;
  else if(t<b)[x,y]=lob(a,b,serve,high,h*.73);
  else if(t<d)[x,y]=lob(b,d,high,smash,h*.77);
  else if(t<f)[x,y]=lob(d,f,smash,low,h*.59);
  else if(t<launch){
    // Both claws spread to the sides as the rim bears down.
    x=x3+kick;y=cy-119*flat-103*(1-.46*impact);
  }else {
    x=lerp(x3,x2-197,1-(1-phase(launch,15.61))**2)+kick;
    y=lerp(gy-222,gy-105,phase(launch,12.99))
      -165*arc(launch,12.99)-64*arc(12.99,13.94)-23*arc(13.94,14.62);
  }
  const tap=.25*arc(4.54,4.84)+.23*arc(7.24,7.58)+.17*arc(12.89,13.13);
  const short=tap+.46*impact;
  shade(x,gy+4,87,.09+.13*ease(11.86,13.13));
  beachBall(x,y+tap*99,103,1.12*min(t,15.61)+2*ease(a,b)-7*ease(b,d)+4*ease(d,f),short);
  for(const [j,l,m] of [[a,...serve],[b,...high],[d,...smash]])burst(l,m,t-j,120);
  burst(x3,cy-119*flat,t-f,96);
  shock(p.head[0]+90,p.head[1]-44,11.12,1,1.58);
  burst(kx,ky-42,t-catchAt,128,true);heart(kx+22,ky-131,14.03,1.92);
  heart(kx-18,ky-117,16.58,1.4);doubt(x2,gy-257,15.73)
},12.59,1,[[2.25,'pop'],[4.67,'hop'],[7.39,'pop'],[10.27,'drop'],[11.16,'hop'],[13.21,'bell']]);

// 18. Sand, a bottomless bucket and a castle with eight tiny feet.
function bluePail(x,y,r,a,handle=1){
  if(r<.01)return;
  save(x,y,a,r);
  if(handle>.01){
    const d='M-81 17Q-77 '+(-193*handle)+' 0 '+(-96*handle)+'Q75 '+(-192*handle)+' 81 17';
    line(d,ink,13);line(d,cream,7)
  }
  path('M-86 2L-64 123Q0 141 64 123L86 2Z',enamel(0,129,'#1ed8d9','#00a0d4','#1260b8'),ink,6);
  line('M-64 28L-51 108','#71fbec',11);
  e(0,3,95,21,'#00a4c7',ink,6);e(0,-1,88,15,'#145880','#67f6ec',5);
  save(8,68,.22,.85);
  path('M0 -43L12 -14L43 -10L19 10L28 42L0 25L-28 42L-19 10L-43 -10L-12 -14Z',gold,cream,4);end();
  dot(-78,19,10,gold,ink,3);dot(78,19,10,gold,ink,3);end()
}
walkPail=bluePail;
function sandTower(x,y,k,f,flag){
  if(f<.006)return;
  save(x,y,0,k,k*f);
  const sand=enamel(-287,0,'#ffe898','#efa450','#db7939');
  path('M-92 0L-74 -234L-93 -246V-302H-56V-270H-20V-304H19V-270H56V-302H92V-246L74 -234L92 0Z',sand,'#783c36',6);
  path('M34 -233L73 -233L91 -2H43Z','#91402d51');
  line('M-89 -242H86','#bf6338',8);line('M-88 -250H89','#fff0ae',9);
  line('M-57 -217L-66 -109','#ffda7d',13);
  path('M-27 -124V-172Q0 -221 27 -172V-124Z','#7e3c36','#ffc871',7);
  for(let j=0;j<20;j++){
    const a=seed(j+x*.5),b=seed(j+77);
    dot(-71+a*142,-120+115*b,1.3+4*b,j%2?'#aa513559':'#ffe98182')
  }
  if(flag>.01){
    const swing=12*sin(5*t);
    save(0,-300,0,flag);
    line('M0 10V-133',ink,10);dot(0,-135,12,gold,ink,4);
    path('M3 -128Q65 '+(-155+swing)+' 138 '+(-111+swing)+'L113 '+(-84+swing)+'L143 '+(-52+swing)+'Q54 '+(-84+swing)+' 3 -58Z','#ff3c45',ink,5);
    littleHeart(53,-95+swing*.5,1.2);dot(51,-95+swing*.5,12,'#fff2ad');end()
  }
  end()
}
function palace(x,y,build,flag,angle){
  if(build<.01)return;
  save(x,y,angle);
  sandTower(0,-31,1.18,smooth((build-.26)/.74),flag);
  sandTower(-167,-6,.76,smooth(build/.47),0);sandTower(167,-6,.76,smooth((build-.52)/.48),0);
  save(0,0,0,1,smooth(build/.36));
  path('M-239 0L-226 -108H-184V-80H-142V-112H-100V-80H-57V-116H-16V-80H25V-115H67V-80H109V-110H151V-80H193V-106H227L241 0Z',
    enamel(-115,0,'#ffec9c','#ffbe65','#d87833'),'#81402d',6);
  line('M-220 -65H220','#ffecad',8);
  path('M-49 0V-67Q-47 -112 0 -115Q48 -113 49 -68V0Z','#7a3835','#ffdf8a',9);
  for(let i of [-1,1])for(let n=0;n<3;n++)e(i*(84+n*59),-23,14,9,'#d6783b');
  end();end()
}
extra(18,'Runaway Sandcastle',24,()=>{
  const climb=ease(.03,4.43),away=gate(12.81,21.03,3.8);
  const mx=roamX(1324),ground=roamY(809);
  const run=gate(12.8,16.58,.44)+gate(16.74,21.12,.4);
  const huge=gate(12.11,21.33,.68);
  const lift=129*huge+13*abs(sin(t*11))*run;
  const cx=mx+(roamX(816)-mx)*away+max(0,roamX(1392)-mx)*ease(16.92,21);
  const gx=min(cx-380,lerp(roamX(469),min(mx-376,roamX(1135)),climb)
    -(roamX(1135)-roamX(490))*away+159*ease(17.02,21.44));
  const gy=roamY(795),bounce=arc(11.98,12.97);
  const p=go(gx,gy,gate(0,4.42,.51)+run,{
    lead:arm([0,'grip'],[4.2,'grip'],[4.84,'throw'],[5.69,'spell'],[8.47,'lift'],[9.4,'raise'],[10.33,'hip'],[12.41,'up'],[13.13,'point'],[17.11,'point'],[20.09,'reach'],[21.12,'point'],[21.83,'wave'],[23.59,'hip']),
    near:arm([0,'hip'],[4.78,'back'],[5.49,'hip'],[12.12,'hip'],[12.64,'surprise'],[13.6,'out'],[21,'waist'],[22.34,'shy']),
    lockLead:1,jump:112*bounce,lean:.19*arc(4.09,5.51)-.22*gate(12.1,16.97,.61)+.24*gate(17.12,21.48,.46),
    tilt:.17*sin(2*t),lookY:.54-.97*gate(4.38,9.86),
    mood:pick([0,'happy'],[4.15,'smug'],[8.52,'wink'],[9.14,'happy'],[11.74,'curious'],[12.32,'surprised'],[16.92,'annoyed'],[20.65,'curious'],[21.39,'laugh'])
  });
  const sneak=ease(8.42,11.67);
  const kx=lerp(max(mx+348,roamX(1580)),cx,sneak);
  const build=ease(5.54,8.94)*(1-ease(20.96,21.39));
  const flag=gate(8.99,21.21,.44);
  const shake=gate(11.18,12.78,.41)*sin(27*t);
  shade(cx,ground,217,.23*build);
  crab({lift:huge,walk:gate(8.41,11.62)+run,wave:gate(5.45,7.76)+gate(21.54,24),
    direction:t<16.75?-1:1,mood:pick([0,'happy'],[5.49,'surprised'],[8.42,'sly'],[12,'happy'],[20.93,'surprised'],[22.03,'sly'])},kx,ground,1.51);
  const tx=cx+8*shake,ty=ground-lift-11*abs(shake),lean=.045*shake+.05*run*sin(9*t);
  palace(tx,ty,build,flag,lean);
  // A confident Sumi follows the flag on the moving tower.
  if(env.sumiOnFort){
    const surfX=islandX(1535),surfY=islandY(626);
    const ride=ease(9.74,11.46)-ease(18.94,20.72);
    const air=arch(9.74,11.46)+arch(18.94,20.72);
    const emerge=gate(5.76,21.41,.63),cling=gate(11.1,19.23,.57);
    const mark=(x,y)=>[tx+x*cos(lean)-y*sin(lean),ty+x*sin(lean)+y*cos(lean)];
    const [postX,postY]=mark(197,-243);
    const sx=lerp(surfX,postX,ride),sy=lerp(surfY,postY,ride)-123*air;
    if(emerge>.001){
      const hook=mark(121,-462);
      const hand=cling>.001?[lerp(sx-91,hook[0],cling),lerp(sy-68,hook[1],cling)]:null;
      save();
      if(!ride){c.beginPath();c.rect(sx-322,surfY-425,644,425);c.clip()}
      sumi(sx,sy+178*(1-emerge),{noTrack:true,wave:gate(7,9)+gate(13,17),lookX:-1,
        reachL:hand,tilt:lean-.2*air,walk:run*.44,mood:run>.1?'laugh':'happy'},.89);end();
      if(ride<.02)e(surfX,surfY,113*emerge,9,'#94fcff47',cream,2.9)
    }
    splash(surfX,surfY,t-9.78,.76);splash(surfX,surfY,t-20.69,.78)
  }
  const airborne=ease(4.26,5.53),hat=ease(20.76,21.73);
  const stream=gate(5.19,9.08,.41),pour=gate(5.1,9.9,.45);
  const streamX=cx+134*sin((t-7.25)*1.6);
  // Pivot around the foot of the pail on the left turret. Keep the
  // outside corner on the parapet while the tower changes direction.
  const hang=ease(9.03,10.48);
  const wobble=.07*sin(t*4.4)+.33*arch(11.68,12.58)-.21*arch(12.58,13.43)+.14*arch(13.43,14.2)+.38*arch(16.36,17.35)-.25*arch(17.35,18.3);
  const swing=lean+wobble;
  const foot=71+31*abs(sin(wobble));
  const hx=tx-167*cos(lean)+235*sin(lean)+foot*sin(swing);
  const hy=ty-167*sin(lean)-235*cos(lean)-foot*cos(swing);
  const bx=lerp(p.lead[0],lerp(lerp(streamX+96,hx,hang),kx,hat),airborne);
  const by=lerp(p.lead[1]+96,lerp(lerp(ground-548,hy,hang),ground-81,hat),airborne)
    -136*arc(4.26,5.53)-(195-58*nearCamera())*arc(9.03,10.48)-184*arc(20.76,21.73);
  if(stream){
    for(let i=0;i<38;i++){
      const f=fract(2*t+seed(i));
      const x=lerp(bx-19,streamX,f)+(seed(i+4)-.5)*(31+31*f);
      const y=lerp(by+41,ground-41-222*build,f*f);
      e(x,y,10*stream,26*stream,i%3?'#ffc86a':'#ffe497','#bc634270',3,.16*sin(i+t));
    }
  }
  const size=1-.44*gate(9.22,21.41,.63);
  const da=.09*sin(8*t)*(1-airborne)-2.51*pour+.14*sin(6*t)*pour+swing*hang*(1-hat)+PI*hat;
  const helmet=env.world?.home>0;
  const flip=helmet?0:ease(22.44,23.36),off=helmet?1:1-ease(23.62,23.98);
  const tossedX=bx+196*flip,tossedY=helmet?by-36*ease(21.86,22.58):by-50*flip-133*arc(22.44,23.36)-18*arc(23.36,23.67);
  if(flip)shade(tossedX,ground,86*flip*off,.17);
  if(off>.01)bluePail(tossedX,tossedY+131*(1-off),size*off,da+PI*flip+.19*arch(23.36,23.67),1-hat+flip);
  if(!helmet)grains(tossedX,ground,23.36,.41,4);
  if(t>9.6&&t<21.72)halo(bx,by,117,gate(9.58,21.6)*size);
  for(const a of [5.82,6.83,7.82,8.65,12.16,21.05])grains(cx,ground,a,a===21.05?1.54:.77,a);
  for(let i=0;i<11;i++)grains(cx,ground,13+i*.69,.25,i);
  shock(p.head[0]+77,p.head[1]-62,12.23,1,1.53);
  burst(cx,ground-447,t-9,148);doubt(cx-68,ground-261,21.53);
  heart(p.head[0]+88,p.head[1]-26,21.72,1.48)
},14.53,1,[[4.43,'magic'],[5.67,'drop'],[9.12,'bell'],[12.18,'hop'],[16.69,'hop'],[21.09,'drop']]);

// 19. A family outing. The last of the four hatchlings has a very odd shell.
function terrapin(x,y,s,dir,beat,kind=0){
  const tone=['#12aa81','#27a993','#358cca','#78b743'][kind];
  const skin=kind?'#b9eb6e':'#8bd980',edge='#213758';
  const gait=sin(t*beat+kind*1.83);
  save(x,y,-.04*gait,s*dir,s);
  function fin(x,tilt){
    save(x,-26,tilt);
    if(kind)line('M-16 -7Q-19 18 -52 28Q-54 44 -15 30Q17 22 17 -8Z','#fffada',18);
    path('M-16 -7Q-19 18 -52 28Q-54 44 -15 30Q17 22 17 -8Z',skin,edge,4);
    line('M-34 28Q-11 20 -4 9','#45a993',6);end()
  }
  fin(-49,.24-.43*gait);
  path('M-72 -32L-112 -27L-82 -9Q8 10 92 -25Q142 -30 142 -75L92 -81Q88 -47 51 -43Z','#ffdf81',edge,4);
  save(125,-70+5*gait,-.08);
  if(kind)e(0,0,43,35,null,'#fffada',32);
  e(0,0,43,35,skin,edge,4);
  path('M-24 16Q12 6 39 5Q19 37 -9 30Z','#fff2bc');
  dot(0,-6,14,cream,edge,2);dot(4,-5,9,edge);dot(6,-8,3.8,'#fff');
  dot(31,-3,2.3,edge);e(-18,10,9,4,'#ffa18d');
  line('M13 11Q23 19 39 9',edge,3.1);end();
  const shell='M-98 -30C-81 -145 63 -135 91 -37Q0 -17 -98 -30Z';
  if(kind)line(shell,'#fffada',44);
  path(shell,enamel(-118,-26,'#d7f785',tone,'#126574'),edge,kind?8:5);
  line('M-80 -73L-40 -70L-16 -108M-40 -70L-24 -28M-40 -70L8 -52L39 -84L63 -80M8 -52L30 -34M37 -83L24 -104','#ffef91',4.2);
  path('M-101 -41Q-5 -25 93 -46L102 -29Q10 -8 -100 -23Z',tone,edge,4);
  e(-33,-95,19,4.7,'#eaffe3',null,0,-.31);
  fin(58,-.06+.52*gait);end()
}
function egg(x,y,s,crack){
  save(x,y,0,s);
  e(0,-57,59,75,'#fff7dd','#754349',5);
  path('M-51 -31Q-16 12 54 -38Q38 16 0 16Q-36 17 -51 -31Z','#efb179');
  for(const [a,b,r] of [[-18,-97,8],[33,-61,13],[-33,-53,7],[20,-26,5]])dot(a,b,r,'#c38b63');
  if(crack)line('M-54 -69L-28 -52L-5 -85L12 -58L39 -79L55 -57','#774245',6*crack);
  end()
}
function eggHat(x,y,s,a){
  save(x,y,a,s);
  path('M-66 16C-59 -97 55 -104 67 15L34 -4L14 17L-8 -3L-32 19L-44 1Z','#fff6cf','#763d36',4);
  dot(27,-28,11,'#cc8766');dot(-16,-42,7,'#cc8766');dot(-33,-22,5,'#cc8766');end()
}
extra(19,'The Fourth Turtle',24,()=>{
  const sea=seaLevel()+34*sin(.92*t)*.21;
  const shore=roamY(813),nest=roamX(608),board=roamX(1436);
  const approach=ease(.17,4.69),cross=ease(8.62,14.18),returning=ease(18.47,23.36);
  const facing=(win(8.01,17.92)?1:-1)*(1-.7*(arch(7.87,8.15)+arch(17.78,18.06)));
  const x=lerp(lerp(roamX(1539),max(nest+483,roamX(885)),approach),roamX(1302),cross)
    -(roamX(1302)-roamX(663))*returning;
  const turn=arch(7.81,8.21)+arch(17.72,18.12);
  const trackY=roamY(765)-96*nearCamera()*gate(7.7,23.28,1.44);
  const p=go(x,trackY,gate(.18,4.68,.64)+gate(8.61,14.13,.63)+gate(18.41,23.39,.6),{
    dir:facing,rest:gate(4.4,7.77,.82),jump:28*turn,
    mood:pick([0,'neutral'],[2.62,'curious'],[4.64,'surprised'],[6.22,'laugh'],[7.93,'happy'],[11,'neutral'],[13.3,'wink'],[14.68,'surprised'],[15.5,'happy'],[17.11,'laugh'],[19,'happy']),
    lead:arm([0,'hang'],[3.51,'point'],[4.81,'spell'],[6.26,'wave'],[8.1,'hang'],[13.63,'point'],[14.76,'wave'],[17.91,'wave'],[18.5,'hang'],[22.34,'wave']),
    near:arm([0,'hip'],[4.51,'shy'],[8,'waist'],[9.5,'hip'],[16.65,'shy'],[18.33,'hip']),
    lookY:.91,lean:.16*gate(4,7.69)+.15*gate(13.71,17.65),tilt:.1*sin(1.7*t)
  });
  const momScale=min(2.84,1.51/actorSize);
  const ferryX=lerp(board,roamX(637),ease(18.21,23.94));
  const appear=ease(12.56,14.42)-ease(22.68,24.26);
  const ferryY=sea+momScale*(183-167*appear+3*sin(4*t));
  // Four marks on the shell's cubic outline, rotated with the swimmer.
  const ferry=(dx,h)=>{
    const a=-.04*sin(t*3.5);
    return [ferryX+momScale*(dx*cos(a)+h*sin(a)),ferryY+momScale*(dx*sin(a)-h*cos(a))]
  };
  const seats=[[-46,98],[2,113],[49,104]];
  for(const at of [8.01,17.92])grains(x,trackY,at-.23,.63,34);
  if(appear>0){
    e(ferryX,sea,momScale*158*appear,11,'#0084b489','#d9ffff',3);
    save();c.beginPath();c.rect(ferryX-1300,sea-1580,2600,1583);c.clip();
    terrapin(ferryX,ferryY,momScale,-1,3.5);
    end()
  }
  const onboard=ease(16.68,18.09),start=nest+315;
  const [seatX,seatY]=ferry(78,79);
  const ashore=ease(22.06,23.54),jumpBack=arc(22.06,23.54);
  const landingX=max(roamX(963),roamX(663)+300);
  const kx=lerp(lerp(lerp(start,board+124,ease(8.23,13.89)),seatX,onboard),landingX,ashore);
  // Leave the shell before it sinks. The last pose is the start of the walk.
  const ky=lerp(lerp(shore+11,seatY,onboard),shore+11,ashore)-233*arc(16.68,18.09)-234*jumpBack;
  const ks=lerp(1.43,momScale*.45,onboard-ashore);
  if(t>22.35){save();c.beginPath();c.rect(ferryX-1300,sea-1580,2600,1583);c.clip()}
  for(let i=0;i<3;i++){
    const when=4.47+i*.71, off=8.91+i*.49, jump=14.32+.68*i;
    const ax=nest+127-i*155,ay=shore+21-i%2*34;
    const [ex,ey]=ferry(...seats[i]);
    const ride=ease(jump,jump+1.23);
    const away=ease(off,14.08+.68*i);
    const bx=lerp(lerp(ax,board-206,away),ex,ride);
    const by=lerp(ay+27*away,ey,ride)-217*arc(jump,jump+1.23);
    const hatching=ease(when,when+.23),size=lerp(.72,momScale*.172,ride);
    if(ride<.96)shade(bx,ay+27*away,58,.16*(1-ride));
    if(hatching<1){
      const uncover=ease(.53+i*.48,1.76+i*.48);
      save();c.beginPath();c.rect(ax-90,ay-185,180,185);c.clip();
      egg(ax+5*sin(44*t)*gate(when-1,when+.14),ay-15+139*(1-uncover),1-hatching,gate(when-.72,when+.16));end();
      const push=sin(PI*uncover);
      e(ax,ay-3,79*(1-uncover),19*(1-uncover),'#e7a969');
      if(push>.01){e(ax-72*uncover,ay-11,49*push,14*push,'#ffd59d');grains(ax,ay,.87+i*.48,.6,i+18)}
    }
    if(hatching>0)terrapin(bx,by-97*arc(when,when+.72),size*hatching,t<jump+.67?1:-1,11,i+1);
    burst(ax,ay-82,t-when,99);grains(ax,ay,when,.42,i+93)
  }
  if(t>22.35)end();
  if(ashore>0){shade(landingX,shore+11,63,.18*ashore);grains(landingX,shore+11,23.54,.8,187)}
  crab({pat:{amount:gate(17.76,22.07,.31),x:35,y:-19},lift:gate(16.22,18.4)+gate(21.86,23.83),rim:jumpBack,walk:gate(8.18,13.99),direction:t<8.11||win(17,21.98)||t>23.55?-1:1,shadow:!onboard,
    mood:pick([0,'normal'],[4.61,'surprised'],[7.1,'sly'],[13.43,'happy'],[15.39,'surprised'],[17.92,'happy']),wave:gate(18.19,21.98),balance:{x:47+6*sin(10*t),y:-68,f:gate(18.35,21.99,.39)}},kx,ky,ks);
  const hat=ease(5.89,6.98);
  if(t>5.89)eggHat(lerp(nest-183,kx,hat),lerp(shore-74,ky-79*ks,hat)-264*arc(5.89,6.98),
    ks*.76*gate(5.88,23.37,.38),TAU*hat+.16*sin(4*t));
  if(appear>0){
    for(let i=0;i<3;i++){
      const v=fract(t*1.35+i/3);
      e(ferryX+v*176,sea+8+i*7,149+v*76,5+5*v,'rgba(215,255,255,'+.52*(1-v)*appear+')')
    }
  }
  splash(board,sea,t-12.93,1.39);splash(ferryX,sea,t-17.97,.83);
  splash(ferryX,sea,t-23.19,.86);
  heart(kx+79,ky-163,7.08,1.5);heart(p.head[0]+71,p.head[1]-12,15.87,1.57);
  shock(p.head[0]+71,p.head[1]-33,13.52,1,1.39)
},18.39,1,[[4.47,'pop'],[5.18,'pop'],[5.89,'pop'],[6.92,'drop'],[12.98,'splash'],[16.65,'hop'],[18.04,'bell'],[22.06,'hop']]);

// 20. The bottle contains a love letter. Its author follows close behind.
function postBottle(x,y,rot,s,letter){
  if(s<.01)return;
  save(x,y,rot,s);
  const glass=c.createLinearGradient(-59,0,60,0);
  glass.addColorStop(0,'#006c91');glass.addColorStop(.31,'#70fff2da');
  glass.addColorStop(1,'#089badec');
  path('M-25 -117H25V-59Q60 -49 63 -13V97Q63 115 44 117H-46Q-63 116 -63 97V-13Q-62 -45 -25 -60Z',glass,'#163956',6);
  e(0,93,54,14,'#21849e');
  path('M-33 -134H33V-105H-33Z','#59eccf','#14567c',6);
  if(letter>.02){
    save(0,31-130*(1-letter),-.21,letter);
    path('M-27 -69H27V65H-27Z','#fff1ac','#7a3a47',4);
    line('M-26 0H27','#ef3341',13);end()
  }
  littleHeart(5,32,1.52);
  line('M-44 66V-8Q-45 -31 -26 -37','#ffffed',10);dot(-41,83,6,'#fff');end()
}
function coralOctopus(x,y,s,adoring){
  save(x,y,0,s);
  for(let i=0;i<8;i++){
    const side=i%2?-1:1, j=floor(i/2), k=sin(5*t+i);
    const x0=side*(166-35*j),x1=side*(213-44*j);
    const h=-47-46*k-15*(3-j);
    const tentacle='M0 -65Q'+x0+' '+(55-7*j)+' '+x1+' '+h;
    line(tentacle,'#702247',36);line(tentacle,'#ed4d74',27);
    line(tentacle,'#ff8594',13);dot(x1,h,7,cream)
  }
  e(0,-153,122,127,enamel(-285,-20,'#ffc384','#ff7595','#ed406b'),'#702247',6);
  e(-47,-234,33,13,'#fff1c9',null,0,-.55);dot(-81,-207,9,'#ffdfb5');
  for(const d of [-1,1]){
    e(57*d,-146,32,39,'#fffff8',ink,4);
    if(adoring>.6)littleHeart(56*d,-146,1.11);
    else {const up=gate(10.98,14.61,.91);dot(56*d-6+16*up,-146-12*up,18,ink);dot(56*d-10+16*up,-155-12*up,6,'#fff')}
    e(83*d,-105,21,11,'#dd325c')
  }
  e(-8,-98,27,19,'#ffbbb0',ink,4);e(-11,-98,14,9,'#ac224f');
  end()
}
extra(20,'A Kiss in a Bottle',23,()=>{
  const sea=seaLevel()+21,road=roamY(805);
  const enter=ease(.13,5.78),exit=ease(14.98,18.43);
  const x=lerp(lerp(roamX(495),roamX(1146),enter),roamX(522),exit);
  const cx=lerp(roamX(1513),max(roamX(863),x+272),exit);
  const reverse=gate(14.65,18.87,.57),turning=sin(reverse*PI);
  const p=go(x,road,gate(.14,5.75,.48)+gate(14.96,18.46,.54),{
    dir:reverse>.5?-1:1,headTurn:1-.49*turning,tailTurn:1-.84*turning,bend:18*turning,
    mood:pick([0,'curious'],[5.94,'happy'],[8.1,'surprised'],[9.55,'curious'],[11.46,'smug'],[13.28,'surprised'],[17.11,'happy'],[20.19,'laugh']),
    lead:arm([0,'hang'],[5.2,'point'],[6.15,'spell'],[7.93,'lift'],[8.59,'wave'],[9.03,'spell'],[10.37,'point'],[12.64,'wave'],[13.54,'point'],[13.91,'wave'],[14.3,'up'],[14.75,'wave'],[18.4,'reach'],[19.87,'tea'],[21.25,'wave']),
    near:arm([0,'hip'],[6,'shy'],[8.32,'surprise'],[10,'hip'],[13.37,'surprise'],[18,'hip'],[20,'shy']),
    rest:gate(5.43,7.63,.65),lean:.25*gate(5,7.77)-.18*gate(8,9.21)+.16*reverse,
    tilt:.22*sin(t)*gate(6,13),lookY:.75-1.42*gate(7.21,12.88,.75),
    jump:81*arc(8.02,8.85)
  });
  const lift=ease(5.61,6.98),fly=ease(8.09,9.32);
  const bx=lerp(roamX(642)+(roamX(1302)-roamX(642))*enter,p.lead[0]+12,lift);
  const by=lerp(sea-14+12*sin(3*t),p.lead[1]-109,lift)-19*arc(5.61,6.98);
  const bottle=1-ease(9.27,10.05);
  if(lift<1)e(bx,sea,138*(1-lift),19,'#0d689c67','#e9ffff',4);
  // A last curling wave gives the bottle to her, then drains away.
  const wash=gate(5.55,7.27,.39);
  if(wash>0){
    const crest=by+44+25*lift;
    const h=max(3,sea-crest)*wash;
    save(bx+75,sea,0,1.35*wash,h/270);
    path('M-300 2 Q59 -13 8 -139 C-23 -199 -108 -213 -142 -193 C-172 -280 17 -324 133 -178 Q233 -11 502 0 Q133 37 -300 2Z',enamel(-262,22,'#bbfffd','#34c8eecd','#0687acbe','#1477b697'),'#84defa',5);
    path('M-148 -191 C-183 -258 -87 -313 -21 -255 C16 -270 95 -227 102 -206 Q140 -201 163 -138 C64 -229 -14 -208 13 -121 Q-61 -232 -148 -191Z','#edffff');
    for(let i=0;i<19;i++){const f=fract(1.6*t+.26*i);dot(-154+176*seed(i+2)-78*f,-206-23*sin(i*1.7)-314*f*(1-f),4+6*seed(33+i),'#efffff')}
    end()
  }
  const rot=(1-lift)*(1.26+.2*sin(t*4))+.09*sin(t*2.35);
  postBottle(bx,by,rot,bottle,1-ease(8.08,8.42));
  if(t<9.31){
    save(bx+145*sin(rot)+fly*302,by-146*cos(rot)-fly*53-359*arc(8.09,9.32),
      rot+TAU*fly,1-ease(8.75,9.31));
    path('M-29 -19H29L21 23H-21Z','#d58e50',ink,5);e(0,-18,29,9,'#ffcf83',ink,3);end()
  }
  const message=gate(8.18,13.65,.73);
  if(message){
    const targetX=lerp(x,cx,.71)+244*nearCamera(),targetY=road-530-91*nearCamera();
    const lx=lerp(bx,targetX,fly),ly=lerp(by-143,targetY,fly)-100*arc(8.09,9.32)+11*sin(4*t);
    const size=1.25*message*(1-.27*nearCamera())*(1-.44*ease(10.49,11.63));
    save(lx,ly,.09*sin(t*2),size,size*message);
    path('M-165 -133Q0 -144 168 -128Q148 -10 167 119Q0 135 -165 116Q-149 11 -165 -133Z','#ffefc1','#824035',6);
    for(const i of [-1,1]){
      save(0,121*i);path('M-184 -16H165Q189 -13 173 18H-181Z','#ffd485','#824035',5);
      e(-181,1,10,17,'#e39852','#824035',4);end()
    }
    littleHeart(-65,-3,3.39);crab({mood:'happy',shadow:false},69,43,1.07);end();
    halo(lx,ly,262,message*.87*(1-ease(10.21,10.76)))
  }
  const octo=gate(10.43,22.94,1.32);
  const ox=lerp(lerp(roamX(1451),cx+258,exit),cx+329,smooth((actorSize-.38)/.32));
  const oy=sea+23*sin(4*t);
  if(octo){
    const scale=1.19*octo;
    e(ox,sea,243*scale,24,'#00678cb3','#f1fffc',4);
    coralOctopus(ox,oy,scale,ease(13.32,14.61));
    e(ox,sea+11,190*scale,8,'#e4fffdba')
  }
  // First he ducks, then trips, looks back, waves and finally catches a kiss.
  const duck=gate(13.71,14.48,.21),trip=arc(15.27,15.92);
  const accept=gate(18.82,21.31,.29);
  const jump=arc(12.58,13.46)+.67*trip+1.14*arc(19.02,19.96);
  const cy=road-118*jump;
  if(cy<road)shade(cx,road,54,.18);
  save(cx-38*duck,cy,-.46*duck-.55*trip+.17*arch(15.92,16.21),1+.14*duck,1-.25*duck);
  crab({direction:t<12||t>=16.58?1:-1,walk:gate(14.93,18.37,.37)*(1-trip),lift:accept,glance:-.83*gate(13.39,15.08),grip:{x:21,y:-53,amount:gate(13.26,14.31,.24)},
    wave:gate(4.1,6.41)+gate(14.19,15.21,.17)+gate(17.39,18.71)+gate(21.3,22.56),
    shadow:cy===road,mood:pick([0,'normal'],[7.21,'surprised'],[9.3,'happy'],[12.19,'surprised'],[13.8,'sleep'],[14.45,'surprised'],[16.58,'normal'],[17.61,'happy'])},0,0,1.41);
  end();
  grains(cx,road,15.92,.58);
  for(let i=0;i<5;i++){
    const start=13+i*1.35, f=phase(start,start+1.09);
    const hx=lerp(ox-14,cx,f),hy=lerp(oy-113,cy-(i===4?155:i?68:128),f)-216*arc(start,start+1.09);
    const size=i===4?gate(start,21.22,.31):gate(start,start+1.19,.17);
    littleHeart(hx,hy,2.77*size,.23*sin(t*5));
    if(i===4)burst(cx,hy+7,t-start-1.05,116)
  }
  heart(cx-82,cy-156,19.54,1.59);heart(cx+89,cy-139,20.39,1.55);
  burst(bx,by-112,t-8.12,137);splash(bx,sea,t-5.73,1.16);
  splash(ox,sea,t-12.31,1.28);splash(ox,sea,t-22.15,.84);
  shock(p.head[0]+91,p.head[1]-47,8.1,1,1.34);doubt(cx,cy-234,10.37)
},12.93,2,[[5.8,'splash'],[8.12,'pop'],[9.35,'bell'],[12.34,'splash'],[15.75,'pop'],[19.58,'bell'],[22.31,'splash']]);

// 21. A curling wave, a board of red lacquer and a very competitive leaf.
function breakwater(x,y,dir,r,phase){
  if(r<.005)return;
  save(x,y,0,dir*r,r);
  const a=sin(5*t+phase);
  path('M-712 2C-478 8 -417 -152 -310 -214C-203 -285 -116 -222 -118 -176Q-180 -222 -184 -164C-143 -57 63 -48 318 0Q-145 39 -712 2Z',
    enamel(-236,27,'#88faff','#20cce7','#0089cc','#12bcd89c'),'#90f6ff',5);
  path('M-562 -39Q-349 -201 -262 -189Q-321 -146 -179 -38Q-358 -111 -311 -159Q-364 -153 -562 -39','#befdff80');
  path('M-405 -133Q-222 -321 -126 -199Q-191 -237 -204 -165Q-195 -92 115 -33Q-189 -45 -230 -149Q-252 -187 -207 -208Q-280 -229 -405 -133','#88f7ff');
  path('M-481 -92Q-339 -223 -308 -220Q-287 -261 -260 -243Q-241 -270 -202 -245Q-143 -253 -117 -195Q-103 -166 -136 -162Q-152 -188 -182 -169Q-197 -118 -110 -88Q-249 -117 -182 -206Q-268 -241 -400 -133Z','#f0ffff');
  for(let i=0;i<27;i++){
    const f=fract(1.48*t+i*.723+phase);
    const b=seed(i+2);
    const q=-115-330*b-87*f;
    const h=-40-(168+26*a)*sin(2.5*b+.54)-134*f*(1-f);
    dot(q,h,(4+10*b)*(1-f),i%3?'#fff':'#9af4ff')
  }
  for(let i=0;i<5;i++){
    const z=fract(t+i*.19);
    e(-57-176*z,-3+33*z,251*(1-z),4+5*z,'#ecffffbf')
  }
  end()
}
function surfDeck(x,y,dir,rot,s,leaf=false,bank=0){
  if(s<.01)return;
  save(x,y,rot,s*dir*(1-.18*bank),s);
  if(leaf){
    path('M-158 24Q-90 -32 100 -13L168 -46Q121 60 -158 24Z','#b0e343','#12384c',13);
    line('M-171 23Q-42 26 154 -32','#296444',8);
    line('M-113 5Q-39 -21 102 -4L148 -30','#ffe978',6);
    for(let i=-1;i<3;i++)line('M'+(-63+i*45)+' 15l29 -24','#ecff97',4)
  }else{
    path('M-265 -3Q-42 -19 142 -9Q227 -13 299 '+(-61+57*bank)+'Q271 27 120 33H-253Z',
      enamel(-31,36,'#ffb14d','#ff4637','#95235f'),ink,7);
    line('M-247 4Q-63 2 103 7Q204 6 264 '+(-29+34*bank),cream,8);
    for(let i=0;i<7;i++)line('M'+(-214+i*19)+' 20l22 -24',gold,7);
    path('M122 -8Q227 -13 299 '+(-61+57*bank)+'Q271 27 120 33L151 8Z',
      enamel(-29,27,'#fffdf4','#fffce1','#7edcd9'),ink,5);
    star(171,7,16,'#2586ac',.23)
  }
  end()
}
extra(21,'Two on One Wave',22,()=>{
  const sea=seaLevel()+21,shore=roamY(797);
  const mount=ease(2.98,4.42),land=ease(17.92,19.65),ride=mount-land;
  // Carve first. Let the leaf pass on a lower line after the turn.
  const dir=t<9.5?1:-1,turn=arch(8.98,10.02);
  const load=gate(8.02,9.68,.64),drive=arch(9.49,10.86);
  const carve=gate(8.32,10.89,.88);
  const shoulders=key([0,0],[8.02,0],[8.56,.19],[9.2,-.33],[9.5,-.29],[9.94,-.36],[10.77,0]);
  const bx=key([0,islandX(210)],[4.42,roamX(780)],[9.5,roamX(1450)],[18.26,roamX(637)],[22,islandX(-337)]);
  const crest=gate(3.21,19.74,.81)*(.83+.12*sin(2.3*t)+.42*gate(9.09,11.76,.6));
  const catchDip=arch(13.07,13.55)-.4*arch(13.55,14.12);
  const by=sea-11-116*crest+14*sin(4*t)+13*catchDip-55*arch(8.79,9.78)+38*drive;
  const drift=key([0,roamX(1074)],[6.06,roamX(1320)],[9.88,roamX(1673)],[12.33,roamX(842)],[14.12,roamX(707)]);
  const pass=lerp(drift,max(drift,bx+353),gate(5.01,10.52,.62));
  const lx=lerp(pass,min(drift,bx-448),ease(9.92,11.07));
  const ly=sea+22+Math.min(62,23/actorSize)*gate(9.46,11.38,.5)-11*sin(4.21*t)-48*arch(10.82,11.8)+min(81,27/actorSize)*gate(10.24,13.75,.71);
  const groundX=lerp(lerp(roamX(411),roamX(698),ease(0,3.56)),roamX(717),ease(13,18))-108*ease(19.73,21.92);
  const aboard=key([0,0],[8.13,0],[8.75,22],[9.49,-27],[10.18,-43],[11.27,0]);
  const x=lerp(groundX,bx+aboard,ride);
  const roll=.036*sin(3.68*t)-.31*arch(8.57,9.5)+.29*arch(9.5,10.48)-.07*catchDip;
  const y=lerp(shore,by-9+aboard*Math.tan(roll),ride)-132*arc(2.98,4.42)-129*arc(17.92,19.65);
  const foam=gate(3.11,18.96,.41);
  e(bx,sea,261,21,'#0065a360','#dfffff',3);
  breakwater(bx,sea,1,crest*(1-ease(9.27,10.14))*(1-.38*carve),.36);
  breakwater(bx,sea,-1,crest*ease(8.88,9.52),.87);
  if(carve>0){
    const wash=carve*(1-drive);
    for(let i=0;i<24;i++){
      const f=fract((t-8)*1.03+seed(81+i)),u=seed(i+2);
      const x=bx-74-291*u-79*f, y=sea-11-(33+58*(1-u))*sin(PI*f);
      e(x,y,(18+17*u)*wash*sin(PI*f),(4+9*u)*wash*sin(PI*f),i%4?'#ecffffe0':'#80eeff',null,1,.29-.61*f)
    }
  }
  breakwater(lx,sea,-1,.37*gate(10.66,12.81,.51),.94);
  if(carve>0){
    // The rail throws a fan behind her as she digs in to turn.
    for(let i=0;i<17;i++){
      const f=phase(8.97+i*.035,9.76+i*.05);
      if(f<=0||f>=1)continue;
      const a=seed(3*i+4);
      const px=bx+108+(166+69*a)*f,py=by+16+51*f-(38+a*95)*sin(f*PI);
      e(px,py,(5+7*a)*sin(PI*f),14*sin(PI*f),i%2?'#e1ffff':'#85faff',null,1,.46+f)
    }
  }
  surfDeck(bx,by,dir,roll,gate(.01,21.91,.73),false,turn);
  const p=go(x,y,gate(.02,3.11,.41)+gate(19.64,21.92,.36),{
    dir:dir*(1-.045*turn),shadow:t<3||t>19.65,
    deckSlope:Math.tan(roll)*dir*(1-.045*turn)*ride,
    sway:-38*load+17*drive,headTurn:1-.065*turn,tailTurn:1-.42*turn,lookX:.57-.93*load*(1-turn),
    lead:arm([0,'hang'],[2.71,'point'],[3.74,'up'],[4.47,'reach'],[6.15,'wave'],[8.47,'reach'],[10.62,'up'],[11.11,'point'],[12.98,'wave'],[13.8,'reach'],[17.28,'lift'],[18.34,'up'],[19.3,'out'],[21.56,'wave']),
    near:arm([0,'hip'],[3.18,'surprise'],[4.21,'out'],[9.47,'back'],[10.47,'surprise'],[11.04,'out'],[17.69,'back'],[18.39,'surprise'],[19.7,'hip']),
    lean:.16*ride*sin(2.28*t)*(1-carve)+dir*shoulders,tilt:.05*sin(3.21*t)-.28*dir*shoulders,
    stance:43*ride+18*load,energy:.78*ride,rustle:.51*drive,
    bend:ride*(22+15*sin(3.11*t))+46*load+31*drive+32*arch(4.22,4.85)+26*arch(19.64,20.05),
    lookY:.26-.95*gate(11.27,12.87,.48)+.58*gate(12.87,18.55,.61),
    mood:pick([0,'happy'],[3,'wink'],[4.38,'laugh'],[7,'smug'],[11.07,'surprised'],[13.22,'laugh'],[15.37,'happy'],[18.42,'wink'],[19.61,'laugh'])
  });
  const a=ease(4.82,6.27),f=ease(11.04,13.07),d=ease(18.71,20.29);
  // The passenger lands on the raised nose and follows its exact pitch.
  const noseX=bx-205*cos(roll)+21*sin(roll),noseY=by-205*sin(roll)-21*cos(roll);
  const beachX=min(roamX(395),roamX(717)-372);
  const startX=env.crownOnSand?lerp(beachX+305,roamX(1239),ease(1.11,4.76)):roamX(1239);
  const bounce=arc(11.04,13.07);
  const childX=lerp(lerp(lerp(startX,lx,a),noseX,f),beachX,d)-116*bounce;
  const childY=lerp(lerp(lerp(shore,ly-9,a),noseY,f),shore,d)-
    210*arc(4.82,6.27)-min(104,45/actorSize)*bounce-177*arc(18.71,20.29);
  const leaf=gate(2.21,13.76,.81);
  if(bounce>0){
    const water=sea+32+min(42,16/actorSize)*bounce;
    e(childX,water,98*bounce,12*bounce,'#003b678f','#f4ffff',3*bounce);
    for(let i=0;i<6;i++){
      const a=phase(11.04+.055*i,11.86+.113*i);
      if(a>0&&a<1)dot(childX-46+i*18,water-(71+73*seed(i))*sin(PI*a),8*sin(PI*a),'#e2ffff');
    }
  }
  if(win(9.46,11.65)){
    save(lx,ly,0,gate(9.46,11.65,.42));
    line('M-196 7Q-102 64 12 38Q132 36 201 -16','#e4ffff',13);
    for(let i=0;i<9;i++)dot(-183+47*i,18+19*cos(t*5+i),7+3*sin(i+t*7),'#abfaff');
    end()
  }
  surfDeck(lx,ly,t<9.88?1:-1,.086*cos(4.19*t)+TAU*ease(11.06,12.87),leaf,true,arch(9.68,10.08));
  const grabCrown=env.crownOnSand?gate(20.19,21.92,.52)+gate(0,1.15,.36):0;
  crab({shadow:t<4.86||t>20.27,walk:env.crownOnSand?gate(1.11,4.76,.36):0,wave:gate(1.54,4.38)+gate(13.13,18.12)+gate(20.3,22.16),lift:gate(10.09,12.39)+grabCrown,
    mood:pick([0,'surprised'],[3.43,'sly'],[5.96,'happy'],[10.3,'surprised'],[13.18,'happy']),direction:env.crownOnSand&&t<1.17?-1:t<9.88||t>19.97?1:-1},
    childX,childY,1.35+.18*gate(12.41,19.32,.56));
  if(env.crownOnSand){
    const grab=ease(20.32,21.51),put=1-ease(.1,1.05),lift=arc(20.32,21.51)+arc(.1,1.05);
    littleCrown(beachX+106*(1-grab)+199*put,shore-7-(grab+put)*95.6-72*lift,
        1.053,-.24*(1-grab-put)+.32*lift)
  }
  if(foam)for(let i=0;i<8;i++){
    const d=fract(t*1.72+i*.104);
    e(bx-dir*(84+243*d)*(1-turn),by+33-85*d*(1-d),33*foam*(1-d),5*foam,'#e1ffff',null,0,.24*sin(i+t))
  }
  for(const [a,px,q] of [[4.39,bx,1.16],[6.24,lx,.8],[10.17,bx,1.6],[11.03,lx,1.44],[18.06,bx,.97]])
    splash(px,sea,t-a,q);
  shock(p.head[0]+87,p.head[1]-69,12.94,1,1.4);
  heart(childX+52,childY-115,14.05,1.76);grains(x,shore,19.62,.76)
},15.39,1,[[3.03,'hop'],[4.41,'splash'],[6.31,'splash'],[10.54,'splash'],[11.15,'hop'],[13.12,'bell'],[18.15,'splash']]);

// 22. The life ring misses. A pufferfish volunteers as a launch pad.
function lifeRing(x,y,r,angle,front){
  if(r<.003)return;
  save(x,y,angle,r,r*.49);
  function stripe(a,b,color,w){
    const q=new Path2D();q.arc(0,0,124,a,b);path(q,null,color,w)
  }
  const n=front?0:PI;
  if(!front)e(0,0,95,101,'#482447bc');
  c.lineCap='butt';
  stripe(n,n+PI,ink,96);stripe(n,n+PI,'#dc352e',84);
  stripe(n,n+PI,'#ff7b32',62);
  for(const a of [.22,.78])stripe(n+PI*a-.22,n+PI*a+.22,cream,83);
  for(const a of [.07,.4,.67])stripe(n+PI*a-.05,n+PI*a+.23,'#ffffff8a',11);
  end()
}
function puffer(x,y,r,look){
  if(r<.03)return;
  save(x,y,.031*sin(4*t),r);
  const flap=sin(14*t);
  save(.76,-.07,.21*flap);
  path('M0 0L.61 -.49Q.92 0 .66 .58Z','#fc8237',ink,.04);end();
  for(let i=0;i<18;i++){
    save(0,0,TAU*i/18);
    path('M-.16 -.85L0 -1.13L.14 -.88Z','#ffbe27','#934929',.027);end()
  }
  dot(0,0,1,enamel(-1,.8,'#ffe97f','#ffb43a','#ee7633'),ink,.037);
  path('M-.99 .02Q-.23 .33 .95 .15Q.72 .95 .02 .98Q-.79 .92 -.99 .02Z','#ffecb7');
  for(const [a,b,r] of [[.28,-.73,.107],[.54,-.58,.13],[.59,-.3,.09],[-.13,-.78,.055],[-.47,-.68,.112]]){
    dot(a,b,r,'#e68323')
  }
  for(const i of [-1,1]){
    const x=-.35+i*.306;
    e(x,-.244,.205,.251,cream,ink,.028);
    dot(x-.044,-.23-.062*look,.105,'#312343');
    dot(x-.066,-.264-.062*look,.031,cream);
    e(x,.071,.11,.06,'#ff9572')
  }
  e(-.39,.199,.157,.102,'#fa9b51',ink,.026);e(-.401,.199,.068,.053,'#723655');
  save(.482,.05,.17*flap);
  path('M-.16 0Q.28 -.26 .29 -.09Q.36 .09 .18 .27Z','#ff9d37','#a24e29',.027);
  line('M-.09 0L.24 .05','#ffdf72',.029);end();
  e(-.39,-.781,.16,.046,'#fff7b4',null,0,-.52);end()
}
extra(22,'An Inflatable Hero',23,()=>{
  const sea=seaLevel()+21,beach=roamY(811);
  const tow=.16*ease(12.48,13.69)+.15*ease(14.41,15.19)+.69*ease(15.41,17.78);
  const strain=gate(13.21,14.63,.43)+.86*gate(14.99,16.09,.38);
  const jerk=arch(14.28,15.02)+.52*arch(15.65,16.39);
  const arrive=ease(.27,5.08);
  const endX=roamX(687);
  const gx=lerp(lerp(roamX(414),roamX(1120),arrive),endX,tow);
  const tug=gate(12.02,18.12,.73);
  const p=go(gx,beach,gate(.28,5.07,.53)+gate(12.48,13.69,.36)+gate(14.41,15.19,.28)+gate(15.41,17.78,.41),{
    mood:pick([0,'happy'],[3.31,'surprised'],[4.52,'annoyed'],[6.1,'smug'],[8.21,'sad'],[9.22,'curious'],[10.57,'surprised'],[12.41,'annoyed'],[18,'surprised'],[19.93,'laugh']),
    lead:arm([0,'hang'],[3.13,'point'],[4.89,'spell'],[5.98,'grip'],[6.89,'raise'],[7.31,'far'],[11,'grip'],[12,'far'],[13.61,'grip'],[14.29,'grip'],[14.87,'far'],[15.51,'grip'],[17.62,'far'],[18.39,'wave'],[19.81,'point'],[21.44,'wave']),
    near:arm([0,'hip'],[4.41,'surprise'],[6.21,'hip'],[7.24,'back'],[8.63,'shy'],[12.85,'waist'],[18.32,'surprise'],[20.3,'shy']),
    lockLead:1,lean:.19*gate(7,8.48)-tug*(.21+.047*cos(4.1*t))-.36*strain+.19*jerk,stance:17*tug+27*strain,
    sway:-27*strain,rustle:.74*jerk,
    bend:14*tug+48*strain,jump:41*arc(4.14,4.84)+61*arc(17.94,18.71),
    tilt:.17*gate(8.43,11.06),lookY:.75-1.09*gate(17.51,19.69)
  });
  const cast=ease(7.13,8.46),board=ease(10.98,12.41),bound=ease(17.97,19.83);
  const missed=max(roamX(1631),roamX(1120)+486);
  const dock=max(endX+396,roamX(998));
  // The fish stays put until the slack is gone. It jumps forward on the first pull.
  const follow=.25*ease(14.28,15.02)+.75*ease(15.49,17.74);
  const fishX=lerp(missed,dock+159,follow);
  const surface=gate(8.74,20.44,.73),puff=gate(9.86,18.83,.92);
  const radius=(74+134*puff+7*sin(4*t))*surface;
  const fishY=sea+23+10*sin(t*4)-puff*radius*.43-34*jerk+22*strain;
  const bx=lerp(lerp(p.lead[0]+142,fishX,cast),dock,bound);
  const by=lerp(lerp(p.lead[1]+24,fishY-22-radius*.96,cast),beach-54,bound)
    -176*arc(7.13,8.46)-323*arc(17.97,19.83);
  const ring=gate(5.04,22.74,.47),tilt=-.46*(1-cast)+.087*sin(4*t)+.21*arc(17.97,19.83);
  const swim=ease(2.98,4.4),peek=gate(12.04,19.94,.39);
  const waterX=missed-max(271,104/actorSize);
  const cx=lerp(lerp(roamX(794),waterX,ease(.38,4.41)),bx,board);
  const cy=lerp(lerp(beach,sea+28+11*sin(5*t),swim),by+54-42*peek,board)
    -226*arc(2.98,4.4)-328*arc(10.98,12.41);
  if(surface){
    e(fishX,sea,radius*1.52,17,'#05739986','#a5fdff',4);
    save();c.beginPath();c.rect(fishX-580,sea-740,1160,748);c.clip();
    puffer(fishX,fishY,radius,puff);end();
    e(fishX,sea+8,radius*1.12,8,'#d7ffffde');
    const surge=gate(14.27,15.24,.39)+gate(15.48,17.99,.58);
    if(surge>.01)for(let i=0;i<14;i++){
      const f=fract(1.37*t+.177*i);
      const a=surge*(1-f);
      e(fishX+radius*(.64+.88*f),sea+6-42*sin(f*PI)*seed(i),27*a,8*a,'#d7ffffde',null,1,-.28+f*.42)
    }
  }
  if(t>7.06&&t<18.62){
    const [x,y]=p.lead;
    const recoil=ease(18.02,18.62),snap=arc(18.02,18.62);
    const ex=lerp(bx-122,x,recoil),ey=lerp(by-86*sin(tilt),y,recoil)-112*snap;
    const slack=(29+121*(1-tug)+192*gate(11.98,13.79,.65)-29*strain+95*jerk)*(1-recoil);
    const d='M'+x+' '+y+'C'+lerp(x,ex,.33)+' '+(lerp(y,ey,.33)+.67*slack+165*snap)
      +' '+lerp(x,ex,.67)+' '+(lerp(y,ey,.67)+.67*slack-204*snap)+' '+ex+' '+ey;
    line(d,ink,10);line(d,'#ffc460',6);if(strain>.001)line(d,'#fffada',4*strain)
    if(snap>0)dot(ex,ey,10*snap,gold,ink,3*snap)
  }
  if(swim&&!board)e(cx,sea,124*swim,14,'#146b8f89','#e6ffff',4);
  if(bound>0)shade(dock,beach,141,.13*bound);
  lifeRing(bx,by,ring,tilt,false);
  save();
  if(t>3.74&&t<11.63){c.beginPath();c.rect(cx-360,sea-711,720,716);c.clip()}
  crab({walk:gate(.36,3.21),lift:gate(4.1,10.36)+gate(12.21,14.95,.23)+gate(16.48,19.94,.33),
    direction:t<3.36?1:-1,shadow:t<3||t>19.81,
    mood:pick([0,'happy'],[3.61,'surprised'],[6.89,'sad'],[9.73,'surprised'],[12.28,'happy'],[18,'surprised'],[20.02,'happy']),wave:gate(12.56,17.13)+gate(20.3,22.76)},cx,cy,B*(1.14+.15*peek));
  end();lifeRing(bx,by,ring,tilt,true);
  splash(waterX,sea,t-4.28,1.35);splash(missed,sea,t-8.31,1.18);splash(fishX,sea,t-10.12,.81);
  splash(fishX,sea,t-18.03,1.72);grains(dock,beach,19.81,.94);
  shock(p.head[0]+77,p.head[1]-26,4.14,1,1.33);doubt(cx,cy-143,8.36);
  burst(bx,by,t-5.22,155,true);burst(cx,cy-51,t-12.31,137);
  heart(cx-48,cy-152,13.55,1.57);heart(cx+46,cy-137,20.05,1.86)
},14.32,1,[[3,'hop'],[4.28,'splash'],[5.23,'magic'],[8.3,'splash'],[10.13,'pop'],[11.01,'hop'],[18.01,'splash'],[19.84,'drop']]);
}
