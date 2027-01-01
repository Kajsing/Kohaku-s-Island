// Persistent props in the same 1920 × 1080 sand coordinates as the cast.
(()=>{
'use strict';
const {sin,cos,PI}=Math,ink='#42233e';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
function draw(c,time,o,index,age,reefOnly=false){
 const w=o.world;if(!w)return;
 // Leave the play area legible when the game spans the full beach. The
 // memories recede as the tiles arrive and regain their colour on exit.
 const room=(start,end)=>o.trip?0:ease((age-start)/1.6)*ease((end-age)/1.45);
 const tiles=index===30?room(.7,18.96):0;
 const pan=index===33?room(11.9,19.65):0;
 const castlePlay=index===98?room(.05,32):index===120?room(.05,20.87):index===124?room(.05,23.89):index===122?room(.05,18.9):index===50?room(.05,23.5):index===17?room(.04,23.96):index===16?room(.75,18.75):0;
 const scale=Math.min(.57,o.actorScale),sway=sin(time*2.7)*.043+sin(time*.88)*.085+(w.breeze-.5)*.24;
 c.save();c.lineCap=c.lineJoin='round';
 const shape=(d,f,b=ink,width=3)=>{
   const p=new Path2D(d);
   if(f){c.fillStyle=f;c.fill(p)}if(b){c.strokeStyle=b;c.lineWidth=width;c.stroke(p)}
 };
 const oval=(x,y,r,h,col,rot=0,border=null,pen=3)=>{
   c.beginPath();c.ellipse(x,y,r,h,rot,0,PI*2);c.fillStyle=col;c.fill();
   if(border){c.strokeStyle=border;c.lineWidth=pen;c.stroke()}
 };
 function leaf(x,y,a,s,dark=false){
   c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
   shape('M0 0Q-40 -35 -10 -79L1 -104Q42 -39 0 0Z',dark?'#228477':'#7fc957','#184e52',4);
   shape('M0 -4Q-4 -46 1 -87',null,dark?'#a1cf65':'#f3ed98',3);
   c.restore()
 }
 // The boot sprouts in three stages. The flower nods in the same gusts as the palm.
 if(!reefOnly&&w.age>=0&&!(index===1&&!o.trip)){
   c.save();c.translate(442,756);c.scale(scale*1.35,scale*1.35);
   oval(2,1,62,10,'#48243965');c.translate(0,-42);
   drawProp(c,'boot',0,0,1.16,0,time);
   if(w.sprout>.003){
     c.translate(-18,-40);c.scale(w.sprout,w.sprout);c.rotate(sway);
     shape('M0 0Q-21 -48 8 -93',null,'#204038',10);
     shape('M0 0Q-21 -48 8 -93',null,'#8bd36f',5);
     leaf(-4,-13,-1.05,.5,true);leaf(-6,-34,1.11,.63);leaf(1,-64,-.83,.42);
     if(w.bloom>.01){
       c.translate(8,-94);c.scale(w.bloom,w.bloom);
       for(let j=0;j<6;j++){c.rotate(PI/3);oval(0,-18,11,16,j%2?'#ff8b89':'#ffc0a8',0,'#742951',2.4)}
       oval(0,0,14,14,'#ffd344',0,'#922f47');oval(-3,-4,6,5,'#fff6b8')
     }
   }
   c.restore()
 }
 if(w.arrival>0&&(reefOnly||!o.reefLight)){
   const f=w.arrival,v=1-f,g=w.growth;
   const x=1512+177*v,y=750+112*v-14*Math.sin(PI*f)+6*v*sin(time*4);
   c.save();c.translate(x,y);c.scale(scale,scale);c.globalAlpha*=ease(f*4);
   if(reefOnly){
     // The reef lifts the palm with it. Leave only the top fronds peeking out.
     const r=ease((o.reefLight-.1)/.83);
     c.translate(-22*r/scale,-Math.max(0,240-39*g-305*(1-r))/scale)
   }
   oval(0,0,74,13,'#62284066');oval(0,-3,58,7,'#e5af78');
   c.save();c.translate(0,-34);c.rotate(6*v-.3);
   oval(0,0,52,40,'#764138',0,ink,6);oval(-3,-5,46,32,'#b46437');
   shape('M-34 -21Q-13 -40 17 -26M-39 -8Q-21 -30 -4 -28',null,'#e6a965',4);
   for(const [x,y] of [[15,-11],[29,-3],[14,6]])oval(x,y,5,6,'#442034');
   c.restore();
   if(g>0){
     c.translate(0,-55);c.rotate(.66*sway+.065);
     const shoots=Math.min(1,g*4.6),height=g*216;
     c.save();c.scale(shoots,g);
     shape('M-14 3Q9 -118 29 -218L51 -220Q19 -112 16 3Z','#af6440','#4f2c3b',5);
     for(let j=1;j<=6;j++){const v=j/7;shape('M'+(-11+41*v)+' '+(-212*v)+'q10 10 24 0',null,'#ffb96a',5)}
     c.restore();
     c.translate(39*g,-height);c.scale(.48+.57*g,.48+.57*g);
     for(const [j,a] of [-1.98,1.88,-1.39,1.13,-.54,.35].entries()){
       c.save();c.rotate(a+sway*(j%3)*.65);c.scale(shoots,shoots*(1+.4*g));
       shape('M0 0Q-52 -77 8 -153Q6 -132 29 -95L12 -106L34 -81L36 -53L18 -65L31 -45Q28 -17 0 0Z',j<2?'#217563':j%2?'#4bad65':'#94ca5c','#15504b',4.5);
       shape('M0 -6Q-10 -64 9 -130',null,'#f3e4a5',3.6);c.restore()
     }
     if(w.ageDays>4)leaf(-2,-24,-.12+sway,2.1*ease(w.ageDays-4));
     if(g>.83)for(let j of [-1,1])oval(j*18,16,19,23,'#f8a531',j*.38,ink,4)
   }
   c.restore()
 }
 if(reefOnly){c.restore();return}
 // The castle has the exact silhouette, scale and position of the final pose in story 36.
 if(w.castle>.001&&(index!==35||o.trip)&&globalThis.kaniCastle){
   c.save();
   c.globalAlpha*=1-Math.max(.88*tiles,.88*pan,castlePlay);
   if(w.wash>0){c.translate(1320,825);c.scale(1+.26*(1-w.castle),.1+.9*w.castle);c.translate(-1320,-825);c.globalAlpha*=Math.min(1,w.castle*2)}
   globalThis.kaniCastle(c,1320,825,o.actorScale,1,time);c.restore();
   if(w.wash>0){
     const roll=ease(w.wash/2.5),crest=roll*ease((6.4-w.wash)/3.6);
     const width=72+176*scale;
     c.save();c.globalAlpha*=crest;
     c.translate(1320,878-57*roll+7*sin(time*2.7));
     c.scale(width/120,1);
     shape('M-122 5Q-71 -34 -35 -11Q-2 -34 22 -13Q72 -27 124 6Q22 -1 0 19Q-54 -1 -122 5Z','#8df5ffd9','#fffde8',5);
     for(let j=0;j<14;j++){
       const z=(w.wash+.37*j)%1.3/1.3;
       oval(14*(j-7)+17*sin(j*6)*z,-9-(27+12*sin(j*3.1))*4*z*(1-z),3*(1-z),4*(1-z),'#ffffee')
     }
     c.restore()
   }
   if(w.wash>0)for(let j=0;j<14;j++){
     let d=(w.wash-j*.27)/4.21;if(d<=0||d>=1)continue;
     oval(1320+(j-7)*10+41*d,822+18*d+sin(11*d+j)*4,12*Math.sin(PI*d),2.1,j%2?'#fcda9a':'#fff9e6')
   }
 }
 c.restore()
}
globalThis.paintKeepsakes=draw
})();
