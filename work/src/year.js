// All dates are local to the visitor. The rare encounters use accumulated
// playback time so closing the file for a few days does not skip one.
(()=>{
'use strict';
const {sin,cos,PI,max,min,floor}=Math,tau=PI*2;
const clip=x=>max(0,min(1,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
const frac=x=>x-floor(x),seed=i=>frac(14565.7*sin(i*25.39+65));
const seasons=['winter','spring','summer','autumn'];
function settings(raw){
 const s=raw||{};
 return {
  size:Number.isInteger(s.size)&&s.size%5===0&&s.size>=20&&s.size<=100?s.size:30,
  season:seasons.includes(s.season)?s.season:'auto',
  pace:['quiet','lively'].includes(s.pace)?s.pace:'normal',
  light:[1,2,3].includes(s.light)?s.light:0,eco:s.eco===true
 }
}
function season(choice,wall=Date.now()){
 return seasons.includes(choice)?choice:seasons[floor(((new Date(wall).getMonth()+1)%12)/3)]
}
const rarities=[['bottle',4260,7331,34],['turtles',8030,12019,32],['skyFox',12640,17417,24],['eclipse',16249,29927,38]];
function at(world,wall,choice){
 const d=new Date(wall),md=100*(d.getMonth()+1)+d.getDate();
 const time=d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000;
 const festival=md===101?'newYear':md===214?'hearts':md===1031?'pumpkins':[1224,1225].includes(md)?'lanterns':'';
 const result={season:season(choice,wall),festival,wonder:'',progress:0};
 if(md===101&&time<60)return {...result,wonder:'fireworks',progress:time/60,midnight:true};
 if(festival&&world.sec%300<24)return {...result,wonder:festival==='newYear'?'fireworks':festival,progress:world.sec%300/24};
 for(const [wonder,start,period,duration] of rarities){
   const f=((world.sec+world.seed-start)%period)/duration;
   if(f>=0&&f<1&&world.sec+world.seed>=start)return {...result,wonder,progress:f}
 }
 return result
}
function eclipseLight(o){
 const p=o.world.progress;
 if(!o.fixedLight){
   const f=ease(p*6)*ease((1-p)*6);
   o.day+=f*(1-o.day);o.sunset*=1-f;o.night*=1-f
 }
}
function disk(c,x,y,rx,ry,col,edge,width=1,angle=0){
 if(rx<=0||ry<=0)return;
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);
 if(col){c.fillStyle=col;c.fill()}
 if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
}
function flare(c,x,y,r,color,a){
 if(r<.1||a<.001)return;
 c.save();c.globalAlpha*=a;
 const fill=c.createRadialGradient(x,y,0,x,y,r);
 fill.addColorStop(0,color);fill.addColorStop(1,color+'00');
 c.fillStyle=fill;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function ribbon(c,x,y,len,rot,col,w){
 c.save();c.translate(x,y);c.rotate(rot);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.57,len*.13,len,0);
 c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();c.restore()
}
function lights(c,sec,p,type){
 const warm='#ffd382';
 for(let i=0;i<10;i++){
   const k=frac(p*1.6+i*.1),x=770+1050*seed(i)+29*sin(sec*.93+i),y=511-545*k;
   const s=(.64+.73*seed(i+4))*ease(k*5)*ease((1-k)*6);
   if(s<.01)continue;
   c.save();c.translate(x,y);c.rotate(.14*sin(2*sec+i));c.scale(s,s);
   flare(c,0,0,62,'#ffc177',.6);
   if(type==='hearts'){
     c.fillStyle=['#ff9193','#ffe8cb','#fc6393'][i%3];
     c.fill(new Path2D('M0 17 C-42 -12 -10 -32 0 -12 C12 -32 39 -10 0 17Z'))
   }else if(type==='pumpkins'){
     for(const side of [-1,1,0])disk(c,side*10,0,12,17,'#fc9133','#95304a',1.7);
     c.fillStyle='#62294a';c.fill(new Path2D('M-16 -2L-10 -9L-4 -1Z M16 -2L10 -9L4 -1Z M-12 5Q0 15 12 5L4 6L2 4L-1 7Z'));
     ribbon(c,-3,-17,9,-1.34,'#5e7d48',5)
   }else{
     disk(c,0,0,16,24,'#ed4b41','#8e293e',2);
     disk(c,0,0,10,22,'#ffb75a',warm,1);
     for(const h of [-1,1])disk(c,0,h*21,10,3,'#7f3440',warm,1);
     ribbon(c,0,24,14,1.49,warm,3)
   }
   c.restore()
 }
}
function fireworks(c,sec,teaTime,span){
 for(let j=0;j<4;j++){
   const age=(sec+j*1.3)/5.2,n=floor(age)*4+j,v=frac(age);
   // Let launched stars finish their arcs, then leave the sky clear
   // while the fourth cup slides forward and the heart forms in the steam.
   const launch=teaTime-v*5.2*span/55;
   if(launch>=16.24&&launch<25.55)continue;
   const cx=908+703*seed(n),cy=103+210*seed(91+n),size=68+92*seed(n+4);
   const col=['#ffe99c','#97f5ff','#ffb3cb','#f9b9ff'][n%4];
   if(v<.26){
     const y=505+(cy-505)*(1-(1-v/.26)**2);
     flare(c,cx,y,19,col,.94);ribbon(c,cx,y,25,PI/2,col,2);continue
   }
   const k=(v-.26)/.74,r=size*(1-Math.exp(-4*k));
   flare(c,cx,cy,116,col,.68*(1-ease(k*4)));
   c.save();c.globalAlpha*=1-ease((k-.53)/.47);
   for(let i=0;i<39;i++){
     const a=tau*i/39,d=r*(.5+.55*seed(34+i));
     const x=cx+cos(a)*d,y=cy+sin(a)*d+87*k*k;
     ribbon(c,x,y,16*(1-k)+2,a+PI,col,1.8);
     disk(c,x,y,2.4,2.4,'#ffffd6')
   }
   c.restore()
 }
}
function sky(c,sec,o){
 const w=o.world,p=w.progress,f=ease(p*7)*ease((1-p)*7),kind=w.wonder;
 if(!f||kind==='turtles'||kind==='bottle')return;
 c.save();c.globalAlpha*=f;
 if(o.panorama){c.translate(543,65);c.scale(.565625,.565625)}
 if(kind==='hearts')c.globalAlpha*=o.firstHeart??1;
 if(kind==='eclipse'){
   const peak=ease((p-.18)/.28)*ease((.82-p)/.28);
   c.fillStyle='rgba(12,21,65,'+.63*peak+')';c.fillRect(-1200,-130,4400,1360);
   const x=1215,y=213;
   flare(c,x,y,152,'#ffe9a4',.81);disk(c,x,y,44,44,'#fffde3');
   c.save();c.beginPath();c.arc(x,y,44,0,tau);c.clip();
   disk(c,x+325*(p-.5)**3*4,y+12*(p-.5),43.8,43.8,'#20203e');c.restore();
   for(let i=0;i<40;i++)ribbon(c,x+44*cos(i*2.4),y+44*sin(i*2.4),peak*(9+25*seed(i)),i*2.4,'#ffeeb9b0',.7+1.6*seed(i+3))
 }else if(kind==='skyFox'){
   const position=v=>[1860-1230*v,230+82*sin(14*v)+25*sin(35*v)];
   c.save();c.globalCompositeOperation='lighter';
   for(let j=0;j<94;j++){
     const [a,b]=position(p-.0027*j),s=1-j/94;
     disk(c,a,b+sin(j*.32+sec*4)*10,9,47*s+1,'#43e4da13');
     if(j%3===0)disk(c,a,b-72*s*seed(j),3*s,4*s,'#fff2c2')
   }
   const [x,y]=position(p);
   flare(c,x,y,100,'#77fee3',.48);
   c.restore();
   drawFox(c,x,y,.54,sec,{dir:-1,step:sec*8,walk:.98,mood:'happy',tilt:.09*cos(p*14),shadow:false})
 }else if(kind==='fireworks')fireworks(c,p*55,o.teaTime,w.midnight?60:24);
 else lights(c,sec,p,kind);
 c.restore()
}
function turtle(c,x,y,s,sec){
 c.save();c.translate(x,y);c.scale(-s,s);c.rotate(.14*sin(sec));
 const col='#7affd0',blue='#218ba0';
 flare(c,0,0,110,col,.45);
 for(const side of [-1,1]){
   const beat=sin(sec*3.1+side*.4);
   disk(c,19,side*(30+10*beat),9,26,col,blue,2,side*(.29+.8*beat));
   disk(c,-31,side*17,8,18,'#4dcfa7',blue,2,side*-1);
 }
 disk(c,45,-1,18,14,col,blue,2);
 disk(c,55,-4,4,4,'#142d44');
 disk(c,0,0,43,29,'#275e85',col,3);
 for(let i=0;i<6;i++)disk(c,24*cos(i*PI/3),16*sin(i*PI/3),10,7,'#3fbfae',col,2,i*PI/3);
 disk(c,0,0,11,8,'#a4f6c3',col,2);
 c.restore()
}
function shore(c,sec,o,no,age,alpha){
 const w=o.world,kind=w.wonder,p=w.progress,f=ease(p*7)*ease((1-p)*7);
 if(!alpha)return;
 c.save();c.globalAlpha*=alpha;
 // A scallop and a place to sit remain between visits.
 if(w.guestLevel>=2&&no!==120&&no!==99&&no!==94){
   const y=744+1.6*sin(2.4*sec),x=1432;
   disk(c,x,y,23,5,'#47315e44');
   strandpost.shell(c,x,y-3,.29,sec,.27);
   const fetched=!o.trip&&no===97&&age>=4.42;
   const returning=o.trip?.origin===97?o.trip.age<Math.min(3.35,.93*o.trip.seconds):o.carry===98&&age<.93*2.78;
   if(w.guestLevel>=3&&!fetched&&!returning)globalThis.visitorSeat?.(c,1512,745,sec)
 }
 c.globalAlpha*=f;
 if(kind==='turtles'){
   for(let i=0;i<5;i++){
     const s=[.79,.52,.36,.33,.23][i],x=2040-2360*p+126*i;
     const y=957+37*sin(6*p+i*2.1)+12*cos(sec*.65+i);
     disk(c,x+57,y+6,53,6,null,'#8dfcf685',2);
     turtle(c,x,y,s,sec+i*3)
   }
 }else if(kind==='bottle'){
   // If the bottle first appears during the nap, let it rise from the
   // foreground swell once the friends have heard the bubble pop.
   const late=!o.trip&&no===123&&34*p-age<.1;
   const arrival=late?ease((age-15.15)/5.17):1;
   const x=1737-p*1112+139*(1-arrival),y=959+9*sin(2*sec)-27*sin(PI*p)+139*(1-arrival);
   c.globalAlpha*=ease(arrival*2.7);
   c.save();c.translate(x,y);
   disk(c,0,14,59,8,null,'#bfffff',2.4);c.rotate(.86+.27*sin(sec*2));
   c.fillStyle='#68ede4cb';c.strokeStyle='#215477';c.lineWidth=3;
   const bottle=new Path2D('M-8 -38H8V-22Q21 -14 18 2V27Q0 34 -18 27V2Q-21 -14 -8 -22Z');
   c.fill(bottle);c.stroke(bottle);c.fillStyle='#ffe2a7';c.fillRect(-12,-9,24,31);
   c.fillStyle='#a44144';c.fillRect(-12,5,24,4);c.fillStyle='#a05e3f';c.fillRect(-7,-44,14,11);
   ribbon(c,-12,-12,24,1.61,'#fffce7',3);c.restore()
 }
 c.restore()
}
globalThis.IslandYear={settings,season,rarities,at,eclipseLight,sky,shore};
})();
