const fs=require('node:fs');const base=JSON.parse(fs.readFileSync(process.argv[2]||'test/panel/track.json','utf8'));
for(const [n,frames] of Object.entries(base)){
 const peaks=[[],[]];let last;
 for(const [f,row] of frames.entries()){
   if(last)for(let k of [0,1]){
    let a=last[k],b=row[k];if(!a||!b)continue;
    const d=Math.hypot(a[0]-b[0],a[1]-b[1]);
    if(d>22)peaks[k].push([+(f/30).toFixed(2),Math.round(d),a.slice(0,2).map(Math.round),b.slice(0,2).map(Math.round)])
   }
   last=row
 }
 const result=peaks.map(a=>a.sort((x,y)=>y[1]-x[1]).filter(x=>x[1]>=30).slice(0,3));
 if(result.flat().length)console.log(n,JSON.stringify(result))
}
