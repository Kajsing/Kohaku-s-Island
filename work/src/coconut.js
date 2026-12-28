// The front step and hinge are contact points in world coordinates.
// The whole house sits behind the friends. Day counts come from the diary.
(()=>{
const {sin,cos,PI,max,min}=Math;
const soft=x=>(x=max(0,min(1,x)),x*x*(3-2*x));
const bark='#50293b',gold='#ffd36d',ivory='#fff1bc';
function paint(g,sec,o,no,age){
 const w=o.world||{},story=o.trip?-1:no;
 const built=story===82||story===109,level=max(w.home||0,+built);
 if(!level)return;
 const t=sec,sky=o.night||0,wind=o.wind??.25;
 const ramp=(a,b)=>soft((age-a)/(b-a)),arrival=o.trip?.story===76&&w.nightbook===1?soft(o.trip.age/1.49):1;
 const opening=story===82?1-ramp(12.38,12.57)+ramp(20.42,20.93)-ramp(22.48,23.18):
   story===109?ramp(3.12,3.8)-ramp(4.8,5.5)+ramp(12.6,13.3)-ramp(14.55,15.2):0;
 const inside=story===109?ramp(4.25,4.76)-ramp(13.13,13.77):0;
 const halo=(x,y,r,p)=>{if(p<.001)return;
   g.save();g.globalAlpha*=p;g.globalCompositeOperation='lighter';
   const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#ffb72bce');q.addColorStop(.51,'#ff7b2249');q.addColorStop(1,'#ff8e0300');
   g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
 };
 const path=(d,f,s=bark,b=2)=>{
    const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=b;g.stroke(p)}
 };
 const line=(d,col,width)=>path(d,null,col,width);
 const oval=(x,y,a,b,col,stroke,width=1.6,tilt=0)=>{
    g.beginPath();g.ellipse(x,y,a,b,tilt,0,2*PI);
    if(col){g.fillStyle=col;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
 };
 const grad=(x,y,u,v,...colors)=>{const p=g.createLinearGradient(x,y,u,v);colors.forEach((v,i)=>p.addColorStop(i/(colors.length-1),v));return p};
 const part=(x,y,a=0,w=1,h=w)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(w,h)},end=()=>g.restore();
 part(1258,718);
 g.lineCap='round';g.lineJoin='round';
 if(arrival<1){g.globalAlpha*=arrival;g.translate(0,-29*sin(PI*arrival))}
 oval(0,0,93,13,'#6b284129');oval(4,-2,73,9,'#43143458');
 // Slender mast and a sewn swallowtail.
 part(-16,-75,.034*sin(1.7*t));
 line('M0 5V-58',bark,5);line('M0 4V-58',gold,2.4);oval(0,-58,3.7,3.7,ivory,bark);
 const f=4*sin(4*t)+wind*4;
 path('M1 -54Q13 -60 30 -51L52 '+(-53+f)+'L43 '+(-42+f)+'L53 '+(-30+f)+' Q24 -27 17 -34Q10 -38 1 -33Z','#da3e3a',bark,1.8);
 line('M4 -51Q13 -56 25 -49',ivory,1.4);
 oval(19,-43,6,3.8,ivory);line('M12 -43l-4 -5m18 6 4 -3M14 -40l-3 2m12 -1 3 2',ivory,2.2);end();
 // Fibrous shell, warm reflected sand underneath, little coconut eyes.
 const dome='M-63 -3Q-83 -21 -74 -55Q-67 -86 -37 -92Q-15 -104 14 -95Q56 -92 73 -55Q84 -23 62 -2Q3 10 -63 -3Z';
 path(dome,grad(-56,-86,31,2,'#ffcb71','#c77637','#975038','#763849','#50233a'),bark,3.4);
 g.save();g.clip(new Path2D(dome));
 for(let j=-9;j<=9;j++){
   const k=j*9,d='M'+(j*2)+' -96Q'+(k*.87)+' -79 '+k+' -50Q'+(k*1.14)+' -29 '+(.94*k)+' 1';
   line(d,j%2?'#77312681':'#ffb45867',2.2+sin(j*3));
 }
 line('M-65 -65Q-38 -99 5 -94','#ffe691',3);
 line('M-72 -12Q-15 9 71 -12','#ec804a',5);end();
 for(const [x,y,a] of [[-9,-81,-.6],[5,-77,.4],[-3,-69,.2]])oval(x,y,4.7,3.4,'#65313c','#ffc473',1.8,a);
 // Window. A tiny bed and an amber lamp arrive with the second visitor.
 const lamp=level>=2||inside?.34+.59*sky+.07*sin(3*t):.1*sky;
 const greet=story===109?ramp(10.21,10.72)-ramp(12.54,12.97):0;
 part(-44,-43,0,1+.17*inside);
 halo(0,0,49+38*inside,lamp*.66+.31*inside);
 oval(0,0,19,19,'#e6974e',bark,3);
 oval(0,0,15,15,level<2&&!inside?'#462a49':grad(0,-14,0,13,'#ffffcb','#ffcf4d','#fd7039'),bark);
 g.save();g.beginPath();g.arc(0,0,14.4,0,2*PI);g.clip();
 if(inside){
   g.save();g.translate(-3*greet,(1-inside)*28+4+1.4*sin(4*t));
   const shade='#481935';oval(0,0,8,5,shade);
   for(const i of [-1,1]){
     oval(i*3,-4,2.7,2.7,shade);
     const dy=-4+1.15*sin(t*3+i)-greet*(i===1?10:1);
     line('M'+(i*5)+' 1L'+(i*10)+' '+dy,shade,2.5);
     oval(i*10,dy,3,3.7,shade)
   }line('M0 -4q-4 -6 -6 -5M0 -4q0 -6 5 -5',shade,2.2);g.restore()
 }else if(level>=2&&!inside)line('M-16 9H16','#b14a34',6);
 if(level>=3)for(const d of [-1,1]){
   part(0,0,0,d,1);
   g.translate(5*inside,0);const v=sin(3*t)*wind;
   path('M19 -17H2Q4 -6 '+(12+2*v)+' 1Q9 9 8 15H20Z','#cb354b','#892748',1);
   line('M6 -15L12 -4M10 3L15 3',ivory,1.6);end()
 }
 g.restore();
 if(greet>0){
   part(10,4,-.54+.53*sin((age-10.25)*7),greet);
   line('M-2 2Q3 -4 1 -16','#511d36',4);
   path('M0 -12Q-10 -15 -5 -25L0 -20L6 -28Q11 -15 0 -12Z','#f25430','#641d2f',1.9);
   line('M-4 -21L-3 -18',ivory,1.7);end()
 }
 if(!inside)line('M0 -14V14M-14 0H14','#883649',2.1);
 line('M-18 17H18',bark,6);line('M-18 16H18',gold,3);end();
 path('M-23 0V-29Q-23 -56 0 -54Q23 -56 23 -29V0Z','#f3ac50',bark,3.2);
 const door='M-18 -1V-27Q-18 -48 0 -48Q18 -48 18 -27V-1Z';
 path(door,level>1?grad(0,-40,0,0,'#592349','#b9583e','#ffc553'):'#4a2840',bark,2);
 if(opening>0){
   path('M-18 -2L-32 19L19 21L18 -2Z','#ffee8140',null);halo(0,-5,40,.35*opening)
 }
 part(-18,-1,0,1-1.82*opening,1);g.translate(18,1);
 path(door,grad(-8,-43,21,-4,'#9bede0','#49b2ac','#247583','#225068'),bark,2);
 for(let i=-1;i<=1;i++)line('M'+(i*8)+' -43V-3','#336274',1.4);
 line('M-14 -10H15M-14 -30H14','#1e4859',5);line('M-14 -11H15M-14 -31H14','#50b9ac',2);
 oval(0,-35,4,4,gold,bark);oval(11,-19,4.5,5.2,gold,bark);oval(11,-19,1.6,2,bark);end();
 path('M-27 -2H27L31 5H-29Z','#de9863',bark,2);line('M-23 0H23',ivory,2);
 // A projecting peg just the right size for his shell crown.
 line('M43 -41l5 4 7 -9',bark,6);line('M43 -41l5 4 7 -9','#fec55a',2.6);
 if(story!==107&&story!==82&&w.crown>=0&&!o.crowned&&!o.keepCrown){
   part(49,-42,.16);
   path('M-14 2L-17 -12L-7 -5L0 -16L7 -5L17 -12L14 2Z',gold,bark,1.8);
   line('M-13 0H13','#de7325',3);oval(0,-5,2.8,3.4,'#26c8fd',bark,1.2);end()
 }
 if(level>=4){
   part(83,-22,.07);
   line('M0 21V-9',bark,7);line('M-.5 21V-9','#ee9c56',3.3);
   path('M-18 -1V-14Q-18 -24 -8 -24H12Q19 -24 19 -15V-2Z','#d9383c',bark,2.5);
   path('M-17 -2V-16Q-11 -28 -4 -16V-2Z','#842939',bark,1.3);
   if(w.mailDay>0)path('M-21 -10H-4V0H-21Z M-21 -10L-12 -4 -4 -10',ivory,bark,1.1);
   line('M7 -10V-32H15',gold,3.3);end()
 }
 for(let i=0;i<5;i++){
   part(40+6*i,-1,-.85+.43*i+.09*sin(i+sec*2));
   path('M0 0Q-11 -19 0 -24Q10 -12 0 0Z',i%2?'#60b758':'#299775','#355147',1.4);end()
 }
 if(level>=5||inside){
   part(0,-59,.035*sin(t*2.7));
   line('M-10 -1Q0 -13 10 -1','#f5d992',1.5);
   halo(0,0,48,sky*.64);oval(0,0,8,9,'#ea502c',bark,2);
   oval(0,0,5,7,'#ffcf53');line('M-5 9H5M-5 -9H5',bark,3.4);end();
   halo(-44,-43,72,sky*.32)
 }
 end()
}
globalThis.KaniHome=paint
})();

