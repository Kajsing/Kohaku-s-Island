// Read the packed JSON literals as data without running the HTML or its scripts.
const fs=require('node:fs'), path=require('node:path');
process.chdir(__dirname);
const src=fs.readFileSync(path.resolve(process.argv[2]||'../../Raeveoen.html'),'utf8');
function valueAfter(marker){
  const pos=src.indexOf(marker);
  if(pos<0)throw new Error('Mangler '+marker);
  const a=pos+marker.length, b=src.indexOf(';',src.indexOf('base64,',a));
  if(b<0)throw new Error('Ufuldstændig fil');
  return JSON.parse(src.slice(a,b));
}
function bytesAfter(marker,end){
  const pos=src.indexOf(marker);
  if(pos<0)throw new Error('Mangler '+marker);
  const start=pos+marker.length, stop=src.indexOf(end,start);
  if(stop<0)throw new Error('Kunne ikke finde næste felt');
  return JSON.parse(src.slice(start,stop));
}
const plates=bytesAfter('const artwork=','; const lagoon=');
const files=['day.png','sunset.png','night.png','pano.png','pano-sunset.png','pano-night.png','lagoon.mp3','kani.mp3'];
if(!Array.isArray(plates)||plates.length!==6)throw new Error('Forventede seks baggrunde');
const records=[...plates,valueAfter('const lagoon='),valueAfter('const effects=')].map((s,i)=>{
  const prefix=i<6?'data:image/png;base64,':'data:audio/mpeg;base64,';
  if(!s.startsWith(prefix))throw new Error('Uventet filtype i '+files[i]);
  return [path.join('assets',files[i]),Buffer.from(s.slice(prefix.length),'base64')];
});
fs.mkdirSync('assets',{recursive:true});
for(const [file,data] of records){
  if(fs.existsSync(file)){console.log('Beholdt',file);continue}
  fs.writeFileSync(file,data,{flag:'wx'});console.log('Gemt',file,data.length);
}
