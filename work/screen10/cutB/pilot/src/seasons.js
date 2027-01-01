// Four seasons painted in the coordinate system of each of the six plates.
// The day painting gives the silhouette of the blossom clusters. Reuse that
// silhouette at dusk and at night so the tree keeps all its pen strokes.
(()=>{
'use strict';
const {sin,cos,min,max,abs,PI,floor}=Math,tau=PI*2;
const frac=x=>x-floor(x),seed=i=>frac(7464.11*sin(i*7.433+1.314));
const clamp=x=>max(0,min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const envelope=(x,a,b)=>ease(x/a)*ease((1-x)/b);
const tint=(o,d,s,n)=>'rgb('+[16,8,0].map(k=>Math.round((d>>k&255)*o.day+(s>>k&255)*o.sunset+(n>>k&255)*o.night))+')';
const layouts=[
 {w:1672,h:941,crop:[0,0,683,374],k:1,tree:[0,0],flower:[460,533],horizon:460,
  lanterns:[[462,303,56],[524,329,72],[582,335,50]],fallen:[[299,716],[398,691],[488,724],[550,697]],
  radiance:[414,476],beach:[283,643,558,589],rocks:[1544,611]},
 {w:2172,h:724,crop:[446,61,570,265],k:.7,tree:[546,55],flower:[880,423],horizon:375,
  lanterns:[[865,274,45],[905,285,58],[946,290,38]],fallen:[[754,543],[825,528],[881,549],[919,531]],
  radiance:[841,391],beach:[750,493,935,457],rocks:[1567,477]}
];
function at(c,x,y,angle=0,k=1,ky=k){c.save();c.translate(x,y);if(angle)c.rotate(angle);if(k!==1||ky!==1)c.scale(k,ky)}
function path(c,p,fill,line,width=1){
 const q=typeof p==='string'?new Path2D(p):p;
 if(fill){c.fillStyle=fill;c.fill(q)}
 if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(q)}
}
function oval(c,x,y,w,h,fill,a=0){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()
}
function glow(c,x,y,r,color,strength){
 if(strength<.005)return;
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color);g.addColorStop(1,color+'00');
 c.save();c.globalAlpha*=strength;oval(c,x,y,r,r,g);c.restore()
}
function gradient(c,x,y,X,Y,...colors){
 const g=c.createLinearGradient(x,y,X,Y);
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
 return g
}
function sparkle(c,x,y,r,fill){
 if(r<.2)return;
 at(c,x,y,0,r);
 path(c,'M-1 0Q-.08 -.1 0 -1.6Q.08 -.1 1 0Q.08 .08 0 1.6Q-.09 .08 -1 0',fill);
 c.restore()
}
function surface(w,h){
 if(typeof OffscreenCanvas==='function')return new OffscreenCanvas(w,h);
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas
}
// Shade, indirect light, direct light and rim colors. The brightness within
// a single branch comes from the current painting, not from the day mask.
const colors={
 summer:[
  [0x113849,0x126256,0x299451,0x83c845,0xddf682,0xfffee1],
  [0x261842,0x374340,0x5d762b,0xb5aa29,0xffd95c,0xfffda4],
  [0x10113e,0x10385e,0x17606e,0x339487,0x80cec0,0xd1ffec]],
 autumn:[
  [0x581d38,0xa41f22,0xe54416,0xff871a,0xffc634,0xfff4a8],
  [0x56103e,0x94112b,0xd42a17,0xfe630c,0xffba24,0xfff998],
  [0x230f40,0x501040,0x96193a,0xd33c38,0xff8e43,0xffd87a]],
 winter:[
  [0x344c86,0x627cbd,0x92b2ea,0xc3e6ff,0xe9f9ff,0xfffefd],
  [0x2a295c,0x5b4b92,0x9e81b0,0xe2bdd0,0xffe6ca,0xffffed],
  [0x151d59,0x334187,0x5876c2,0x93afeb,0xd0e7ff,0xfffdea]]
};
function ramp(stops){
 const data=new Uint8ClampedArray(256*3);
 for(let i=0;i<256;i++){
   const h=i*(stops.length-1)/255,j=min(floor(h),stops.length-2);
   for(let p=0;p<3;p++){
     const shift=16-8*p;
     data[3*i+p]=(stops[j]>>shift&255)*(1-h+j)+(stops[j+1]>>shift&255)*(h-j)
   }
 }
 return data
}
function stencil(day,layout){
 const [x0,y0,w,h]=layout.crop;
 const c=surface(w,h).getContext('2d',{willReadFrequently:true});
 c.drawImage(day,-x0,-y0);
 const d=c.getImageData(0,0,w,h).data;
 // Tiny painted highlights can be as white as the clouds. Accept a highlight
 // only when there are real cherry blossoms in its immediate neighborhood.
 const stride=w+1,area=new Uint32Array(stride*(h+1));
 for(let y=0;y<h;y++){
   let row=0;
   for(let x=0;x<w;x++){
     const i=4*(y*w+x),r=d[i],g=d[i+1],b=d[i+2];
     if(r>115&&r-g>21&&b>=g&&r+10>b)row++;
     area[(y+1)*stride+x+1]=area[y*stride+x+1]+row
   }
 }
 const mask=new Uint8ClampedArray(w*h),mottle=new Int8Array(w*h);
 for(let y=0;y<h;y++){
   const top=max(y-8,0)*stride,bottom=min(y+9,h)*stride;
   for(let x=0;x<w;x++){
     const j=y*w+x,i=4*j,r=d[i],g=d[i+1],b=d[i+2];
     const l=max(x-8,0),u=min(x+9,w);
     const nearby=area[bottom+u]-area[top+u]-area[bottom+l]+area[top+l];
     if(!nearby)continue;
     const pink=ease((r-67)/40)*ease((b-g+21)/20)*ease((r-g+2)/16);
     const white=ease((r-190)/45)*ease((b-150)/55)*ease(nearby/16);
     const edge=ease((r-b+75)/75);
     mask[j]=255*max(pink,white)*edge;
     // Keep patches of dark and light foliage several leaf-widths apart.
     mottle[j]=10*sin(.035*x+.084*y)+11*cos(.058*x-.036*y)+5*cos(.32*y-.25*x)
   }
 }
 return {mask,mottle}
}
function colorTree(c,layout,stencil,season,tone){
 const [x0,y0,w,h]=layout.crop,{mask,mottle}=stencil;
 const tree=c.getImageData(x0,y0,w,h),d=tree.data,palette=ramp(colors[season][tone]);
 const low=[76,44,16][tone],gain=[1.43,1.3,1.29][tone];
 for(let j=0;j<w*h;j++){
   if(!mask[j])continue;
   const i=j*4,f=mask[j]/255;
   const value=(d[i]*.32+d[i+1]*.53+d[i+2]*.15-low)*gain;
   const v=3*min(255,max(0,Math.round(value+mottle[j]*(season==='winter'?.31:season==='autumn'?1.91:1))));
   for(let k=0;k<3;k++)d[i+k]+=(palette[v+k]-d[i+k])*f
 }
 c.putImageData(tree,x0,y0);
 if(season==='winter')return;
 // Long pointed cherry leaves break up the round flower clusters. Pick the
 // pigments from under each stroke so even wet dark branches keep their light.
 const stops=colors[season][tone].map(s=>'#'+s.toString(16).padStart(6,'0'));
 const leaf=new Path2D('M0 0Q5 -5 14 0Q6 5 0 0');
 for(let i=0;i<2700;i++){
   const x=floor(seed(i*7+1)*w),y=floor(seed(i*7+2)*h),j=y*w+x;
   if(mask[j]<230)continue;
   const v=4*j;
   const shade=clamp((d[v]*.38+d[v+1]*.5+d[v+2]*.12)/(tone===2?156:249));
   const col=1+floor(3*shade);
   at(c,x+x0,y+y0,1.5+cos(i*9)*1.6,layout.k*(.39+seed(i*7)*.69));
   c.globalAlpha=.41;c.fillStyle=stops[col-1];c.fill(leaf);
   c.translate(0,-1.7);c.rotate(-.16);
   c.fillStyle=stops[col+1];c.fill(leaf);
   c.restore()
 }
}
function snow(c,layout,tone){
 const wide=layout===layouts[1],k=layout.k;
 const [deep,pen,shade,ice,light,rim]=colors.winter[tone].map(v=>'#'+v.toString(16).padStart(6,'0'));
 // A double scalloped lip catches sunlight along the edge of settled snow.
 const cap=(xs,h)=>{
   const top=[],bottom=[],lit=[];
   for(let i=0;i<xs.length-2;i+=2){
     const x=xs[i],y=xs[i+1],dx=xs[i+2]-x,dy=xs[i+3]-y,n=Math.ceil(Math.hypot(dx,dy)/(6*k));
     for(let j=0;j<n;j++){
       const a=j/n,px=x+a*dx,py=y+a*dy;
       const f=Math.min(1,Math.sqrt((i+a*2)*2),Math.sqrt((xs.length-2-i-a*2)*2));
       const d=h*f*(.68+.46*seed(px+py));
       top.push([px,py-d*.62]);lit.push([px,py-d*.3]);bottom.push([px,py+d*.58])
     }
   }
   const end=xs.slice(-2);top.push(end);bottom.reverse();lit.reverse();
   const bank=(p,s)=>{
     const q=new Path2D();q.moveTo(...p[0]);
     for(let i=1;i<p.length-1;i++){
       const a=p[i],b=p[i+1];q.quadraticCurveTo(...a,(a[0]+b[0])/2,(a[1]+b[1])/2)
     }
     q.lineTo(...p[p.length-1]);q.closePath();path(c,q,s)
   };
   c.save();c.translate(0,1.7*k);bank(top.concat(bottom),deep+'be');c.restore();
   bank(top.concat(bottom),shade);
   bank(top.concat(bottom.map(([x,y])=>[x,y-2.6*k])),light);
   bank(top.concat(lit),rim)
 };
 const icicle=(x,y,n)=>{
   for(let j=0;j<n;j++){
     const h=(4+17*seed(x+j))*k;
     at(c,x+j*k*5,y,0,k,h);
     path(c,'M-2 0L0 1L2 0Z',ice);
     path(c,'M-1 0L0 .89L1 0Z',rim);
     c.restore()
   }
 };
 if(!wide){
   icicle(202,432,5);icicle(414,436,5);icicle(276,424,3);
   cap([178,421,196,414,216,401,239,390,273,387,296,380,322,377,343,376,374,388,393,407,422,423,447,428],12);
   cap([181,421,200,430,232,426,254,427,281,421,321,403,339,400,358,403,392,425,418,433,444,431],9);
   cap([209,365,225,373,255,375,292,371,322,362,345,351,354,350],9);
   cap([45,390,60,366,93,344,128,298,145,288,174,284,213,289,241,284,260,271],9);
   cap([330,250,354,242,391,254,406,265,448,270],6);
   cap([19,620,64,567,87,549,110,537,143,536,167,546,186,567],15);
   cap([46,551,78,516,126,502,147,481,170,499,222,518],10);
   cap([1521,619,1540,597,1560,591,1577,598,1596,619],11);
   cap([1488,616,1501,609,1519,614],6);
   cap([281,556,382,555,401,553],6);
   cap([303,576,356,573,394,573],7);
   cap([328,592,390,589,406,588],6)
 }else{
   icicle(702,363,4);icicle(833,369,4);
   cap([685,349,699,345,718,333,738,330,771,325,790,323,808,325,836,348,860,355],8);
   cap([688,350,708,361,734,355,758,354,782,340,795,337,814,344,836,360,859,359],6);
   cap([707,317,728,324,749,322,769,317,796,306,802,305],7);
   cap([601,334,616,314,634,309,667,279,688,273,715,276,744,264],6);
   cap([566,488,610,444,639,427,661,428,677,438,688,456],10);
   cap([604,435,632,404,655,394,671,379,716,410],8);
   cap([1544,480,1566,464,1581,465,1594,482],8);
   cap([1524,480,1533,474,1544,477],5);
   cap([756,439,816,438,830,436],4);
   cap([765,451,811,448,834,448],4);
   cap([780,464,811,461,840,460],5)
 }
 // Frost around the base of the tree and windblown patches just past the steps.
 const [x,y,X,Y]=layout.beach;
 for(let layer=0;layer<3;layer++){
   for(let j=0;j<220;j++){
     const f=seed(j*5),r=seed(j*5+4),z=k*(2+r*r*24);
     const cx=x+(X-x)*f-128*k*seed(7*j+4),cy=y+(Y-y)*f+22*k*(r-.5);
     if(layer===0)oval(c,cx,cy,z+2*k,z*.31,pen+'4d');
     if(layer===1)oval(c,cx,cy-z*.11,z,z*(.22+.16*seed(j+1)),ice);
     if(layer===2)oval(c,cx-z*.07,cy-z*.23,z*.93,z*.27,light)
   }
 }
 for(let i=0;i<118;i++){
   const f=seed(i+103),cx=x-78*k+(X-x)*f+57*k*sin(6*i),cy=y+(Y-y)*f+14*k*cos(i*7.1);
   oval(c,cx,cy,k*(1+13*seed(i)),k*(.3+1.6*seed(i*2+9)),rim+'be',-.14)
 }
 for(const [x,y] of layout.fallen){
   oval(c,x,y,10*k,4*k,ice);oval(c,x-k,y-k,8*k,3*k,light);
   oval(c,x+8*k,y+2*k,3*k,k,rim)
 }
 const [lx,ly]=layout.radiance;
 glow(c,lx,ly,108*k,'#ffb545',[.12,.34,.56][tone])
}
function paint(source,layout,mask,season,tone){
 const {w,h,horizon}=layout;
 const canvas=surface(w,h),c=canvas.getContext('2d',{willReadFrequently:true});
 c.drawImage(source,0,0,w,h);
 colorTree(c,layout,mask,season,tone);
 if(season==='winter'){
   c.fillStyle=gradient(c,0,0,0,h,'#95cdef24','#9ad9ef30','#86b7e729','#7fa1fe26');
   c.fillRect(0,0,w,h);
   snow(c,layout,tone)
 }else{
   c.fillStyle=season==='autumn'?gradient(c,0,0,0,horizon*1.35,'#99418b13','#ffac5c17','#ff871516'):
     gradient(c,0,horizon,0,h,'#23edb804','#16df910a','#07b4bc11');
   c.fillRect(0,0,w,h)
   const red=season==='autumn';
   layout.fallen.forEach(([x,y],j)=>{
     const stops=colors[season][tone];
     leaf(c,x,y,layout.k*1.04,(j%2?1:-1)*.84,.39,red,
       '#'+stops[j%2+2].toString(16).padStart(6,'0'),.94)
   })
 }
 return canvas
}
// Replace just the painted sun with a strip of the same horizontal
// cloud bands. The live sun and halo can then sink behind the mountains.
const cloudBands=new WeakMap();
function dusk(sunset){
 let tile=cloudBands.get(sunset);
 if(tile)return tile;
 tile=surface(112,112);
 const g=tile.getContext('2d'),sx=sunset.width/1920,sy=sunset.height/1080;
 g.drawImage(sunset,1069*sx,395*sy,45*sx,112*sy,0,0,112,112);
 g.globalCompositeOperation='destination-in';
 const feather=g.createRadialGradient(56,56,25,56,56,52);
 feather.addColorStop(0,'#fff');feather.addColorStop(.4,'#ffffff95');feather.addColorStop(1,'#fff0');
 g.fillStyle=feather;g.fillRect(0,0,112,112);
 // Finish the repair on the opaque painting, before it is mixed with
 // daylight. A fully opaque orange patch would otherwise show on blue sky.
 const result=surface(sunset.width,sunset.height),r=result.getContext('2d');
 r.drawImage(sunset,0,0);r.drawImage(tile,1097*sx,395*sy,112*sx,112*sy);
 cloudBands.set(sunset,result);
 return result
}
const cache=new WeakMap(),outgoing=new WeakMap();
let winter=false;
function plates(stages,o,old=false){
 const season=o.season;
 const dayPlate=stages[o.panorama?3:0];
 if(!old){
   winter=season==='winter';
   if(!o.previousSeason)outgoing.delete(dayPlate)
 }
 if(!Object.hasOwn(colors,season))return stages;
 const wide=!!o.panorama,base=wide?3:0,day=stages[base];
 if(!day)return stages;
 const layout=layouts[+wide];
 const store=old?outgoing:cache;
 let entry=store.get(day);
 if(!entry){
   entry={mask:cache.get(day)?.mask??stencil(day,layout)};
   store.set(day,entry)
 }
 if(entry.season!==season){
   if(!old&&o.previousSeason===entry.season&&entry.result)outgoing.set(day,{...entry});
   entry.season=season;entry.result=stages.slice();entry.done=0
 }
 for(let i=0;i<3;i++){
   const index=base+i,weight=i===0?o.day:i===1?o.sunset:o.night;
   if(weight<=.00001||entry.done&(1<<i)||!stages[index])continue;
   entry.result[index]=paint(stages[index],layout,entry.mask,season,i);
   entry.done|=1<<i
 }
 return entry.result
}
// The glass furin, its clapper and the paper strip move on separate pivots.
// The inked fish on the bell is only a few pixels wide in panorama mode.
function bell(c,t,o,layout){
 const [x,y]=layout.lanterns[1],wind=o.wind;
 const breeze=.065+.31*wind+.12*sin(2.6*t+.86)+.044*sin(4.3*t);
 const tilt=-.36*breeze-.063*sin(2.51*t);
 at(c,x,y,tilt,layout.k);
 path(c,'M0 -4V48',null,'#30214d',1.8);
 c.translate(0,51);
 path(c,'M-17 11C-21 -23 20 -23 17 11Q2 18 -17 11Z',
   gradient(c,-17,0,17,0,'#2ea9d5bd','#aeefffc9','#84e1ecc0','#3978afc2'),'#393157',1.3);
 path(c,'M-15 5Q-11 0 -7 5T1 5T9 5T16 5',null,'#f8fffc',1.35);
 path(c,'M-3 -3Q2 -9 8 -3Q2 2 -3 -3L-9 0V-7Z','#f84a45','#b32749',.58);
 oval(c,5,-4,.8,.8,'#331834');
 path(c,'M-13 0Q-10 -10 -4 -10',null,'#fffafa',2.4);
 oval(c,0,11,16,2.7,'#2464a7c8');
 path(c,'M-17 10Q-6 15 16 11',null,'#f1ffff',1.2);
 at(c,0,8,-breeze-.13*cos(t*4.4));
 path(c,'M0 0V24',null,'#352245',1.3);
 oval(c,0,5,3.8,4,'#352443');oval(c,-1,4,2,2,'#fecf5f');
 at(c,0,24,-breeze-.21*sin(t*4.9),.77+.23*sin(t*4),1);
 path(c,'M-6 0H6L7 35L0 32L-5 36Z','#fff2c9','#ad624e',1);
 path(c,'M-5 2H5V31L0 29L-4 32Z','#e9384d');
 path(c,'M-3 15L0 10L3 15L0 19Z','#ffd25b');
 path(c,'M-3 24H4M-2 26H4',null,'#ffe4b3',1);
 c.restore();c.restore();c.restore()
}
function lantern(c,t,o,layout,i){
 const [x,y,length]=layout.lanterns[i],wind=clamp(o.wind),k=layout.k;
 const swing=-.132*wind+(.021+.057*wind)*sin(2.4*t+i*.47)+.011*sin(t*4.7);
 const bright=o.night+.69*o.sunset,pulse=bright*(.88+.08*sin(4*t+i)+.04*sin(8*t+i*3));
 at(c,x,y,swing);
 path(c,'M0 -6V'+length,null,'#3f223a',1.5*k);
 c.translate(0,length);c.scale(k,k);
 glow(c,0,0,73,'#ff912a',pulse*.57);
 const gold='#ffd272',ink='#622138';
 at(c,0,14,swing*2.7-.12*wind+.08*sin(4*t+i));
 path(c,'M0 0V7M-2 9L-4 19M0 10V21M2 9L4 18',null,'#e7352c',2);
 oval(c,0,7,3.5,3.5,gold);
 c.restore();
 const body='M-10 -15Q-23 -1 -11 14Q0 21 11 14Q23 -1 10 -15Q0 -20 -10 -15Z';
 path(c,body,gradient(c,-17,0,17,0,'#bc142f','#fd5722',i===1?'#ffc949':'#ff9b40','#f63624','#b70d38'),ink,1.8);
 c.save();c.clip(new Path2D(body));
 glow(c,0,0,23,'#fff48c',pulse);
 for(let y=-13;y<=13;y+=4)
   path(c,'M-17 '+y+'q17 4 34 0',null,'#98213560',.85);
 c.restore();
 path(c,'M-10 -10Q-13 -6 -12 -3',null,'#fff1c8',1.9);
 for(let s of [-1,1]){
   oval(c,0,s*16,10.4,3.2,'#45213c');oval(c,0,s*16-1,8.1,.86,gold)
 }
 for(let j=0;j<5;j++)oval(c,3*cos(j*tau/5),3*sin(j*tau/5)+2,2.35,1.6,'#ffeeb8',j*tau/5);
 oval(c,0,2,1.43,1.43,ink);
 glow(c,0,0,32,'#ffbd50',pulse*.53);c.restore()
}
function butterflies(c,t,o,layout){
 const day=(1-o.night)*(1-o.squall);
 if(day<.01)return;
 for(let i=0;i<2;i++){
   const k=layout.k,beat=t*(17.15+1.67*i),u=frac(t/(22+4.4*i)+i*.55);
   const v=envelope(u,.21,.23),s=u*tau;
   const turn=sin(beat)*v;
   const x=layout.flower[0]+k*(36*i+v*(38+108*sin(s)+21*cos(s*3.3)));
   const y=layout.flower[1]+k*(21-7*i-v*(94+41*cos(s*2.14)+14*sin(s*4.9)+3.6*turn));
   at(c,x,y,.54*cos(s)-.23*v,k*(1.02-.27*i));
   c.globalAlpha=day*.96;
   for(let side of [-1,1]){
     const opening=.31+.23*turn+.41*(1-v)+v*.42*abs(cos(beat));
     at(c,0,0,0,(opening+side*.044)*side,1);
     path(c,'M0 0C11 -17 17 -8 9 0Q14 5 7 6Q2 5 0 0Z',i?'#fff16c':'#47ddff','#4a3465',1.5);
     oval(c,7,-4,4,1.4,'#fffdb9',-.54);
     oval(c,6,2,2,1.4,'#ffe5f0');
     c.restore()
   }
   oval(c,0,0,1.5,5,'#40244b');c.restore()
 }
}
function fireflies(c,t,o,layout){
 const light=(o.night+.24*o.sunset)*(1-o.squall);
 if(light<.02)return;
 const [x,y]=layout.beach;
 c.save();
 for(let i=0;i<22;i++){
   const age=t*(.035+.035*seed(i))+.6587*i,f=frac(age),n=floor(age)*22+i;
   const pow=light*envelope(f,.23,.33)*(.52+.48*cos(2*t+3.1*i))**1.63;
   if(pow<.02)continue;
   const px=x+layout.k*(540*seed(n+9)-165+32*cos(.74*t+i));
   const py=y-layout.k*(42+196*f+12*sin(1.43*t+i)+36*seed(5*n+2));
   const r=layout.k*(1.32+1.6*seed(n+47));
   c.globalAlpha=pow;
   glow(c,px,py,8.2*r,i%3?'#effa46':'#56ffb7',.56);
   oval(c,px,py,r,r,i%3?'#ffff9a':'#cefff3')
 }
 c.restore()
}
// A falling leaf tilts edge-on, lands, tumbles once, then rests. The same
// world clock drives the moving shadow under it and the autumn lanterns.
const maple=new Path2D('M0 4L-6 5L-5 3L-10 0L-6 -1L-7 -7L-3 -4L0 -11L3 -4L7 -7L6 -1L10 0L5 3L6 5Z');
const green=new Path2D('M0 6Q-10 -3 0 -11Q11 -3 0 6Z');
function leaf(c,x,y,r,turn,roll,red,color,a){
 if(a<.018)return;
 at(c,x,y,turn,r,r*(.11+.89*abs(roll)));
 c.globalAlpha*=a;
 path(c,red?maple:green,color,red?'#872b3499':'#0638327d',.94);
 path(c,'M0 -9L.5 9',null,'#ffe895',1);
 if(red)path(c,'M-7 0L0 3L7 0M-5 -4L0 1L5 -4',null,'#ffe292',.8);
 c.restore()
}
function foliage(c,t,o,layout,front){
 const red=o.season==='autumn',wind=clamp(o.wind);
 const palette=red?[
   tint(o,0xf14c15,0xff5d0b,0xcd3638),tint(o,0xffac20,0xffbe28,0xff9726),
   tint(o,0xd03117,0xe33622,0xc43254),tint(o,0xfa7f1a,0xff8826,0xe45221)]:
   [tint(o,0x88ba25,0xad9840,0x2a9582),tint(o,0x308948,0x667143,0x17616c)];
 const k=layout.k;
 if(!front&&o.hatGust>0&&o.hatGust<4.2){
   for(let i=0;i<23;i++){
     const v=(o.hatGust-.64*seed(i+11))/(2.22+1.12*seed(i+27));
     if(v<=0||v>=1)continue;
     const f=4.83*v+i;
     const x=layout.tree[0]+k*(464+185*seed(i+74)+423*v+29*sin(7*v+i));
     const y=layout.tree[1]+k*(313+91*seed(i+21)+153*v-97*sin(PI*v)+43*cos(f));
     leaf(c,x,y,.67*k,1.25*sin(f),cos(8*v+i),red,palette[i%palette.length],envelope(v,.1,.4))
   }
 }
 const count=front?(red?4:1):(red?23:6);
 const drift=front?1.57:1;
 for(let i=0;i<count;i++){
   const m=front?i+99:i;
   const time=t/((front?17:11)+6.28*seed(m))+.61803*m,f=frac(time),n=m+floor(time)*341;
   const flight=front?1:.75,fall=clamp(f/flight),rest=ease((f-flight+.05)/.11);
   const a=envelope(f,.08,.17)*(front?.76:.95);
   const wobble=sin(fall*PI),beat=t*(1.2+seed(m+5)) + m;
   const tilt=.79*cos(beat)+.19*sin(beat*2.38)+fall*tau;
   const x0=layout.tree[0]+k*(71+453*seed(n*7+2)),y0=front?-60:layout.tree[1]+k*(105+128*seed(n*3+9));
   const dx=(front?layout.w*.93:430*k)*(.34+seed(n*4+7));
   const x=x0+dx*fall+k*drift*wobble*(29*wind+44*sin(beat)+24*sin(beat*.41))+(front&&i%2===1?-layout.w*.41:0);
   const floorY=front?layout.h+41:layout.beach[1]+k*(5+35*seed(n+88));
   const y=y0+(floorY-y0)*fall-k*drift*wobble*(27*cos(beat-.4)+10*sin(beat*2)+31*wind)-k*8*sin(PI*clamp((f-flight)/.045));
   const r=drift*k*(.36+.44*seed(n*12+1)),color=palette[i%palette.length];
   if(!front&&floorY-y<58)oval(c,x+3,floorY,9*r,2*r,'#73214329');
   const corridor=front?ease((x/layout.w-.08)*10)*ease((.88-x/layout.w)*10)*ease((y/layout.h-.15)*8)*ease((.86-y/layout.h)*9):0;
   leaf(c,x,y,r,tilt*(1-rest)+rest*seed(n+3),cos(beat*1.6)*(1-rest)+rest*.41,red,color,a*(1-corridor))
 }
}
function flakes(c,t,o,layout,front){
 const {w,h,k}=layout;
 const count=front?18:192;
 const intensity=(.7+.3*sin(t*.091))*(1-o.squall);
 c.save();
 for(let i=0;i<count;i++){
   const j=i+(front?500:0),z=seed(j+16);
   const time=t/((front?9.5:15.7)+(1-z)*(front?6:15))+.618034*j,f=frac(time),n=j+floor(time)*871;
   const a=envelope(f,.06,.12)*intensity*(.41+.58*z);
   if(a<.02)continue;
   const turn=t*(.67+.78*z)+i;
   const x=frac(seed(n*9+1)+f*.26+(17*cos(turn)+28*sin(.37*turn)+18*o.wind)/w)*w;
   const y=h*(1.06*f-.03)+k*5*cos(turn*.79);
   const r=k*(front?2.3+4*z:1+1.71*z);
   const protect=front?ease((x/w-.11)*9)*ease((.89-x/w)*9)*ease((y/h-.19)*7)*ease((.9-y/h)*9):0;
   c.globalAlpha=a*(1-protect)*ease(min(x,w-x)/10);
   if(front&&i%3===0){
     at(c,x,y,turn*.34,r);
     c.strokeStyle='#f8fdff';c.lineWidth=.21;c.beginPath();
     for(let p=0;p<6;p++){
       c.moveTo(0,0);c.lineTo(1.45,0);c.moveTo(1.17,-.37);c.lineTo(.82,0);c.lineTo(1.17,.37);c.rotate(PI/3)
     }
     c.stroke();c.restore()
   }else{
     oval(c,x,y,r,r*1.18,'#f4fcff',-.34);
     if(z>.85)oval(c,x,y,r*1.7,r*1.7,'#e1faff54')
   }
 }
 c.restore()
}
function begin(c,o){
 const layout=layouts[+!!o.panorama];
 c.save();c.lineJoin=c.lineCap='round';
 if(!o.panorama)c.scale(1920/layout.w,1080/layout.h);
 return layout
}
function garden(c,t,o){
 const layout=begin(c,o);
 if(o.season==='spring')butterflies(c,t,o,layout);
 if(o.season==='summer'){
   bell(c,t,o,layout);fireflies(c,t,o,layout);
   foliage(c,t,o,layout,false)
 }
 if(o.season==='autumn'){
   for(let i=0;i<3;i++)lantern(c,t,o,layout,i);
   foliage(c,t,o,layout,false)
 }
 if(o.season==='winter'){
   flakes(c,t,o,layout,false);
   const [x,y]=layout.beach,[rx,ry]=layout.rocks;
   for(let i=0;i<16;i++){
     const bright=max(0,sin(t*(1.55+.72*seed(i))+i*3.76))**9;
     const px=i===0?rx:x+layout.k*(362*seed(i+3)-92);
     const py=i===0?ry-11*layout.k:y-(px-x+39*layout.k)/5;
     sparkle(c,px,py,bright*5.7*layout.k,'#fffdee')
   }
 }
 c.restore()
}
function air(c,t,o,no,age){
 if(o.season==='spring')return;
 const dive=o.trip?o.diveMask:no===70?ease((age-6.23)/3.55):
    no===71?(o.source===70?1:ease((age-1.38)/2.95))*(1-ease((age-20.24)/2.34)):0;
 if(dive>.4)return;
 const layout=begin(c,o);
 if(o.season==='winter')flakes(c,t,o,layout,true);
 else foliage(c,t,o,layout,true);
 c.restore()
}
// Knit scarves follow each character's own rig. The neck and loop turn with
// the body, while each striped end flutters from a pin at the knot.
function scarf(c,who,t){
 if(!winter)return;
 const fox=who==='kohaku',crab=who==='kani';
 const [ink,shade,mid,bright]=who==='sumi'?
    ['#542143','#a21743','#e6384a','#ff7354']:['#252245','#106073','#12a8ae','#64e3de'];
 const wool='#fff4c9',k=fox?1:crab?.62:1.55;
 at(c,0,fox?58:crab?-16:54,0,k,k*(fox?1:crab?.57:.56));
 c.lineJoin=c.lineCap='round';
 const tail=(x,angle,length)=>{
   at(c,x,4,angle,1,length);
   path(c,'M-8 0L7 1Q1 23 10 41L-6 44Q-15 26 -8 0Z',mid,ink,2.4);
   path(c,'M-10 5Q-11 27 -6 43L-1 42Q-8 25 -4 5Z',shade);
   path(c,'M-8 33L5 30M-7 38L7 35',null,wool,2.5);
   for(let j=0;j<4;j++)path(c,'M'+(j*4-4)+' '+(44-j)+'l1 5',null,wool,2.3);
   c.restore()
 };
 tail(-26,1.52+.19*sin(3.13*t),fox?1.64:crab?.84:.74);
 tail(-26,.47+.14*sin(3.13*t-.7),fox?.86:crab?.53:.51);
 const collar=fox?'M-40 -9C-24 -16 29 -15 39 -10':'M-40 -12C-18 -4 23 -4 39 -12';
 path(c,collar+'Q47 5 38 14Q6 29 -29 18Q-48 12 -40 -9Z',
    gradient(c,0,-13,0,20,bright,mid,mid,shade),ink,2.8);
 path(c,'M-38 -3Q-7 18 39 1M-38 4Q-4 23 38 8',null,wool,2.6);
 path(c,'M-38 11Q-8 26 36 13',null,shade,2);
 oval(c,-25,7,10,12,ink,-.41);oval(c,-25,6,8.5,10,mid,-.41);
 oval(c,-27,2,4.7,2.7,bright,-.6);
 if(fox){
   oval(c,21,11,7.6,7.6,ink);oval(c,21,11,6,6,'#ffb134');oval(c,19,9,2,2,wool);
   path(c,'M19 13L23 13M21 13V16',null,ink,1.7)
 }
 c.restore()
}
globalThis.IslandSeasons={plates,garden,air,scarf,dusk};
})();
