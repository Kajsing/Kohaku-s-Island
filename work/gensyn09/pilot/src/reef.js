// The shore is measured in the original 1920 x 1080 camera. Geometry on
// the reef is shared by the tide, the story actors and the album camera.
(()=>{
'use strict';
const {sin,cos,min,max,PI,pow,abs}=Math,turn=PI*2;
const sat=x=>max(0,min(1,x)),soft=x=>(x=sat(x),x*x*(3-2*x));
const seed=i=>{const x=sin(i*987.173+67.21)*6197.269;return x-Math.floor(x)};
const is=i=>i>=60&&i<=74||i>=100&&i<=104;
function extent(i,age,o){
 const opened=v=>is(v)&&v!==74;
 if(o.trip){
   const from=opened(o.source),to=is(i)&&i!==60;
   const progress=o.trip.age/max(.02,o.trip.seconds);
   const f=o.source===74&&i>=100?0:o.source===74?soft((progress-.58)/.42):soft(progress);
   return (+from)*(1-f)+(+to)*f
 }
 if(!is(i))return 0;
 if(i===60)return soft((age-1.11)/6.03);
 if(i===74)return 1-soft((age-11.94)/8.71);
 if(o.source===74&&i>=100)return soft(age/2.39);
 if(o.source!=null&&!opened(o.source))return .001+ .999*soft((age+1.57)/1.57);
 return 1
}
const top='#fff5cc',edge='#393957';
function brush(g){
 const path=(p,c,s,w=2)=>{const a=typeof p==='string'?new Path2D(p):p;
  if(c){g.fillStyle=c;g.fill(a)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(a)}};
 const oval=(x,y,r,h,c,tilt=0,s=null,w=1)=>{const p=new Path2D();p.ellipse(x,y,max(.01,r),max(.01,h),tilt,0,turn);path(p,c,s,w)};
 const line=(p,c,w)=>path(p,null,c,w);
 const wash=(x,y,a,b,...colors)=>{const k=g.createLinearGradient(x,y,a,b);colors.forEach((v,i)=>k.addColorStop(i/(colors.length-1),v));return k};
 const glow=(x,y,r,c,a)=>{const k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,c);k.addColorStop(1,c+'00');g.save();g.globalAlpha*=a;oval(x,y,r,r,k);g.restore()};
 const move=(x,y,s=1,a=0,sy=s)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,sy)};
 const end=()=>g.restore();
 return {path,oval,line,wash,glow,move,end}
}
function pen(g){
 const {path,oval,line,wash,glow,move,end}=brush(g);
 function stone(x,y,w,h,j=0,moss=false){
   move(x,y,w/100,.09*(seed(j)-.5),h/100);
   const p=new Path2D();p.moveTo(-92,-6);
   const contour=[[-96,-31],[-76,-66],[-39,-88],[4,-91],[61,-83],[92,-54],[98,-9],[75,2],[9,9],[-71,3]];
   const pts=contour.map(([x,y],i)=>[x+14*(seed(i+4*j)-.5),y+17*(seed(i+19*j)-.5)]);
   for(let i=0;i<pts.length;i++){
    const [a,b]=pts[i],[c,d]=pts[(i+1)%pts.length];p.quadraticCurveTo(a,b,(a+c)/2,(b+d)/2)
   }p.closePath();
   path(p,wash(-13,-97,28,8,'#fff2c8','#baa39c','#706881','#474969','#323e60'),edge,2.4);
   g.save();g.clip(p);
   path('M-97 -39L-65 -65L-28 -49L10 -53L35 -87L-42 -99L-93 -76Z','#ffebc1ac');
   path('M-3 -28L44 -49L66 -76L84 -52L66 -28L58 -3L23 10Z','#36385678');
   path('M-67 -13L-52 -49L-28 -31L-16 -57L-19 -19L-49 -7Z','#453f6970');
   line('M-86 -48L-64 -63L-22 -57M7 -54L41 -71L62 -67','#fffbd19d',2.2);
   for(let i=1;i<=86;i++){
    const a=seed(87*j+i),b=seed(i*3.21+j);oval(192*a-96,-92*b,1.3+4*seed(i+1),.6+2*b,i%3?'#fffbd327':'#24235038',-.31)
   }
   if(moss){
    for(let i=0;i<42;i++){
      const a=seed(j*2.7+i)*184-92, b=-91+14*seed(i+51)+abs(a)*.24+10*sin(a*.13);
      oval(a,b,13+17*seed(i+6),6+9*seed(i+15),['#236d68','#3d9469','#889f4e','#96bb58'][i%4]);
      oval(a-4,b-4,9,2.2,'#d7e071',-.19)
    }
   }g.restore();end()
 }
 function sprig(x,y,k,tilt=0,lit=false){
   move(x,y,k,tilt);
   for(let j=0;j<9;j++){
     move(0,0,.4+.79*seed(4+j),-1.28+2.56*j/8);
     path('M0 0Q-25 -37 12 -75Q1 -60 9 -34Q10 -15 0 0Z',
      wash(-12,-63,3,-4,...(lit?['#ffef9f','#eb965e','#ab4274']:['#c4f49b','#2cbea2','#1b6275'])),'#21536a',1.8);
     line('M0 -3Q-7 -26 6 -58','#fffbb669',2.6);end()
   }end()
 }
 function coral(x,y,k,tilt,j,blue=false){
   move(x,y,k,tilt);
   const col=blue?['#283c77','#2d9eae','#8ce6d5']:['#8d3c59','#fa686d','#ffc58d'];
   function branch(n,w,z){
    const len=22+19*seed(z+54),fork=18*seed(z)-9;
    const d='M0 0Q'+(-fork*.61)+' '+(-len*.48)+' '+fork+' '+(-len);
    line(d,col[0],w+4.4);line(d,col[1],w+1.4);g.save();g.translate(-1.6,-1.7);line(d,col[2],w*.37);end();
    move(fork,-len);
    if(n){for(const side of [-1,1]){
      g.save();g.rotate(side*(.23+seed(z+side)*.57));branch(n-1,w*.72,2*z+8+side);end()
    }}else oval(0,-1,w*.7,w*.84,top);
    end()
   }
   branch(3,14,j+37);end()
 }
 function blossom(x,y,k,col){
   move(x,y,k);
   for(let i=0;i<5;i++){
     g.rotate(turn/5);
     oval(0,-9,6.6,10,col,0,'#80486d',1.2);oval(-1,-11,2.5,6,'#fff8df75',.13)
   }oval(0,0,6,6,'#ffb129',0,edge,1);end()
 }
 return {stone,sprig,coral,blossom}
}
function cave(g){
 const {path,oval,line,wash,glow,move,end}=brush(g),{stone,sprig,coral,blossom}=pen(g);
 move(1520,760);
 oval(9,8,232,25,'#692d4a39');oval(0,3,179,15,'#632e4970');
 coral(135,-110,1.03,.47,8);coral(-137,-82,.91,-.44,23,true);
 coral(177,-15,.82,.95,17,true);coral(-171,-14,.56,-.92,12);
 const arch='M-163 0Q-198 -102 -128 -161Q-84 -227 -9 -209Q86 -238 142 -148Q189 -105 158 0Z';
 path(arch,wash(0,-208,0,0,'#314760','#383556','#68344a','#9f5652'),edge,5);
 const hole='M-91 0Q-111 -98 -50 -142Q26 -208 81 -105Q100 -81 96 1Z';
 path(hole,wash(-4,-169,0,4,'#191a44','#532754','#642849','#934253','#ffbd76'),'#f7ae66',6);
 g.save();g.clip(new Path2D(hole));glow(-50,-67,104,'#ff8b38',.49);
 line('M-96 -55Q-14 -59 102 -55','#48213f',15);
 line('M-96 -61Q-14 -65 102 -61','#c58267',5);
 line('M-87 -20H106','#ffc48683',2);
 for(let i=0;i<6;i++)line('M'+(-80+i*31)+' 3l'+(3-i)*5+' -27','#64284175',2);
 for(let i=0;i<32;i++)oval(seed(i+9)*187-91,-126*seed(i+4),.7,1.2,'#fff0ac6e');
 end();
 for(let side of [-1,1]){
   move(0,0,side,0,1);
   stone(131,-4,52,84,5+side,true);
   stone(129,-65,46,79,15+side,false);
   stone(103,-115,53,79,8+side,true);
   stone(58,-151,55,77,11+side,false);
   stone(169,-1,50,45,19+side);stone(202,3,27,19,17+side);
   sprig(142,-10,.74,.3);sprig(109,-105,.47,.54);
   sprig(85,-177,.7,.07);sprig(58,-181,.66,-.16,true);
   coral(122,-1,.52,-.12,18+side,false);
   for(let i=0;i<6;i++)blossom(156+i*6-18*seed(37+i),-30+18*seed(i+9),.33+.21*seed(i),i%2?'#ff8d8a':'#ffe6c3');
   end()
 }
 stone(1,-162,73,81,91,true);sprig(-25,-203,.61,-.3);coral(29,-207,.59,-.09,2);sprig(12,-198,.72,.21);
 // A shell over the door with two strings of small lanterns.
 for(let side of [-1,1]){
  move(0,0,side,0,1);
  line('M0 -174Q58 -110 122 -153','#402742',6);line('M0 -175Q58 -112 122 -154','#ffd18a',2);
  for(let i=1;i<8;i++){
   const k=i/8,x=120*k,y=-174+128*k-107*k*k;
   oval(x,y+3,4,5,i%2?'#bbfaff':'#f9a45a',0,'#622952',1.5)
  }
  line('M115 -150V-82','#70384a',3);glow(115,-102,46,'#ffba3c',.84);
  oval(115,-103,10,16,'#ff983c',0,'#693651',2);oval(115,-105,6,11,'#fffbab');
  line('M108 -119H122M108 -88H122','#663447',4);
  end()
 }
 for(let i=-3;i<=3;i++){
  move(0,-162,1,.28*i);
  oval(0,-23,10,23-abs(i)*2,wash(-4,-43,3,-3,'#fffac9','#ffb696','#d76594'),0,'#854357',1.6);end()
 }
 oval(0,-164,13,13,'#fffdec',0,'#723950',2);oval(2,-168,7,5,'#b3f6f7');
 for(let i=0;i<9;i++)blossom(-76+19*i,-186-7*sin(i*1.21)+(i%2?7:-7),.26+seed(i+25)*.21,i%2?'#ff9170':'#fff0c1');
 end()
}
const ridge=x=>850+143*sin(PI*sat((x-218)/1548))**.61+10*sin(x*.016)+7*cos(x*.047)-24*soft((x-1360)/319)-61*soft((342-x)/130)-62*soft((x-1640)/114);
function strand(g,tone=0){
 const {path,oval,line,wash,glow,move,end}=brush(g),{stone,sprig,coral}=pen(g);
 const p=new Path2D();p.moveTo(193,795);p.bezierCurveTo(383,725,1310,726,1757,747);p.lineTo(1757,783);
 for(let x=1757;x>=217;x-=3)p.lineTo(x,ridge(x));
 p.closePath();
 g.save();g.clip(p);
 const dune=tone===2?['#8e72ac00','#a383c9ae','#9074ba','#6c59a3','#705eac']:
            tone===1?['#efa27800','#ffab88ac','#f6a97e','#ffcc92','#f58783']:
                     ['#ffe9b800','#ffe1a3ab','#ffe2ab','#ffedc8','#ffcb94'];
 path(p,wash(0,743,0,995,...dune));
 if(tone){
   g.globalCompositeOperation='source-atop';
   const shade=tone===2?'#362766d6':'#733575ac';
   path(p,wash(215,0,1756,0,shade,tone===2?'#45357793':'#cc696855','#ffbf8800','#ffce6900',tone===2?'#473477ae':'#cc70694b',shade));
   g.globalCompositeOperation='source-over'
 }
 for(let i=0;i<7400;i++){
   const x=160+1637*seed(i),y=747+248*seed(i+555);
   const v=seed(771+i);g.globalAlpha=soft((y-744)/91)*(.21+.38*v)*(tone===2?.37:1);
   oval(x,y,.31+pow(v,5)*11,.35+seed(i+997)*1.1,['#fffef2','#d98070','#d99c57','#fffcdf','#ffffff'][i%5],-.11*sin(i))
 }
 g.restore();
 // Feather the sand into the painted shore before adding the pools.
 const {width,height}=g.canvas,edgePixels=g.getImageData(0,0,width,height);
 for(let i=0;i<width;i++){
   const x=i/1.33+160,opacity=soft((x-228)/161)*soft((1752-x)/164);
   if(opacity<1)for(let k=i*4+3;k<edgePixels.data.length;k+=width*4)edgePixels.data[k]*=opacity
 }
 g.putImageData(edgePixels,0,0);
 for(let i=0;i<86;i++){
   const x=246+1483*seed(190+i),y=ridge(x)-9-78*seed(881+i),s=seed(419+i)*1.1;
   oval(x,y+1,6*s,2*s,'#85465075');oval(x,y,4.7*s,3*s,['#e1a197','#fffddf','#efbd84','#97bcaa'][i%4],i*.31)
 }
 for(const [x,y,r] of [[584,890,209],[833,906,150],[1110,951,160]]){
   const grad=wash(x,y-48,x,y+44,'#057490','#4bcac6','#a4eacb','#ffefc0');
   oval(x,y+2,r+7,35,'#c78150ac',0,'#fff6d0',3);oval(x,y,r+3,34,grad);
   for(let i=0;i<33;i++){
     const v=seed(x+i)*2-1;
     oval(x+v*r*.85,y+39*(seed(i+713)-.5),2+14*seed(i*3),.69,'#e3fffea0',-.09*cos(i))
   }
 }
 for(const [i,[x,y]] of [[485,869],[624,907],[765,875],[901,911]].entries()){
   oval(x+4,y+12,63,12,'#40576969');stone(x,y+13,61,24,71+i);
   oval(x,y-2,51,10,wash(x,y-10,x,y+9,'#ffefa9','#d2a494','#bd8b84'),0,'#ffe4b2',1.4);
   line('M'+(x-37)+' '+(y+12)+'q35 8 83 -3','#fbfeeb9f',2)
 }
 for(let i=0;i<3;i++){
   const x=[364,1272,1662][i],y=ridge(x)-7;
   coral(x+22,y,.41,.69,i+55,i===1);stone(x,y,35,27,i+2);sprig(x-22,y,.47,-.5)
 }
}
let cached=null;
function plate(paint,x,y,w,h,s){
 const surface=new OffscreenCanvas(Math.ceil(w*s),Math.ceil(h*s));
 const g=surface.getContext('2d');g.scale(s,s);g.translate(-x,-y);
 g.lineCap='round';g.lineJoin='round';paint(g);
 return ctx=>ctx.drawImage(surface,x,y,w,h)
}
function draw(g,sec,o,no,age,q){
 if(!cached)cached=[plate(strand,160,725,1630,295,1.33),plate(cave,1200,397,660,442,1.6)];
 const w=o.world||{}, {path,oval,line,wash,glow,move,end}=brush(g);
 g.save();g.lineCap='round';g.lineJoin='round';
 const full=g.globalAlpha;
 const t=sec,bits=w.reef||0,slot=o.trip?-1:no;
 const surface=x=>ridge(x)-(1-q)*(122+42*sin(PI*(x-90)/1730))+2.6*sin(.026*x+2.43*t)+2*sin(x*.047-2*t);
 // The water drains from a shelf rather than scaling the whole island.
 g.save();const mask=new Path2D();
 mask.moveTo(210,686);mask.lineTo(1760,686);
 for(let x=1760;x>211;x-=7)mask.lineTo(x,surface(x));mask.closePath();
 g.clip(mask);g.globalAlpha*=soft(q/.42);
 const night=o.night||0,dusk=o.sunset||0;
 const paintSand=(tone,alpha)=>{
   if(alpha<.001)return;
   cached[tone+1]??=plate(ctx=>strand(ctx,tone),160,725,1630,295,1.33);
   g.save();g.globalAlpha*=alpha;cached[tone+1](g);g.restore()
 };
 if(night+dusk<.999)cached[0](g);
 if(dusk>.001)paintSand(1,dusk/max(.001,1-night));
 if(night>.001)paintSand(2,night);
 if(w.event==='aurora'){
   const shimmer=Math.sin(PI*w.phase);
   for(const [x,y,r] of [[584,890,209],[833,906,150],[1110,951,160]]){
     g.save();g.beginPath();g.ellipse(x,y,r-4,31,0,0,2*PI);g.clip();
     for(let i=0;i<34;i++){
       const a=i/33*2-1;
       const tilt=sin(a*5+t*.91+x)+.31*cos(9*a-.65*t);
       const strength=(1-a*a)*shimmer;
       g.globalAlpha=full*q*strength;
       oval(x+a*r,y-4+tilt*7,11,7+5*tilt,i%4===0?'#abacff74':'#5cffc25e',-.21);
       oval(x+a*r,y+tilt*8,6+tilt*2,1.3,'#cffff5bf',.15*tilt)
     }
     g.restore()
   }
 }
 g.restore();
 g.save();g.globalAlpha*=soft(q/.31);
 for(let i=0;i<3;i++){
   const p=new Path2D();
   for(let x=225;x<1750;x+=6){
     const y=surface(x)+i*4.8+i*2.4*cos(.036*x+2*t);
     if(x===225)p.moveTo(x,y);else p.lineTo(x,y)
   }
   const ink=wash(217,0,1748,0,'#ddffff00','#faffeeaf','#fafff5ef','#faffffee','#fefff600');
   line(p,ink,[3.5,1.5,.9][i])
 }
 for(let i=0;i<68;i++){
   const x=300+1371*seed(i+11),v=(seed(i+6)+t*.5)%1;
   oval(x,surface(x)+8+7*v,2+14*v,1.45*(1-v),'#edffffde',.11*sin(i));
 }
 g.restore();
 if(bits&128&&slot!==67&&q>.39){
   g.save();g.globalAlpha*=soft((q-.39)/.56);
   globalThis.drawShyFans?.(g,t);g.restore()
 }
 if(slot!==74&&q>.35){
   g.save();g.globalAlpha*=soft((q-.35)/.48);
   for(let i=0;i<(w.seats||1);i++){
     const x=[1120,1260,1400][i];
     oval(x+7,849,63,9,'#91455244');pen(g).stone(x,846,49,26,38+i);
     oval(x,830,39,7,'#ebc4a4')
   }
   g.restore();
 }
 const appear=soft((q-.1)/.83),stir=sin(PI*appear);
 if(appear>.001){
   g.save();g.beginPath();g.rect(1050,341,844,479);g.clip();
   g.globalAlpha*=soft(appear/.59);g.translate(0,305*(1-appear));
   cached[1](g);
   const turn=Math.floor((w.shoreDays||0)/4)%5,quiet=slot>=100&&slot<105;
   const shelled=quiet&&(slot-100+turn)%5===3,folded=quiet&&([1,4,0,2,3][slot-100]+turn*2)%5===2;
   if(((bits&4)||slot>=62&&slot<75)&&!folded){
     globalThis.strandpost.letter(g,1502,680,.16,0,1,false);
     line('M1499 655l3 -4 3 4','#ffcb76',2);
   }
   if(bits&8){
     move(1549,675,.97,.15);
     path('M-16 -18H16V18H-16Z','#fff2c7','#bb6371',1.25);
     path('M-11 0L-10 -12 -3 -7Q0 -9 3 -7L10 -12 11 1Q0 21 -11 0','#e86b45','#ac4d53',1.3);
     path('M-8 3Q-4 0 0 4Q5 -1 8 3L0 10Z','#fff6d8');
     line('M-6 0h3m6 0h3m-7 5h2','#66314b',1.85);oval(0,-17,2,2,'#d94f4d');end()
   }
   if((bits&2)&&!shelled)globalThis.strandpost.shell(g,1571,698,.215,t,.08);
   if((bits&16)&&slot!==64)globalThis.ebbArch?.(g,1155,791,.3);
   if(bits&16){
      oval(1457,743,16,13,'#86412f',.26,edge,1.7);oval(1454,736,12,5,'#ffdc90',.09);
      oval(1454,736,9,3,'#f9f0cf')
   }
   if(bits&256&&slot!==68)globalThis.drawReefMill?.(g,1496,785);
   if(bits&64)glow(1540,732,21,'#73ffe9',.91);
   if(bits&64)oval(1540,732,7,7,'#fffceb',0,'#63dee8',2);
   if(bits&1024)globalThis.strandpost.glow(g,1590,750,.23,t);
   for(const side of [-1,1])glow(1520+115*side,658,57,'#ffad38',.2+.22*(o.night||0)+.07*sin(3*t));
   if(bits&4096)for(let i=0;i<4;i++)oval(1475+24*i,609+5*cos(3*t+i),3.7,4.1,i%2?'#ffe9c1':'#82f8df');
   g.restore()
 }
 if(stir>.02){
   g.globalAlpha=full*stir;oval(1520,785,258,33,wash(0,750,0,816,'#5cbfb200','#9cf9e0','#61afba02'));
   for(let i=0;i<54;i++){
     const x=1281+481*seed(i+72),v=(seed(34+i)+t*.6)%1;
     oval(x,783+17*sin(i)-v*43,6+3*v,3+3*v,'#c9ffff6b',0,'#f8ffed',1.6);
   }
 }
 if(q>.7){
   g.globalAlpha=full*soft((q-.7)/.3);
   for(let i=0;i<13;i++){
     const r=t*.51+seed(i)*3.69,j=seed(1+i)*2-1;
     oval(1110+j*110+13*sin(r),955+17*cos(i*13.9)+2*sin(t+i),7+3*sin(r),.6,'#ffffffaa')
   }
 }
 g.restore()
}
globalThis.SumiReef={draw,is,extent};
})();

