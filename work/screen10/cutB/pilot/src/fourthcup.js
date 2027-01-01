// The last five invitations. The stars that Sumi gathers become the lights
// in the trees. The parcel, the tea set and the biscuit all have a place.
let picnicCream;
{
const berry='#ff4254',honey='#fff298',plum='#4b2143',mint='#55eee3';
const arc=(a,b)=>{const d=phase(a,b);return 4*d*(1-d)};
const join=(p,q,v)=>[lerp(p[0],q[0],v),lerp(p[1],q[1],v)];
const offset=([x,y],dx,dy)=>[x+dx,y+dy];
const link=(x,y,X,Y)=>'M'+x+' '+y+'L'+X+' '+Y;
function enamel(x,y,X,Y,...stops){
  const g=c.createLinearGradient(x,y,X,Y);
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
  return g
}
function blossom(x,y,r,turn=0,col=cream){
  save(x,y,turn,r);
  for(let i=0;i<5;i++){e(0,-.52,.32,.52,col);c.rotate(.2*TAU)}
  dot(0,0,.33,gold);end()
}
function ribbon(x,y,s,a=0,col=berry){
  save(x,y,a,s);
  for(let k of [-1,1]){
    save(0,0,0,k,1);
    path('M-3 3Q9 21 29 51L35 35L51 39Q22 13 10 -7Z',col,plum,4);
    path('M6 -8Q63 -62 62 -22Q76 18 2 5Z',col,plum,4);
    line('M23 -19Q51 -40 52 -28M26 -9L41 -12','#ffce83',4);end()
  }
  e(0,1,16,14,gold,plum,4);dot(-4,-5,4,honey);end()
}
function dollop(x,y,r,a=0){
  if(r<.01)return;
  save(x,y,a,r/45);
  path('M-38 2Q-53 -7 -28 -21Q-12 -27 -14 -48Q16 -44 21 -27Q34 -24 32 -14Q56 5 31 8Q10 19 -38 2',
    enamel(0,-28,3,14,'#fffef3','#fff7cc','#ffa494'),plum,4);
  line('M-26 -10Q-9 -10 -4 -28M-4 -1Q13 -6 15 -14','#ffb68f',4);end()
}
function fruit(x,y,a=0,s=1){
  save(x,y,a,s);
  path('M0 5C-21 -10 -65 -76 -4 -68C61 -75 33 -13 0 5',
    enamel(-15,-50,21,-4,'#ff8366',berry,'#c91b4d'),plum,4);
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)e((i-1+j/2)*15,-42+12*j,2.4,4,honey);
  path('M-10 -64L-18 -89L1 -76L20 -89L14 -69L40 -61L15 -56L0 -44L-10 -59L-39 -56L-24 -66Z','#74dd60',plum,4);
  line('M-17 -54L-20 -50','#ffded1',6);end()
}
// Sponge rises in three distinct bounces, rolling out the icing on each
// landing. The platform under Kani is exactly the height of the layers.
function cake(x,y,rise,shake,squash){
  shade(x,y,210);e(x,y-8,207,36,'#aa3376',ink,5);
  e(x,y-16,210,35,'#ffd56a',ink,5);e(x,y-17,201,30,'#f9f4dc','#bc4246',4);
  let top=y-23;
  for(let i=0;i<3;i++){
    const up=clamp(rise-i),r=172-i*36,h=116*up*(1-squash);
    if(up<.001)break;
    const dx=shake*(i+1);
    save(x+dx,top,0,(1+squash*.18)*(.39+.61*smooth(up*3)),1);
    const sponge=enamel(-r,0,r,0,'#bd5743','#ffcf6a','#ffe799','#ec8a39','#b65346');
    const body='M-'+r+' '+(-h)+'L-'+r+' 0C-'+r+' 33 '+r+' 33 '+r+' 0V'+(-h)+'Z';
    path(body,sponge,plum,5);
    save();c.clip(new Path2D(body));
    const crust='M-'+r+' '+(-h*.52)+'c0 33 '+(2*r)+' 33 '+(2*r)+' 0';
    line(crust,plum,28);line(crust,'#d72c61',22);line(crust,'#fff8cd',11);
    for(let j=-2;j<=2;j++){
      const xx=j*r*.36;
      dot(xx,-h*.5+22-2*j*j,9,berry,'#751633',3)
    }
    end();
    save(0,-h,0,1,min(1,h/45));
    const glaze=new Path2D();
    glaze.moveTo(-r,0);
    for(let j=0;j<7;j++){
      const left=-r+j*r*2/7,w=2*r/7;
      const drip=26+12*sin(2.17*j+i)+13*sin(PI*(j+.5)/7);
      glaze.bezierCurveTo(left+4,drip+19,left+w-9,drip+21,left+w,0)
    }
    path(glaze,cream,plum,4);
    e(0,0,r+2,24,cream,plum,5);
    for(let j=-2;j<=2;j++){
      const xx=j*r*.4;
      dollop(xx,13-2*j*j,26+.03*r);
      if((j+i)%2===0&&up>.56)fruit(xx,1-2*j*j,.13*j,.48*smooth((up-.56)/.44))
    }
    end();end();top-=h
  }
  return [x+3*shake,top]
}
function crumbs(x,y,start,dir,creamPuff=false){
  if(!win(start,start+.98))return;
  const d=phase(start,start+.98);
  for(let i=0;i<15;i++){
    const z=4*d*(1-d),r=seed(i+19);
    const dx=dir?dir*(70+188*r):(r-.5)*842;
    e(x+d*dx,y-(62+(creamPuff?241:88)*seed(i+52))*z,17*(1-d),8*(1-d),
      creamPuff?i%2?cream:'#ffa293':honey,ink,1.9,8*d+i)
  }
}
picnicCream=(role,[x,y],s,q)=>{
  const crab=role==='crab',fox=role==='girl';
  const f=smooth((q-(crab?.57:fox?.43:.52))/.31),size=1-smooth((f-.62)/.38);
  if(size<.01)return;
  const dx=fox?-26:0,dy=fox?-59:crab?8:6;
  save(x,y,0,s/(fox?S:crab?1.58:1.27));
  const launch=4*f*(1-f);
  save(dx+(fox?-1:1)*105*f,dy-(crab?189:113)*launch+41*f,4.78*f,size);
  if(crab){
    for(let j=-2;j<=2;j++)dollop(j*26,7*abs(j)+3*sin(6*u+j),41,.1*j);
    fruit(10,-32,-.17,1.55)
  }else dollop(0,0,57,fox?-.37:.27);
  end();end()
};
// 96. Kani proudly brings one strawberry. A little fox magic yields far
// more layers than expected, and a perfect place to land.
extra(96,'The Great Cake Disaster',30,()=>{
  const x=islandX(956),y=islandY(808);
  const reach=gate(1.48,6.51,.85),stir=gate(1.1,5.48,.9),spell=gate(4.16,11.86,1.34);
  const riseAt=[[5.8,7.36],[8.1,9.43],[10.23,11.58]];
  const hop=riseAt.reduce((v,[a,b])=>v+arc(b-.1,b+.49),0);
  const sink=1-ease(16.87,18.16);
  const height=riseAt.reduce((v,[a,b])=>v+ease(a,b),0)*sink;
  const rock=gate(13.55,18.23,.8),crush=gate(16.6,18.36,.63);
  const jiggle=sin(10*t)*(2*hop+10*rock)+22*arch(16.57,17.92);
  const kneel=gate(.42,6.29,1.27)+.76*gate(18,23.88,1.05);
  const gx=x-max(378,165/actorSize)+64*reach-119*gate(10.49,20.83,1.13);
  const startle=gate(16.47,20.29,.56),inspect=gate(20.21,23.31,.88);
  const opt={rest:kneel,lookX:.9,lookY:.88-.73*ease(5.77,11.68)+.58*ease(17.06,18.48),
    mood:pick([0,'happy'],[3.74,'smug'],[8.24,'curious'],[10.57,'surprised'],[14.11,'annoyed'],[17.11,'surprised'],[18.34,'sleep'],[19.42,'curious'],[23.18,'laugh'],[27.26,'happy']),
    lean:.2*reach-.17*startle+.26*inspect+.07*sin(8*t)*gate(23.3,25.68),
    tilt:.25*inspect-.19*spell+.14*rock*sin(t*4),rustle:startle,energy:.19*spell+startle*.36,
    walk:.44*(gate(10.49,11.62)+gate(19.73,20.97)),
    lead:arm([0,'hang'],[1.82,'point'],[3.9,'spell'],[5.23,'spell'],[6.39,'lift'],[7.94,'spell'],[8.86,'lift'],[10.03,'spell'],[11.09,'throw'],[12.78,'point'],[15.51,'point'],[17.76,'wave'],[19.91,'cheek'],[21.75,'reach'],[23.08,'cheek'],[26.7,'hip'],[29.55,'hang']),
    near:arm([0,'hip'],[10.09,'hip'],[11.37,'surprise'],[12.74,'hip'],[16.4,'hip'],[17.55,'surprise'],[20.3,'shy'],[24.7,'cheek'],[27,'hip'])};
  const p=girl(opt,gx,y-12);
  if(spell){
    const target=[x+jiggle,y-54-116*height];
    for(let i=0;i<7;i++){
      const f=fract(t*1.21+i/7),[px,py]=join(p.lead,target,f);
      const h=sin(PI*f);star(px,py-h*(55+21*sin(u*6+i)),(22+6*sin(8*u+i))*h*spell,'#5dfdea',f)
    }
    magic(...offset(p.lead,38,-30),.81*spell,1)
  }
  const sx=x+max(358,166/actorSize)-min(192,75/actorSize)*stir+124*startle+149*ease(20.37,22.69);
  const sy=y-28-51*hop-63*arc(10.73,12.77)-122*arc(17.59,18.67),ss=1.27;
  const so={walk:.44*(gate(.98,1.97)+gate(4.57,5.49)+gate(16.49,17.1,.22)+gate(19.73,22.71,.49)),
    wave:gate(7.5,8.94)+gate(24.68,27.44),
    lookX:-.91,lookY:.55-1.42*gate(6.6,18.68,2.41),
    mood:pick([0,'happy'],[8.41,'surprised'],[11.94,'shy'],[14.75,'surprised'],[18.1,'sleep'],[19.66,'sad'],[23.28,'laugh'],[26.51,'happy']),
    tilt:-.15*inspect+.28*startle+.11*sin(6.8*t)*stir,squash:.36*hop+.46*arc(18.64,19.41)};
  const sr=sumi(sx,sy,{...so,measure:true},ss);
  so.reachL=join(sr.left,[x+81+61*cos(6.8*t),y-44+12*sin(6.8*t)],stir);
  shade(sx,y-28,109);sumi(sx,sy,so,ss);
  const top=cake(x,y,height,jiggle,.092*hop+.22*crush+.16*arc(14.55,15.46));
  if(t<6.45){
    const pour=gate(-1,6.42,.84);
    e(x,y-28,123*pour,18*pour,'#ffa744',ink,4);
    for(let i=0;i<3;i++)e(x+6*cos(6.8*t+i),y-30+i,103*pour-18*i,13*pour-2*i,null,cream,4)
  }
  for(const [,end] of riseAt)burst(x,y-38-116*height,t-end+.09,118);
  const step=sandStep(t,.34,4.97),dash=sandStep(t,10.45,12.58);
  const home=x+max(287,118/actorSize);
  const start=max(islandX(1510),x+729);
  const takeOff=lerp(lerp(start,x+max(587,244/actorSize),step),home,dash);
  const fly=sandStep(t,12.59,14.61,.14),free=ease(21.54,23.32);
  const kx=lerp(lerp(takeOff,top[0],fly),home-55,free),up=arc(12.59,14.61);
  const close=smooth((actorSize-.53)/.47);
  const ky=lerp(lerp(y+52,top[1]+2,fly),y+41,free)-(413-211*close)*up-263*arc(21.54,23.32)-33*arc(23.33,23.84);
  const ks=1.58,proud=1-ease(6.48,7.03),hurl=ease(6.61,8.69),panic=gate(15.18,18.18,.38);
  const kOpts={walk:gate(.31,5.02,.52)+gate(10.44,12.56,.31),shadow:false,direction:t<20.88||t>23.64?-1:1,
    mood:pick([0,'happy'],[7.41,'surprised'],[10.12,'sly'],[12.5,'happy'],[15.43,'surprised'],[19.19,'sad'],[21.46,'happy'],[24,'sly'],[26.3,'happy']),
    lift:proud+panic+up,grip:{amount:proud,x:35,y:-70},dance:gate(24.82,28.96,.6),wave:gate(9,10.52)};
  if(t<13.62||t>22)shade(kx,y+52,64,.18);
  crab(kOpts,kx,ky,ks);
  // A scoop of cream comes up with him. The berry ends up exactly where
  // he intended, although the cake is no longer underneath it.
  const creamOn=ease(17.49,18.42);
  if(creamOn){
    for(let j=-2;j<=2;j++)dollop(kx+j*26,ky-111+7*abs(j)+3*sin(6*u+j),41*creamOn,.1*j);
    if(t<22)dollop(kx,ky+42,175*gate(17.55,22,.58));
    for(const [i,target] of [offset(p.head,-26,-59),offset(sr.top,0,6)].entries()){
      const f=phase(17.49,18.65+.23*i),[dx,dy]=join([x,top[1]],target,f);
      dollop(dx,dy-246*4*f*(1-f),57*min(1,4*f),(.27-.64*(1-i))*(1+7*sin(PI*f)))
    }
  }
  const [fx,fy]=join([kx,ky-131],[top[0],top[1]-21],hurl);
  const berryY=fy-278*arc(6.61,8.69)-53*hop;
  const lift=arc(11.98,15.38),hat=ease(12.38,15.24);
  // Spin around the fruit's centre. At full size the arc has to clear
  // both Kani's eyes and the top edge of the frame.
  const orbit=lerp(berryY,top[1]-119,hat)-(395-199*close)*lift;
  const landing=lerp(orbit-238*arc(21.54,23.32),ky-121,free)-22*creamOn;
  save(lerp(fx,kx,hat),landing-62,-.17+TAU*hurl+lift*2.7+.17*rock);
  fruit(0,62,0,1.55);end();
  crumbs(x,y-38,17.62,0,true);crumbs(x,y-24,21.64,0,true);crumbs(kx,y+47,23.34,-1);
  shock(p.head[0]+103,p.head[1]-57,10.73,1,1.34);
  shock(sx+74,sy-216,14.31,1,1.34);doubt(x-61,y-243,19.4,true);
  heart(kx-100,ky-159,24.38,1.35);heart(sx+105,sy-194,26.43);
},16.28,1,[[1.54,'drop'],[4.18,'magic'],[6.53,'hop'],[7.21,'pop'],[9.31,'pop'],[11.48,'pop'],[12.58,'hop'],[14.61,'drop'],[17.51,'splash'],[21.59,'hop'],[23.29,'drop'],[24.43,'bell']]);
farewells.set(96,(age,q)=>{
  save();c.globalAlpha*=1-smooth(q);cake(islandX(956),islandY(808),0,0,0);end()
});

// Five small lamps. They still have the same colors in the finished garland.
const lights=['#82ffec','#ffba49','#fff582','#ff7997','#acffff'];
function starling(x,y,size,tilt,i,wink=false){
  if(size<.01)return;
  const col=lights[i%5];
  glow(x,y,176*size,col,.54);
  save(x,y,tilt,size);
  const five=new Path2D();
  for(let k=0;k<10;k++){
    const a=PI*(k/5-.5),r=k%2?34:68;
    five.lineTo(r*cos(a),r*sin(a))
  }
  five.closePath();
  path(five,enamel(-10,-49,7,56,'#fffbea',col,col),plum,8);line(five,cream,3.8);
  line('M-25 -14L-12 -17L-6 -30','#fffde8',6);
  e(-20,11,8,4,'#ff7789');e(20,11,8,4,'#ff7789');
  if(wink)line('M-19 0Q-12 -10 -6 0M6 0Q12 -10 19 0',plum,5);
  else for(let j of [-1,1])e(j*13,1,4,8,plum);
  line('M-6 10Q0 17 6 10',plum,4);
  star(28,-26,24*max(0,sin(u*2.7+1.4*i))**6,cream);
  end()
}
const yard=()=>islandX(940);
const garlandWidth=()=>max(566,297/actorSize);
function stringAt(v,w,y,drop,sw,center){
  return [center+(2*v-1)*w,y+4*v*(1-v)*drop+sin(u*2.17+5*v)*7*sw]
}
function festoon(center,y,w,drop,f=1,stars=true){
  if(f<=0)return;
  const sq=v=>stringAt(v,w,y,drop,1,center),rope=new Path2D();
  for(let j=0;j<=54;j++)rope.lineTo(...sq(j/54));
  save();c.globalAlpha*=f;
  line(rope,plum,9);line(rope,'#ffc450',3.2);
  for(let i=0;i<5;i++){
    const v=.1+i*.2,[x,Y]=sq(v);
    if(stars)starling(x,Y,.83,.15*sin(t*3+i),i,true);
    if(i===4)continue;
    for(let d of [-1,1]){
      const [a,b]=sq(v+.1+d*.032);
      save(a,b,.19*sin(u*3.13+i+d)+.18*(v-.5));
      path('M-26 0H26L9 72L-8 54L-29 63Z',d<0?berry:mint,plum,4);
      line('M-20 8H19',honey,5);end()
    }
  }
  end()
}
const stringY=()=>max(islandY(111*actorSize),islandY(792)-max(681,221/actorSize)-min(45/actorSize,149));
const sag=()=>max(86,42/actorSize);
function tideSpark(x,y,age,i,strength=1){
  if(age<0||age>1.82)return;
  const v=age/1.82;
  save(x,y);
  c.globalAlpha*=(1-v)*strength;
  for(let k=0;k<2;k++)e(0,0,(148-34*k)*sqrt(v),(26-k*7)*sqrt(v),null,k?lights[i]:cream,5);
  for(let k=0;k<9;k++){
    const p=min(1,v*(1.63+.62*seed(k+1)));
    const px=(seed(18+k)-.5)*243*p,py=-4*p*(1-p)*(41+103*seed(k+22));
    star(px,py,22*(1-p),lights[i],p*2.4)
  }
  end()
}
// 97. Five wet stars open their eyes. Sumi catches four with her arms.
// The smallest one adopts Kani and will only leave him when he waves.
extra(97,'Borrowing the Stars',32,()=>{
  const x=yard(),base=islandY(819);
  const w=garlandWidth(),high=stringY(),dip=sag();
  const drift=sandStep(t,1.05,5.56),gather=gate(5.41,13.89,1.62);
  const stepLeft=max(0,min(85/actorSize,251/actorSize-460))*gate(9.27,24.77,3.39);
  const sx=x+max(460,251/actorSize)+136*(1-drift)-85*ease(16,19.63)-stepLeft;
  const sy=base+55*gather-8-74*arc(8.44,9.46)-61*arc(11.62,12.77);
  const ss=1.28;
  const gx=x-max(486,222/actorSize)-min(304,108/actorSize)*(1-sandStep(t,8.71,12.71));
  const gy=base-25;
  const chase=gate(10.21,17.42,1.4),run=sandStep(t,10.38,12.14)-sandStep(t,13.29,15.92);
  const kx=x-36-max(227,84/actorSize)*run+111*arch(14.86,17.69);
  const ky=base+3-146*arc(11.84,12.92)-135*arc(15,16.19)-58*arc(20.24,21.14);
  const so={walk:gate(1.05,5.56,.54)+gate(16,19.63,.65)+(stepLeft>0?.47*(gate(9.27,12.66)+gate(21.38,24.77)):0),
    mood:pick([0,'curious'],[5.46,'happy'],[9.38,'surprised'],[12.46,'laugh'],[16.33,'happy'],[22.84,'surprised'],[25.31,'laugh'],[28.49,'happy']),
    tilt:.25*gather*sin(3*t)+.12*sin(2*t)*chase,
    squash:.27*(arc(9.41,10.11)+arc(12.69,13.4))-.22*gate(21.3,25.32),
    lookX:-.3-.64*chase+.8*sin(1.81*t)*gather,
    lookY:.91-1.6*ease(6,10.58)+.59*chase,wave:gate(26.76,30.82,.9),moonRim:.63};
  const opt={walk:gate(8.71,12.71,.66),step:gx*PI/138,lockFeet:.73,
    rest:.88*gate(1.1,8.94,1.38),tilt:.17*chase-.22*gate(19.68,27.13,.77),
    lean:.2*gate(3.43,8.01,1.68)-.09*gate(20.63,25.7,.74),
    lookX:.87-.54*ease(23.41,26.36),lookY:.88-.86*ease(9.16,10.84)+.56*chase-.86*ease(20.2,24.14),
    listen:gate(2.11,4.52,.68),energy:.26*gate(19.76,26.12),
    mood:pick([0,'curious'],[6.1,'surprised'],[9.31,'happy'],[12.13,'laugh'],[15.51,'happy'],[18.73,'smug'],[21.31,'happy'],[27.11,'wink'],[28.4,'happy']),
    lead:arm([0,'hang'],[2.12,'point'],[4.13,'point'],[6.59,'cheek'],[8.51,'hang'],[12.5,'hang'],[13.56,'wave'],[16.21,'hip'],[19.64,'spell'],[21.11,'lift'],[22.68,'throw'],[25.32,'up'],[28.44,'tea'],[30.37,'hang']),
    near:arm([0,'hip'],[5.79,'shy'],[8.56,'hip'],[11.53,'hip'],[13.23,'cheek'],[15.13,'hip'],[21.4,'out'],[24.35,'surprise'],[27.17,'hip'])};
  const p=girl(opt,gx,gy);
  const cast=gate(18.64,25.89,1.25);
  magic(...offset(p.lead,38,-42),.78*cast);
  const ba=[],borrowed=[];
  const fromShore=max(153,89/actorSize),wave=gate(17.91,21.1,.64);
  const water=base+fromShore,interval=[6.62,8.96,9.52,10.92,12.25];
  const apex=[[ -241,-239],[-132,-342],[0,0],[133,-343],[244,-233]];
  for(let i=0;i<5;i++){
    const side=i<2?-1:1,when=interval[i];
    const px=x+max(461,251/actorSize)+(i===2?-548:(i-2)*179);
    const py=water+13*sin(3.32*u+i);
    const v=phase(when,when+1.61),lift=4*v*(1-v);
    const rise=gate(when-1,when+1.69,.75);
    if(t<when+.43){
      const on=gate(.37+.64*i,when+.43,.54);
      glow(px,py,102,lights[i],.69*on);
      e(px,py,93*on,12*on,'#1db1ef42',lights[i],4);
    }
    tideSpark(px,py,t-when,i);
    let at;
    if(i===2){
      const follow=gate(11.71,16.31,.84),lift=arc(17.68,19.18);
      const above=[kx+180*follow-174*lift,ky-214+91*follow+17*sin(5*t)-92*lift];
      at=join([px,py],above,v);at[1]-=291*arc(when,when+1.61)
    }else{
      const [dx,dy]=apex[i];
      at=join([px,py],[sx+dx+12*sin(2.4*u+i),sy+dy+13*cos(3*u+i)],smooth(v));
      at[1]-=53*lift;
      const arm=i===0?0:i===1?1:i===3?4:5;
      const tip=join([px,py],at,smooth(v*2.9));
      tip[0]+=side*14*sin(v*TAU);
      const release=ease(21.23+.46*i,22.72+.46*i);
      ba[arm]=[tip[0],tip[1]+31*v,(rise+(1-rise)*v)*(1-release)];
      if(i===1||i===3){
        const sparkle=ease(when-.54,when+.34);
        const guard=sumi(sx,sy,{...so,measure:true},ss);
        const other=join(side<0?guard.left:guard.right,[px+side*35,py-44],.74*rise*(1-sparkle));
        if(t<when+.34)so[side<0?'reachL':'reachR']=other
      }
    }
    const turn=phase(21.67+i*.42,25.13+i*.5),q=smooth(turn);
    const goal=stringAt(.1+i*.2,w,high,dip,1,x);
    const dx=lerp(at[0],goal[0],q),dy=lerp(at[1],goal[1],q)-(103+17*i)*4*turn*(1-turn);
    // Each star opens its eyes when the arm comes down.
    const rest=ease(.37+.64*i,1+.64*i)*(.69+.1*rise+.036*sin(4*u+i));
    const size=lerp(rest,lerp(i===2?1.04:.91,.83,q),ease(when,when+.64));
    borrowed.push([dx,dy,size,.14*sin(u*2.2+i)+TAU*q+(i===2?chase*.36*sin(3*t):.1*lift),i,(t<when-.25||t>25.52||i===2&&t>16.23)])
  }
  const reflected=gate(9.58,23.58,1.6);
  shade(sx,base+55*gather,94);sumi(sx,sy,{...so,backArms:ba,starEyes:reflected,moonRim:.63+.32*reflected},ss);
  glow(kx,ky-68,179,honey,.15+.19*gate(9.84,22.26,.79));
  shade(kx,base,77);crab({shadow:false,rim:.42,direction:t>10.23&&t<12.83?-1:1,
    walk:gate(10.31,12.17)+gate(13.23,16.4),wave:gate(2.84,4.62)+wave,
    mood:pick([0,'normal'],[9.75,'surprised'],[13.43,'sly'],[15.55,'surprised'],[16.71,'happy']),
    lift:gate(11.8,12.87)+gate(14.84,16.17)+gate(20.08,21.36),dance:gate(27.5,31.28,.6)},kx,ky,1.58);
  // Light follows the moving tips instead of washing out the whole face.
  save();c.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){
    const [a,b,size]=borrowed[i],held=gate(interval[i]+.37,22.64+.46*i,.8);
    if(i===2){
      const answer=gate(15.57,21.74,1.48);
      glow(kx+22,ky-93,124,'#ffce50',.37*answer);
      star(kx+62,ky-127,27*answer,honey,u)
    }else{
      glow(a,b+38,169*size,lights[i],.42*held);
      glow(lerp(a,sx,.36),lerp(b,sy,.36),82,lights[i],.32*held)
    }
  }
  end();
  festoon(x,high,w,dip,ease(24.67,27.71),false);
  for(let i=0;i<5;i++){
    const [a,b]=borrowed[i],sun=arc(25.15+.5*i,25.93+.5*i);
    starling(...borrowed[i]);star(a+49,b-23,46*sun,cream,.2)
  }
  shock(sx+115,sy-216,6.76,1,1.35);shock(kx-78,ky-113,10.12,-1,1.39);
  doubt(kx-100,ky-147,12.22,true);heart(kx-106,ky-132,17.2,1.37);
  if(t>26.4){
    for(let j=0;j<5;j++){
      const [a,b]=borrowed[j];
      const v=gate(26.48+.38*j,31.22,.91);
      e(a,water+6*sin(3*u+j),57*v,9,lights[j]+'66');
      star(a,water+6*sin(3*u+j),21*v,lights[j])
    }
  }
},26.97,3,[[1.91,'bell'],[6.56,'splash'],[8.93,'bell'],[9.48,'pop'],[11.85,'hop'],[12.26,'splash'],[14.97,'hop'],[17.11,'bell'],[20.19,'magic'],[25.63,'bell']]);
farewells.set(97,(age,q)=>festoon(yard(),stringY(),garlandWidth(),sag(),1-smooth(q)));

// Both the party and the tea ceremony occupy the patch we chose in 94.
// The carpet rolls open from its left edge. Everything on it has a shadow.
const rugHalf=()=>max(452,176/actorSize);
function carpet(x,y,r,open=1){
  if(open<=.001)return;
  save(x,y);
  const W=2*r*open;
  const clip=new Path2D();clip.rect(-r-75,-106,W+75+(open===1?80:0),308);c.clip(clip);
  const silk=(q,dy=0)=>'M'+(-r+q+28)+' '+(-77+q*.5+dy)+'h'+(2*(r-q-28))+'l'+(81-q*.5)+' '+(212-q)+'Q'+r+' '+(162-q*.5)+' 0 '+(166-q*.5)+'T'+(-r+q-53)+' '+(135-q*.5)+'Z';
  path(silk(0,8),'#561b4680');
  path(silk(0),enamel(-r,-38,r,18,'#ae244e','#ff4556','#fb6058','#b72354'),plum,6);
  line(silk(15),honey,6);line(silk(28),'#ffb870',3);
  for(let i=0;i<17;i++){
    const a=lerp(-r+29,r-29,i/16),Y=161-21*(a/r)**2;
    line('M'+a+' '+Y+'l-6 15',i%2?honey:berry,6);
    blossom(a,Y-28,10,i*.17)
  }
  for(let dx of [-1,1])for(let dy of [-1,1]){
    save(dx*(r-57),dy*78+38,0,dx,dy);
    line('M-62 -1Q10 -15 12 -52M-27 -18Q-32 -36 -48 -37','#ff9e7f',6);
    blossom(-6,-13,22,.17);end()
  }
  end();
  if(open<1){
    const roll=1-open,rx=x-r+W;
    save(rx,y);
    path('M-58 -92L30 -92L76 122L-49 140Z',enamel(-39,0,53,0,'#812850','#ffbb77','#ff6663','#c6233c'),plum,5);
    e(13,132,62,47,berry,plum,5);
    for(let i=0;i<3;i++)e(13,132,47-i*15,36-i*11,null,i%2?plum:honey,4);
    save(14,132,roll*14);line('M0 0L42 -19',honey,5);end();end()
  }
}
function lamp(x,y,f,light){
  if(f<.01)return;
  const g=light*.93+.07;
  glow(x,y,217*f,'#ffb83f',g*.72);
  save(x,y,.12*sin(2.4*u+x),f);
  line('M0 -83L0 -111M-11 65L-14 123M0 65V125M10 65L13 116',gold,6);
  path('M-37 -86H37V85H-37Z',plum);
  path('M-29 -73 C-92 -56 -86 52 -28 71H28C86 52 92 -56 29 -73Z',
    enamel(-71,1,69,1,'#b52e4b',light>.1?'#ff7850':'#e2444c',light>.1?'#fff5b4':'#ffb56f','#ff6452','#c32948'),plum,6);
  for(let i=-2;i<=2;i++){
    const h=i*24,a=70-12*abs(i);
    line('M-'+a+' '+h+' q'+a+' '+(h*.25)+' '+2*a+' 0','#aa4842a6',3)
  }
  blossom(0,0,36,.57,berry);blossom(0,0,23,.57,honey);
  line('M-32 -67H32 M-31 63H30',gold,7);end()
}
function bamboo(x,y,high,w,light,full,stars=true){
  for(const d of [-1,1]){
    const a=x+d*w,b=high-42;
    shade(a,y,53,.13);
    const stick=link(a,y,a,b);
    line(stick,ink,23);line(stick,'#e17b40',14);line(link(a-4,y,a-4,b),'#ffd777',4);
    for(let j=0;j<5;j++){
      const Y=lerp(y,b,(j+.18)/5);
      line(link(a-13,Y,a+13,Y),plum,12);line(link(a-12,Y,a+12,Y),gold,6)
    }
    const lift=smooth((full-(d<0?0:.26))/.74);
    const Y=lerp(y-103,high+153,lift);
    if(lift>0){
      const X=a+67*d;
      line(link(a,high+24,X,high+24),plum,11);
      line(link(X,high+24,X,Y-64),gold,5);
      lamp(X,Y,lift,light);ribbon(a,high,.81*lift,.16*d)
    }
    dot(a,b,24,gold,plum,6);dot(a-6,b-7,8,honey)
  }
  if(stars)festoon(x,high,w,sag())
}
function curtain(x,y,w,bump,sagAmount,angle){
  const h=248*bump;
  if(h<2)return;
  save(x,y,angle);
  const wave=z=>sagAmount*sin(z*PI)+8*sin(z*PI*4+u*3.1)*bump;
  const sheet=new Path2D();
  sheet.moveTo(-w,0);
  for(let k=0;k<=24;k++)sheet.lineTo(w*(k/12-1),-h+wave(k/24));
  sheet.lineTo(w,12);
  for(let k=0;k<=24;k++)sheet.lineTo(w*(1-k/12),12+8*sin(k*PI/4+u*3)*bump);
  sheet.closePath();
  path(sheet,enamel(-w,-30,w,0,'#125976','#0ab8bc','#61edd4','#10aeb7','#13637c'),plum,6);
  save();c.clip(sheet);
  for(let i=-6;i<=6;i++){
    save(i*w/6,0,.026*sin(i+u*4));
    path('M-22 -400Q11 -84 32 42L7 50Q-14 -122 -22 -400','#05487736');
    line('M-24 -320Q-8 -116 16 -13','#b9fff44d',5);end()
  }
  const hem=new Path2D();
  for(let j=0;j<=32;j++)hem.lineTo(w*(j/16-1),-h+22+wave(j/32));
  line(hem,plum,19);line(hem,honey,10);
  for(let i=-2;i<=2;i++){
    const a=i*w*.35,d=clamp(bump*1.6-.61);
    save(a,-h*.43,.08*sin(u*3.8+i),d);
    if(i===0){
      path('M-60 2L-64 -67L-23 -43Q3 -50 24 -43L62 -67L59 0Q52 53 0 57Q-57 46 -60 2',cream,plum,6);
      for(let j of [-1,1]){
        save(0,0,0,j,1);path('M25 -21L53 -49L48 -9L38 -18Z',berry);line('M12 2Q25 -11 37 2',plum,6);end()
      }
      dot(0,16,8,plum);line('M-10 27L0 21L11 27',plum,5)
    }else{
      blossom(0,0,abs(i)===1?39:28,i*.33,abs(i)===1?honey:cream)
    }
    end()
  }
  end();end()
}
// 98. When they catch us looking, a piece of silk becomes a screen.
// Kani is on the wrong side of it. One hop too many and the drape subsides.
extra(98,'Almost Ready',31,()=>{
  const x=yard(),y=islandY(804-139*actorSize),w=garlandWidth(),r=rugHalf(),high=stringY();
  const roll=ease(1.47,4.76),lightsUp=ease(4.28,8.75);
  const cover=gate(11.13,18.42,1.12)+.77*gate(21.54,25.79,.96);
  const hide=gate(10.43,18.59,1.16)+gate(21.07,26.83,1.37);
  const lift=arc(14.21,15.39)+arc(15.82,17.42),bang=arc(18.14,18.89);
  const heavy=arc(17.37,18.14),swing=hide*.024*sin(4.61*t);
  const attempt=gate(12.18,13.93,.43)+gate(22.7,25.07,.63);
  const sheet=r*.76;
  const sx=lerp(x+r+82,x+sheet+79,hide)-79*arc(4.19,5.23);
  const sy=y-27-72*arc(12.18,13.93)-46*arc(22.71,23.95)-63*arc(6.7,8.19)-64*bang;
  const gx=x-r-97+152*hide+76*gate(.1,2.95,.94),gy=y-19;
  const kGo=sandStep(t,7.83,11.02),step=sandStep(t,18.89,21.56);
  const kx=lerp(x+max(295,115/actorSize),x-184,kGo)+50*step+76*lift-48*heavy+19*gate(18.71,21.32,.37)*sin(step*TAU*1.5);
  const ky=y+44-136*arc(3.21,4.52)-38*arc(7.81,8.42)-69*arc(10.53,11.22)-305*lift-173*heavy-55*bang-138*attempt*step-39*sin(step*PI*3)**2;
  const ks=1.61,ss=1.32;
  bamboo(x,y-42,high,w,ease(7.11,8.64),lightsUp);
  carpet(x,y,r,.055+.945*roll);
  const focus=gate(8.47,10.87,.63)+gate(18,21.43,.68)+ease(26.55,28.22);
  const p=girl({rest:.96*gate(.1,3.98,1.4)+.74*hide,lookX:.8*(1-focus),lookY:.73-.99*gate(3.66,8.71,.94)-.63*focus,
    mood:pick([0,'happy'],[4.44,'smug'],[8.62,'curious'],[9.29,'hush'],[13.14,'happy'],[15.88,'surprised'],[18.4,'sleep'],[19.42,'laugh'],[21.62,'hush'],[26.57,'wink'],[27.92,'happy']),
    front:focus,tilt:.23*hide-.17*focus+.16*bang,
    lean:.22*arc(.63,2.53)+.22*hide-.21*heavy,listen:focus,
    lead:arm([0,'hang'],[1.1,'waist'],[2.26,'reach'],[3.74,'point'],[4.87,'spell'],[7.45,'lift'],[8.42,'wave'],[9.34,'cheek'],[10.56,'cheek'],[11.51,'reach'],[17.06,'reach'],[17.72,'throw'],[18.67,'cheek'],[20.55,'shy'],[22,'reach'],[25.18,'reach'],[26.52,'cheek'],[29.12,'wave'],[30.67,'hang']),
    near:arm([0,'hip'],[8.52,'hip'],[9.79,'shy'],[17.31,'hip'],[18.61,'surprise'],[19.9,'cheek'],[22.74,'hip']),walk:.26*(gate(10.43,11.67)+gate(25.44,26.83))},gx,gy);
  const q=gate(4.55,8.62,.75);
  magic(...offset(p.lead,38,-42),q*.73);
  for(let d of [-1,1])burst(x+d*(w+67),high+153,t-(d<0?7.46:8.52),104);
  const so={mood:pick([0,'happy'],[4.37,'surprised'],[5.26,'happy'],[8.97,'shy'],[11.67,'happy'],[16.58,'surprised'],[18.42,'laugh'],[21.61,'shy'],[27,'happy']),
    lookX:-.91+.91*focus,lookY:-.41*lift-.73*gate(4.82,8.67,.88),tilt:-.14*hide+.27*bang,
    squash:.42*arc(4.66,5.29)+.32*heavy,wave:gate(26.81,29.61),
    walk:.34*(gate(10.43,11.67)+gate(25.44,26.83))};
  const sr=sumi(sx,sy,{...so,measure:true},ss);
  const left=[x-sheet,y+54-248*cover-swing*sheet],right=[x+sheet,y+54-248*cover+swing*sheet];
  so.reachL=join(sr.left,right,hide);
  const handle=join(sr.right,[x+w+67,lerp(y-145,high+139,smooth((lightsUp-.26)/.74))],gate(5.83,7.26,.68));
  const borrowed=env.world?.guestLevel>=3,palm=[islandX(1512),islandY(745)];
  const hand=[sx+109,sy-78],fetch=ease(4.42,5.18),toss=ease(5.18,6.45);
  so.reachR=borrowed?join(handle,[hand[0]-49*toss,hand[1]-123*toss],gate(4.31,5.83,.41)):handle;
  shade(sx,y-27,104);sumi(sx,sy,so,ss);
  if(hide>0){
    const cord='M'+p.lead[0]+' '+p.lead[1]+'Q'+(gx+143)+' '+(p.lead[1]+68)+' '+left[0]+' '+left[1];
    save();c.globalAlpha*=hide;line(cord,plum,12);line(cord,gold,6);end()
  }
  if(borrowed&&t>=4.42){
    const [px,py]=join(join(palm,hand,fetch),[x+39,y+37],toss);
    const flight=sin(PI*toss)+.58*sin(PI*fetch);
    shade(px,lerp(palm[1],y+37,fetch),111,.15-.1*flight);
    picnicPillow(px,py-196*flight,lerp(.27/actorSize,.89,fetch),TAU*toss-.061*(1-fetch),arc(6.43,6.94))
  }else if(!borrowed&&roll>.7){
    const pillow=gate(4.42,31.89,.81);
    const px=lerp(x+r+17,x+39,ease(4.44,6.45)),py=y+37-254*arc(4.44,6.45);
    shade(px,y+37,111,.15*pillow);picnicPillow(px,py,.89*pillow,TAU*ease(4.42,6.43),arc(6.43,6.94))
  }
  const flip=gate(15.48,18.56,.64),peek=gate(22.43,25.15,.56);
  // His feet and bow must stay behind the moving cloth on the way down.
  const back=cover>.01||peek>.01;
  const walker=gate(7.82,11.1,.38)+gate(18.94,21.57,.54);
  const rider=()=>crab({walk:walker,shadow:false,glance:focus*2.39,
    mood:pick([0,'happy'],[9.1,'surprised'],[11.51,'sly'],[15.93,'surprised'],[18.04,'sad'],[21.3,'sly'],[25.45,'happy']),
    lift:lift+heavy+arc(3.21,4.52),wave:gate(5.61,7.92)+gate(27.4,29.23),direction:t<12||focus||t>23?-1:1},kx,ky,ks);
  shade(kx,y+47,76);
  const dressed=()=>{
    if(env.world?.festival==='lanterns')glow(kx,ky-39,189,'#ffb457',.76*gate(18.14,21.88,.46));
    rider();
    if(t>17.31){
      const tail=gate(17.32,27.56,.66);
      const halo=gate(18.36,20.72,.59),tieY=ky-113-31*tail;
      glow(kx,tieY,151,'#ffc251',.71*halo);
      ribbon(kx,tieY,1.09*tail,.31*sin(3.7*t)+2*bang,'#fffac9');
      star(kx+32,tieY-18,24*halo,'#ffffe4',t)
    }
  };
  if(back)dressed();
  curtain(x,y+54,sheet,cover,22+46*flip-32*lift,swing);
  if(!back)dressed();
  crumbs(x,y+41,18.16,-1);crumbs(x,y+41,18.18,1);
  shock(p.head[0]+87,p.head[1]-58,8.78,1,1.41);
  shock(kx+81,ky-119,11.12,1,1.12);
  shock(sx+66,sy-226,16.23,1,1.46);heart(kx+85,ky-123,26.43);
},16.54,2,[[1.46,'hop'],[4.67,'drop'],[6.39,'pop'],[7.37,'bell'],[8.52,'bell'],[11.23,'hop'],[14.23,'hop'],[15.82,'hop'],[18.14,'drop'],[21.63,'magic'],[25.6,'pop']]);
farewells.set(98,(age,q)=>{
  save();c.globalAlpha*=1-smooth(q);
  const x=yard(),y=islandY(804-139*actorSize);
  bamboo(x,y-42,stringY(),garlandWidth(),1,1);carpet(x,y,rugHalf());end();
  if(env.world?.guestLevel>=3){
    const f=smooth(q);
    picnicPillow(lerp(x+39,islandX(1512),f),lerp(y+37,islandY(745),f)-218*sin(PI*f),lerp(.89,.27/actorSize,f),-(TAU+.061)*f)
  }else{save();c.globalAlpha*=1-smooth(q);picnicPillow(x+39,y+37,.89);end()}
});

// The new cup wears a tiny blue star. Matching cups for the three friends
// have a cherry blossom, a shell and a sun. Its rim is also the pour target.
const china=['#ed4460','#9c56c8','#f57b33','#00a6af'];
function bowl(x,y,s,i,fill=1,tilt=0,steam=1){
  if(s<.01)return;
  save(x,y,tilt,s);
  const enamelColor=china[i];
  e(0,0,72,17,'#e5a056',plum,5);e(0,-5,70,15,cream,plum,5);
  e(0,-4,45,9,'#a8737c');
  path('M-28 -18H28V-3Q0 6 -28 -3Z',enamelColor,plum,4);
  const shell='M-56 -72C-55 -30 -42 -10 0 -10C42 -10 55 -30 56 -72Z';
  path(shell,enamel(-54,0,59,3,'#c598a6','#fff5dc','#fffdec','#e3bed1'),plum,5);
  line('M-48 -48Q0 -29 48 -48',enamelColor,21);
  e(0,-72,56,14,cream,plum,5);
  e(0,-72,47,9,'#e6bca9','#e49c5d',3);
  if(fill>.001){
    e(0,-68-3*fill,44*sqrt(fill),7*fill,'#d66820');
    e(-13,-69-4*fill,18*fill,2*fill,honey)
  }
  if(i===3)star(0,-37,24,honey,.21);
  else if(i===0)blossom(0,-37,15,.29);
  else if(i===1){
    path('M-10 -25Q-26 -45 -6 -49Q12 -57 17 -38L11 -25Z',cream);
    line('M-6 -45L-3 -32 M7 -45L5 -32','#ba76c7',3.3)
  }else{
    dot(0,-37,15,honey);dot(0,-37,9,'#ffb747')
  }
  line('M-42 -66Q-29 -61 -20 -61','#fffde8',5);
  if(steam*fill>.001){
    save();c.globalAlpha*=steam*fill;
    for(let j=0;j<3;j++){
      const drift=16*sin(u*2+j),v=fract(.37*u+j/3);
      save((j-1)*21,-78-v*72);c.globalAlpha*=.92*sin(v*PI);
      const strand='M0 0C'+drift+' -17 '+(-drift)+' -37 0 -54';
      line(strand,'#ffc96966',13);line(strand,cream,6);end()
    }
    end()
  }
  end()
}
function giftBox(x,y,a,s,unpack=0,inside=false){
  save(x,y,a,s);
  if(!inside){
    e(0,-156,112,23,'#802043',plum,6);
    path('M-114 -155Q0 -123 114 -155V-3Q0 24 -114 -3Z',enamel(-115,-20,120,-32,'#69296c','#a74586','#f87795','#b13978','#762669'),plum,6);
    line('M-105 -136Q0 -114 105 -136V-13Q0 9 -105 -13Z',honey,4);
    for(let d of [-1,1])for(let i=0;i<3;i++)blossom(d*(64+13*sin(4*i)),i*36-103,14,.62*i,i%2?mint:cream);
    path('M-19 -142H19V12H-19Z','#ffba41',plum,5);
    line('M-9 -123V6',cream,5)
  }else{
    save(-197*unpack,-161+139*unpack-194*sin(PI*unpack),-.07*unpack-TAU*unpack);
    path('M-126 -35Q0 -56 126 -35V8Q0 40 -126 8Z',
      enamel(-126,0,126,0,'#984664','#ffe390','#fff8b6','#f79b6a'),plum,6);
    e(0,-34,125,17,honey,plum,5);ribbon(0,-37,1.27,.14*sin(u*3.2),mint);end()
  }
  end()
}
function giftLayout(){
  const x=yard(),y=islandY(810);
  return {x,y,gx:x-max(470,199/actorSize),gy:y-22,
    sx:x+max(425,190/actorSize),sy:y-26,kx:x+max(146,70/actorSize),ky:y+24,
    bx:x-97,by:y+16}
}
// 99. Relay from claws to eight arms, from eight arms to the aviator.
// The parcel has one flight path. Every support follows a point on it.
extra(99,'Wait for Me!',33,()=>{
  const {x,y,gx,gy,sx,sy,kx,ky,bx,by}=giftLayout();
  const far=x+max(768,541/actorSize),stop=x+max(518,346/actorSize);
  const tx=x+max(239,149/actorSize),ty=y-36;
  const urgent=gate(.52,6.43,.68),lean=gate(4.52,6.56,.41);
  const run=sandStep(t,.52,6.48),race=sandStep(t,16.2,22.64),settle=sandStep(t,16.13,19.7);
  const approach=sandStep(t,2.13,5.63);
  const X=lerp(lerp(far,stop,run),kx,race)-78*arc(6.76,8.35)+45*arc(8.35,9.23);
  const Y=lerp(y+13,ky,race)-42*arc(3.43,4.18)-124*arc(5.96,7.16)-32*arc(7.16,7.62)+64*arc(16.32,21.74)-96*arc(22.39,23.36);
  const sxActual=lerp(lerp(sx-56,tx,approach),sx,settle),syActual=lerp(ty,sy,settle)-61*arc(16.69,19.11);
  const catchIt=ease(6.25,8.38),dip=arc(8.21,9.67);
  const wobble=.167*urgent*sin(6.2*t)+.18*lean*sin(13*t);
  const pass=sandStep(t,14.61,20.54,.21),flight=arc(14.61,20.54);
  const lower=ease(21.54,23.84),lift=arc(11.13,12.76)+arc(13.45,14.87);
  const packed=1-ease(26.65,28.71);
  const ks=1.65,ss=1.32;
  const hold=1-ease(6.19,6.63);
  const handed=gate(7.52,15.44,.86);
  const carryX=lerp(X,tx,catchIt),carryY=lerp(Y-130,ty-258,catchIt)-173*arc(6.23,8.4);
  const glide=sin(u*3.47);
  const parcelX=lerp(carryX,bx,pass)+31*lift+24*flight*glide;
  const parcelY=lerp(carryY+46*dip-68*lift,by,lower)-(113-72*nearCamera())*flight-7*glide*gate(14.5,21.8)-14*arc(23.84,24.33);
  const angle=wobble+1.93*sin(PI*catchIt)+.09*lift+.17*sin(5*t)*flight+.07*gate(15.71,22.41)*glide;
  const spot=(dx,dy)=>[parcelX+dx*cos(angle)-dy*sin(angle),parcelY+dx*sin(angle)+dy*cos(angle)];
  const gaze=gate(6.15,23.54,1.41),spell=gate(19.01,24.32,1.21),seat=ease(23.72,26.42);
  const p=girl({rest:.68*gate(-1,4.31,1.33)+.88*seat,
    lookX:.87-.31*pass,lookY:.68-.66*gaze+.14*seat,
    mood:pick([0,'happy'],[4.11,'curious'],[6.1,'surprised'],[9.04,'happy'],[11.46,'curious'],[14.27,'happy'],[19.35,'smug'],[23.88,'happy'],[27.11,'surprised'],[29.11,'happy'],[30.99,'wink'],[32.13,'happy']),
    lean:.2*gate(4.61,8.92,1.21)+.16*seat,tilt:-.14*gaze+.14*seat,
    lead:arm([0,'hang'],[2.26,'wave'],[4.71,'wave'],[6.81,'point'],[9.22,'cheek'],[11.56,'wave'],[13.56,'point'],[15.79,'lift'],[17.71,'wave'],[19.33,'spell'],[21.56,'lift'],[23.64,'point'],[26.69,'point'],[28.24,'cheek'],[30.11,'wave'],[32.86,'hang']),
    near:arm([0,'hip'],[6.79,'surprise'],[9.54,'hip'],[18.12,'hip'],[21.51,'out'],[25.31,'hip'],[28.11,'shy'],[32.55,'hip'])},gx,gy);
  magic(...offset(p.lead,38,-42),spell*.91);
  if(spell>.01){
    for(let i=0;i<8;i++){
      const k=fract(.8*t+i/8),[a,b]=join(p.lead,spot(-92,-48),k);
      star(a,b-(31+42*sin(4*u+i*.2))*sin(PI*k),22*spell*sin(PI*k),mint,k)
    }
  }
  const alert=gate(5.45,9.43,.53);
  const so={walk:gate(2.12,5.68,.74)+gate(16.08,19.74,.61),
    lookX:.78-.78*catchIt-.91*pass,lookY:-.36-.61*gaze+.86*lower,
    mood:pick([0,'happy'],[5.43,'surprised'],[8.38,'sleep'],[9.35,'shy'],[12.86,'surprised'],[15.08,'laugh'],[18.15,'happy'],[26.76,'curious'],[28.71,'happy']),
    squash:.48*dip-.35*lift+.18*alert,tilt:.14*alert-.14*pass,
    wave:gate(.72,2.44)+gate(23.66,26.21)+gate(29.67,32.53)};
  const sr=sumi(sxActual,syActual,{...so,measure:true},ss);
  so.reachL=join(sr.left,spot(-98,-3),handed);
  so.reachR=join(sr.right,spot(98,-3),handed);
  so.backArms=Array.from({length:6},(_,i)=>[...spot((i-2.5)*39,7),handed]);
  shade(sxActual,sy,113);sumi(sxActual,syActual,so,ss);
  const stun=gate(6.21,8.16,.5);
  shade(X,y+14+64*arc(16.32,21.74),71);
  crab({lift:hold+stun+arc(22.34,23.46),grip:{amount:hold,x:40,y:-72},
    walk:urgent+gate(16.18,22.64,.77),direction:t<9.43||t>13.82?-1:1,shadow:false,
    mood:pick([0,'happy'],[2.23,'angry'],[5.87,'surprised'],[7.43,'sad'],[9.32,'happy'],[17.01,'sly'],[22.49,'surprised'],[24.35,'happy']),
    dance:gate(28.6,32.1),wave:gate(10.24,13.12)},X,Y,ks);
  const birdIn=sandStep(t,9.36,13.13),birdOut=sandStep(t,21.43,25.69);
  const [footX,footY]=spot(0,-228),flap=sin(u*5.2);
  if(t>9.3&&t<25.72){
    const ax=lerp(lerp(islandX(2100),footX,birdIn),islandX(-240),birdOut);
    const releaseY=lerp(footY,y-585+31*flap,ease(21.42,22.64));
    const ay=releaseY-(122+29*flap)*(1-.67*nearCamera())*(1-birdIn)+9*flight*flap;
    drawGull(c,ax,ay,1.04,u,{dir:-1,fly:1,tilt:.12*flight+.08*glide,
      mood:t<12?'smug':t<15.13?'surprised':'happy',peer:.29*gate(11.8,14.71)})
  }
  shade(bx,by,144,.18*lower);
  const show=ease(27.27,29.3),cupY=parcelY-54-132*show-26*arc(27.94,29.43)+4*show*sin(3*u);
  if(show>.001){
    glow(parcelX,cupY-53,174,'#ffeb6d',.56*show);
    bowl(parcelX,cupY,1.51,3,0,-.12*sin(PI*show));
    halo(parcelX,cupY-48,141,gate(27.31,32.46,.86))
  }
  giftBox(parcelX,parcelY,angle,1);giftBox(parcelX,parcelY,angle,1,1-packed,true);
  shock(p.head[0]+91,p.head[1]-62,6.11,1,1.32);
  shock(sxActual+81,syActual-198,5.84,1,1.4);doubt(X+117,Y-139,7.49,true);
  crumbs(X,y+23,4.14,1);crumbs(X,y+13,7.13,1);crumbs(X,y+34,22.44,1);
  burst(parcelX,by-127,t-27.31,140);heart(X-69,Y-134,28.56,1.4);heart(sx-89,sy-216,29.36);
},14.36,1,[[1.46,'hop'],[3.56,'hop'],[6.32,'hop'],[8.39,'drop'],[11.24,'hop'],[14.01,'pop'],[19.33,'magic'],[22.55,'hop'],[23.84,'drop'],[26.74,'pop'],[28.62,'bell']]);
farewells.set(99,(age,q)=>{
  if(env.destination===99||!env.trip)return;
  const {bx,by}=giftLayout();
  save();c.globalAlpha*=1-smooth(q);
  bowl(bx,by-186+4*sin(3*u),1.51,3,0);
  giftBox(bx,by,0,1);giftBox(bx,by,0,1,1,true);end()
});

// The teapot is anchored at the handle. Mapping the lip back to the sand
// also gives the first point of the tea stream when Kohaku tips the pot.
function pot(x,y,angle,s){
  save(x,y,angle,s);
  const handle='M39 -24C-30 -64 -10 38 38 32';
  line(handle,plum,24);line(handle,mint,14);line(handle,honey,4);
  path('M95 2C137 -11 126 -60 163 -47L175 -31C150 -42 159 33 97 35Z',
    enamel(110,-41,153,24,'#92ffff','#11bfca','#3184af'),plum,5);
  line('M134 -38Q142 -47 158 -44',cream,5);
  e(161,-41,17,7,honey,plum,4,.65);
  path('M41 -41C-11 -7 18 54 46 56H93C133 36 139 -10 103 -42Z',
    enamel(13,0,131,-4,'#3069a4','#15beca','#68f8e9','#269abb','#3a669c'),plum,6);
  line('M41 43Q66 55 102 39',gold,7);
  path('M30 -39Q34 -60 62 -60L80 -60Q109 -57 112 -38Q65 -26 30 -39Z',gold,plum,5);
  dot(70,-68,12,honey,plum,5);
  blossom(68,6,26,.42);blossom(68,6,13,.4,berry);
  e(39,-13,7,13,cream,null,0,.53);
  line('M-3 -9L-1 7',plum,7);end();
  return [x+s*(166*cos(angle)+38*sin(angle)),y+s*(166*sin(angle)-38*cos(angle))]
}
function stream(from,to,f,endFlow){
  if(f<=0||endFlow>=1)return;
  // A falling droplet accelerates. Stop feeding the top before the last
  // drop reaches the bowl, leaving a free falling tail.
  const at=v=>[lerp(from[0],to[0],v)+17*v*(1-v),lerp(from[1],to[1],v*v)];
  const curve=new Path2D();
  for(let i=0;i<18;i++)curve.lineTo(...at(lerp(endFlow,f,i/17)));
  line(curve,'#8e3725',13);line(curve,'#ffc347',9);line(curve,'#fff3af',3);
  e(...at(f),6,9,gold);e(...at(endFlow),5,7,'#ffd470');
  if(f>=1){
    const [x,y]=to;
    for(let i=0;i<5;i++){
      const d=fract(t*2.7+.2*i),v=4*d*(1-d);
      e(x+(i-2)*15*d,y-24*v,5*(1-d),7*(1-d),i%2?honey:gold)
    }
  }
}
function biscuit(x,y,angle,s,bitten=false){
  if(s<.01)return;
  save(x,y,angle,s);
  if(bitten){
    const gap=new Path2D();gap.rect(-68,-68,136,136);
    gap.moveTo(67,-29);gap.arc(35,-29,32,0,TAU,true);c.clip(gap,'evenodd')
  }
  for(let j=0;j<2;j++){
    const outline=new Path2D();
    for(let k=0;k<72;k++){
      const a=TAU*k/72,r=46+2.7*cos(12*a);
      outline.lineTo(r*cos(a),r*sin(a)+7-7*j)
    }
    outline.closePath();path(outline,j?enamel(-4,-49,3,46,'#fff1a1','#ffbc48','#f79241'):'#ae5338',plum,j?4:5)
  }
  dot(0,0,39,null,'#fff4ba',4);
  for(let j of [-1,1])for(let i=0;i<2;i++)dot(j*(i?25:10),i?-6:-21,8,'#863d36');
  path('M-13 25Q-26 15 -13 4Q0 -12 13 4Q26 15 13 25Q0 22 -13 25','#914530');
  end()
}
function risingHeart(x,y,now){
  if(now<=0||now>=1)return;
  const draw=smooth(now/.41),fade=1-smooth((now-.74)/.26),s=1+.44*now;
  save(x,y-72-138*now,.057*sin(2*u),s);
  c.globalAlpha*=fade;
  glow(0,-16,101,'#ffd377',.35);
  for(let d of [-1,1]){
    save(0,0,0,d,1);
    const curve=new Path2D();
    for(let j=0;j<=41;j++){
      const a=PI*j/41*draw;
      curve.lineTo(42*sin(a)**3,(-9+13*cos(a)+5*cos(2*a)-2*cos(3*a)+cos(4*a))*3)
    }
    line(curve,'#ce3846a8',23);line(curve,'#ffecb6',16);line(curve,'#ffffff',8);end()
  }
  littleHeart(0,-34,1.3*smooth((now-.43)/.23));
  star(31,-39,19*sin(PI*smooth((now-.34)/.45)),'#fffde1',u);
  end()
}
// Keep the front tassels on the sand at the largest camera sizes.
const placeForYou=()=>({x:yard(),y:islandY(max(566,816-278*actorSize))});
function supper(x,y,r,light){
  if(light<.001)return;
  save();c.globalAlpha*=light;
  bamboo(x,y-49,max(islandY(111*actorSize),min(stringY(),y-max(685,219/actorSize))),garlandWidth(),1,1);
  carpet(x,y,max(r,501));end()
}
// 100. She sets a fourth place. The pause after the offer is deliberate.
// Eyes stay on the guest until the smallest host makes his move.
extra(100,'The Fourth Cup',47,()=>{
  const {x,y}=placeForYou(),r=rugHalf(),a=giftLayout();
  const settle=ease(0,4.52),step=sandStep(t,.88,3.98);
  const glowUp=ease(.12,3.7),opening=1-ease(0,1.6);
  const lean=gate(17.16,22.69,1.73),slide=ease(18.86,21.08),hold=gate(21.28,30.42,1.38);
  const peer=gate(30.03,34.4,1.17),second=gate(36.8,46.36,1.55);
  const look=hold+second,blink=arch(35.14,36.29);
  const reach=gate(29.08,32.51,1.1),oops=arc(32.17,33.46);
  const walk=sandStep(t,27.34,30.23)-sandStep(t,33.03,35.73);
  const finish=ease(45.06,46.91);
  const gx=lerp(a.gx,x-312,step)+54*lean,gy=lerp(a.gy,y-18,step)+32*lean;
  const sx=lerp(a.sx,x+max(505,159/actorSize),step)-109*peer;
  const sy=lerp(a.sy,y-34,step)-24*arc(32.22,33.02);
  const wait=max(272,84/actorSize);
  const kx=lerp(a.kx,x+wait,step)-(wait-205)*walk;
  const ky=lerp(a.ky,y-28,step)+129*walk-108*oops-112*arc(34.56,35.64);
  const ks=lerp(1.61,1.65,opening),ss=lerp(1.31,1.32,opening);
  const pack=1-ease(.28,3.71);
  const coat=gate(4.71,7.03,.83),cover=gate(9.51,16.75,1.26),tilt=gate(10.73,15.51,.94);
  const fill=ease(11.57,15.11);
  const cupX=lerp(a.bx,x,settle),cupY=lerp(a.by-186+4*sin(3*u),y+61,settle)-124*arc(.22,4.45)+89*slide;
  const cupScale=1.51+.16*slide;
  const cookie=[x+157,y+121],lob=sandStep(t,33.67,35.1,.18);
  const support=gate(5.41,8.76,.76);
  const teaX=x-259,teaY=y+83;
  supper(x,y,r,glowUp);
  if(pack>.002){
    shade(a.bx,a.by,144,.18*pack);
    glow(cupX,cupY-53,174,'#ffeb6d',.56*pack);
    save();c.globalAlpha*=pack;
    giftBox(a.bx,a.by,0,pack);giftBox(a.bx,a.by,0,pack,1,true);end();
    burst(a.bx,a.by-26,t-.86,119,true)
  }
  const pad=ease(4.59,6.53);
  if(pad>.001){
    const py=y+245-97*arc(4.59,6.53);
    shade(x,py,154,.15*pad);picnicPillow(x,py,1.18*pad,0,.4*arc(6.52,7.15))
  }
  for(let i=0;i<9;i++){
    const d=fract(u*.26+i*.113),xx=x+(2*seed(i+53)-1)*r*1.41,yy=y-556*d;
    const alpha=sin(PI*d)*glowUp;
    glow(xx,yy,59,'#ffcd57',.46*alpha);
    star(xx,yy,11*alpha,honey,u*.39)
  }
  const pose={rest:(1-.93*gate(.1,4.83,1.45))*(1-finish)*(1-.12*opening),
    walk:.84*gate(.94,4.1,.68),step:(gx-a.gx)*PI/134,
    lookX:.81*(1-look)-.25*opening,lookY:.7*(1-look)+.12*opening+.19*lean-.52*gate(.76,3.57,.82),
    front:look,tilt:.14*opening+.15*lean+.079*hold-.084*second+.085*blink,
    lean:.14+.02*opening+.73*lean+.16*peer-.1*look+.043*gate(37.34,39.8,.73)*sin(2.6*t),
    bend:24*lean,sway:12*lean,listen:hold+.64*peer,
    energy:.11*gate(4.42,7.29)+.17*blink,rustle:.28*slide+.17*second,
    mood:pick([0,'happy'],[2.26,'smug'],[4.51,'happy'],[9.27,'neutral'],[12.31,'happy'],[16.13,'curious'],[18.4,'happy'],[21.56,'sleep'],[22.51,'happy'],[25.19,'wink'],[26.16,'happy'],[30.47,'curious'],[31.87,'smug'],[33.15,'happy'],[35.06,'laugh'],[37.41,'happy'],[41.43,'wink'],[42.26,'happy']),
    lead:arm([0,'hang'],[3.43,'hang'],[4.84,'spell'],[6.22,'throw'],[7.93,'hang'],[8.91,[.26,.79,1.21,'fist']],[9.69,[.26,.79,1.21,'fist']],[10.78,'grip'],[15.51,'grip'],[16.49,[.26,.79,1.21,'fist']],[17.31,'hang'],[18.71,'reach'],[21.16,'reach'],[22.93,'tea'],[24.41,'shy'],[26.52,'shy'],[28.56,'hang'],[30.16,'hang'],[31.54,'point'],[32.58,'spell'],[33.61,'tea'],[34.27,'throw'],[35.24,'point'],[36.42,'cheek'],[38.04,'shy'],[40.31,'shy'],[41.17,'wave'],[42.98,[1.44,2.77,2.21,'open']],[43.72,'wave'],[45.14,'shy'],[46.97,'hang']),
    near:arm([0,'hip'],[4.19,'hip'],[5.88,'out'],[8.33,'hip'],[10.34,'shy'],[16.14,'hip'],[18.89,'out'],[22.53,'shy'],[29.63,'shy'],[31.58,'hip'],[33.57,'out'],[36.42,'shy'],[44.44,'shy'],[46.79,'hip'])};
  const p=girl(pose,gx,gy);
  magic(...offset(p.lead,22,-32),.69*coat);
  // One arm waves towards the viewer. During Kani's detour the same arm
  // curls behind him and rests on his shell.
  const hi=gate(22.09,26.57,1.13)+gate(37.56,42.84,.92);
  const so={walk:gate(.8,4.2,.72)+.46*(gate(30,31.29)+gate(33.18,34.41)),
    mood:pick([0,'happy'],[9.04,'shy'],[14.9,'happy'],[23.18,'laugh'],[25.16,'happy'],[28.71,'surprised'],[31.88,'shy'],[34.08,'happy'],[35.21,'laugh'],[37.19,'happy']),
    tilt:-.14*opening-.12*peer-.09*hi+.08*blink,lookX:-.87*(1-look)-.04*opening-.75*gate(28.67,30.46,.63),lookY:.45*(1-look)+.05*opening-.77*gate(33.41,35.85,.61),
    squash:.18*oops+.12*blink,moonRim:.22*hi};
  const sr=sumi(sx,sy,{...so,measure:true},ss);
  const tray=join([sx-123,sy-94],cookie,ease(6.36,8.58));
  tray[1]-=166*arc(6.36,8.58);
  const tap=gate(29.91,33.57,.6);
  so.reachL=join(join(sr.left,tray,support),[kx+42,ky-96],tap);
  so.reachR=join(sr.right,[sx+119+33*sin(t*7.64),sy-236-30*sin(t*4.12)],hi);
  shade(sx,sy,97+16*opening,.14+.07*opening);sumi(sx,sy,so,ss);
  // A quiet sideways walk, then the left claw edges forward.
  const pinch=clamp(reach+.07*sin(8*t)*reach),aim=[cookie[0]-15,cookie[1]-12];
  const pat={amount:pinch,x:(kx-aim[0])/ks,y:(aim[1]-ky)/ks};
  const catchIt=gate(34.28,36.09,.61);
  const scuttle=gate(27.29,30.31,.48)+gate(32.98,35.76,.52);
  const lamplight=gate(26.77,36.71,1.3);
  glow(kx,ky-47,191,'#ffec93',lamplight*(env.panorama?.91:.58));
  shade(kx,ky+108*oops+112*arc(34.56,35.64)-10*opening,74-3*opening);
  crab({shadow:false,direction:-1,walk:.45*gate(.65,4.19,.81)+scuttle,
    mood:pick([0,'happy'],[10.23,'normal'],[17.11,'happy'],[26.83,'sly'],[32.11,'surprised'],[33.59,'sad'],[34.62,'happy']),
    wave:gate(4.42,6.33)+gate(39.19,42.51,.91),glance:2.5*look*(1-walk),rim:.23*(1-opening)+.73*lamplight,
    lift:catchIt,pat,grip:{amount:catchIt,x:32,y:-69}},kx,ky,ks);
  if(support>0||t>8.32)biscuit(...tray,-.11+.77*arc(6.36,8.58),.83*ease(5.43,6.27));
  // Three smaller cups settle in a row. The largest one stays empty.
  const settings=[[x-369,y+81,1.13],[x+463,y+61,1.02],[x+313,y+70,.93]];
  for(let i=0;i<3;i++){
    const [cx,cy,scale]=settings[i],start=4.14+.59*i,f=ease(start,start+1.93);
    if(f<.001)continue;
    const h=arc(start,start+1.93);
    shade(cx,cy,62,.13*f);
    bowl(lerp(p.lead[0],cx,f),lerp(p.lead[1],cy,f)-153*h,scale*f,i,1,(i-1)*.52*h,.34);
    burst(cx,cy-43,t-start-1.74,69,true)
  }
  const present=ease(7.43,8.59),potScale=.93*present;
  const anchor=join([teaX,teaY],p.lead,cover);
  const pourAngle=.53*tilt;
  const lip=pot(...anchor,pourAngle,potScale);
  shade(cupX,cupY+3,101,.15);
  bowl(cupX,cupY,cupScale,3,fill,.13*arc(.04,4.52),1-.76*hold);
  stream(lip,[cupX,cupY-69*cupScale],ease(11.34,11.67),ease(14.86,15.25));
  risingHeart(cupX,cupY-112,phase(21.24,26.21));
  if(t>32.27){
    const mouth=[kx,ky-57];
    const gnaw=gate(35.76,37.08,.41),eaten=ease(36.59,37.36);
    const [cx,cy]=join(offset(p.lead,28,-34),[kx,ky-133+73*gnaw],lob);
    const bounce=arc(33.67,35.1);
    const size=.87*ease(32.27,33.13)*(1-eaten);
    biscuit(cx,cy-131*bounce,.19+TAU*lob+.14*gnaw,size,t>=36.17);
    crumbs(...mouth,36.18,1);crumbs(...mouth,36.61,-1)
  }
  shock(sx-101,sy-199,28.94,-1,1.14);
  shock(kx+81,ky-133,32.23,1,1.2);
  heart(kx-93,ky-118,37.51,1.12);
  heart(p.head[0]+101,p.head[1]-52,40.44,1.39);
},23.98,2,[[.91,'magic'],[3.91,'drop'],[4.65,'magic'],[6.56,'pop'],[8.49,'bell'],[11.43,'drop'],[17.34,'hop'],[21.27,'bell'],[32.22,'hop'],[34.43,'hop'],[35.13,'pop'],[37.71,'bell']]);
farewells.set(100,(age,q)=>{
  const {x,y}=placeForYou();
  save();c.globalAlpha*=1-smooth(q);
  supper(x,y,rugHalf(),1);picnicPillow(x,y+245,1.18);
  bowl(x-369,y+81,1.13,0,1,0,.34);bowl(x+463,y+61,1.02,1,1,0,.34);
  bowl(x+313,y+70,.93,2,1,0,.34);biscuit(x+157,y+121,-.11,.83);
  pot(x-259,y+83,0,.93);bowl(x,y+150,1.67,3);end()
});
}
