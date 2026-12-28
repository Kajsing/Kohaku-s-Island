// The page is painted from the same poses as the stories. Only the small
// mask of memories and the first encounter date belong in the save file.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const reefs=[
 'Det er første gang, vi har sejlet i sand.',
 'Kani tog det sidste hop to gange.',
 'Jeg har stadig det første brev fra Kohaku.',
 'Vi burde have målt halerne først.',
 'Der er nu syv sten mindre på stranden.',
 'Hun i vandet kender alle mine grimasser.',
 'Selv med lyset slukket kan jeg finde hjem.',
 'Dem med flest ben var hurtigst væk.',
 'Vinden er ligeglad med, hvad vingerne er lavet af.',
 'Der var egentlig god plads, da vi kom.',
 'Inde i en boble kan man tage hele øen med.',
 'Det er let at danse, når man ingen fødder har.',
 'Jeg lånte lige en hånd.',
 'Vi nåede det. Næsten tørskoede.',
 'Den tredje plads er til mig.'
];
const friendNotes=[
 'Jeg øvede mig på at sige hej under vandet.',
 'Der er plads til alle otte arme i en spand.',
 'Kani sagde, at min skygge måtte blive.',
 'Det kildede helt ud i den ottende arm.',
 'Jeg gravede en lille stjerne op til Kohaku.',
 'Vi ville bare have den allersidste nød med.',
 'Det er tilladt at låne lidt højde af en ven.',
 'Jeg lånte en hale. Kani lånte en arm.',
 'Ingen af os ved, hvem der sprøjtede først.',
 'Der gik en lille smule knude på dansen.',
 'I dag lærte vinden Kani at flyve.',
 'Vi rykkede tættere sammen, da det begyndte at regne.',
 'Jeg så to lange ører i månen.',
 'Selv med otte arme holdt jeg godt fast.',
 'Engang vinkede jeg fra vandet. Nu vinker vi sammen.'
];
const nightnotes=[
 'Jeg talte til ti. Så tjekkede jeg igen.',
 'En sløjfe kan godt sidde på en klo.',
 'Man skal helst liste med alle ben på én gang.',
 'Vi har kun brugt de farver, hun bedst kan lide.',
 'Bjerget vendte sig, da vi nåede toppen.',
 'Vi vandt. Begge to.',
 'Vi dansede uden at larme. Næsten.',
 'Indenfor er der plads til én konge. Og en ven.',
 'Vi havde lovet ikke at gynge på månen.',
 'Vi satte den op igen før daggry.',
 'Jeg fejede også mig selv op.',
 'Der er en hel strand i de tre haler.',
 'Der blev en til hver. Næsten lige store.',
 'Det er et meget levende maleri.',
 'Jeg er stadig ret sikker på, hun sov.'
];
const paper=['Et vink fra vandet','På besøg hos Kani','Tre på stranden','Her hører jeg til'];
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
 $('volumes').textContent=['Revet ↗','Kanis bog ↗','Venskabet ↗'][volume];
 const seen=k=>!!((night?w.nightbook:reef?w.reef:w.friends)&(1<<k));
 let i=seen(previous)?previous:Math.max(0,notes.findLastIndex((n,k)=>seen(k)));
 const count=night||reef?notes.filter((_,k)=>seen(k)).length:w.visits,bond=w.bond;
 $('bondStage').textContent=(night?'KANIS BOG':reef?'REVET':'SUMIS BOG')+'　·　'+count+' AF 15 MINDER';
 $('bondTitle').textContent=night?['Mens Kohaku sover','En nøgle til Kani','Sumi flytter indbo','Gardiner fra Kohaku','Brev til kongen','Lys i vinduet'][w.home||0]:reef?['Ved hulens indgang','Plads til to','En plads til hver'][(w.seats||1)-1]:paper[bond];
 $('bondHelp').textContent=night?[
   'Se nr. 76–90 til ende. Kani gemmer et billede fra hver tur. Tryk T ude på øen for de fem traditioner.',
   'Kani er flyttet ind i kokosnødden. I morgen hjælper Sumi med at indrette den lille stue.',
   'Nu har huset et møbleret værelse. Efter to døgn kommer Kohaku med gardiner.',
   'En blomstret rest fra Kohakus gemmer. Efter tre døgn er der postkasse ved døren.',
   'Der er kommet en postkasse. Fem døgn efter indflytning tænder Kani sin lanterne.',
   'Kig efter Kani i vinduet om aftenen. Tryk T på øen for de fem traditioner.'
 ][w.home||0]:reef?(!count?'Se historierne 61–75. Sumi samler sine skatte i hulen, når vandet trækker sig.':w.seats===3?'Tre siddepladser ved Sumis hule. Tryk J ude på øen for at se de fem stille stunder.':w.seats===2?'To sten ved hulen. Tre døgn efter det første besøg er der plads til alle.':'Én sten ved hulen. I morgen er der plads til to.'):[
   'Se en af historierne 46–60 til ende. Sumi gemmer et billede fra hver af dem.',
   'Sumi kigger frem mellem bølgerne. Efter fire forskellige minder og et døgn tør hun vinke tilbage.',
   'Sumi tør nu komme tættere på. Efter ni forskellige minder og to døgn hører hun til på øen.',
   count<15?'Nu bliver Sumi og leger. Vælg et tomt felt for at finde det næste minde.':'Alle femten billeder er her. Se efter et lille hjerte, når Sumi går med de andre.'
 ][bond];
 badge($('sumiBadge'),bond,night);
 const out=$('souvenirImage'),g=out.getContext('2d'),fg=document.createElement('canvas'),v=document.createElement('canvas');
 v.width=fg.width=1504;v.height=fg.height=846;
 const caps=$('spreads');caps.replaceChildren();
 const buttons=notes.map((_,k)=>{
   const b=document.createElement('button');b.textContent=k+first+1;
   b.className=seen(k)?'seen':'';
   b.title=(k+first+1)+' · '+reel[first+k].name+(seen(k)?' · Gemt':' · Endnu ikke set');
   b.setAttribute('aria-label',b.title);b.onclick=()=>choose(k);caps.append(b);return b
 });
 function choose(k){
   previous=i=k;
   const page=reel[first+k],got=seen(k),name=page.name,quote=got?notes[k]:night?'Se historien til ende for at få Kanis billede.':'Se historien til ende for at få Sumis billede.';
   for(const [j,b] of buttons.entries())b.setAttribute('aria-pressed',String(j===k));
   $('revisit').dataset.scene=k+first+1;
   $('revisit').textContent=(got?'Gense nr. ':'Se nr. ')+(k+first+1);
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
     g.textAlign='center';g.fillStyle='#f9dfb1';g.font='600 29px Segoe UI';g.fillText('ET MINDE PÅ VEJ',752,761)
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
 $('savePrint').onclick=()=>{if(seen(i)){const n=i+first+1;out.toBlob(b=>save(b,'Ræveøen - '+(night?'Kanis':'Sumis')+' minde '+n+'.png'),'image/png')}};
 choose(i)
}
globalThis.Venner={open}
})();

