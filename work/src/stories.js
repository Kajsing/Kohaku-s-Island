/* A reel of little pantomimes. Phase and poses are functions of time, so that
   the live saver, viewer and frame exporter play exactly the same drawings. */
(() => {
'use strict';
const {min,max,sin,cos,sqrt,abs,hypot,atan2,PI,floor,pow}=Math;
const TAU=2*PI, ink='#4c2041', gold='#ffbd47', cream='#fff8e4';
const clamp=x=>max(0,min(1,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x));
const lerp=(a,b,f)=>a+(b-a)*f, fract=x=>x-floor(x), seed=i=>fract(sin(23.4+i*121.38)*1234.56);
let c,t,u,env,variant,duration,actorSize=1;
// Two coordinate systems meet on the sand. The actors, shadows and props
// share the same scale. The shoreline, sky and horizon stay in island space.
const pivotX=1040,pivotY=805;
let baseX=pivotX,baseY=pivotY;
const islandX=x=>pivotX+(x-baseX)/actorSize;
const islandY=y=>pivotY+(y-baseY)/actorSize;
function actorTransform(k){
  c.translate(baseX,baseY);c.scale(k,k);c.translate(-pivotX,-pivotY)
}
function worldSpace(){
  c.save();c.translate(pivotX,pivotY);c.scale(1/actorSize,1/actorSize);c.translate(-baseX,-baseY)
}
const phase=(a,b)=>clamp((t-a)/(b-a)), ease=(a,b)=>smooth((t-a)/(b-a));
const arch=(a,b)=>sin(PI*phase(a,b));
const gate=(a,b,d=.35)=>ease(a,a+d)*(1-ease(b-d,b));
const win=(a,b)=>t>=a&&t<b;
const get=(keys,k=lerp)=>{
  let old=keys[0];
  for(let i=1;i<keys.length;i++){
    const next=keys[i];
    if(t<next[0])return k(old[1],next[1],smooth((t-old[0])/(next[0]-old[0])));
    old=next;
  }
  return old[1];
};
const key=(...keys)=>get(keys), arm=(...keys)=>get(keys,mixArm);
function pick(...keys){
  let r=keys[0][1];for(let q of keys){if(q[0]>t)break;r=q[1]}return r;
}
function save(x=0,y=0,a=0,w=1,h=w){c.save();c.translate(x,y);if(a)c.rotate(a);if(w!==1||h!==1)c.scale(w,h)}
function end(){c.restore()}
function path(d,f,s,w=2){
  const q=typeof d==='string'?new Path2D(d):d;
  if(f){c.fillStyle=f;c.fill(q)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(q)}
}
function line(d,s,w=2){path(d,null,s,w)}
function e(x,y,a,b,f,s,w=1.5,r=0){
  if(a<=0||b<=0)return;
  const q=new Path2D();q.ellipse(x,y,a,b,r,0,TAU);path(q,f,s,w)
}
function dot(x,y,r,f,s,w=1.5){e(x,y,r,r,f,s,w)}
function shade(x,y,r,b=.21){
  e(x,y,r*1.35,r*.23,'rgba(87,38,78,'+b*.51+')');e(x,y,r,r*.18,'rgba(91,38,65,'+b+')')
}
function glow(x,y,r,col,a){
  if(a<=.001||r<.2)return;
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');
  c.save();c.globalAlpha*=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
}
function star(x,y,r,col='#fffcd3',a=0){
  if(r<.1)return;
  save(x,y,a,r);
  path('M0 -1Q.05 -.08 .72 0Q.06 .09 0 1Q-.06 .09 -.72 0Q-.05 -.08 0 -1',col);end();
}
// A tongue of water running up the beach. The edge has a fixed width in
// island coordinates, even if the visitor changes the scale of the cast.
function seaLace(x,y,span,power,depth=103){
  if(power<.002)return;
  save(x,y,0,1/actorSize);
  const a=clamp(power),w=span*(.6+.4*a);
  const lip=d=>depth*(1-a)+depth*(.98*d*d+.13*d**4+.083*d)+8.8*sin(d*8+u*1.7)+3.6*cos(d*19-u*3)+1.62*sin(d*53+4*u);
  const band=new Path2D(),glints=new Path2D();
  for(let i=0;i<=96;i++){
    const d=i/48-1,py=lip(d);
    band.lineTo(w*d,py);
    if((i%7)<4)glints.lineTo(w*d,py+4.4+sin(i+u*4));else glints.moveTo(w*d,py+4.4)
  }
  const fade=c.createLinearGradient(0,0,0,depth*1.27);
  fade.addColorStop(0,'#96f2db8a');fade.addColorStop(.51,'#3ebaca47');fade.addColorStop(1,'#45b9c600');
  const edge=c.createLinearGradient(-w,0,w,0);
  edge.addColorStop(0,'#ffffff00');edge.addColorStop(.25,'#efffff');edge.addColorStop(.75,'#f3ffff');edge.addColorStop(1,'#ffffff00');
  const swash=new Path2D(band);
  swash.lineTo(w,depth*1.3);swash.lineTo(-w,depth*1.3);swash.closePath();
  c.globalAlpha*=a;
  path(swash,fade);line(band,edge,3.8);line(glints,edge,1.6);
  save();c.clip(swash);
  for(let i=0;i<6;i++){
    const f=fract(i/6-u*.24),curl=new Path2D();
    for(let j=0;j<=96;j++){
      const d=j/48-1;
      const front=lip(d)*(1-.62*f)+f*depth*.83+9*sin(17*d+i+u*2.35)+1.8*sin(79*d+i);
      curl.lineTo(d*w,front)
    }
    save();c.globalAlpha*=(1-f)*.43*smooth(f*13);
    c.setLineDash([12+7*i,4,8,7*i+11,13,6]);c.lineDashOffset=11*sin(u*2+i);
    line(curl,'#259bab42',6);line(curl,edge,1.7);end()
  }
  end();
  for(let i=0;i<95;i++){
    const d=seed(i+4)*1.75-.875,k=seed(i+40),h=lip(d);
    const f=fract(u*.72+k);
    e(d*w+5*f,h+1+f*f*depth*.67,(1-f)*(2.2+5*k),1.5*(1-f),i%4?'#e4fffc92':'#62c7cd6f')
  }
  end()
}
globalThis.castleSurf=(ctx,time,span,power)=>{
  const prior=c,clock=u,unit=actorSize;
  c=ctx;u=time;actorSize=1;
  try{seaLace(1348,780,span,power,102)}
  finally{c=prior;u=clock;actorSize=unit}
};
function prop(id,x,y,scale=1,angle=0,mirror=false){
  if(scale<=.002)return;
  if(mirror){save(x,y,angle,-scale,scale);drawProp(c,id,0,0,1,0,u);end()}
  else drawProp(c,id,x,y,scale,angle,u)
}
function littleHeart(x,y,s,a=0){
  if(s<.01)return;
  save(x,y,a,s);
  path('M0 19C-6 14 -27 1 -18 -12Q-10 -23 0 -10Q9 -23 18 -13C28 0 5 16 0 19','#ff4b62','#7c193f',actorSize<=.48?3.7:2.2);
  e(-11,-9,4,2.4,'#ffdea9',null,0,-.55);end();
}
function heart(x,y,start,scale=1){
  const d=phase(start,start+2.25);if(!d||d===1)return;
  littleHeart(x+13*sin(8*d),y-92*d,scale*min(1,d*9,(1-d)*5),.09+.18*sin(d*8))
}
function shock(x,y,start,side=1,size=1){
  const d=phase(start,start+.9);if(!d||d===1)return;
  save(x,y+.9*sin(d*4),.15*side,side*size*min(1,d*11,(1-d)*6),size*min(1,d*11,(1-d)*6));
  for(let i=0;i<3;i++){save(0,0,-.78+i*.85);path('M-3 -18L-8 -44Q-3 -52 6 -47L2 -18Z','#ffdc4c','#a63731',2.6);end()}end();
}
function doubt(x,y,start,strong=false,scale=1){
  const f=gate(start,start+2,.28);if(!f)return;
  save(x,y+5*cos(3*u),-.13+.2*sin(t*4),f*scale);
  for(const [color,w] of [[ink,strong?23:14],['#fff8dd',strong?12:9]])line('M-14 -14C-12 -37 18 -31 14 -12Q12 -5 1 -1L0 8',color,w);
  dot(0,22,6.6,cream,ink,3);end()
}
function burst(x,y,age,r=120,cool=false){
  const d=clamp(age/.79);if(!d||d===1)return;
  const col=cool?'#44f5fb':'#ffb326';
  glow(x,y,r*(.42+.8*d),col,sin(PI*sqrt(d))*.52);
  save(x,y);
  c.globalAlpha*=1-d;
  e(0,0,r*.65*sqrt(d),r*.65*sqrt(d),null,cool?'#dcffff':'#fff9b9',6*(1-d));
  for(let i=0;i<18;i++){
    const a=TAU*(i/18+seed(i)*.055),m=r*sqrt(d)*(.58+.48*seed(i+2));
    const dx=m*cos(a),dy=m*sin(a)+56*d*d;
    star(dx,dy,(12+13*seed(43+i))*(1-d),i%2?col:'#fffde4',a-d);
    dot(dx*.78,dy*.78,3*(1-d),'#fffae7')
  }
  end()
}
function magic(x,y,scale=1,k=0){
  if(scale<.002)return;
  save(x,y,0,scale);
  const a=sin(5*u+.72*k),b=sin(8*u-1.6*k);
  glow(0,-12,112,'#6fffff',.73);glow(0,0,64,'#22c4ff',.82);
  save(0,0,.115*a);
  const q='M0 31 C-42 26 -41 -4 -28 -30Q-24 -9 -19 -15C-10 -33 -30 -45 '+(16+b*7)+' -77Q4 -44 20 -35Q24 -22 27 -17Q35 -20 36 -29Q43 25 0 31Z';
  const g=c.createLinearGradient(0,-66,0,31);g.addColorStop(0,'#5b64f7');g.addColorStop(.4,'#009fe7');g.addColorStop(1,'#6effff');
  path(q,g,'#e1ffff',2.7);
  path('M0 24Q-30 20 -19 -10L-12 -6Q-15 -19 6 -39C0 -15 32 -17 22 10Q18 23 0 24','#bffff8');
  path('M-2 19 Q-11 13 3 -9Q6 1 11 8Q16 18 -2 19','#fffdf0');
  e(-28,-48+6*a,4,8,'#48f3ff',cream,1,.28);
  end();
  for(let i=0;i<9;i++){
    let p=fract(.6*u+seed(14+i)),dx=cos(i*13+1.5*t)*61,dy=40-147*p;
    star(dx,dy,(6+7*seed(i))*sin(PI*p),i%2?'#ffffd3':'#4dfaf0',.18*sin(u*3));
  }
  end()
}
function halo(x,y,r,alpha=1){
  if(alpha<.005)return;
  save(x,y);c.globalAlpha*=alpha;
  for(let i=0;i<12;i++){
    const a=i/12*TAU+u*1.55,dx=cos(a)*r,dy=sin(a)*r*.85;
    star(dx,dy,3.8+9*pow(sin(u*3.1+i),4),i%3?'#fff39c':'#fff',a*.25)
  }end()
}
function puff(x,y,age,r=200){
  const d=clamp((age+.35)/1.08);if(!d||d===1)return;
  const a=sin(PI*pow(d,.67)),v=r*(1-(1-d)**2);
  save(x,y);c.globalAlpha*=min(1,a*3.6);
  for(let i=0;i<14;i++){
    const h=TAU*i/14,m=v*(.74+.25*seed(61+i)),size=r*(.26+.24*seed(i))*a;
    dot(m*cos(h),m*sin(h),size,'#f9ddea','#c495cc',1.8);
    dot(m*cos(h),m*sin(h)-9,size*.92,'#fff6f1')
  }
  if(d<.58)dot(0,0,min(v*1.1,r*.97)*min(1,(.58-d)*6),'#fff7ea');
  for(let j=0;j<12;j++){let h=TAU*(j+.45)/12;star(1.33*v*cos(h),1.33*v*sin(h),22*a,'#ffec79',h+d)}
  end()
}
function splash(x,y,a,s=1){
  let d=clamp(a/.96);if(!d||d===1)return;
  save(x,y,0,s);c.globalAlpha*=1-d;
  e(0,0,140*sqrt(d),26*sqrt(d),null,'#f3ffff',4);
  e(0,0,105*sqrt(d),20*sqrt(d),null,'#acecff',2.5);
  for(let i=0;i<21;i++){
    const p=(seed(3+i)-.5)*230,q=4*d*(1-d)*(28+94*seed(120+i)),w=3+seed(11-i)*6;
    e(p*d,-q,w*.66,w*1.46,i%2?'#5ad4f4':'#fff','#e8ffff',1.6,p*.007);
  }end()
}
const S=1.07, B=1.24, X=921,Y=805, C=1330,H=813;
function locate(role,x,y,s,dir){
  if(!env.track||env.track[role])return;
  const m=c.getTransform();
  env.track[role]={x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,s,dir}
}
function girl(o={},x=X,y=Y,s=S){
  if(!o.measure)locate('girl',x,y,s,o.dir||1);
  return drawKohaku(c,x,y,s,u,{mood:'neutral',lead:'hang',near:'hip',lookX:.38,lookY:.25,wind:env.wind,...o})
}
function crab(o={},x=C,y=H,s=B){locate('crab',x,y,s,o.direction||-1);drawCrab(c,x,y,s,u,{direction:-1,...o});if(env.crowned&&s>.04&&!o.park)globalThis.wearKaniCrown(x,y-(76+2*sin(3.8*u)+(o.crownLift||0))*s,.78*s*(env.crownSize??1),o.crownTilt||0)}
const acts=[];
function act(name,seconds,draw,still=seconds/2){acts.push({name,seconds,draw,still})}

// 1 • A conjured lunch and a particularly determined little thief.
act('Lunch on the Run',19,()=>{
  const snatch=ease(4.5,5.3),caught=ease(5.3,5.48);
  // The rice keeps going when he brakes. A hop and two sidesteps save lunch.
  const wobble=arch(8.48,9.23)-.64*arch(9.23,9.83)+.21*arch(9.83,10.36);
  const catchUp=arch(9.02,9.64),steady=gate(5.29,13.11,.25);
  const cx=key([0,C],[2.5,C],[5,1270],[6.4,1270],[8.65,1515],[9.28,1564],[10.38,1492],[12.35,1340],[15.4,1340],[18,C]);
  const fly=arch(4.5,5.3),run=gate(6.32,8.94,.39),retry=gate(10.44,12.58,.5);
  const oops=arch(6.18,7.15),lift=gate(4.19,13.4,.51);
  const gift=gate(11.9,17.33,.75);
  const p=girl({
    lead:arm([0,'spell'],[2.62,'spell'],[3.34,'tea'],[3.98,'sip'],[4.55,'throw'],[5,'reach'],[6.1,'reach'],[6.52,'wave'],[7.38,'point'],[9.61,'point'],[10.4,'hang'],[11.66,'spell'],[14.9,'spell'],[16.1,'sip'],[17.45,'sip'],[18.84,'hang']),
    near:arm([0,'hip'],[4,'hip'],[4.5,'out'],[6.1,'hip'],[6.67,'surprise'],[7.5,'hip'],[10.8,'hip'],[11.58,'shy'],[14.5,'shy'],[15.33,'hip']),
    mood:pick([0,'smug'],[.9,'wink'],[1.36,'happy'],[3.6,'happy'],[4.08,'laugh'],[4.82,'surprised'],[6.22,'surprised'],[7.36,'annoyed'],[9.77,'sad'],[10.87,'smug'],[12.42,'happy'],[14.1,'laugh'],[15.35,'wink'],[15.8,'happy'],[18,'neutral']),
    lean:key([0,-.04],[3.6,0],[4.12,-.14],[4.62,.21],[5.3,.09],[6.14,.28],[6.52,-.13],[7.6,.33],[9.41,.19],[10.53,0],[13,.08],[15.6,-.05],[19,0]),
    tilt:.12*sin(t*1.8)+.22*gate(5,10.4),lookY:snatch*(1-gift)*.73,
    jump:42*oops,bend:14*arch(5.65,6.23)+12*arch(7.14,7.53),energy:run*.44+oops
  });
  const bite=ease(3.21,4.19)*(1-ease(5.47,6.1))+gate(14.55,17.92,1.08);
  const a=lerp(p.lead[0]+16,p.mouth[0]+64,bite),b=lerp(p.lead[1]-68+8*sin(u*3.1),p.mouth[1]+13,bite);
  const bob=sin(PI*phase(4.85,5.75))*83+47*catchUp+16*arch(13.13,13.55);
  if(bob>=2)shade(cx,H,44,.16);
  if(steady){
    glow(cx,H-bob-104,111,'#ffb74b',steady*(.16+.42*(env.night||0)));
    for(let d of [-1,1])glow(cx+57*d,H-bob-97,46,'#fffab4',steady*(.12+.74*(env.night||0)))
  }
  crab({lift,walk:run+retry+gate(2.6,5.23)+gate(9.62,10.42),shadow:bob<2,direction:win(6.43,9.31)?1:-1,
    rim:steady*.94,grip:{amount:steady,x:44,y:-71-8*catchUp},
    mood:pick([0,'surprised'],[2.5,'sly'],[5.22,'happy'],[6.3,'sly'],[8.66,'surprised'],[9.73,'sad'],[11.58,'surprised'],[13,'happy']),dance:gate(14,18.3)},cx,H-bob);
  const endY=H-bob-B*87-48+61*ease(12.32,13.14);
  const qx=lerp(a,cx,snatch)+16*wobble,qy=lerp(b,endY,snatch)-163*fly+3*sin(13*t)*run-16*catchUp;
  if(t<2.13)magic(a,b,1-ease(1.65,2.13));
  let scale=(1.44+.16*arch(1.82,2.42))*ease(1.8,2.12)*(1-ease(12.85,13.42));
  prop('onigiri',qx,qy,scale,.17*sin(2*t)*(1-caught)+TAU*snatch+.1*sin(t*9)*run+.31*wobble);
  for(let i=0;i<5;i++){
    const f=phase(8.84+.073*i,9.59+.073*i);
    if(f>0&&f<1)e(cx+67+f*(34+43*seed(i)),H-144*(1-f*f)-55*sin(f*PI),4,8*sin(f*PI),cream,ink,1,f*7+i)
  }
  if(env.sumiLunch&&win(11.35,14.47)){
    const [destX,destY]=env.sumiLunch;
    const flight=phase(11.35,12.97),f=gate(11.35,13.18,.19);
    const x=lerp(qx+16,destX,flight),y=lerp(qy-11,destY,flight)-min(561,223/actorSize)*sin(PI*flight);
    if(f>0)prop('onigiri',x,y,1.31*f,TAU*flight);
    heart(destX+56,destY-108,13.03,1.34)
  }
  if(t<4.6)halo(qx,qy,65,gate(1.9,4.52));
  burst(qx,qy,t-1.82,108);burst(cx,H-122,t-13.11,82);
  shock(p.head[0]+70,p.head[1]-43,6.24);shock(cx,H-141,11.38,-1,.79);
  heart(cx-26,H-112,13.46);heart(cx+25,H-112,13.82,.74);
  if(t>11.32){

    magic(a,b,gate(11.39,12.32,.34)*.83);burst(a,b,t-12.14,113);
    const nibble=ease(16.05,16.9);
    prop('onigiri',a-53*nibble,b,1.36*gate(12.05,17.1,.64)*(1-.74*nibble),.11*sin(t*3));
    if(nibble>0)heart(p.head[0]+88,p.head[1]-19,16.66,1.24);
    halo(a,b,64,gate(12.13,16.75,.34));burst(a,b,t-16.95,77,true)
  }
},2.45);

// 2 • A bamboo rod, a slippery catch and the wrong kind of sole.
function fishingRod(x,y,a,s,bend){
  const pos=(u,v)=>[x+s*(u*cos(a)-v*sin(a)),y+s*(u*sin(a)+v*cos(a))];
  if(s<.01)return pos(0,0);
  save(x,y,a,s);
  const endY=bend+11;
  const g='M-39 1 Q140 -15 300 2 Q348 6 418 '+endY;
  line(g,ink,7);line(g,'#d08141',4.4);line(g,'#ffde7f',1.8);
  line('M-42 2L8 -2',ink,13);line('M-43 2L8 -2','#863439',9);
  for(let i=0;i<6;i++)line('M'+(-42+i*8)+' -3l3 9',gold,2);
  dot(29,6,16,'#6a415c',ink,2.4);dot(29,6,11,gold,ink);dot(29,6,4,'#653348');
  line('M29 6l12 12',ink,5);dot(41,18,4,redColor,ink);
  for(let i of [63,131,199,267,329,386]){
    const v=i<300?-6+8*((i-150)/150)**2:2+(endY-2)*(i-300)/118;
    line('M'+i+' '+(v-4)+'l-1 8',ink,5);line('M'+i+' '+(v-3)+'l-1 6','#ff5449',2.5);
    dot(i-1,v+6,3,'#ffda92',ink,1.3);
  }
  dot(418,endY,4,redColor,ink);
  end();return pos(418,endY)
}
const redColor='#f34238';
act('A Bite on the Line',24,()=>{
  const pull=ease(8.15,9.25),cast=ease(2,3.55),strike=gate(7.43,8.35,.24);
  const rod=gate(.42,20,.78),reel=gate(1.05,19.5,.9);
  const a=key([0,-.7],[1.3,-.68],[2,-.77],[2.94,-.1],[4,-.23],[7.5,-.23],[8.08,.04],[8.93,-.62],[9.88,-.41],[13.84,-.35],[14.5,-.59],[15.3,-.25],[19.8,-.4]);
  const settle=sin(21*(t-8.3))*gate(8.25,9.45,.42);
  const girlX=X-53*gate(.1,22.64,1.2),followBoot=variant%3===1?0:gate(19.92,23.91,.73);
  const p=girl({
    lead:arm([0,'hang'],[.82,'grip'],[1.9,'grip'],[2.76,'far'],[4.15,'grip'],[7.94,'far'],[8.76,'grip'],[14.12,'grip'],[14.52,'grip'],[15.33,'far'],[17.45,'grip'],[19.8,'grip'],[21.1,'hang']),
    near:arm([0,'hip'],[1.75,'waist'],[3,'out'],[4.5,'hip'],[7.2,'hip'],[8,'waist'],[9.2,'fist'],[11,'hip'],[15.45,'hip'],[16.8,'shy'],[21,'hip']),
    lean:key([0,0],[1.9,-.15],[2.8,.22],[4,.047],[7,.066],[8.08,.26],[8.8,-.28],[9.8,-.04],[11,.19],[13.48,.13],[14.05,.19],[14.49,-.32],[14.91,-.205],[15.43,.25],[17.1,0],[20.7,-.02],[23,.03]),
    bend:22*arch(7.5,8.4)+7*gate(8.66,9.85)+26*arch(13.45,14.4)+9*arch(14.86,15.72),stance:12*reel+7*gate(13.65,15.64),
    tilt:.17*gate(3.37,8.2)+.18*gate(10.3,13.55)+.05*sin(t*2),
    lookY:gate(2.4,8.34)*.84+gate(10.2,17.1)*.52+.99*followBoot,lookX:.86-1.6*followBoot,
    headTurn:(followBoot>.5?-1:1)*(1-.18*sin(PI*followBoot)),front:sin(PI*followBoot),
    mood:pick([0,'neutral'],[1.3,'smug'],[2.6,'happy'],[4.3,'neutral'],[6.1,'curious'],[7.7,'surprised'],[8.27,'annoyed'],[9.1,'happy'],[10.37,'sad'],[12.71,'annoyed'],[15,'surprised'],[16.56,'laugh'],[18.4,'smug'],[20.05,'happy'],[22.62,'neutral']),
    rustle:.69*arch(14.42,14.99),energy:strike*.67+.38*arch(14.48,15.09)
  },girlX);
  const [rx,ry]=p.lead;
  const [topX,topY]=fishingRod(rx,ry,a+.019*sin(u*3.48)+settle*.063,rod,41*strike+10*sin(t*2));
  burst(rx+40,ry,t-.55,87,true);burst(rx+62,ry,t-19.35,89,true);
  const bobX=1630+sin(t*3)*12,bobY=islandY(env.panorama?1005:983)+sin(t*4.8)*12+strike*25;
  const loose=.28*sin(t*3.4)*Math.exp(-max(t-9,0)*.44);
  const mx=lerp(topX+30*cos(u*3),bobX,cast),my=lerp(topY+106*rod,bobY,cast)-115*arch(2.18,3.51);
  const hookX=lerp(mx,topX+56*sin(t*3.94)*gate(8.2,12.41,.4)+22*cos(t*2),pull)-139*ease(14.67,15.46);
  const hookY=lerp(my,topY+251*rod+12*sin(u*3),pull)-162*ease(14.67,15.49);
  const booted=variant%3!==1;
  const drop=ease(14.66,15.92);
  // Deliver the catch to its permanent mark by the shrine steps.
  const pullHard=booted?arch(18.34,18.93)+arch(19.02,19.73):0;
  const tripHome=booted?.085*ease(18.62,18.94)+.16*ease(19.34,19.78)+.755*sandStep(t,19.79,23.08,.31):0;
  const place=booted?ease(22.84,23.81):0;
  const bootScale=1.35*min(.57,actorSize)/actorSize;
  const drag=booted?gate(15.09,23.91,.96):0;
  const cx=key([0,C],[1.82,1190],[5.3,1190],[7.76,1286],[9.23,1204],[13.31,1204],[15.84,1460],[16.65,1460],[18.54,1643],[20.7,1405],[21.5,C])*(1-tripHome)+(islandX(442)+183*bootScale-(183*bootScale+139)*drag)*tripHome;
  const yes=gate(14.21,booted?23.67:21.21,.62);
  const parade=gate(16.5,booted?23.08:20.8,.4);
  const cy=lerp(H,islandY(766),tripHome)-(booted?104*arch(22.95,23.91):0)+(booted?119*gate(18.41,21.19,.67):0)-24*arch(15.7,16.3)-16*abs(sin(t*6.2))*parade;
  crab({lift:yes*(1-drag),balance:{f:drag,x:93+22*pullHard,y:-23-19*pullHard},walk:gate(0,2)+gate(5.3,7.77)+gate(7.9,9.32)+gate(13.45,16.25)+gate(16.57,booted?23.08:21.68),
    mood:pick([0,'normal'],[3.5,'happy'],[7.63,'surprised'],[10.17,'sly'],[14.31,'surprised'],[15.84,'happy'],[20.45,'sly'],[22,'normal']),
    direction:win(3,8)||win(13.4,booted?23.36:18.55)?1:-1},cx-32*pullHard,cy+13*pullHard);
  if(rod>0){
    const l='M'+topX+' '+topY+'Q'+((topX+hookX)*.5+17*(1-strike))+' '+((topY+hookY)*.5+12)+' '+hookX+' '+hookY;
    const lineScale=max(1,.39/actorSize);
    line(l,'#18234af7',(8-4.3*actorSize)*lineScale);line(l,'#fffdfa',(3.7-2.1*actorSize)*lineScale);
    const underwater=gate(3.38,8.4,.16);
    if(underwater){
      glow(bobX,bobY-18,87,'#ffb52e',underwater*(.17+.54*(env.night||0)));
      e(bobX,bobY,66+14*sin(6*t),11,null,'#efffffdf',3.6);
      e(bobX,bobY+3,41,7,null,'#1157876b',2)
    }
    save(hookX,hookY,(.16+.25*underwater)*sin(u*5),rod*(1+1.25*underwater));
    if(underwater)e(0,-7,14,21,null,'#fffae7',3.4*underwater);
    e(0,-7,11,18,cream,ink,3.8);path('M-11 -7Q-10 -25 0 -25Q11 -25 11 -7Z','#ff392c',ink,2.4);line('M0 -25V-33',ink,3);end();
    const lured=gate(8.22,21.12,.33);
    if(lured){
      const giftX=lerp(lerp(hookX,1390,ease(14.66,15.16)),cx+(booted?139:0),drop)+136*arch(14.66,15.92);
      const giftY=lerp(hookY+50,booted?cy-39:cy-87*B-32+21*parade,drop)-166*arch(14.66,15.92);
      const swing=loose*(1-drop)+TAU*drop*1.01+.22*parade*sin(t*6.2)-.43*pullHard;
      const flash=.78*arch(9.39,10.43)+arch(13.68,14.85)+.68*arch(15.65,16.59);
      const glint=gate(8.27,19.93,.77);
      glow(giftX,giftY,111,'#fff6aa',glint*(.08+.31*env.night+.26*flash));
      prop(booted?'boot':'fish',giftX,giftY,lured*(booted?1:.91),swing, !booted);
      if(flash>.001){
        save(giftX,giftY,swing,lured);
        star(booted?26:-17,booted?9:-21,23*flash,'#fffdf5',.71*t);
        star(-26,booted?-27:-16,12*flash,'#fff8ad',-.73*t);end()
      }
    }
  }
  if(booted&&win(15.91,22.94)){
    const snug=gate(15.91,22.94,.26);
    save();c.globalAlpha*=snug;
    if(pullHard>0){
      save(cx+116,cy+24,0,pullHard);
      for(let j=0;j<7;j++)e(j*13,6-8*sin(t*8+j),7,3,j%2?'#ffeb9e':'#c48654');end()
    }
    const lace='M'+(cx+66)+' '+(cy-33)+'q37 9 68 -23';
    line(lace,ink,8);line(lace,'#ffe899',4);end()
  }
  if(t>=20&&booted){
    const landing=islandY(756)-42*bootScale;
    prop('boot',lerp(cx+139,islandX(442),ease(22.76,23.06)),lerp(cy-39,landing,ease(22.66,23.07)),
      lerp(1,1.16*bootScale,place),(.0628+.22*parade*sin(t*6.2))*(1-place)-.29*sin(PI*place));
  }else if(t>=20&&t<21.12)prop('fish',cx,cy-87*B-32+21*parade,.91*(1-ease(20.79,21.12)),.0628+.22*parade*sin(t*6.2),true);
  shock(p.head[0]+74,p.head[1]-58,7.74);doubt(p.head[0]+96,p.head[1]-86,10.36);
  splash(bobX,bobY,t-3.32,.68);splash(bobX,bobY,t-8.21,1);
  if(booted)burst(islandX(442),islandY(756)-41*bootScale,t-23.48,62,true);
  else{heart(cx-20,cy-200,16.66,.91);burst(cx,cy-142,t-20.79,99,true)}
  if(win(10.8,14.4)){
    let k=phase(10.8,14.4);
    if(k<.95)prop('fish',1460+323*k,islandY(env.panorama?998:970)+34-126*sin(PI*k),.72*gate(10.84,14.13,.36),-.9*cos(k*PI));
    splash(1470,islandY(env.panorama?982:966),t-10.86,.51);splash(1741,islandY(env.panorama?966:942),t-13.84,.64)
  }
},11.7);

// 3 • Fox taxi. The passenger boards just before the sprint.
act('Fox Taxi',22,()=>{
  const turn=4.05,back=18.41;
  const shift=gate(1.35,4.35,.51)+gate(17.7,19.7,.54);
  const here=win(turn,back);
  const foxX=key([0,X],[4.67,X],[6.62,roamX(1108)],[8.07,roamX(1108)],[10.27,roamX(1604)],[10.98,roamX(1604)],[14.66,roamX(303)],[15.16,roamX(303)],[17.07,X],[22,X]);
  const jump=105*arch(8.72,9.7)+58*arch(11.57,12.6)+83*arch(13.15,14.03);
  const dir=win(10.62,14.92)?-1:1;
  const move=gate(4.63,6.78,.44)+gate(7.96,10.34,.4)+gate(10.9,14.73,.54)+gate(15.16,17.3,.54);
  const d=dir*foxX/1.26;
  const step=d*TAU/(112+290*(1-actorSize));
  const fY=Y-jump;
  if(!here){
    const p=girl({lead:arm([0,'hang'],[.81,'wave'],[1.46,'wave'],[2.2,'spell'],[3.6,'raise'],[4,'up'],[18,'up'],[19,'reach'],[19.78,'wave'],[20.6,'spell'],[21.83,'hang']),
      near:arm([0,'hip'],[2,'shy'],[3.65,'fist'],[4,'out'],[18,'out'],[19.31,'shy'],[21,'hip']),
      mood:pick([0,'happy'],[1.63,'wink'],[1.98,'smug'],[3.24,'laugh'],[18,'happy'],[19.38,'wink'],[19.87,'happy'],[21.2,'neutral']),
      lean:-.13*shift,energy:shift,bend:37*arch(3.13,3.94)+19*arch(18.47,19.1),
      jump:35*arch(3.74,4.2),tilt:.1*sin(t*2.83),lookY:.5});
    if(t<turn)magic(p.lead[0]+26,p.lead[1]-75,gate(1.82,3.7,.58)*.76)
  }else{
    if(jump>1)shade(foxX,Y,112-jump*.43,.21);
    drawFox(c,foxX,fY,1.26,u,{dir,walk:move,step,bound:gate(10.98,14.61,.64)*(.41+.59*jump/83),tilt:.07*sin(t*3),shadow:jump<=1,
      mood:pick([0,'smug'],[6.32,'surprised'],[7.45,'happy'],[12.3,'smug'],[14.19,'happy'],[16.27,'surprised'],[17.1,'smug'])})
  }
  const sad=env.world?.taxiWash?gate(16.55,20.07,.64):0;
  const onboard=ease(5.44,7.17)-ease(17.02,18.05);
  const cx=lerp(C-54*(1-ease(18.04,18.48))*ease(16,16.97),foxX-dir*19,onboard);
  const cy=lerp(H,fY-147+4*cos(2*step)*move,onboard)-233*arch(5.44,7.17)-153*arch(17.02,18.05)-15*arch(18.05,18.49)-33*arch(12.6,13.07)-41*arch(14.03,14.49);
  crab({mood:pick([0,'normal'],[3.61,'surprised'],[5.6,'sly'],[6.42,'happy'],[8.88,'surprised'],[10,'happy'],[14.56,'surprised'],[16.83,sad>.13?'sad':'happy'],[20,'normal']),
    grip:{x:52,y:-78-6*cos(6*t)+58*sad,amount:onboard},
    lift:gate(7,17.1,.4)*(1-sad),rim:gate(5.44,18.05,.43),walk:gate(18,18.61),direction:onboard>.5?dir:-1,shadow:onboard<.01,wave:gate(5,6.51)+gate(7.52,10.44)+gate(12.05,15.54),dance:gate(17.8,21)*(1-sad)},cx,cy,lerp(B,1.28,onboard));
  for(let a of [turn,back]){
    puff(X-18,Y-237,t-a,352);burst(X,Y-170,t-a,344,true);
  }
  for(const a of [10.64,14.92])for(let i=0;i<9;i++){
    const f=phase(a+.018*i,a+.65);if(f>0&&f<1)dot(foxX+(2*seed(i)-1)*(89+54*f),Y-8-(21+34*seed(i+4))*sin(f*PI),8*sin(f*PI),'#f8b872')
  }
  if(move>.2){
    for(let i=0;i<7;i++){
      const d=fract(t*2.55+i*.23);
      dot(foxX-dir*(109+d*90),Y-9-33*d,9*sin(PI*d)*move,'#fff6dcb3')
    }
  }
  shock(C-39,H-95,4.12,-1);heart(C-10,H-128,19.3,.9);
},9.24);

// 4 • A dance lesson. Kani watches for two beats before his own fans appear.
function fan(x,y,scale,a){
  prop('fan',x+43*scale*sin(a),y-43*scale*cos(a),scale,a)
}
act('Two Little Fans',20,()=>{
  const move=gate(1.34,17.92,1.3),f=gate(.82,18.75,.65),tempo=3.36;
  const beat=sin(tempo*t),swing=cos(tempo*t),turn=sin(tempo*t*.5);
  const danceL=[-.93-.7*swing, -1.97-.79*turn,-2.16-.37*turn,'fist'];
  const danceR=[1.49+.69*swing,2.52+.72*turn,2.35+.5*turn,'fist'];
  const pause=gate(7.5,10.64,.52);
  const gust=gate(16.43,17.78,.42);
  const high=gate(11.39,13.43,.34),first=gate(11.11,13.02,.34);
  const amp=move*(1-pause)*(1-high);
  const jump=gate(13.71,16.74,.61)*max(0,sin(tempo*t))**1.8;
  const p=girl({
    sway:22*turn*amp,stance:17*move,bend:amp*(14-14*beat)+18*arch(12.92,13.19),jump:28*jump+52*arch(13.19,13.77),
    lead:mixArm(mixArm(mixArm('hang','grip',f),danceR,amp),'raise',high),
    near:mixArm(mixArm(mixArm('hip','fan',f),danceL,amp),[-1.92,-2.94,-2.5,'fist'],high),
    lean:turn*.18*amp+pause*.1-.22*gust,tilt:-swing*.14*amp+pause*.2-.21*gust,energy:move*(.55+.33*swing),wind:env.wind+gust*.92,gust,
    mood:pick([0,'neutral'],[.7,'smug'],[1.9,'wink'],[2.32,'happy'],[4.64,'laugh'],[5.13,'happy'],[7.93,'curious'],[9.02,'surprised'],[10.33,'laugh'],[11,'happy'],[14.12,'wink'],[14.55,'laugh'],[16.59,'surprised'],[17.61,'laugh'],[18.9,'neutral']),
    lookY:pause*.93
  });
  const ra=.33+.52*amp*beat,la=-.68+.65*amp*swing-1.11*pause;
  if(f>0){fan(...p.lead,1.51*f,ra);fan(...p.near,1.45*f,la)}
  if(t>0.72&&t<1.6){burst(...p.lead,t-.82,100);burst(...p.near,t-.91,90)}
  const copy=gate(8.35,18.35,.39);
  const cx=C+37*turn*copy*(1-first),cy=H-22*jump-51*arch(11.09,11.67)-68*arch(12.72,13.25);
  if(cy<H-1)shade(cx,H,44,.16);
  crab({mood:pick([0,'normal'],[2,'surprised'],[5.4,'sly'],[8.3,'happy'],[18.7,'normal']),lift:first,dance:copy,wave:gate(3,5.9),shadow:cy>=H-1},cx,cy);
  for(let i of [-1,1]){
    const fY=cy-B*lerp(45+10*sin(7.6*u)*i+4*abs(sin(7.6*u)),70,first);
    fan(cx+i*B*lerp(43,36,first),fY,(.93+.26*gust)*copy,i*lerp(.91+.58*sin(5.5*t),.31,first)-.72*gust);
    burst(cx+i*62,fY-29,t-8.47,69)
  }
  shock(p.head[0]+91,p.head[1]-46,8.96);heart(cx,cy-152,15.2,.92);
  for(let j=0;j<4;j++){
    const q=phase(16.23+.085*j,16.98+.105*j);
    if(q>0&&q<1){
      let dx=lerp(cx-61,p.head[0]-131,q),dy=lerp(cy-126,p.head[1]-54,q)+31*j-67*sin(PI*q);
      save(dx,dy,-.18,sin(PI*q));line('M-51 -23Q-32 19 63 15','#fffde8',6.3);
      e(-43,-23,14,7,'#ffb0ca','#fff6c2',2,q*6+j);end()
    }
  }
  for(let i=0;i<15;i++){
    const m=i*.78+u*1.76, r=150+198*seed(i);
    const x=X+cos(m)*r, y=Y-178+sin(m)*r*.52-76*turn;
    if(x>770&&x<1041&&y<492)continue;
    save(x,y,m*1.9,amp);
    e(0,0,8,4,i%3?'#ffc9df':'#ff829c','#fff0e6',1.3);end()
  }
},13.52);

// 5 • A lantern and a wish. Lights leave at slightly different speeds.
function lightBalloon(x,y,scale,a){
  if(scale<.008)return;
  glow(x,y,137*scale,'#ffb642',.36+.07*sin(3*u));
  prop('lantern',x,y,scale,a);glow(x,y,57*scale,'#fff690',.48);
}
act('A Wish Takes Flight',26,()=>{
  const fly=ease(4.64,16.5),small=ease(7.02,18.6),reach=gate(2.82,7.34,1.53);
  const together=gate(8.27,19.93,.89),pivot=sin(PI*together);
  if(t>6.5){
    worldSpace();
    for(let i=0;i<18;i++){
      const d=phase(6.6+seed(i)*6,18.52+seed(i)*6.8);
      const x=470+seed(i+11)*1450-d*205+sin(t*.72+i)*16;
      const y=542-d*631+22*sin(seed(i)*TAU);
      const sc=(.099+.37*seed(55+i))*min(1,d*11,(1-d)*11);
      lightBalloon(x,y,sc*(.48+.52*actorSize),.11*sin(t*1.18+i))
    }
    end()
  }
  const p=girl({
    back:together>.5,seaTurn:together,headTurn:1-.39*pivot,tailTurn:1-.33*pivot,bend:17*pivot,
    lead:arm([0,'hang'],[1.7,'spell'],[3.28,'spell'],[4.53,'lift'],[5.92,'lift'],[7.81,'grip'],[10.34,'hang'],[12.28,'wave'],[14.07,'wave'],[15.37,'hang'],[21.62,'hang'],[22.92,'spell'],[25.91,'hang']),
    near:arm([0,'hip'],[2.9,'shy'],[6.1,'shy'],[7.7,'hip'],[10.42,'shy'],[23.14,'shy'],[25.72,'hip']),
    lean:-.065*reach-.072*gate(8.4,22,1.42),tilt:-.19*gate(4.3,21.32,2.4)+.04*sin(t*1.73),lookY:-.93*gate(3.12,21.9,2.56),lookX:.39+.38*sin(.6*t),
    mood:pick([0,'neutral'],[1.02,'happy'],[3.32,'smug'],[4.74,'happy'],[7.16,'neutral'],[9.12,'curious'],[10.6,'happy'],[14.62,'wink'],[15.02,'neutral'],[19.8,'happy'],[22.5,'laugh'],[23.2,'happy'],[25.5,'neutral'])
  });
  const cx=C-60*gate(1.72,24.33,1.6);
  crab({back:win(9.12,19.86),mood:pick([0,'normal'],[2,'surprised'],[4.8,'happy'],[9.6,'surprised'],[13.7,'happy'],[24,'normal']),wave:gate(10.24,14.2),lift:gate(3.8,8.36,.8),walk:gate(1.7,3.54)+gate(22.7,24.54)},cx,H);
  let [x,y]=p.lead;
  const release=ease(4.46,5.76);
  const dx=lerp(lerp(x+48,1152,release),islandX(1372),fly)+13*sin(1.9*t);
  const dy=lerp(lerp(y-118,216,release),islandY(-124),fly)+8*sin(1.32*u);
  magic(x+21,y-62,.71*gate(.75,2.23,.52));burst(dx,dy,t-1.84,117);
  const blush=gate(1.85,7.44,1.33);
  glow(p.head[0]+37,p.head[1]+24,152,'#ffb947',.36*blush);
  glow(dx,dy,206,'#ffbc36',.65*blush);
  lightBalloon(dx,dy,gate(1.8,16,.72)*1.01,.12*sin(t*2.39));
  const sx=lerp(cx,islandX(1478),small)+15*sin(2*t),sy=lerp(H-169,islandY(-110),small);
  glow(cx,H-73,108,'#ffcf68',.36*gate(4.56,8.49,.63));
  glow(sx,sy,140,'#ffb433',.71*gate(4.58,8.37,1));
  lightBalloon(sx,sy,.73*gate(4.5,18.6,.6),.16*sin(t*2));
  burst(cx,H-170,t-4.58,72);heart(cx,H-115,20.44,.9);
  if(win(18.64,20.7)){
    worldSpace();
    for(let i=0;i<22;i++){
      const f=clamp((t-18.64-.018*i)/1.53);
      star(1570-493*f,79+224*f,19*(1-i/22)*sin(PI*f),i%2?'#fff':'#ffe6a3',.49)
    }
    end()
  }
},10.72);

// 6 • A very literal application of a growth spell.
act('Kani Thinks Big',21,()=>{
  const start=ease(4.3,5.25),shrink=ease(12.38,12.95),right=ease(17.06,17.64);
  const big=start-shrink,tiny=shrink-right;
  const size=B+3.26*big-.78*tiny+.49*arch(4.89,5.54)+.22*arch(17.38,17.91);
  const hop=arch(14.32,14.88),blink=arch(13.36,13.84)+arch(14.32,14.88)+arch(15.49,15.91);
  const jump=72*arch(7.51,8.34)+62*arch(9.55,10.37)+43*arch(17.28,18.1)+103*hop;
  const cx=C+42*big+big*20*sin(4*t)-109*gate(12.1,19.4,1.1)-92*gate(14.24,17.75,1.08);
  const retreat=gate(4.95,12.82,1.78),girlX=X-retreat*139;
  const p=girl({mood:pick([0,'neutral'],[.74,'smug'],[2.63,'wink'],[3.18,'happy'],[4.91,'surprised'],[7.37,'annoyed'],[9.16,'surprised'],[10.72,'smug'],[12.77,'curious'],[14.15,'sad'],[15.66,'smug'],[17.45,'laugh'],[18.49,'happy'],[20.23,'neutral']),
    lead:arm([0,'hang'],[1.72,'spell'],[2.68,'lift'],[3.31,'throw'],[4.41,'reach'],[5.33,'wave'],[6.42,'hang'],[7.42,'point'],[9.8,'wave'],[10.54,'spell'],[11.65,'throw'],[13.21,'point'],[15.37,'spell'],[16.41,'throw'],[18,'wave'],[19.83,'hang']),
    near:arm([0,'hip'],[2.6,'shy'],[3.5,'out'],[4.72,'hip'],[5.5,'surprise'],[6.87,'hip'],[9.47,'hip'],[10.21,'surprise'],[11.17,'hip'],[13.91,'shy'],[16.31,'out'],[17.68,'hip']),
    tilt:.25*tiny+.08*sin(t*2),lean:key([0,0],[3.3,.15],[4.52,.04],[5.41,-.29],[6.92,-.1],[8.49,.18],[10,-.18],[11.68,.15],[13.62,.45],[14.81,.42],[15.63,-.04],[16.4,.11],[19,0]),
    lookY:.63-.48*big+.23*tiny,jump:42*arch(4.92,5.61)+16*arch(8.35,8.68)+14*arch(10.38,10.8),
    walk:.64*(gate(4.93,6.83,.42)+gate(11.09,12.92,.43)),step:-retreat*3.22,stance:15*big,
    bend:25*tiny*gate(12,15.78,.74),energy:.5*big},girlX);
  if(jump>1)shade(cx,H,36*size,.19);
  if(tiny>.01){
    save(cx,H,0,tiny);glow(0,-14-jump,72+21*blink,'#fff6a2',.72);
    glow(0,-22-jump,54,'#ff3341',.84*blink);
    e(0,0,56,13,null,'#8e4699',5);e(0,-3,56,13,null,'#fff5ce',3.3);
    for(let i=0;i<3;i++)star(55*cos(i*TAU/3+t*4),10*sin(i*TAU/3+t*4)-6,9,'#ffb423',t*2);end()
  }
  crab({mood:pick([0,'normal'],[2.66,'surprised'],[5.76,'sly'],[7.21,'happy'],[11.45,'surprised'],[13.6,'sad'],[17.42,'happy'],[20,'normal']),
    lift:hop,rim:tiny,dance:gate(6.5,11.44,.61)+gate(17.53,20.21),wave:gate(13,16.84),walk:gate(14.27,15.57)+gate(16.48,17.91),shadow:jump<=1},cx,H-jump,size);
  if(blink>0){
    const y=H-jump-(47+21*hop)*size;
    star(cx-75*size,y,30*blink,'#f91c33',.12);
    star(cx-75*size,y,16*blink,'#fff6ab',.12)
  }
  for(const [a,b] of [[3.06,4.32],[11.26,12.38],[16.07,17.06]]){
    const progress=ease(a,b);
    const px=lerp(p.lead[0]+24,cx,progress),py=lerp(p.lead[1]-71,H-70*size,progress)-122*arch(a,b);
    magic(px,py,.71*gate(a-1.6,b+.18,.42),a);burst(cx,H-size*44,t-b,146,true)
  }
  shock(p.head[0]+84,p.head[1]-39,5.16);doubt(cx+33,H-146-jump,13.66,true,1.8);
  for(let j of [8.34,10.37])if(win(j,j+.52)){
    let a=phase(j,j+.52);
    for(let i=0;i<16;i++)dot(cx+(i%2?1:-1)*(150+105*a+43*seed(i)),H-54*sin(PI*a)*seed(i+11),14*(1-a),'#fff4cdce')
  }
  heart(cx-19,H-111,18.24,.93)
},7.85);

// 7 • Tea for two. A parasol, a cup and a crab-sized copy.
function umbrella(hand,s,angle,shield=false){
  if(s<.004)return;
  const lift=!shield&&s>1?gate(11.45,21.5,1.58)*54:0;
  const length=162*s+lift;
  if(lift>0){
    save(...hand,angle);line('M0 0V'+(-lift-4),'#592539',12);
    line('M0 0V'+(-lift-4),'#f4af52',6);end()
  }
  const px=hand[0]+sin(angle)*length,py=hand[1]-cos(angle)*length;
  prop('parasol',px,py,s,angle);
  if(shield)glow(px,py-5,100*s,'#ffc05b',.06);
  if(!shield&&s<.7&&env.squall>.05){
    save(px,py,angle,s);
    line('M-159 26Q-86 -56 -2 -82Q32 -74 72 -48','#ffefc2',7);end();
    save(px,py,angle,s);
    for(let i=-2;i<=2;i++){
      const x=i*56,y=71-5.8*i*i,twinkle=sin(t*3+i)**6;
      glow(x,y,38,'#ffffea',.5*twinkle);
      star(x,y,10+10*twinkle,cream,.21*t)
    }
    end()
  }
}
// The steam curls are drawn from the actual cup rims. They briefly join
// halfway between their owners just before both take their second sip.
function teaSteam(ax,ay,bx,by){
  const show=gate(13,15.87,.57),join=ease(13.45,14.68);
  if(show<.01)return;
  const mx=(ax+bx)/2-18+8*sin(u*1.6),my=min(ay,by)-82-5*sin(u*2.35);
  save();c.globalAlpha*=show;
  for(let i of [-1,1]){
    let x=i<0?ax:bx,y=(i<0?ay:by)-16;
    const drift=i*13*sin(t*4);
    const s='M'+x+' '+y+' C'+(x+drift+44*i)+' '+(y-49)+' '+(lerp(x,mx,.61)-17*i)+' '+(my+33)+' '+lerp(x+drift,mx,join)+' '+my;
    line(s,'#82486497',12);line(s,'#fffbea',7.7)
  }
  littleHeart(mx,my-22-21*ease(14.55,16.7),gate(14.32,16.57,.48)*1.46);end()
}
// Warm light spreads from the two bowls to the sand when the rims touch.
function teaBowl(x,y,s,angle,warm){
  if(s<.004)return;
  save(x,y,angle,s);
  glow(0,-12,70,'#ffb439',.74*warm);
  prop('teacup',0,0);
  e(0,-13,22.5,6.6,null,'#fff6b8',3.3);
  line('M-20 -9 Q-11 -5 5 -6','#fffef4',2.4);
  star(-16,-18,5+5*warm,'#fffde3',.28);
  end()
}
act('Tea for Two',25,()=>{
  // Keep the walk into the light clear of a returning sandcastle.
  // At close range leave space in front of her knees for the little shell.
  save(islandX(1308-517*actorSize)-pivotX,-54*nearCamera());
  const sit=gate(.42,24.34,2),cup=gate(3.43,21.64,.77),shadeOn=gate(1.47,23.54,1);
  const sip=gate(6.7,10.6,1.08)+gate(15.91,19.5,.97);
  const toast=gate(13.45,16.17,.92),secondSip=gate(16.5,19.97,.91);
  const shelter=gate(8.43,22.61,1.74),invite=arch(8.43,10.33);
  let cx=C-55*gate(1.52,23.8,2.4)-110*gate(9.14,22.92,1.65);
  const clink=gate(14.32,16.76,.49);
  const warm=(.18+.26*(env.sunset||0)+.72*(env.night||0))*(.8+.2*clink);
  save(X+112,Y-6,0,1,.34);
  glow(0,0,322+146*clink,'#ffa33b',warm*cup*(.58+.34*clink));
  glow(53,0,152+76*clink,'#ffe690',warm*gate(12.1,21.16,.85)*.71);end();
  const opt={rest:sit,sip,tilt:.15*sip+.11*sin(t*1.21)+.13*invite,
    lead:arm([0,'hang'],[2.62,'hang'],[3.57,'spell'],[4.84,'tea'],[6.39,'tea'],[8,[.21,3.43,1.8,'palm']],[9.65,[.21,3.43,1.8,'palm']],[11.3,'tea'],[12.4,'spell'],[14.18,[.31,.84,1.45,'palm']],[15.2,[.31,.84,1.45,'palm']],[15.94,'tea'],[16.85,[.21,3.43,1.8,'palm']],[18.6,[.21,3.43,1.8,'palm']],[19.85,'tea'],[21.44,'tea'],[23.06,'hang']),
    near:arm([0,'hip'],[1.82,[-.65,-2.62,-2.78,'fist']],[8.43,[-.65,-2.62,-2.78,'fist']],[10.17,[-.42,-3.1,-3.37,'fist']],[20.87,[-.42,-3.1,-3.37,'fist']],[22.75,[-.65,-2.62,-2.78,'fist']],[24.57,'hip']),
    lookY:.69-.61*sip,lean:.06*sit,leadFront:win(6.5,10.9)||win(15.8,19.5),
    mood:pick([0,'neutral'],[3.14,'happy'],[5.46,'neutral'],[7.94,'sleep'],[9.9,'happy'],[11,'curious'],[12.05,'smug'],[13.12,'happy'],[14.15,'wink'],[14.53,'neutral'],[16.81,'sleep'],[18.5,'laugh'],[19.8,'happy'],[22.34,'neutral'])};
  const p=girl({...opt,afterTails:m=>umbrella(m.near,shadeOn*1.57,.087+.306*shelter+.06*invite+.025*sin(t*1.23))});
  const [x,y]=p.lead;
  const teaX=lerp(x+2,p.mouth[0]+7,.91*sip),teaY=lerp(y-36,p.mouth[1]+20,.92*sip);
  cx=lerp(cx,teaX+84,toast);
  const raiseCup=(teaY-(H-112))*toast;
  teaBowl(teaX,teaY,cup*(1.92-.56*sip),-.18*sip,warm);
  burst(teaX,teaY,t-3.65,68,true);burst(teaX,teaY,t-21.14,53);
  const plead=gate(9.12,11.43), pour=gate(11.9,21.14,.55),reply=(env.sumiVisit||0)*gate(6.76,9.12,.52);
  crab({walk:gate(1.42,3.93,.44)+gate(9.14,10.79)+gate(21.27,23.8,.47)+arch(13.45,14.37)+arch(15.25,16.17),direction:reply>.09?1:-1,glance:1.04*reply,wave:plead+reply,lift:pour,rim:warm*(plead+pour)*.67,grip:{amount:pour,x:34-7*secondSip,y:-77+57*secondSip+raiseCup/B},
      mood:pick([0,'normal'],[5.5,'surprised'],[6.9,reply>.01?'happy':'surprised'],[9.05,'sad'],[11.75,'surprised'],[12.79,'happy'],[16.48,'sleep'],[18.2,'happy'],[22.23,'normal'])},cx,H);
  if(pour>0){
    const d=ease(11.97,13.43);
    const qx=lerp(teaX+32,cx,d),qy=lerp(teaY,H-112+85*secondSip+raiseCup,d)-106*arch(11.97,13.43);
    teaSteam(teaX,teaY-17,qx,qy-14);
    teaBowl(qx,qy,pour*(1.72-.45*secondSip),.07*sin(t*3)*(1-toast)+.44*secondSip,warm);
    if(win(14.29,15.08)){
      const shine=arch(14.29,15.08);
      glow(cx-40,teaY-23,116,'#ffb823',.62*shine);
      star(cx-40,teaY-23,39*shine,'#fffdec',.25)
    }
    burst(qx,qy,t-12.09,71,true);burst(qx,qy,t-20.92,50,true)
  }
  heart(p.head[0]+73,p.head[1]-32,18.64,.7);
  end()
},14.6);

// 8 • A paper boat is a perfect size for the smallest member of the crew.
act('Captain Kani',24,()=>{
  const craft=gate(.93,22,.58),cast=ease(3.11,4.78),jump=ease(5.52,6.83),returning=ease(17.37,18.82),sail=jump-returning;
  const x=key([0,X],[4.2,X],[5.3,X],[7.25,roamX(660)],[8.79,roamX(660)],[9.97,roamX(816)],[14.65,roamX(816)],[17.47,X]);
  const walk=gate(5.44,7.29,.34)+gate(8.82,9.99,.29)+gate(14.65,17.42,.54);
  const depart=roamX(1139),turn=roamX(442),harbour=roamX(1296);
  const track=at=>depart+(turn-depart)*smooth((at-6.71)/4.78)+(harbour-turn)*smooth((at-13.84)/3.35)
    +(roamX(1692)-harbour)*smooth((at-18.06)/2.94)+(roamX(1786)-roamX(1692))*smooth(at-21);
  const bx=track(t);
  const flip=gate(5.15,7.63,.43)+gate(9.86,14.68,.56);
  const dir=flip>.5?-1:1;
  const p=girl({mood:pick([0,'neutral'],[1,'smug'],[3.1,'happy'],[5.7,'surprised'],[6.96,'laugh'],[8.75,'happy'],[13.56,'curious'],[15.5,'surprised'],[17.11,'happy'],[18.8,'laugh'],[20.65,'neutral']),
    lead:arm([0,'hang'],[1.32,'spell'],[2.45,'spell'],[3.23,'throw'],[4.42,'point'],[5.6,'point'],[6.91,'wave'],[8.43,'wave'],[9.15,'hang'],[12.68,'point'],[13.76,'point'],[15.71,'wave'],[17.27,'lift'],[18.86,'reach'],[20.64,'hang']),
    near:arm([0,'hip'],[2.6,'hip'],[3.5,'back'],[5.33,'hip'],[6.5,'shy'],[8.9,'hip'],[18.15,'hip'],[19.45,'shy'],[22.44,'hip']),
    tilt:.24*gate(4.66,18.82,.8),lean:.26*arch(2.84,4.86)+.21*gate(13,15.92,.49),lookY:.88,lookX:dir*(2*clamp(.5+(bx-x)*actorSize/352)-1),
    headTurn:1-.18*sin(flip*PI),tailTurn:1-.36*sin((gate(5.29,7.79,.58)+gate(10.03,14.88,.64))*PI),sway:24*sin(PI*flip),watchStep:.47*sin(PI*flip),dir,walk,step:(x-X)*PI/144*dir,energy:walk*.37},x);
  const heave=gate(4.62,21.28,.6);
  const wake=islandY(env.panorama?993:963);
  let by=wake-37+13*sin(3.19*t)*heave-77*arch(11.73,12.93)-34/actorSize*gate(16.34,18.64,.62)+31*arch(17.25,17.81);
  const surge=env.world?.event==='whale'?gate(13,16.58,.81)*smooth((env.world.phase-.44)/.07)*smooth((1-env.world.phase)/.08):0;
  if(surge>.001){
    const high=surge*(.84+.13*sin(6.6*t));
    const a=bx-133*(1-ease(13.13,13.89))+33*sin(4*t);
    const scale=min(1,.46/actorSize);
    save(a,wake,0,scale,high*scale);
    const water=c.createLinearGradient(0,-153,0,33);
    for(const [at,col] of [[0,'#f3ffff'],[.32,'#5bedf6dd'],[.66,'#1ca5dfbf'],[1,'#0782a145']])water.addColorStop(at,col);
    path('M-453 7Q-240 -2 -169 -61C-63 -173 157 -171 201 -68Q117 -129 133 -67Q149 -12 405 17Q218 46 -453 7Z',
      water,'#42acce9e',3);
    path('M-257 -26Q-220 -49 -160 -80Q-132 -128 -73 -124Q-37 -156 22 -141C110 -152 205 -118 203 -57Q139 -132 114 -75Q107 -45 182 -20Q66 -39 48 -79Q-21 -114 -147 -61Z','#ddffff');
    for(let i=0;i<19;i++){const f=fract(1.22*t+seed(i));dot(-75-273*f,-102-56*sin(PI*f)+123*f,9*sin(PI*f),'#e1ffff')}
    end();
    by-=123*scale*high
  }
  const rock=.095*sin(3.02*t)*cast-.12*gate(7.46,10.76,.97)-.21*arch(11.67,12.89)+surge*.24*sin(4.21*t)+.32*arch(17.25,17.81)-.14*arch(17.81,18.34);
  const tx=lerp(p.lead[0]+21,bx,cast),ty=lerp(p.lead[1]-62,by,cast)-176*arch(3.11,4.78);
  const cX=lerp(C,bx,sail),cY=lerp(H,by-4,sail)-197*arch(5.52,6.83)-226*arch(17.37,18.82);
  // Hitting a crest throws the spray behind the stern, clear of Kani's face.
  splash(bx+104,by+37,t-10.27,1.52);splash(turn-43,wake,t-12.83,1.28);
  if(sail<.99)crab({wave:gate(1.72,3.64),direction:t<9?1:-1,mood:sail>.001?'happy':win(4.58,5.51)?'surprised':'normal',shadow:sail<.01},cX,cY,lerp(B,1.06,sail));
  if(craft>0){
    const s=1.41*craft;
    if(heave>.01){
      e(bx,by+37,111*heave,15,'#1849783d','#d5ffffc9',3.6);
      // Foam stays where the hull actually was, then fans out and dissolves.
      // Let the trace subside as she slows down, before it follows the return.
      for(let j=0;j<20;j++){
        const dt=.036*j,ago=t-dt,at=track(ago),dx=track(ago-.055)-at;
        const force=clamp(abs(dx)*actorSize/7)*heave;
        if(force<.008)continue;
        const trail=force*(1-j/20),f=ago*10;
        const y=wake-34/actorSize*smooth((ago-16.34)/.62)*(1-smooth((ago-18.02)/.62));
        for(let side of [-1,1]){
          const x=at+Math.sign(dx)*(85+14*cos(f+side));
          const sy=y+side*(4+46*dt)+7*sin(f*.31)+4*sin(f*2+side);
          e(x,sy,19+19*trail,(4+6*trail)*trail,'#e3fffcdf',null,1,side*.1*Math.sign(dx));
          dot(x+10*sin(f),sy+side*(14+21*dt),6*trail*(1+sin(f+side)),'#dafffce6')
        }
      }
    }
    if(cast>.6){
      const size=s*smooth((cast-.6)/.4);
      save(tx,ty,rock,size);
      line('M57 0L58 -140',ink,5.6);line('M57 0L58 -140','#ffdb93',2.8);
      const edge=9*sin(6*t);
      path('M58 -142Q81 -152 113 -140L144 '+(-149+edge)+'L121 '+(-118+edge)+'L144 '+(-100+edge)+'Q86 -85 58 -96Z','#fa3330','#fff3c8',4);
      star(88,-119,15,cream,.23);end()
    }
    // Rear fold, then passenger, then a clip of the gunwale.
    prop('boat',tx,ty,s,rock-.11*(1-cast));burst(tx,ty,t-1.11,90);
    if(sail>=.99){
      crab({direction:t<12.36?-1:1,shadow:false,mood:win(11.62,13.35)?'surprised':'happy',wave:gate(7.7,10.8)+gate(14,17)},cX,cY,lerp(B,1.06,sail));
      c.save();c.beginPath();c.rect(bx-140,by-18,280,100);c.clip();prop('boat',tx,ty,s,rock);c.restore();
    }
  }
  splash(depart,wake,t-4.69,.99);splash(depart,wake,t-6.73,.63);
  splash(harbour,wake-34/actorSize,t-17.35,.78);splash(roamX(1765),wake,t-21.64,.88);
  shock(p.head[0]+63,p.head[1]-40,5.65);heart(C,H-115,19)
},9.78);

// One seed takes root. Its leaves stay where the seed landed and bloom
// after the next shower. This is a short scene-to-scene memory.
function lastSeed(x,y,grow,flower){
  if(grow<.001)return;
  save(x,y,.035*sin(u*3.1),grow);
  e(0,0,31,5,'#73354f57');
  e(-12,-11,23,9,'#629446','#324e52',2,.63);e(12,-12,21,9,'#9bcd47','#324e52',2,-.82);
  if(flower>.001){
    save(0,-6,0,flower);line('M0 0Q-16 -23 2 -45','#397253',5);
    for(let i=0;i<5;i++){save(2,-45,i*TAU/5);e(0,-14,9,13,'#fff2a1','#c78f2b',2);end()}
    dot(2,-45,10,'#ffb32f',cream,2);end()
  }end()
}
function melonVisit(){
  const m=1-smooth((actorSize-.38)/.62),spot=oldMarks[8];
  const x=islandX(lerp(pivotX,spot[0],m)+(C-92+143+157*seed(7)-pivotX)*actorSize);
  const y=islandY(lerp(pivotY,spot[1],m)+(H+3-pivotY)*actorSize);
  const age=env.trip?0:t;
  lastSeed(x,y,1-smooth((age-min(duration*.7,15.4))/2.7),smooth((age-5.31)/3.83))
}
// 9 • One perfectly ripe watermelon, divided with a flash of foxfire.
function bittenMelon(x,y,s,a,bite){
  if(s<.01)return;
  save(x,y,a,s);
  if(bite>0){
    const mask=new Path2D();
    mask.rect(-48,-35,96,72);
    for(let i=-1;i<=1;i++){
      const radius=7.6*bite;
      mask.moveTo(15.6*i+radius,-21);mask.arc(15.6*i,-21,radius,0,TAU)
    }
    c.clip(mask,'evenodd')
  }
  prop('slice',0,0);end()
}
act('The Giant Watermelon',20,()=>{
  const cx=C-92*gate(1.2,18.93,1.76),hold=gate(4.39,15.72,.7);
  const chomp=gate(10.03,12.54,.8),taste=gate(11.83,14.7,.86),bounce=arch(8.48,8.94);
  const p=girl({
    lead:arm([0,'hang'],[1.56,'spell'],[3.29,'lift'],[4.7,'reach'],[5.54,'point'],[6.41,'raise'],[7.02,'point'],[7.8,'spell'],[11.66,'tea'],[13.1,'tea'],[15.16,'tea'],[16.5,'spell'],[18.07,'hang']),
    near:arm([0,'hip'],[3.44,'hip'],[5.19,'shy'],[6.36,'out'],[7.11,'back'],[8.1,'hip'],[13.73,'shy'],[17.65,'hip']),
    lean:-.13*arch(5.69,6.82)+.26*arch(6.56,7.84)-.05*gate(8.36,16.3)+.22*arch(15.09,15.77),tilt:.08*sin(2*t)+.25*gate(15.79,17.47,.36),watchStep:.57*arch(16.11,16.81),
    mood:pick([0,'neutral'],[1,'smug'],[3,'happy'],[5.01,'curious'],[6.01,'annoyed'],[7.1,'wink'],[7.63,'smug'],[9,'happy'],[13.31,'laugh'],[14.6,'happy'],[16,'surprised'],[17.12,'laugh'],[18.9,'neutral']),
    energy:gate(6,7.8),sip:taste,leadFront:taste>.05,lookY:.44
  });
  const a=ease(2.87,4.97),drop=ease(7.02,8.48),hop=arch(7.02,8.48);
  const bx=lerp(p.lead[0]+24,cx,a),by=lerp(p.lead[1]-100,509,a)+8*sin(3*t)-97*arch(2.87,4.97);
  crab({mood:pick([0,'normal'],[1.42,'surprised'],[4,'sly'],[6.45,'surprised'],[8.49,'happy'],[12.57,'sleep'],[13.7,'happy'],[19,'normal']),
    walk:gate(1.21,3.11,.41)+gate(17.44,19.01,.35),lift:hold,grip:{amount:gate(8,14.18,.38),x:44,y:-77+74*chomp+10*bounce},dance:gate(16,18.43)},cx,H);
  if(t<7.06){
    prop('melon',bx,by,1.43*ease(.98,1.78),-.42*sin(2*t)+TAU*a);
    halo(bx,by,95,gate(1.07,6.96,.5));burst(bx,by,t-1.11,107);
    magic(p.lead[0]+28,p.lead[1]-57,.71*gate(5.62,7.16,.33));
  }else{
    const tipX=lerp(p.lead[0]+6,p.mouth[0]+12,taste),tipY=lerp(p.lead[1]-28,p.mouth[1]+25,taste);
    bittenMelon(lerp(bx,tipX,drop)-77*hop,lerp(by,tipY,drop)-174*hop+9*bounce,1.41*(1-ease(13.91,14.53)),TAU*drop+.07*sin(3*t)-.19*taste,ease(12.63,12.81));
    bittenMelon(bx+112*hop,lerp(by,H-117+135*chomp,drop)-137*hop+13*bounce,1.81*(1-ease(13.62,14.21)),-TAU*drop-.08*sin(3*t)+.16*chomp,ease(10.81,10.96));
    if(win(10.84,11.44))star(cx+64,H-20,25*arch(10.84,11.44),'#fffdf3');
    if(env.sumiMelon){
      const [x,y]=env.sumiMelon,f=phase(10.92,12.77);
      const bite=gate(10.92,13.24,.31);
      prop('slice',lerp(cx-19,x,f),lerp(H-25,y,f)-315*sin(PI*f),.86*bite,-TAU*f);
      heart(x+16,y-133,13.08,1.08)
    }
  }
  if(win(6.79,7.44)){
    let m=phase(6.79,7.44);save(cx,511,-.7);c.globalAlpha=sin(PI*m);
    e(0,0,66+179*m,16,'#26bdcf');e(0,0,52+163*m,8,'#fffff8');end()
  }
  burst(cx,509,t-7.03,153,true);
  burst(cx,H-122,t-13.87,73);burst(p.lead[0]+15,p.lead[1]-42,t-14.29,70);
  if(win(15.33,16.9)){
    const drop=phase(15.33,16.12),bounce=phase(16.12,16.9);
    const x=lerp(p.mouth[0],X+56,drop)+70*sin(PI*drop)+107*bounce;
    const y=lerp(p.mouth[1],Y-17,drop)-85*sin(PI*drop)-62*sin(PI*bounce)+19*bounce;
    e(x,y,9,15,ink,'#fff3d4',2,t*7);
    if(bounce>0)star(X+56,Y-17,31*arch(16.12,16.46),gold,t)
  }
  if(t>14.98){
    for(let i=0;i<8;i++){
      const d=phase(14.98+i*.17,15.93+i*.17);
      const x=(d===1?C-92:cx)+143*d+157*seed(i)*d,y=H-24-168*d*(1-d)*4+27*d;
      if(d<1&&d>0)e(x,y,6.1,10.5,ink,null,0,t*8+i);
      if(d>=1){
        if(i===7){lastSeed(x,y,ease(17.12,17.43),0);continue}
        const scale=gate(15.93+i*.17,18.76,.31);
        e(x-12,y-11,23*scale,9*scale,'#629446','#324e52',1,.63);e(x+12,y-12,21*scale,9*scale,'#9bcd47','#324e52',1,-.82)
      }
    }
  }
  heart(cx,H-114,13.72,.84)
},3.78);

// 10 • A brief summer shower. Two parasols, one much too small.
act('A Summer Shower',22,()=>{
  const move=gate(4.31,18.67,2.22),cx=C-128*move,shade=gate(3.58,17.56,.74);
  const petite=gate(7.3,15.85,.56);
  const opt={mood:pick([0,'neutral'],[1.6,'curious'],[2.8,'surprised'],[4.34,'happy'],[6.3,'sad'],[7.14,'smug'],[8.17,'happy'],[13.7,'curious'],[14.7,'happy'],[16.1,'wink'],[16.7,'happy'],[20.85,'neutral']),
    lead:arm([0,'hang'],[2.24,'spell'],[3.51,'wave'],[4.34,[1.26,2.84,2.82,'fist']],[16.66,[1.26,2.84,2.82,'fist']],[18.86,'spell'],[21.51,'hang']),
    near:arm([0,'hip'],[2.76,'shy'],[3.45,'surprise'],[4.44,'hip'],[6.8,'waist'],[7.82,'fan'],[9.57,'hip'],[14.86,'shy'],[20.32,'hip']),
    tilt:key([0,0],[1.68,-.24],[3,-.08],[5.36,.1],[6.48,.22],[8.74,.19],[13,-.11],[14.5,-.21],[19,-.12],[21,0]),
    lookY:-.67+.1*sin(t*2.7)+1.58*gate(4.6,12.23,.7),lean:.12*gate(4.74,9.42,.8),bend:20*arch(2.71,3.65)+6*shade,
    energy:gate(2.57,4.25,.25)*.46,wind:env.wind
  };
  const p=girl({...opt,afterTails:m=>umbrella(m.lead,shade*1.34,-.38+.029*sin(4*t),true)});
  // A second use for the little umbrella once they know the hermit.
  const share=env.world?.shell>=0&&actorSize<=.48;
  const visit=share?gate(7.79,18.04,2.38):0,cover=share?gate(9.61,14.78,.74):0;
  const host=visit?globalThis.Strandspor.positions(env.world,9,false,actorSize,t).find(s=>s.kind==='shell'):null;
  const at=lerp(cx,islandX(host?.x??582)+155,visit);
  const hy=lerp(H,islandY(873),share?gate(7.62,18.41,1.15):0)-86*gate(9.43,16.53,.81)*visit;
  const crossing=share?gate(7.74,10.18,.54)+gate(15.56,18.11,.54):0;
  if(share&&visit){
    save(at-82,hy-3,0,1,.28);
    glow(0,0,312,'#ffa744',.41*visit);glow(-80,0,155,'#ffe9b5',.28*visit);end()
  }
  crab({walk:max(crossing,gate(4.33,6.46,.42)+gate(16.42,18.84,.5)),mood:pick([0,'normal'],[2.3,'surprised'],[3.8,'sad'],[7.55,'surprised'],[8.1,'happy'],[20.83,'normal']),
    lift:petite,dance:gate(16.19,20.36)*(1-crossing),direction:win(14.67,18.81)?1:-1},at,hy);
  umbrella([at-29*B,hy-82*B],petite*(.64+.052*cover),.21+.037*sin(3.11*t)-.63*cover);
  burst(at,hy-174,t-7.49,87,true);
  if(share)heart(at-133,hy-266,11.18,1.13);else heart(cx+46,H-268,9.3,.99);
  shock(p.head[0]+88,p.head[1]-36,2.73);heart(p.head[0]+83,p.head[1]-84,17.26,.68);
},9.84);
acts.at(-1).rain=true;

// 11 • Dreams are drawn in drifting soap bubbles.
function dream(x,y,s,fromX,fromY,inside){
  if(s<.015)return;
  for(let i=1;i<=3;i++){
    const f=i*.19;
    dot(lerp(fromX,x,f)+7*sin(1.7*t+i),lerp(fromY,y,f),s*(5+4*i),'#fffbefcf','#8d647b',1.8)
  }
  save(x,y,.035*sin(u*2),s);
  dot(0,0,89,'#fffaedf0','#815068',2.4);
  line('M-66 -32Q-55 -58 -24 -69','#fff',8);dot(-72,-12,4,'#fff');
  inside();end()
}
act('A Nap in the Sun',27,()=>{
  const ready=3.12,back=23.79;
  const cx=C-224*gate(4.79,22.94,2.52);
  if(win(ready,back)){
    const snooze=win(5.33,20.63);
    const rouse=ease(19.74,20.64)+.51*arch(19.36,19.74);
    const p=drawFox(c,X-31,Y,1.52,u,{rouse,mood:snooze?'sleep':t<6?'happy':win(20.64,21.61)?'surprised':'smug',tilt:.11*sin(1.8*u)});
    if(win(7.5,20.92)){
      const d=gate(7.5,20.84,.85);
      dream(774+16*sin(t),424+8*cos(2*t),d*1.58,941,666,()=>{
        if(t<14.82)prop('onigiri',0,0,1.32+.055*sin(t*4),.15*sin(u*2));
        else drawCrab(c,0,62,1.05,u,{mood:'sly',lift:1,shadow:false});
        if(t>=14.82)prop('onigiri',0,-43,.91,-.06);
        burst(0,0,t-14.82,74)
      });
      dream(1224+9*cos(t)+42*arch(14.16,14.9),467+13*sin(1.27*t)-19*arch(14.19,14.83),1.39*gate(9.3,19.86,.79),cx,H-107,()=>{
        if(t<14.15)prop('fish',2,2,1.09,.16*sin(2*t),true);
        else prop('boot',0,-3,1.42,.21*sin(t*3));
        burst(2,2,t-14.11,65)
      })
    }
    if(t>20)shock(1032,535,20.7,-1,.89)
  }else{
    girl({rest:.7*gate(1.14,25,.89),lead:arm([0,'hang'],[1.9,'tea'],[3.4,'hang'],[23,'hang'],[25.63,'wave'],[26.7,'hang']),
      near:arm([0,'hip'],[1.12,'shy'],[1.82,'yawn'],[3.4,'shy'],[24.7,'shy'],[26.4,'hip']),
      mood:pick([0,'neutral'],[.93,'sleep'],[23.78,'happy'],[25,'wink'],[25.74,'happy'],[26.34,'neutral']),
      tilt:.22*gate(1.26,24.45),lean:-.14*gate(1.43,24.36,.74)
    })
  }
  crab({walk:gate(4.8,7.53)+gate(20.34,23.12),mood:pick([0,'normal'],[3.1,'surprised'],[4.64,'happy'],[7.94,'sleep'],[19.96,'surprised'],[21.51,'annoyed'],[24,'happy'],[26,'normal']),direction:win(20.09,22.7)?1:-1},cx,H);
  for(let v of [ready,back]){puff(X-40,Y-177,t-v,267);burst(X,Y-245,t-v,204,true)}
  shock(cx+54,H-111,19.95,.5,.75);
  heart(C+14,H-128,24.43,.7)
},12.55);

// 12 • Island air mail. A goggled gull steals lunch but gets a stowaway.
act('Airmail',25,()=>{
  const visit=gate(2.56,22.4,.51);
  const left=islandX(env.panorama?-1190:-201),right=islandX(env.panorama?3110:2185);
  const dive=key([0,left],[2.43,left],[6.88,C],[7.56,C],[10.23,islandX(937)],[11.28,islandX(937)],[14.5,islandX(1543)],[15.4,islandX(1543)],[17.71,C],[18.89,C],[22.87,right]);
  const dir=win(7.43,10.76)||win(14.86,18.18)?-1:1;
  const sky=y=>islandY(y+112*(1-actorSize));
  const height=key([0,sky(234)],[3.83,sky(235)],[5,sky(241)],[6.85,625],[7.41,625],[9.87,sky(229)],[11.16,sky(234)],[13.17,sky(231)],[14.28,sky(272)],[15.36,sky(308)],[17.8,625],[19.1,625],[21.5,sky(194)])+9*sin(t*4.05);

  const glide=gate(6.9,18.34,.62);
  const duck=gate(8.08,10.6,.59)+gate(11.44,13.69,.47),overhead=gate(9.37,12.71,.89);
  const p=girl({
    lead:arm([0,'hang'],[1.26,'spell'],[2.5,'reach'],[3.27,'point'],[4.92,'hang'],[5.46,'hang'],[6.1,'point'],[7.4,'wave'],[8.45,'hang'],[12.6,'hang'],[13.82,'raise'],[17.4,'point'],[19.53,'wave'],[22.62,'wave'],[24.48,'hang']),
    near:arm([0,'hip'],[3.94,'hip'],[6.03,'shy'],[7.53,'surprise'],[8.4,'shy'],[13.19,'shy'],[15.37,'hip'],[22.13,'shy'],[24.1,'hip']),
    lookX:lerp(.42,(dive-X)/430,visit),lookY:.75-1.6*glide,tilt:.13*cos(1.8*t)-glide*.13-.56*overhead,
    lean:.19*gate(2,4.14,.6)-.12*gate(7,8.2)+.18*duck-.24*overhead,bend:0,rest:duck,
    mood:pick([0,'neutral'],[1.2,'happy'],[5.14,'curious'],[6.56,'surprised'],[8.27,'annoyed'],[11,'surprised'],[13.77,'annoyed'],[17.84,'happy'],[19.59,'laugh'],[22.62,'wink'],[23.23,'neutral'])
  });
  const swing=gate(7.5,17.44,.68)*(-.31*sin((t-8.67)*1.57)+.12*sin(t*3.1)+.26*arch(10.43,11.87)-.18*arch(11.87,12.96));
  const cx=lerp(C,dive,glide),cy=lerp(H,height+188,glide);
  if(glide>.1)shade(cx,H,51,.1);
  save(cx,cy-101,swing);c.translate(-cx,101-cy);
  crab({lift:gate(2.34,20.71,.66),mood:pick([0,'normal'],[1.76,'happy'],[6.49,'surprised'],[9.01,'angry'],[13.9,'sly'],[17.54,'happy'],[23,'normal']),
    shadow:glide<.09,direction:glide>.12?dir:-1,dance:gate(21.3,24.51)},cx,cy,B);end();
  const f=ease(1.75,3.47);
  const bx=lerp(p.lead[0]+23,cx,f),by=lerp(p.lead[1]-74,cy-147,f)-208*arch(1.75,3.47);
  prop('onigiri',bx,by,.99*gate(.75,20.62,.49),TAU*f+.1*sin(t*3.2));
  burst(bx,by,t-.81,79);burst(cx,cy-138,t-20.3,95);
  if(win(2.45,22.88)){
    const s=1.18;
    drawGull(c,dive,height,s,u,{dir,fly:1,shadow:false,peer:gate(7.87,10.48,.46),tilt:.15*sin(t*2.7)+.145*gate(8.13,10.6,.46),mood:pick([0,'smug'],[8.34,'surprised'],[10.24,'annoyed'],[15.64,'surprised'],[17.1,'annoyed'],[19.25,'happy'])});
    for(let n of [7.43,10.76,14.86,18.18])if(win(n-.31,n+.64))puff(dive,height-65,t-n,95);
    shock(dive+dir*116,height-142,8.46,dir,.8)
  }
  shock(p.head[0]+78,p.head[1]-39,6.82);heart(cx,cy-108,21.44,.78)
},14.2);

// 13 • The summer festival. Every spark has a ballistic trajectory.
function chrysanthemum(x,y,age,r,colors,style){
  if(age<-.95||age>2.91)return;
  if(age<0){
    for(let j=0;j<14;j++){
      const d=clamp(1+(age-j*.012)/.95),q=1-(1-d)**1.56;
      const X=x+46*(1-q),Y=lerp(519,y,q);
      if(d>0)dot(X,Y,(1-j/15)*4.2,colors[j%2])
    }
    return;
  }
  const time=age/2.88,fade=1-easeFraction(time,.43,1);
  glow(x,y,r*.84,colors[0],.46*max(0,1-age*1.76));
  for(let ring=0;ring<2;ring++){
    let count=ring?28:51;
    for(let i=0;i<count;i++){
      const a=i/count*TAU+.02*seed(i)+ring*.16;
      const size=r*(ring?.58:1)*(.88+.21*seed(i+61*ring));
      const shape=style===1?.79+.215*cos(a*5-.74):1;
      const vx=cos(a)*size*shape,vy=sin(a)*size*shape;
      const move=f=>1-Math.exp(-max(f,0)*2.12);
      const ix=x+vx*move(age),iy=y+vy*move(age)+18*age*age;
      const co=colors[(ring+i%2)%colors.length];
      save();c.globalAlpha*=fade*(.62+.37*abs(sin(t*11+i)));
      const d=max(0,age-.16);
      line('M'+(x+vx*move(d))+' '+(y+vy*move(d)+18*d*d)+'L'+ix+' '+iy,co,3.15*fade+.5);
      if(!(i%5))star(ix,iy,(10+5*sin(14*t+i))*fade,cream,.42);
      else dot(ix,iy,2.62*fade,co);
      end()
    }
  }
}
function easeFraction(t,a,b){return smooth((t-a)/(b-a))}
// A shaped shell. The sparks share the same drag and downward
// acceleration, keeping the ears and the two smiling eyes together.
function foxFinale(x,y,age){
  if(age<0){chrysanthemum(x,y,age,150,['#ffb047','#fffdd1'],0);return}
  if(age>3.1)return;
  const travel=d=>1-Math.exp(-max(0,d)*3.2);
  const fade=1-smooth((age-1.49)/1.61);
  const outline=[[-133,7],[-151,-132],[-62,-67],[0,-78],[62,-67],[151,-132],[133,7],[156,26],[86,69],[0,110],[-86,69],[-156,26],[-133,7]];
  const features=[outline,[[-98,7],[-63,-9],[-30,9]],[[30,9],[63,-9],[98,7]],[[-13,39],[13,39],[0,52],[-13,39]]];
  glow(x,y,202,'#ffb144',.44*max(0,1-1.8*age));
  save(x,y);c.globalAlpha*=fade;
  let k=0;
  for(let f=0;f<features.length;f++){
    const points=features[f];
    for(let i=1;i<points.length;i++){
      const [x0,y0]=points[i-1],[x1,y1]=points[i];
      const count=Math.ceil(hypot(x1-x0,y1-y0)/(f===0?13:10));
      for(let j=0;j<count;j++){
        const a=lerp(x0,x1,j/count),b=lerp(y0,y1,j/count),p=age-.035*seed(++k);
        if(p<0)continue;
        const d=max(0,p-.082),ix=a*travel(p),iy=b*travel(p)+15*p*p;
        const col=f?'#fffbd3':k%3?'#ffc565':'#ff9365';
        line('M'+a*travel(d)+' '+(b*travel(d)+15*d*d)+'L'+ix+' '+iy,col,3.8*fade+.2);
        dot(ix,iy,(4+.9*sin(u*13+k))*fade,col);
        if(k%6===0)star(ix,iy,(9+4*cos(u*18+k))*fade,cream,.32)
      }
    }
  }
  end()
}
act('The Summer Festival',26,()=>{
  const golds=['#ffaf53','#fff7a4','#fff0d6'],pinks=['#ff848d','#ffe4f9','#ef84f7'],blue=['#6cffff','#eeffff','#5fabff'];
  const shots=[[1320,223,3.3,191,golds],[921,215,5.25,130,pinks],[1637,274,6.43,125,blue],
    [917,159,8.4,102,pinks],[1130,224,9.34,148,golds],[911,252,11.31,129,blue],
    [1245,327,13,95,blue],[1617,156,14.1,133,pinks],[1028,153,15.46,119,golds],
    [883,296,16.87,88,pinks]];
  worldSpace();
  for(let i=0;i<shots.length;i++){
    const [x,y,a,r,col]=shots[i];chrysanthemum(x,y,t-a,r,col,(i+variant)%2)
  }
  // Let the smile hold once the sparks reach the outline.
  const trail=max(0,t-20.36);
  foxFinale(1099,229,t-19.36-trail*.517*smooth(trail/1.82));
  end();
  const tap=gate(18.47,19.84,.51),listen=gate(18.91,20.06,.43),watch=gate(4.79,24.34,.86)-gate(17.82,19.84,.58);
  const rest=gate(4.53,24.81,1.84),cx=C-218*gate(5.87,24.42,2.73)-90*tap;
  const p=girl({rest,back:watch>.5,seaTurn:gate(4.79,24.34,.86)*(1-.44*rest),headTurn:1-.15*sin(watch*PI),tilt:-.18*sin(.71*t)**2-.05+.25*listen,lean:-.08*rest+.08*listen,lookY:-.96+1.91*listen,lookX:.43+.4*sin(1.58*t),
    mood:pick([0,'neutral'],[1.48,'smug'],[3.11,'happy'],[6.27,'surprised'],[6.98,'happy'],[10.32,'neutral'],[12.4,'happy'],[14.23,'wink'],[14.66,'neutral'],[16.52,'surprised'],[17.28,'happy'],[19.76,'laugh'],[21.61,'happy'],[24.9,'neutral']),
    lead:arm([0,'hang'],[1.09,'spell'],[2.1,'lift'],[2.44,'raise'],[3.62,'wave'],[4.7,'hang'],[9.62,'hang'],[11.12,'point'],[12.66,'hang'],[17.74,'hang'],[18.4,'wave'],[20.87,'wave'],[22.36,'hang']),
    near:arm([0,'hip'],[2.12,'back'],[3.3,'shy'],[5.9,'hip'],[9.32,'shy'],[22.78,'shy'],[25,'hip'])
  });
  if(t<3.49)magic(lerp(p.lead[0]+15,islandX(1320),ease(2.16,3.34)),lerp(p.lead[1]-58,islandY(223),ease(2.16,3.34))-81*arch(2.16,3.34),.83*gate(.51,3.39,.31));
  const salute=arch(19.51,20.21);
  if(salute>.01)shade(cx,H,48,.15);
  crab({back:win(19.3,24.38),pinch:{"-1":tap},direction:-1,walk:gate(5.86,8.62)+gate(21.61,24.53),wave:gate(9.34,11.5)+tap,dance:gate(15.8,21.5)*(1-tap),lift:gate(19.44,20.57,.29),shadow:salute<=.01,
    mood:pick([0,'normal'],[3.25,'surprised'],[5.54,'happy'],[9,'surprised'],[11.61,'happy'],[18.2,'surprised'],[19.8,'happy'],[24.91,'normal'])},cx,H-76*salute);
  heart(cx-30,H-132,20.21,.88);heart(p.head[0]+66,p.head[1]-42,21.06,.83)
},20.43);

// 14 • The world's least convincing ghost.
function ghost(x,y,s,a,mood){
  if(s<.01)return;
  save(x,y,a,s);
  const g=c.createLinearGradient(-55,-114,42,12);g.addColorStop(0,'#fffef3');g.addColorStop(.52,'#eff5ff');g.addColorStop(1,'#bdb3eb');
  const q=new Path2D('M-80 2Q-72 -12 -65 -72C-60 -145 54 -160 65 -73Q73 -14 80 2');
  for(let i=0;i<5;i++){
    let h=8+6*sin(5*t+i);
    q.quadraticCurveTo(64-i*32,h*2,48-i*32,0)
  }q.closePath();
  path(q,g,'#49395e',2.45);
  path('M-51 -77Q-27 -128 17 -120Q-26 -115 -51 -77','#fff');
  for(let i of [-1,1]){
    save(38*i,-70,.31*i);
    e(0,0,10,mood==='sleep'?2:16,'#30244a');if(mood!=='sleep')dot(-3,-6,3,'#fff');
    end();e(i*44,-48,11,5,'#ffb4b1')
  }
  if(mood==='surprised')e(0,-46,10,14,'#413558');
  else line('M-17 -50Q-8 -35 0 -48Q8 -35 17 -50','#442e53',4);
  path('M0 -131Q-32 -128 -26 -151Q-10 -156 0 -131Q29 -148 33 -130Q18 -116 0 -131','#9ac74c','#354437',2.3);
  line('M-17 -144L0 -131L21 -132','#537332',2.1);
  end()
}
act('Who Said Boo?',28,()=>{
  const hiding=gate(1.7,23.57,1.32);
  const hideX=key([0,C],[1.84,C],[3.22,1757],[5.91,1757],[10.23,1185],[11.27,1185],[14.12,1023],[15.48,1023],[17.31,1415],[19.9,1415],[20.54,1335],[21,1335],[22.75,1028],[24.33,1028],[26.88,C]);
  const cx=hideX+9*sin(t*4)*hiding;
  const hover=gate(5.52,18.06,.61),hug=gate(22.31,24.97,.59);
  const falling=phase(17.45,18.06);
  const y=H-(t<17.45?(37+24*sin(3.76*t))*hover:50*(1-falling*falling))-82*arch(14.1,14.95)-19*gate(2.26,6,.42)
    -16*arch(18.06,18.39)-94*hug-40*arch(22.34,22.94)-28*arch(24.4,24.98);
  const spooked=arch(14.16,15.11),look=gate(9.68,16.75,1.42);
  // When the sea lanterns are actually above her, one little impostor joins them.
  const wisp=env.world?.afterDark==='lanterns'?gate(18.6,22.53,1.48)*smooth(((env.night||0)-.5)/.43)*smooth(env.world.afterPhase/.14)*smooth((1-env.world.afterPhase)/.14):0;
  const p=girl({
    lead:arm([0,'hang'],[1.41,'spell'],[4.13,'lift'],[6.7,'hang'],[11.51,'hang'],[12.64,'point'],[13.82,'point'],[14.57,'wave'],[15.44,'grip'],[16.96,'point'],[19.15,'point'],[20.16,'wave'],[21.45,'hang'],[22.56,[.53,1.04,1.42,'palm']],[23.33,[.14,1.86,1.36,'palm']],[24.3,[.14,1.86,1.36,'palm']],[25.4,'wave'],[26.74,'hang']),
    near:arm([0,'hip'],[2.3,'shy'],[6.87,'hip'],[12.81,'shy'],[13.87,'shy'],[14.5,'surprise'],[15.8,'hip'],[17.23,'hip'],[18.84,'shy'],[23.1,'shy'],[25.19,'hip']),
    lookY:-.65+1.5*gate(9.59,26.61,1.21)-1.75*wisp-.86*gate(24.67,26.62,.49),
    lean:.2*gate(10.43,14.49,.5)-spooked*.38+ .21*gate(16,19,.68),
    tilt:-.15+.2*look+.08*sin(2*t),jump:78*spooked,bend:27*arch(15.06,15.48),
    mood:pick([0,'neutral'],[.76,'curious'],[2.76,'happy'],[4.88,'neutral'],[7.06,'sleep'],[9.47,'curious'],[13.94,'surprised'],[15.36,'annoyed'],[17.28,'smug'],[18.34,'laugh'],[19.82,'wink'],[20.4,'happy'],[24.97,'curious'],[25.87,'wink'],[26.35,'happy']),
    energy:spooked,rest:gate(5.49,14.22,1.6)*.92+gate(20.76,26.67,1.15),leadFront:hug>.1
  },X-78*gate(13.71,17.92,1.1));
  if(t<10){
    const flight=ease(3.12,9.52);
    for(let i=0;i<3;i++){
      const a=i/3*TAU+2*u;
      magic(lerp(p.lead[0]+28,islandX(1428),flight)+56*cos(a),lerp(p.lead[1]-71,islandY(58),flight)+39*sin(a*1.04),gate(1.27+i*.21,8.35+i*.32,.63)*.39,i*6)
    }
  }
  if(!win(3.8,17.45)){
    if(win(17.45,18.98)){
      glow(cx,y-49,98,'#62f1ff',.91*gate(17.43,18.97,.35));
      for(let side of [-1,1])star(cx+56*side,y-59,19*arch(17.45,18.91),'#cbffff',.19)
    }
    const heldX=lerp(cx,p.lead[0]-7,hug);
    const heldY=lerp(y,p.lead[1]-4,hug);
    if(win(18.06,18.5))for(let j of [-1,1]){const f=phase(18.06,18.5);e(cx+j*(56+37*f),H-8*sin(PI*f),22*(1-f),6*(1-f),'#fff2d6d6')}
    if(hug>0)shade(heldX,H,44,.12);
    const flinch=arch(20.24,21.02);
    crab({direction:win(1.7,4.2)||win(19.99,20.97)||win(24.4,26.31)?1:-1,shadow:t<17.45||t>18.36&&hug===0&&flinch<.01,walk:gate(1.73,3.54)+gate(19.89,20.61)+gate(21,22.51)+gate(24.97,26.94),
      mood:pick([0,'sly'],[17.18,'surprised'],[18.4,'sad'],[20.24,'surprised'],[22.53,'happy']),wave:gate(25.71,27.19),lift:flinch},heldX,heldY-74*flinch);
    if(flinch>=.01)shade(heldX,H,51,.18);
    shock(heldX-55,heldY-175,20.27,-1,.76);
    heart(heldX+29,heldY-109,22.89,1.25);
  }
  if(win(3.8,18.6)){
    shade(cx,H,64,.18*(1-ease(18.31,18.61)));
    const f=ease(17.33,18.55);
    ghost(cx+214*f,y-23-274*f,1.11-.18*f,.13*sin(3*t)+TAU*f,win(16.37,18.52)?'surprised':'normal');
    if(t<17.45)for(let i of [-1,1]){
      e(cx+i*29,y-13,17,9,'#fe5c46',ink,2.1,.19*i)
    }
  }
  // The sheet has a life of its own. It asks for a turn on her hand too.
  if(win(18.6,26.46)){
    const reach=gate(24.16,26.46,.92);
    const landX=lerp(key([18.6,1629+9*sin(18.6*4)],[20.26,1514],[21.21,1514],[23.53,1256],[24.29,1256],[26.46,1360]),p.lead[0]+37,reach);
    const landY=lerp(key([18.6,H-297],[20.26,H-88],[21.04,H-111],[23.22,H-174],[26.46,H-353])+17*sin((t-18.6)*5),p.lead[1]-25,reach);
    const x=lerp(landX,islandX(1116+11*sin(4*t)),wisp),y=lerp(landY,islandY(297+21*cos(t*4.1)),wisp);
    const stay=1-ease(25.81,26.46);
    glow(x,y-42,89,'#94eaff',.51*stay);
    ghost(x,y,(.93-.36*ease(18.61,20.52)+.51*wisp)*stay,.13*sin(3*t),win(20.02,20.93)?'surprised':t>25.04?'sleep':'normal');
    if(win(25.88,26.46))star(x,y-44,47*arch(25.88,26.46),'#fffbdd',.16)
  }
  puff(cx,728,t-3.82,119);shock(cx-47,y-186,13.93,-1,.88);
  shock(p.head[0]+73,p.head[1]-55,14.21);
  const a=ease(16.39,17.29);
  if(win(16.03,17.51))magic(lerp(p.lead[0]+42,cx,a),lerp(p.lead[1]-26,y-94,a),gate(16.03,17.51,.21)*.62);
  burst(cx,H-116,t-17.32,187,true);
},11.6);

// 15 • Hand-painted koi windsock. The wind moves down the cloth in a wave.
function carp(x,y,s,angle){
  if(s<.01)return;
  save(x,y,angle,s);
  const spine=k=>13*sin(4*t-.021*k)+7*sin(2.3*t-.043*k);
  const top=spine(176),endY=spine(249);
  const d='M0 -46 C66 -58 117 '+(top-28)+' 187 '+(top-22)+' Q224 '+(endY-24)+' 259 '+(endY-45)+' L235 '+endY+' L260 '+(endY+44)+' Q221 '+(endY+20)+' 187 '+(top+21)+' C117 '+(top+31)+' 66 59 0 46Z';
  const g=c.createLinearGradient(0,-45,0,48);g.addColorStop(0,'#ff9055');g.addColorStop(.4,'#f03738');g.addColorStop(1,'#a72e58');
  path(d,g,ink,2.8);
  c.save();c.clip(new Path2D(d));
  path('M0 16 Q63 55 145 22T288 6L284 89H0','#ffdfab');
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const u=68+i*22,v=(j-1.6+(i%2)*.5)*22+spine(u)*i/6;
    save(u,v,0,1.02-i*.052);line('M-6 -12Q11 -12 12 0Q11 12 -6 12','#ffd795',3.3);line('M0 -6Q12 0 0 7','#922945',2.6);end()
  }
  for(let i=-1;i<=1;i++){
    const q='M187 '+(top+17*i)+'Q221 '+(endY+15*i)+' 267 '+(endY+39*i);
    line(q,'#ffc156',5)
  }end();
  path('M-5 -54Q13 -60 22 -41V41Q12 59 -5 54Z','#fff1d2',ink,2.4);
  e(-4,0,14,54,ink,'#ffd181',5);
  dot(42,-7,22,cream,ink,2.5);dot(40,-8,15,gold,ink,2);dot(38,-10,11,ink);dot(34,-14,5,cream);
  path('M48 13Q75 8 100 19Q91 32 65 34Z','#ffb04f',ink,2);
  line('M58 19L85 21 M65 25L83 26','#f3482d',2.5);
  const tie='M-4 -46L-40 0L-4 44';
  line(tie,ink,15-10*actorSize);line(tie,gold,5-3*actorSize);
  end()
}
function knotCarp(k,q){
  const wind=env.world?.breeze??.5;
  const tie=smooth((q-.68)/.29),claw=k?[k.x+36*k.s,k.y-86*k.s]:[0,0];
  const anchor=[islandX(1512),islandY(750)-68*(env.world?.growth||0)];
  const rx=lerp(claw[0],anchor[0],tie),ry=lerp(claw[1],anchor[1],tie);
  const height=smooth(q/.78),keep=k?1:1-ease(16.04,20.87);
  if(!keep)return;
  const dx=lerp(204,200+156*wind+46*sin(u*1.41),height);
  const dy=lerp(-196,-214-113*wind+17*cos(u*3.1),height);
  const bx=rx+dx,by=ry+dy;
  const d='M'+rx+' '+ry+'Q'+(rx+.4*dx)+' '+(ry+dy*.18)+' '+(bx-25)+' '+by;
  save();c.globalAlpha*=keep;line(d,cream,8);line(d,ink,3.8);
  carp(bx,by,.74,-.39+.14*sin(2.4*u));dot(rx,ry,21,'#f34d2c',ink,4);dot(rx,ry,12,gold,cream,3);dot(rx,ry,5,ink);end()
}
act('A Fair Wind',31,()=>{
  const pull=ease(10.21,10.78)-ease(11.02,12.24),brace=arch(10.78,11.79);
  const walk=gate(.42,5.25,.84)+gate(21.3,25.89,.8)+gate(10.21,10.78,.13)+gate(11.02,12.24,.23);
  const x=key([0,X],[.5,X],[5.1,1190-262*nearCamera()],[21.5,1190-262*nearCamera()],[25.77,X])+128*pull;
  const reelIn=ease(20.13,24.61),rise=ease(2.68,7.27),size=ease(1.67,2.86);
  const tug=gate(7,22.64,.73);
  const slide=ease(16.59,18.48),brake=arch(18.45,19.41);
  const approach=gate(5.43,24.38,1.65),handoff=ease(24.26,25.62);
  const restX=lerp(C,islandX(1192+95*nearCamera()),approach);
  const p=girl({walk:walk*.88,lockLead:size,step:(x-X)*PI/142,lead:arm([0,'hang'],[1.62,'grip'],[3.4,'grip'],[6.88,'raise'],[9,'grip'],[10.31,'raise'],[15.04,'grip'],[18.79,'raise'],[21.18,'grip'],[25.73,'grip'],[27.11,'spell'],[29.46,'hang']),
    near:arm([0,'hip'],[2.46,'waist'],[6.32,'out'],[8.91,'waist'],[12.76,'out'],[17.61,'waist'],[21.47,'shy'],[24.11,'waist'],[28.18,'hip']),
    mood:pick([0,'neutral'],[1.51,'happy'],[5.03,'curious'],[7.24,'happy'],[9.81,'surprised'],[11.02,'laugh'],[12.8,'happy'],[17.73,'smug'],[19.48,'surprised'],[21.8,'happy'],[24,'wink'],[24.54,'happy'],[29.1,'neutral']),
    lookY:.28-1.14*tug+.99*gate(7.24,9.73,.62)+.85*gate(17.31,22.43,1.19)+.44*handoff,tilt:-.14*tug+.08*sin(1.6*t),lean:-.22*tug+.053*sin(t*1.29)+.38*arch(10.14,10.78)-.18*brace+.24*brake,energy:.37*tug,
    stance:tug*12+26*brace,bend:31*brace,wind:.37+.54*tug},x);
  // The koi first skims the beach. Kani catches the drooping line,
  // climbs towards the nose, and is only then lifted by the gust.
  const k=rise-reelIn,flight=ease(10.27,12.84)-ease(18.14,21.42);
  // He slides down the line ahead of the koi, then takes a turn flying it.
  const rx=lerp(p.lead[0],restX+36*B,handoff),ry=lerp(p.lead[1],H-86*B,handoff)-87*arch(24.26,25.62);
  const climb=ease(8.67,10.31),grab=ease(7.15,7.77)-ease(21.54,22.17);
  const dip=arch(7.74,9.85),sway=sin(1.37*t);
  const lowX=islandX(1325+158*nearCamera())+51*sway;
  const lowY=H-345+34*sin(2*t)+72*dip;
  const highX=islandX(1370+84*sin(1.09*t)+76*nearCamera()+115*(1-nearCamera())*gate(16.16,20.64,1.56));
  const highY=islandY(109+121*actorSize+32*sin(t*1.65)+22*sin(.57*t));
  const bx=lerp(rx+85,lerp(lowX,highX,flight),k)+(119+27*sin(5*t))*handoff;
  const by=lerp(ry-76,lerp(lowY,highY,flight),k)-(116+39*cos(4*t))*handoff;
  const angle=-.17+.125*sin(t*2.39)-.11*arch(10,12.8)-.25*handoff;
  const s=size*(.81+.28*k-.07*handoff);
  const ax=bx-40*cos(angle)*s,ay=by-40*sin(angle)*s;
  const r=B+.08*grab,along=.41+.55*climb-.49*slide+.085*brake+.17*ease(19.65,21.6);
  // Hold the catch just above the sand. Solve the sag from the claw position.
  const load=nearCamera()*gate(16.87,19.65,.84);
  const ropeX=(rx+ax)/2+33*k+76*load,sag=(ry+ay)/2+(82+165*dip)*(1-flight)+28*flight+94*brake+116*load;
  const hinge=(H-92*r-46-7*sin(6*t)-(1-along)**2*ry-along**2*ay)/(2*along*(1-along));
  const ropeY=lerp(sag,hinge,gate(7.32,9.27,.53));
  const rope=(a,b,c,q=along)=>lerp(lerp(a,b,q),lerp(b,c,q),q);
  if(s>.001){
    save();c.globalAlpha*=smooth(size/.43);
    const d='M'+rx+' '+ry+'Q'+ropeX+' '+ropeY+' '+ax+' '+ay;
    line(d,cream,11-5*actorSize);line(d,'#622840',6.5-3.2*actorSize);
    const endLine='M'+rope(rx,ropeX,ax,.66)+' '+rope(ry,ropeY,ay,.66)+'Q'+lerp(ropeX,ax,.66)+' '+lerp(ropeY,ay,.66)+' '+ax+' '+ay;
    line(endLine,ink,17-10*actorSize);line(endLine,cream,5.5-3*actorSize);
    carp(bx,by,s,angle);
    const spool=ease(23.86,24.32);
    if(spool){
      save(rx,ry,TAU*handoff,spool);
      glow(0,0,66,'#ffb22e',.47);
      dot(0,0,23,'#f34d2c',ink,4);dot(0,0,14,gold,cream,4);dot(0,0,6,ink);
      line('M-16 -14l11 6',cream,4);
      end()
    }
    end()
  }
  const hx=rope(rx,ropeX,ax),hy=rope(ry,ropeY,ay);
  const bob=sin(t*11)*11*arch(8.67,10.31);
  const cx=lerp(restX,hx+23*sin(t*3)*flight,grab);
  const cy=lerp(H,hy+92*r+bob,grab)-61*arch(7.15,7.77)-49*arch(21.54,22.17);
  if(grab>.001){
    save();c.globalAlpha*=grab;
    const loop='M'+(cx-33*r)+' '+(cy-79*r)+'L'+hx+' '+hy+'L'+(cx+33*r)+' '+(cy-79*r);
    line(loop,ink,17-9*actorSize);line(loop,gold,6-3*actorSize);
    dot(hx,hy,12,gold,ink,4);
    shade(cx,H,37,.1);end()
  }
  if(win(16.61,18.67))for(let i=1;i<=4;i++){
    const q=along+.05*i*arch(16.61,18.67);
    star(rope(rx,ropeX,ax,q),rope(ry,ropeY,ay,q),21*arch(16.61,18.67)*(1-.16*i),i%2?gold:cream,t)
  }
  const steer=ease(24.22,24.89);
  crab({balance:{x:36,y:-77,f:steer},lift:gate(7.01,22.52,.47)+steer,rim:grab+steer,direction:t<14.21||win(24.52,28.56)?1:-1,shadow:grab<.015,walk:gate(5.37,7.15)+gate(22.7,24.56),
    mood:pick([0,'normal'],[2.56,'surprised'],[6.24,'sly'],[9.32,'surprised'],[10.9,'happy'],[16.86,'surprised'],[20.81,'happy'],[25.26,'sly'],[27.63,'surprised'],[28.23,'happy'],[30.47,'normal']),
    dance:gate(22.24,24.61)+gate(28.24,30.41),wave:gate(4.4,5.45)},cx,cy,r);
  if(win(7.68,8.28))star(hx,hy,29*arch(7.68,8.28),'#fffbdd',.2);
  burst(bx,by,t-1.98,105);burst(bx,by,t-27.66,128,true);shock(p.head[0]+69,p.head[1]-51,9.65);
  heart(cx-91,cy-96,14.71,.91);heart(cx,H-125,22.56,.86)
},11.65);
