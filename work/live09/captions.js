// Cues are indexed by movie time, independently of the playback speed.
const cc=$('#cc'),choice=$('#texts'),label=$('#caption'),rail=label.querySelector('span'),report=$('#ccStatus');
const colors=['#f6bf8c','#9ae3d9','#ffabb2','#cbbaff','#70d9ff','#bfdc92','#f3b2eb'];
let selectedText=-1,previousText=0,displayed=null,notice=0;
judges.forEach((j,i)=>choice.add(new Option(j.name,String(i))));
let tracks;
function syncTrack(){
 tracks=secondRound?show.secondTracks:show.tracks;
 cc.hidden=tracks.some(a=>!a.length);
 clearTimeout(notice);report.hidden=true;
 if(selectedText>=0)cc.title='Undertekster · '+judges[selectedText].name+' · C';
}
syncTrack();
function subtitles(frame){
 const cues=tracks[selectedText];
 let row=null;
 if(cues){
   const t=Math.round(frame*1000/fps);
   let a=0,b=cues.length;
   while(a<b){
     const m=(a+b)>>1;
     if(cues[m][1]<=t)a=m+1;else b=m
   }
   if(a<cues.length&&cues[a][0]<=t)row=cues[a]
 }
 if(row===displayed)return;
 displayed=row;rail.textContent=row?.[2]||'';label.hidden=!row;
 if(row)report.hidden=true
}
function setText(which){
 if(cc.hidden)return;
 selectedText=which;choice.value=String(which);
 const on=which>=0;
 if(on)previousText=which;
 cc.dataset.active=String(on);
 const title=on?judges[which].name:'Ingen undertekster';
 cc.title='Undertekster · '+title+' · C';
 label.style.setProperty('--judge',colors[which]||colors[0]);
 subtitles(now);
 clearTimeout(notice);
 report.textContent=title;report.hidden=!!displayed;
 notice=setTimeout(()=>{report.hidden=true},1650)
}
function switchText(){setText(selectedText<0?previousText:-1)}
choice.onchange=()=>setText(+choice.value);
label.onclick=()=>label.classList.toggle('low');
