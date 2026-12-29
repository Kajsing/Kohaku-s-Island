// The page is painted from the same poses as the stories. Only the small
// mask of memories and the first encounter date belong in the save file.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const reefs=[
 'We’ve never sailed on sand before.',
 'Kani took the last hop twice.',
 'I still have the first letter Kohaku sent me.',
 'We should have measured the tails first.',
 'The beach is seven stones lighter now.',
 'The fox in the pool knows all my silly faces.',
 'I can find my way home even in the dark.',
 'The ones with the most legs got away first.',
 'The wind doesn’t care what your wings are made of.',
 'There was plenty of room when we got here.',
 'You can fit a whole island inside a bubble.',
 'Dancing is easy when you have no feet.',
 'I just borrowed a hand.',
 'We made it. And we’re almost dry.',
 'They saved the third seat for me.'
];
const friendNotes=[
 'I practiced saying hello underwater.',
 'All eight arms fit in one bucket.',
 'Kani said my shadow could stay.',
 'It tickled all the way to the tip of my eighth arm.',
 'I dug up a little star for Kohaku.',
 'We just wanted to fit one last coconut on top.',
 'It’s okay to borrow a little height from a friend.',
 'I borrowed a tail. Kani borrowed an arm.',
 'None of us knows who splashed first.',
 'We got a little tangled up in the dance.',
 'Today the wind taught Kani to fly.',
 'We squeezed in closer when the rain started.',
 'I saw two long ears in the moon.',
 'I held on tight. With all eight arms.',
 'I used to wave from the water. Now we wave together.'
];
const nightnotes=[
 'I counted to ten. Then I checked again.',
 'A bow looks good on a claw, too.',
 'The trick is to tiptoe with all your feet at once.',
 'We only used her favorite colors.',
 'Just as we reached the top, the mountain rolled over.',
 'We won. Both of us.',
 'We danced without making a sound. Almost.',
 'There’s room inside for one king. And a friend.',
 'We promised we wouldn’t swing from the moon.',
 'We put it back before dawn.',
 'I swept myself up, too.',
 'There’s a whole beach in those three tails.',
 'One for each of us. Almost the same size.',
 'That painting really comes to life.',
 'I’m still pretty sure she was asleep.'
];
const paper=['A Wave from the Water','Visiting Kani','Three on the Beach','This Is Where I Belong'];
function badge(canvas,bond,night){
 const g=canvas.getContext('2d');g.clearRect(0,0,216,184);
 g.save();g.fillStyle='#ffdfa8';g.beginPath();g.arc(108,96,79,0,Math.PI*2);g.fill();
 g.fillStyle='#343767';g.beginPath();g.arc(108,96,73,0,Math.PI*2);g.fill();
 g.lineCap='round';g.lineJoin='round';
 if(night)drawCrab(g,108,140,1.06,5,{mood:'happy',lift:1,shadow:false});else drawSumi(g,108,159,.8,4.7,{mood:['shy','neutral','happy','laugh'][bond],lookX:.6,wave:bond/3});g.restore()
}
let previous=0;
function open(w,render,light,save,volume=0){
 const night=volume===2,reef=volume===1;
 const first=night?75:reef?60:45,notes=night?nightnotes:reef?reefs:friendNotes;
 $('volumes').textContent=['The Reef ↗','Kani’s Scrapbook ↗','Friends ↗'][volume];
 const seen=k=>!!((night?w.nightbook:reef?w.reef:w.friends)&(1<<k));
 let i=seen(previous)?previous:Math.max(0,notes.findLastIndex((n,k)=>seen(k)));
 const count=night||reef?notes.filter((_,k)=>seen(k)).length:w.visits,bond=w.bond;
 $('volumeTitle').textContent=night?'KANI’S SCRAPBOOK':reef?'THE REEF':'SUMI’S SCRAPBOOK';
 $('volumeCount').textContent=count+' OF 15 MEMORIES';
 $('bondTitle').textContent=night?['While Kohaku Sleeps','A Key for Kani','Sumi Brings the Furniture','Curtains from Kohaku','Mail for the King','A Light in the Window'][w.home||0]:reef?['At the Cave Entrance','Room for Two','A Seat for Everyone'][(w.seats||1)-1]:paper[bond];
 $('bondHelp').textContent=night?[
   'Watch stories 76–90. Kani saves a picture as each one ends. Press T on the island for five little traditions.',
   'Kani has moved into the coconut. Tomorrow Sumi will help furnish his little room.',
   'The furniture is in place. Two days after Kani moves in, Kohaku brings curtains.',
   'Kohaku found a scrap of flowered fabric. Three days after Kani moves in, he gets a mailbox.',
   'There’s a mailbox by the door. Five days after moving in, Kani lights his lantern.',
   'Look for Kani at his window after sunset. Press T on the island for five little traditions.'
 ][w.home||0]:reef?(!count?'Watch stories 61–75. As the tide goes out, Sumi gathers her treasures in the cave.':w.seats===3?'Three seats by Sumi’s cave. Back on the island, press J for five quiet moments.':w.seats===2?'Two stones by the cave. Three days after your first visit, there’s room for everyone.':'One stone by the cave. Tomorrow there’ll be room for two.'):[
   'Watch stories 46–60. Sumi saves a picture as each one ends.',
   'Sumi peeks out between the waves. After a day and four different memories, she’s brave enough to wave back.',
   'Sumi dares to come a little closer. After two days and nine different memories, the island feels like home.',
   count<15?'Sumi is here to stay and play. Pick an empty spot to find the next memory.':'All fifteen pictures are here. Look for a little heart when Sumi walks with her friends.'
 ][bond];
 badge($('sumiBadge'),bond,night);
 const out=$('souvenirImage'),g=out.getContext('2d'),fg=document.createElement('canvas'),v=document.createElement('canvas');
 v.width=fg.width=1504;v.height=fg.height=846;
 const caps=$('spreads');caps.replaceChildren();
 const buttons=notes.map((_,k)=>{
   const b=document.createElement('button');b.textContent=k+first+1;
   b.className=seen(k)?'seen':'';
   b.title=(k+first+1)+' · '+reel[first+k].name+(seen(k)?' · Saved':' · Not seen yet');
   b.setAttribute('aria-label',b.title);b.onclick=()=>choose(k);caps.append(b);return b
 });
 function choose(k){
   previous=i=k;
   const page=reel[first+k],got=seen(k),name=page.name,quote=got?notes[k]:night?'Watch to the end to get Kani’s picture.':'Watch to the end to get Sumi’s picture.';
   for(const [j,b] of buttons.entries())b.setAttribute('aria-pressed',String(j===k));
   $('revisit').dataset.scene=k+first+1;
   $('revisit').textContent=(got?'Replay ':'Watch ')+(k+first+1);
   $('savePrint').hidden=!got;
   $('albumCaption').textContent=name+' · '+quote;
   out.setAttribute('aria-label',name+'. '+quote);
   g.fillStyle='#fff3d7';g.fillRect(0,0,1600,1060);
   g.save();g.translate(48,42);
   if(got){
     const time=page.still+21.75*k;
     const world={...w,night:0,event:'',afterDark:'',rain:0,sec:time,tide:.19};
     render(v.getContext('2d',{alpha:false}),fg.getContext('2d'),first+k,page.still,time,{...light(0,page.tone||1),world},0,night?.3:reef?.36:.49);
     g.drawImage(v,0,0)
   }else{
     const gradient=g.createLinearGradient(0,0,0,846);
     gradient.addColorStop(0,'#262657');gradient.addColorStop(.7,'#ad6197');gradient.addColorStop(1,'#ed906f');
     g.fillStyle=gradient;g.fillRect(0,0,1504,846);
     for(let j=0;j<90;j++){
       const x=36+(j*723+4*k)%1439,y=31+(j*j*177)%501;
       g.fillStyle=['#ffffffbb','#ffecb887','#aae9e799'][j%3];
       g.beginPath();g.arc(x,y,j%6+1,0,Math.PI*2);g.fill()
     }
     g.fillStyle='#fff4c4';g.beginPath();g.arc(1120,188,82,0,Math.PI*2);g.fill();
     g.lineJoin=g.lineCap='round';if(night)drawCrab(g,752,681,4.27,5,{mood:'happy',lift:1,shadow:false});else drawSumi(g,752,695,3.04,k*.2+4.5,{mood:'shy',lookX:-.3});
     for(let j=0;j<4;j++){
       const y=571+65*j;
       g.fillStyle=['#68599f','#455590','#2d426f','#232c59'][j];g.beginPath();g.moveTo(0,846);
       for(let x=0;x<=1504;x+=4)g.lineTo(x,y+24*Math.sin(x/101-j)+8*Math.sin(x/39+j));
       g.lineTo(1504,846);g.fill()
     }
     g.textAlign='center';g.fillStyle='#f9dfb1';g.font='600 29px Segoe UI';g.fillText('A MEMORY IN THE MAKING',752,761)
   }
   g.restore();
   g.save();g.translate(64,964);g.fillStyle='#3e2445';g.font='bold 54px Georgia';g.fillText(name,0,0,1270);
   g.fillStyle='#714259';g.font='italic 38px Georgia';g.fillText(quote,0,56,1266);
   g.translate(1359,10);g.rotate(-.08);g.strokeStyle=g.fillStyle='#b35150';g.lineWidth=4;
   for(const r of [62,70]){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
   g.textAlign='center';g.font='bold 47px Georgia';g.fillText(String(k+first+1),0,3);
   g.font='bold 20px Segoe UI';g.fillText(night?'KANI':'SUMI',0,33);g.restore()
 }
 $('previousPrint').onclick=()=>choose((i+notes.length-1)%notes.length);
 $('nextPrint').onclick=()=>choose((i+1)%notes.length);
 $('savePrint').onclick=()=>{if(seen(i)){const n=i+first+1;out.toBlob(b=>save(b,"Kohaku's Island - "+(night?"Kani's":"Sumi's")+' Memory '+n+'.png'),'image/png')}};
 choose(i)
}
globalThis.Venner={open}
})();

