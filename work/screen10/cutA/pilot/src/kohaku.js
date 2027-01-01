/* Kohaku. Layered cel animation in a local coordinate system, +x toward gaze.
   Feet and hands are solved independently of the torso. */
(() => {
'use strict';
const {sin,cos,PI,atan2,hypot,sqrt,min,max,abs}=Math, TAU=2*PI;
const mix=(a,b,u)=>a+(b-a)*u;
const cl=(a,l=0,h=1)=>max(l,min(a,h));
const ink='#492039', rose='#8a2c46', skin='#ffdbbe', shade='#eb9586', gold='#ffc04a', silk='#fff7e8', red='#ef3935', plum='#371f39';
let c;
const paths=new Map();
function path(d){
  if(typeof d!=='string') return d;
  if(paths.has(d)) return paths.get(d);
  const p=new Path2D(d);
  if(!d.includes('.')&&paths.size<300)paths.set(d,p);
  return p;
}
function draw(d,f,s=ink,w=1.9){
  const q=path(d);
  if(f){c.fillStyle=f;c.fill(q)}
  if(s&&w>0){c.lineWidth=w;c.strokeStyle=s;c.stroke(q)}
  return q;
}
function fill(d,f){return draw(d,f,null)}
function line(d,s=ink,w=1.6){draw(d,null,s,w)}
function e(x,y,a,b,f,s=null,w=1.5,r=0){
  let q=new Path2D();q.ellipse(x,y,a,b,r,0,TAU);draw(q,f,s,w);
}
function dot(x,y,a,f,s=null,w=1.6){e(x,y,a,a,f,s,w)}
function grad(x,y,u,v,...stops){
  let q=c.createLinearGradient(x,y,u,v);stops.forEach((s,i)=>q.addColorStop(i/(stops.length-1),s));return q;
}
function part(x,y,a=0,w=1,h=w){c.save();c.translate(x,y);if(a)c.rotate(a);if(w!==1||h!==1)c.scale(w,h)}
function end(){c.restore()}
function clipped(d,fn){c.save();c.clip(path(d));fn();c.restore()}
function flower(x,y,r,rot=0,col='#ffdd9b',stamen='#fa6451'){
  part(x,y,rot,r/10);
  for(let i=0;i<5;i++){c.rotate(TAU/5);fill("M0 -1Q-7 -6 -2 -10L0 -8L2 -10Q7 -6 0 -1",col)}
  dot(0,0,2.1,stamen);end()
}
function charm(x,y,r){
  part(x,y,0,r/10);
  dot(0,0,9.3,grad(-6,-7,4,8,'#fff6b8','#ffbe3a','#bd4a2f'),ink,1.8);
  line('M-10 -1 Q0 2 10 -1',rose,1.9);
  dot(0,4,1.9,ink);line('M0 5V9',ink,1.2);e(-3,-4,2.7,1.6,'#fffceb',null,0,-.55);
  end();
}
// Each plume has its own swaying spine, tip curl and fur details.
function tail(t,i,energy,wind,rest,rustle=0,wag=0) {
  const phase=t*(1.71-i*.092)-i*.86+.15*sin(t*.71-i);
  const pulse=sin(phase),lag=sin(phase-1.08);
  const sway=sin(t*.89+i)+.54*pulse+energy*1.7*sin(t*4.4-i);
  const lift=sin(t*1.29+i*.9-.6);
  const v=1-rest*.22;
  const a=[.63,.045,-.115][i]+sway*(i===2?.049:.072)+wind*.053+energy*.115 + rest*(i===2?.49:.12)
    +rustle*[.12,-.16,.045][i]+wag*.54;
  const L=[.93,1.19,1][i]*(1+wind*.04);
  const flip=i===2?-1:1;
  part(-18,-5+i*10,a,L*v,(.98+.03*lift)*flip*v*(i===2?(.87-rest*.36):1));
  const dx=14*pulse,dy=20*lag+6*sway-5*wind-34*wag;
  const q=new Path2D();
  q.moveTo(20,12);
  q.bezierCurveTo(-40,-20,-61,-62,-121,-67);
  q.quadraticCurveTo(-112,-69,-104,-72);
  q.bezierCurveTo(-149,-81,-182+dx*.5,-62,-214+dx*.54,-66+dy*.56);
  q.quadraticCurveTo(-204+dx*.54,-69+dy*.56,-200+dx*.54,-76+dy*.6);
  q.bezierCurveTo(-247+dx,-64+dy,-278+dx,-104+dy,-280+dx,-147+dy);
  q.bezierCurveTo(-311+dx,-97+dy,-304+dx,-53+dy,-298+dx,-33+dy);
  q.quadraticCurveTo(-308+dx,-42+dy,-310+dx,-54+dy);
  q.bezierCurveTo(-312+dx,-6+dy,-278+dx,74+dy*.4,-184,75);
  q.quadraticCurveTo(-202,81,-216,80);
  q.bezierCurveTo(-135,106,-76,62,20,20);
  q.closePath();
  const body=grad(-120,-72*flip,-136,78*flip,'#fffdee','#fff0e8','#e5d2ec','#ad92bf');
  fill(q,body);
  clipped(q,()=>{
    fill('M-320 4 C-237 124 -132 9 -67 34 Q-100 33 -138 54 Q-82 40 14 -5 L32 72 L-260 126Z','rgba(114,77,153,.2)');
    fill('M-228 -60Q-129 -84 -68 -31Q-91 -43 -134 -39Q-114 -42 -114 -46Q-193 -42 -228 -60', '#fffdfa99');
    fill('M-191 -31Q-146 -39 -111 -18Q-167 -32 -198 -18L-184 -27Z','#fffdf677');
    part(dx*.55,dy*.54);
    const cap='M-365 -222L-164 -222L-191 -58Q-204 -41 -167 -23Q-184 -23 -202 -28Q-194 -9 -177 8Q-197 6 -217 -8Q-216 17 -201 32Q-234 24 -253 5Q-256 22 -243 44Q-273 32 -285 14L-341 50Z';
    fill(cap,grad(-261,-132,-230,37,'#ffb27b','#ff553e','#e52f40','#a72956'));
    clipped(cap,()=>{
      fill('M-296 -126Q-265 -55 -219 -54L-228 -50L-181 -31Q-243 -25 -272 -61Q-259 -38 -242 -29Q-285 -44 -296 -126','#ff8460');
      fill('M-317 -170Q-280 -37 -225 -48L-147 -41L-144 -181Z','#ffd790');
      fill('M-315 -100Q-300 -9 -252 -5L-265 -17Q-204 5 -171 -4L-182 72L-338 65Z','#81265d4c');
      line('M-288 -58Q-283 -46 -269 -40','#ffdeb1',3);
      dot(-266,-35,1.8,'#fffadd');
    });
    end();
    fill('M-120 60 Q-82 28 -48 24 L-60 18 Q-40 8 6 -24L40 52Z','#a67eb260');
    line('M-133 -58 Q-117 -56 -111 -49 M-170 53 Q-144 52 -121 39', '#c19cbb',1.45);
  });
  line(q,'#5e324f',2.05);
  end();
}
function ribbon(t,wind) {
  const wave=sin(2.94*t),slow=sin(2.94*t-1);
  part(-39,-42,.07*wave);
  draw('M4 3C-18 -14 -58 -45 -68 -22Q-77 -4 -68 18Q-53 34 -35 19L-5 8Z',grad(-56,-28,-20,17,'#ff7450','#ef2e30','#921c3f'));
  fill('M-58 -16Q-31 -14 -7 5Q-32 1 -58 -16','#9d1835');
  line('M-57 -25Q-65 -3 -59 19',gold,3);
  draw('M-12 0C-24 18 -52 28 -46 41Q-32 59 -21 44L4 10Z',red);
  for(let k=0;k<2;k++){
    part(-14,6,-.19+k*.59+.1*wave+.15*wind);
    const u=wave*12, v=slow*19;
    const d='M1 -4 Q-32 16 -45 63 C-63 95 '+(-100+u)+' 94 '+(-116+v)+' 132 L'+(-88+v)+' 126 L'+(-81+v)+' 144 Q'+(-78+u)+' 117 -36 103Q-18 91 -13 56 Q-10 32 12 12Z';
    draw(d,k?grad(-8,26,-43,105,'#a82b4b','#ff4841','#d7223b'):grad(-8,26,-43,105,'#45204e','#763057','#351b43'));
    clipped(d,()=>{line('M'+(-130+v)+' 108 l58 24 M'+(-128+v)+' 102 l58 24','#ffd17a',2.3)});
    end()
  }
  end()
}

// Inverse kinematics for the planted feet. Angles here and below are measured
// from the downward vertical. The knee always bends toward the direction of travel.
function knee(x,y,u,v,a,b) {
  const d=max(1,hypot(u-x,v-y)), k=cl((a*a-b*b+d*d)/(2*d),0,a);
  const reach=sqrt(max(0,a*a-k*k)),dx=(u-x)/d,dy=(v-y)/d;
  return [x+dx*k+dy*reach,y+dy*k-dx*reach];
}
function leg(hipX,hipY,footX,footY,angle,near,t,rest,front=0,turn=0){
  const [baseX,baseY]=knee(hipX,hipY,footX,footY,114,111);
  const kx=mix(baseX,hipX+96,rest),ky=mix(baseY,near?-17:-25,rest);
  const thigh=hypot(kx-hipX,ky-hipY),shin=hypot(footX-kx,footY-ky);
  const a=atan2(hipX-kx,ky-hipY),b=atan2(kx-footX,footY-ky);
  const colors=near?['#ef9883',skin,'#fff2d6']:['#cd7274','#f8b591','#ffd7b1'];
  
  part(hipX,hipY,a,1,thigh/115);
  const top='M-24 -6C-30 20 -24 47 -19 78Q-18 97 -14 110C-13 128 8 130 13 118Q17 105 18 97C25 69 34 31 25 -6Z';
  draw(top,grad(-25,40,25,40,...colors));
  clipped(top,()=>{
    fill('M-34 -8H30L27 58 Q6 66 -4 75 L-34 90Z',near?'#db777978':'#b9536688');
    e(8,84,5,12,'#fff7c761',null,0,.2);
    fill('M-23 96Q-8 106 5 102Q-2 108 -1 118L-19 121Z','#cb667644');
    if(near){
      draw('M-27 78Q-8 85 25 74L24 85Q-11 97 -28 88Z','#472345',ink,1.4);
      line('M-25 81Q-5 88 23 78','#f7a94c',1.45);
    }
  });
  if(near){
    part(-14,86,-.14);flower(0,0,9,.45,'#cb2944');charm(0,1,4.2);end()
  }
  end();
  part(kx,ky,b,1,shin/113);
  const bottom='M-12 -4Q-13 5 -16 13C-26 39 -10 69 -9 100 L-10 116Q3 125 10 114Q7 98 12 77Q18 40 14 11Q16 3 12 -5';
  draw(bottom,grad(-16,37,15,37,...colors));
  clipped(bottom,()=>{
    fill('M-15 -1Q-9 12 9 10Q-12 16 -9 46Q-5 76 1 98L-14 112L-24 28Z','#c869773b');
    fill('M-13 98Q2 97 14 89L17 112L-13 113Z','#c55c6e4a');
    e(8,47,2.7,23,'#fff9d461',null,0,.07);
  });
  e(6,1,4.9,3.8,near?'#fff1c8':'#ffce99');
  line('M-9 92Q-1 99 10 100 M-9 101Q3 95 11 89',rose,5.25);
  line('M-9 92Q-1 99 10 100 M-9 101Q3 95 11 89','#fa4036',3);
  draw('M-11 102Q-4 107 11 102L11 109Q2 113 -11 109Z',red,ink,1.1);
  line('M-10 105Q0 109 10 105','#ffd87a',1.5);
  if(near){
    part(-9,100,.18*sin(5*t));draw('M1 1Q-21 -10 -16 -17Q-6 -19 1 1Q-16 11 -19 3Q-19 -5 1 1Z',red,rose,1.25);
    line('M-1 0Q-16 14 -11 22',rose,3.4);charm(-11,21,4);end()
  }
  end();
  part(footX,footY,angle,1-.34*front,1);
  if(turn>.03)c.scale(1-.52*turn,1);
  if(turn>.76){
    draw('M-25 7Q-29 -12 -15 -19Q5 -25 19 -12L24 8Q28 21 9 24L-16 23Q-32 19 -25 7Z',plum);
    draw('M-20 1Q-24 -10 -10 -11H17L20 8Q23 19 3 19Q-20 19 -20 1',near?skin:'#ffc29e');
    line('M-21 2Q-4 -1 20 1',red,5);line('M-19 18Q-1 24 20 18',gold,2.4);end();return
  }
  draw('M-13 12Q-15 9 -15 20Q-11 28 9 25L34 24Q43 24 40 15Q37 11 30 9Z',plum);
  line('M-12 21Q-3 25 34 21',gold,1.4);
  draw('M-9 -4L10 -5Q15 4 25 6L34 9Q41 13 36 17Q30 20 9 18Q-1 16 -10 17Q-16 10 -9 -4',near?skin:'#ffc29e');
  fill('M-8 -3Q-6 10 11 12L27 18L-9 16Q-15 10 -8 -3',near?shade:'#da7a77');
  line('M29 9Q34 10 33 12 M32 15Q36 14 36 12','#c36366',1.1);
  draw('M4 17 Q9 4 18 2Q25 6 29 18L23 18Q19 11 17 10Q12 11 11 18Z',red,ink,1.4);
  line('M7 17Q12 5 18 5',gold,1.7);
  flower(17,7,5,.25);end()
}
// Bodice and obi. The origin is the head centre, hips at y=208.
function blouse(t,breath) {
  const cloth=grad(-45,94,43,142,'#fffbee','#fffbf3','#f9e8e4','#ccb3d5');
  const throat='M-13 31Q-9 55 -20 61L-45 67Q-58 72 -55 98L-40 115L-33 149L40 150L49 112Q59 88 45 69L22 62Q11 56 13 33Z';
  draw(throat,grad(-18,50,5,123,'#ffb79b',skin,'#ffe3bd',shade));
  clipped(throat,()=>{
    fill('M-33 32L34 37L10 56L-15 67Z',shade);
    fill('M35 64Q49 82 40 103L57 104V64Z','#e9897b75');
    line('M-24 71Q-13 71 -6 76M19 75Q21 71 30 71','#cf6d6d',1.1);
    fill('M13 85Q21 91 17 104Q23 95 23 89Q18 91 13 85','#dd8679');
    e(-13,82,5,1.8,'#fff5dc',null,0,.2);e(31,81,3.5,1.45,'#fff5dc');
  });
  draw('M-15 53Q0 61 15 53L16 59Q0 67 -16 59Z',plum,ink,1.1);
  line('M-14 56Q2 63 15 56','#e8983a',1.15);charm(2,65,6);
  const right='M42 67Q42 80 22 103L-29 147L31 164L44 138C69 117 63 96 53 89L52 76Z';
  draw(right,cloth);
  clipped(right,()=>{
    fill('M60 103Q49 135 12 117L-1 153L57 160Z','#b392b8');
    fill('M40 77Q41 92 21 112L-16 149L-27 133L29 69Z',red);
    line('M47 70Q43 97 24 117L5 143',rose,2.7);
    line('M49 73Q47 97 29 116L8 145',gold,1.8);
    flower(51,105,6,-.2,'#fcc26d','#d54c52');
  });
  const left='M-44 78Q-17 84 2 96Q24 108 38 139L40 158L-36 162Q-34 141 -48 121Q-53 96 -44 78Z';
  draw(left,cloth);
  clipped(left,()=>{
    fill('M-54 76Q-37 84 -33 113Q-18 146 16 117Q5 136 -19 138Q-16 141 26 137L33 159L-48 167Z','#d4b8d3');
    fill('M-46 105Q-34 131 -10 135L-47 134Z','#a982ae');
    fill('M-55 82Q10 96 30 148L56 148L27 90L-47 65Z','#ed3037');
    line('M-49 87Q7 102 23 144',rose,2.2);line('M-50 90Q1 103 20 142',gold,2.2);
    line('M-23 88Q15 102 36 146','#ff8a59',1.45);
    flower(-19,111,8,.4,'#ffc471','#e75559');
    flower(-29,118,4,.8,'#ec7375');
  });
  const sash='M-39 137Q2 144 40 135L44 178Q-2 193 -45 182Z';
  draw(sash,grad(-38,161,39,161,'#2a1832','#633252','#34203c'));
  clipped(sash,()=>{
    line('M-43 142 Q-1 152 47 140M-45 177Q0 185 50 171','#cc794a',3.3);
    for(let i=-42;i<45;i+=14){
      line('M'+i+' 152l7 6l-7 6l-7 -6Z','#a55b6b',.9);
    }
    line('M-43 157Q5 167 49 150M-44 166Q13 159 48 167','#d14a37',5.3);
    line('M-43 157Q5 167 49 150M-44 166Q13 159 48 167','#ffca5f',2.2);
    line('M-44 173Q-6 180 47 168','#ae2f42',4);
  });
  part(12,161);
  draw('M0 -12L15 0L0 13L-15 0Z',gold,ink,1.6);draw('M0 -8L9 0L0 9L-9 0Z','#168d89',ink,1.4);dot(-1,-3,2,'#bffff3');end()
}
function skirt(t,wind,energy,rest) {
  const v=sin(2.2*t)*2.5+energy*6*sin(t*7)+4*wind;
  part(-1,-33,0,1+rest*.22,1-rest*.25);
  const skirt='M-39 -2Q-53 10 -69 52Q-78 76 '+(-96-v)+' 77 Q-90 86 -64 87Q-51 99 -31 94Q-6 105 16 96Q56 99 63 86Q88 83 '+(87+v)+' 76 Q70 74 66 50Q56 18 39 -6Q9 2 -39 -2Z';
  draw(skirt,grad(-60,28,57,38,'#a81c47','#f23033','#ff6950','#d52639','#af1844'));
  clipped(skirt,()=>{
    fill('M-38 -3Q-54 37 -7 33L-33 40Q-11 48 21 36Q32 37 58 26L44 -19Z','#96183c52');
    fill('M-34 24Q-49 64 -80 83L-55 92Q-41 73 -34 24M-10 24Q-16 83 -39 103L-28 107Q-13 98 -10 24M19 19Q18 84 10 102L26 104Q25 51 19 19M43 32Q53 74 68 90L55 103Q44 67 43 32','#8f173d');
    fill('M-26 23Q-32 78 -52 86L-38 89Q-24 67 -26 23M4 33L-7 88L4 88Z M30 21Q33 78 44 87L53 79Q41 65 30 21','#ff8261b3');
    const strip='M-101 70Q-11 109 97 65';
    line(strip,'#791942',13);line(strip,'#ffe09a',4.3);line(strip,'#e9984a',1.5);
    line('M-97 56Q-6 95 94 52','#ffc774',1.5);
    flower(-54,57,9,.28);flower(-40,51,5,-.4);flower(-39,66,4,-.7);
    flower(45,61,7,.4);flower(57,52,4.2,0);
    flower(5,68,5.2,.24,'#ffe49e');
    line('M5 38Q0 60 11 63M24 49Q30 60 24 68','#ffd38d',1.45);
  });
  part(-39,1,.08*sin(t*3));
  line('M0 0Q-9 22 -1 37M0 0Q-20 23 -16 46',plum,4);
  line('M0 0Q-9 22 -1 37M0 0Q-20 23 -16 46',gold,1.8);
  charm(-1,37,6);charm(-16,46,5.5);flower(-1,6,9,.5,'#fff0c1');end();
  end()
}

// Arm poses contain upper arm, forearm and wrist angles, plus hand shape.
const poses={
  hang:[.19,.25,.13,'loose'], hip:[-.72,.92,.72,'loose'], 
  shy:[-.1,2.50,2.76,'loose'], cheek:[.75,3.04,3.18,'loose'],
  grip:[.37,1.92,1.84,'fist'], far:[1.18,1.84,1.72,'fist'],
  spell:[.57,2.14,1.58,'palm'], reach:[1.28,1.44,1.55,'palm'],
  lift:[1.7,2.52,1.76,'palm'], up:[2.34,2.99,2.90,'open'],
  raise:[1.92,2.94,2.5,'fist'], point:[1.07,1.05,1.14,'point'],
  tea:[.36,2.66,1.83,'palm'], sip:[.75,3.54,1.68,'palm'],
  shade:[1.99,3.51,4.52,'loose'], wave:[1.37,2.88,2.8,'open'],
  back:[-1.09,-1.47,-1.76,'loose'], throw:[1.6,2.09,2.0,'open'],
  out:[-.83,-1.28,-1.14,'loose'], fist:[-.16,2.12,2.26,'fist'],
  yawn:[-.28,2.73,2.66,'fist'], fan:[-.06,2.04,2.17,'fist'],
  waist:[.32,1.44,1.65,'fist'], surprise:[-.8,-2.36,-2.8,'open']
};
function pose(p){
  if(typeof p==='string')return poses[p]||poses.hang;
  return p || poses.hang;
}
function blend(a,b,f){
  a=pose(a);b=pose(b);
  return [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f),f<.53?a[3]:b[3]];
}
function hand(shape){
  if(shape==='fist'){
    draw('M-7 -4Q-9 1 -11 9C-12 15 -11 22 -6 22Q-3 26 2 24Q7 24 8 20Q13 19 11 12L9 1L6 -3Z',skin,ink,1.65);
    fill('M-9 9Q-6 17 10 15Q10 25 0 23Q-12 26 -9 9',shade);
    line('M-6 17L-6 21M1 18L1 23M7 17L7 20',rose,1.1);
    draw('M7 0Q15 6 12 14Q8 16 6 10L0 8Q-4 5 1 4L6 4',skin,ink,1.3);
    return;
  }
  if(shape==='palm'){
    draw('M-7 -4C-9 5 -10 19 -8 26Q-1 35 6 34Q8 33 4 29L-1 23L3 15L10 22Q15 24 14 19L10 8L6 2L5 -4',skin,ink,1.55);
    line('M-4 25Q-1 30 3 32M-7 26Q-6 30 -1 32','#c26d68',1);
    fill('M-6 -1Q-4 13 -7 25Q-10 15 -6 -1',shade);return;
  }
  if(shape==='open'){
    draw('M-7 -3L-10 6L-17 16Q-17 22 -13 19L-9 16L-9 30Q-8 35 -5 32L-4 20L-2 36Q1 40 3 35L3 20L6 33Q10 36 11 30L8 16L12 24Q16 26 16 21L11 7L7 -3',skin,ink,1.55);
    line('M-8 10Q-3 11 -3 15M-1 17L6 12','#e39180',1.1);
    return;
  }
  if(shape==='point'){
    draw('M-7 -3Q-11 5 -10 16Q-10 22 -5 21Q-2 26 3 23L4 36Q7 43 10 35L9 13Q15 10 10 4L6 -3',skin,ink,1.55);
    line('M4 23V15M-4 21V15M9 13L-3 12Q-6 8 0 7',rose,1.15);
    return;
  }
  draw('M-7 -4Q-8 8 -6 17L-6 27Q-4 32 -1 31Q3 37 6 33Q9 35 10 31L8 16Q14 21 15 15L9 4L7 -4',skin,ink,1.6);
  line('M-1 30L-2 20M5 32L2 19M8 16L5 12','#b66569',1.15);
}
function armPoints(x,y,p){
  const [a,b,w,shape]=pose(p);
  const u=x+sin(a)*71,v=y+cos(a)*71;
  const r=u+sin(b)*66,s=v+cos(b)*66;
  return {x,y,u,v,r,s,a,b,w,shape,cx:r+sin(w)*14,cy:s+cos(w)*14}
}
function arm(z,near,t,wind){
  const {x,y,u,v,r,s,a,b,w,shape}=z;
  part(x,y,-a,1,z.upper||1);
  draw('M-14 3C-14 -18 13 -18 15 1C19 22 14 45 12 69Q12 82 0 82Q-13 81 -13 67Q-18 25 -14 3Z',grad(-16,0,14,0,shade,skin,'#ffe9c8'));
  fill('M-11 25Q-1 38 14 28L11 71Q-7 79 -11 67Z','#cf726c5e');
  e(6,5,4,2.5,'#fff6df');
  // Detached shrine sleeves with split trailing cloth, suspended from an arm band.
  const length=11*sin(t*2.9+.45*a)+8*wind;
  draw('M-18 20Q-2 25 17 18L19 33Q-1 41 -19 34Z',grad(-19,25,18,23,'#a11c42',red,'#f46b4b'),ink,1.5);
  line('M-17 26Q-4 31 16 24',gold,2.25);
  const sleeve='M-18 34 Q0 39 17 32Q18 53 24 74Q5 86 -29 76Q-22 60 -18 34Z';
  draw(sleeve,grad(-26,45,19,51,'#aa8caf','#fff2e1','#fffdf0'));
  line('M-15 40Q-21 62 -20 68M-9 44L-9 58','#d6b1c7',2);
  line('M-26 71Q-4 78 22 69',red,4);
  end();
  const clothX=u-10*cos(a),clothY=v+8*sin(a);
  part(clothX,clothY,.15*sin(t*2.65+a)+.21*wind+.2*sin(a));
  const drape='M-15 -12Q-15 36 '+(-36-length*.55)+' 74 Q-12 94 18 89Q26 65 21 24L13 -12Z';
  draw(drape,grad(-21,51,24,40,'#d7c3db','#fff9ec','#fff7eb','#e4cddd'),ink,1.65);
  clipped(drape,()=>{
    fill('M-19 -3Q8 2 -12 54Q7 35 5 20Q-5 72 -12 75Q8 53 10 14L18 60L22 4Z','#cfaecd');
    line('M-48 61Q-5 87 27 72',rose,12);line('M-48 61Q-5 87 27 72',red,8);
    line('M-48 61Q-5 87 27 72',gold,2.2);line('M-41 53Q-6 75 29 62',rose,1.4);
    flower(3,53,8,.35,'#eb5141','#ffd053');flower(-9,57,4,.9,'#ffb056');
    fill('M-28 -18H26V9Q5 22 -22 5Z','#8f6682b8');
  });
  line('M-16 -8Q-8 0 14 -6',rose,2);
  end();
  part(u,v,-b,1,z.lower||1);
  draw('M-12 -3C-15 16 -9 44 -7 65L7 65C10 42 17 13 12 -3Q8 -13 0 -12Q-11 -12 -12 -3Z',grad(-12,33,12,33,shade,skin,'#ffe9d0'),ink,1.75);
  fill('M-11 2Q-8 -3 11 5Q8 -11 -3 -10Q-10 -9 -11 2','#f5a78b');
  line('M-9 47Q0 52 9 47',rose,3.6);line('M-9 47Q0 52 9 47',gold,1.7);
  end();
  part(r,s,-w);hand(shape);end();
  part(r,s,-b);
  draw('M-10 -12Q0 -8 10 -12L9 0Q-1 5 -10 0Z',plum,ink,1.4);
  line('M-9 -6Q0 -2 9 -6',gold,2.1);dot(1,-5,2.35,'#fb5146',rose,.9);
  end();
}
function makeRig(t,o){
  const wind=o.wind??.28, pace=o.walk||0, phase=o.step??t*7;
  const breath=sin(t*2.62)+.19*sin(t*5.2);
  const jump=o.jump||0, rest=o.rest||0, energy=o.energy||0;
  const front=o.pivot||0,heel=o.lockFeet||0;
  let hipX=(o.sway||0)+4.8*heel*sin(2*phase-.2)+sin(t*1.35)*2.8+3*pace*sin(phase);
  let hipY=-251+1.6*breath+6*pace*cos(2*phase)+9*pace+(o.bend||0)-jump+rest*161;
  const lean=(o.lean||0)+.023*heel*sin(phase-.58)+.017*sin(t*1.53)+pace*.09;
  const tilt=(o.tilt||0)+.023*sin(2.4*t-.4);
  const shoulders=-208+breath*1.9;
  const stepX=66*pace*cos(phase);
  const feet=[1,-1].map((s,i)=>{
    const moving=max(0,-s*sin(phase))*pace;
    const ang=moving*.53+(jump>0?cl(jump/100)*.36:0);
    return {
      x:mix(s*(30+(o.stance||0))*(1-pace*.78)+s*stepX,hipX+21*s-14,rest),
      y:-26-moving*36-jump*(i?.86:1.04)-rest*(i?17:22)-7*sin(PI*rest),
      a:ang+rest*1.26,
    };
  });
  if(heel>0){
    // During support the sandal travels backwards one stride relative to
    // the moving waist. During recovery the heel lifts before the toe.
    for(let i=0;i<2;i++){
      const q=(((phase/PI+i)%2)+2)%2,air=max(0,q-1);
      const swing=air*air*(3-2*air);
      const step=.5-min(1,q)+swing;
      const foot=feet[i],a=heel*(1-rest)*(1-front);
      foot.x=mix(foot.x,step*(o.stride||142)+(i?-1:1)*6,a);
      foot.y=mix(foot.y,-26-39*sin(PI*air)**1.37-jump,a);
      foot.a=mix(foot.a,sin(PI*air)*(.27+.48*cos(PI*air)),a);
    }
  }
  if(front){
    feet[0].x=mix(feet[0].x,28,front);
    feet[1].x=mix(feet[1].x,-29,front);
    feet[1].y=mix(feet[1].y,-26,front);
    hipX+=(feet[1].x-hipX)*.27*front
  }
  if(o.seaTurn){
    const turn=cl(o.seaTurn),lift=sin(PI*turn);
    feet[0].x+=20*turn-14*lift;feet[0].y-=10*turn+47*lift;
    feet[0].a-=.37*lift+.15*turn;feet[1].a+=.13*lift;
    hipX+=12*turn-17*lift;
  }
  if(o.watchStep){
    const high=cl(o.watchStep);
    feet[0].x+=35*high;feet[0].y-=77*high;
    feet[0].a-=.27*high
  }
  if(o.deckSlope)for(const foot of feet){
    foot.y+=foot.x*o.deckSlope;
    foot.a+=Math.atan(o.deckSlope)
  }
  let lead=blend(o.lead||'spell',[-.11-.83*cos(phase),.71-.95*cos(phase),.69-.92*cos(phase),'loose'],pace*.89*(1-(o.lockLead||0)));
  let near=blend(o.near||'hip',[-.19+.86*cos(phase),.58+.86*cos(phase),.59+.86*cos(phase),'loose'],pace*.88);
  lead[0]+=.032*sin(2.14*t);lead[1]+=.033*sin(2.54*t+.2);
  near[0]+=.026*sin(2.33*t);near[1]+=.03*sin(2.33*t-.8);
  if(front){
    lead=blend(lead,[.4,-.14,-.27,'loose'],front);
    near=blend(near,[-.4,.14,.27,'loose'],front)
  }
  const R=armPoints(43+7*front,82,lead),L=armPoints(-45-5*front,82,near);
  if(o.sip){
    // Foreshortening as the elbow comes forward, with the palm under the cup.
    const f=o.sip;
    R.u=mix(R.u,64,f);R.v=mix(R.v,131,f);
    R.w=mix(R.w,1.72,f);
    R.cx=mix(R.cx,26,f);R.cy=mix(R.cy,73,f);
    R.r=R.cx-sin(R.w)*14;R.s=R.cy-cos(R.w)*14;
    R.a=atan2(R.u-R.x,R.v-R.y);
    R.b=atan2(R.r-R.u,R.s-R.v);
    R.upper=hypot(R.u-R.x,R.v-R.y)/71;R.lower=hypot(R.r-R.u,R.s-R.v)/66;
  }
  const at=(x,y)=>[hipX+cos(lean)*x-sin(lean)*(shoulders+y),hipY+sin(lean)*x+cos(lean)*(shoulders+y)];
  return {hipX,hipY,lean,tilt,shoulders,feet,R,L,at,wind,energy,rest,pace,breath};
}
function drawKohaku(ctx,x,y,s,t,o={}){
  c=ctx;
  let {hipX,hipY,lean,tilt,shoulders,feet,R,L,at,wind,energy,rest,pace,breath}=makeRig(t,o);
  const dir=o.dir||1;
  const head={...o,tilt:tilt+lean,wind};
  const world=(u,v)=>[x+dir*s*u,y+s*v];
  const loc=(u,v)=>world(...at(u,v));
  const pts={
    lead:loc(R.cx,R.cy),near:loc(L.cx,L.cy),head:loc(0,0),chest:loc(0,105),
    ear:loc(50,-77),feet:world(0,0), mouth:loc(15,30),hand:loc(R.cx+11,R.cy-6)
  };
  if(o.measure)return pts;
  part(x,y,0,s*dir,s);
  c.lineJoin=c.lineCap='round';
  if(o.shadow!==false){
    e(-124,-2,237-rest*44,24,'#70234817');e(-52,2,142,15,'#72284821');
    e(-97,4,113,9,'#8139631e');
    for(let i=0;i<2;i++){
      const landing=cl(1-(abs(feet[i].y+26)-21*rest)/61);
      e(feet[i].x+8+rest*31,-2*rest,38+42*rest,7+2*rest,'rgba(78,34,64,'+(landing*.22)+')')
    }
  }
  part(hipX,hipY,lean*.41+(o.tailAngle||0));
  if(o.tailTurn!=null)part(0,0,0,o.tailTurn,1);
  for(let i=2;i>=0;i--){
    if(i===2&&o.cuddle)part(0,0,-.8*o.cuddle,1-.78*o.cuddle,1-.4*o.cuddle);
    const fan=o.pivot||0;
    if(fan){
      // Fan the plumes around the hips. The middle plume sweeps behind
      // the shoulders while the two outer tips trade sides at the pivot.
      const sweep=fan*[.13,1.34,2.77][i];
      part(0,0,sweep,1-.23*sin(PI*fan),1-.16*fan)
    }
    tail(t,i,energy,wind,rest,o.rustle,o.wag?.[i]||0);
    if(fan)end();
    if(i===2&&o.cuddle)end()
  }
  if(o.tailTurn!=null)end();
  part(0,-6*rest,.28*rest,1-.16*rest);ribbon(t,wind);end();end();
  if(o.afterTails){
    c.save();c.scale(dir/s,1/s);c.translate(-x,-y);o.afterTails(pts);c.restore();
  }
  for(let i=0;i<2;i++){
    const f=feet[i];leg(hipX+(i?-21:20),hipY+3,f.x,f.y,f.a,!!i,t,rest,o.pivot||0,cl(((o.seaTurn||0)-i*.42)*1.78))
  }
  part(hipX,hipY,lean);
  part(0,shoulders);
  if(!o.back){part(0,44,tilt);c.translate(0,-44);drawHairBack(c,t,head);end()}
  if(!o.leadFront)arm(R,false,t,wind);end();
  part(0,0,-.8*lean);skirt(t,wind,energy,rest);end();
  part(0,shoulders);
  if(o.pivot)part(0,0,0,1+.145*o.pivot,1);
  blouse(t,breath);
  globalThis.IslandSeasons?.scarf(c,'kohaku',t);
  if(o.pivot)end();
  if(!o.handFront)arm(L,true,t,wind);
  part(0,44,tilt,o.headTurn??1,1);c.translate(0,-44);drawHead(c,t,head);end();
  if(o.handFront)arm(L,true,t,wind);
  if(o.leadFront)arm(R,false,t,wind);
  end();end();end();return pts;
}
globalThis.drawKohaku=drawKohaku;
globalThis.mixArm=blend;
})();
