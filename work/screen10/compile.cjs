'use strict';
// Rebuild the portable screening room without access to the encoded movies.
// Only the two frozen editions, their itineraries and the judges' notes are needed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
process.env.TZ='Europe/Copenhagen';
const sample=process.argv.includes('--preview');
const out=sample?'screen10/sandbox/Screenings.html':'../outputs/Kohakus-Island-1.0/Screenings.html';
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const json=f=>JSON.parse(read(f));
const labels={art:'Art direction',motion:'Movement',personality:'Characters',audience:'Across the room',long:'Long viewing',world:'Island life',story:'Storytelling',newcomer:'First visit'};
const artwork=['day','sunset','night','pano','pano-sunset','pano-night'].map(k=>'data:image/png;base64,'+fs.readFileSync('assets/'+k+'.png').toString('base64'));
function compile(cut){
 const dir='screen10/'+cut+'/',pilot=dir+'pilot/',program=json(dir+'program.json');
 const src=f=>read(pilot+'src/'+f+'.js');
 const list=read(pilot+'build.cjs').match(/const scripts=\[([^\]]+)\]/)[1].replaceAll("'","").split(',');
 const code=list.slice(0,list.indexOf('sound')).map(src).join('\n');
 const view=src('view');
 const paint=view.slice(view.indexOf('function paint('),view.indexOf('function select('));
 const render=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
 const renderer=code+'\n;(()=>{\n'+render+'\n'+paint+'\n'+read('screen10/camera.js')+'\n})();';
 new Function(renderer);
 const passages=program.segments.map(s=>{
   const d=new Date(s.wall);
   return {...s,calendar:[d.getFullYear(),d.getMonth(),d.getDate(),d.getHours(),d.getMinutes(),d.getSeconds(),d.getMilliseconds()]}
 });
 const chapters=passages.filter(s=>!s.route).map(s=>{
    const route=passages.find(w=>w.n===s.n&&w.route);
    return {scene:s,route,frames:s.frames+(route?.frames||0)}
 });
 const notes=Object.entries(labels).map(([role,label])=>{
    const note=n=>{
      const file=dir+'notes/'+role+'/'+n+'.json';
      if(sample&&!fs.existsSync(file))return {opinion:'Awaiting independent review.'};
      const {views,...result}=json(file);return result
    };
    return {role,label,overall:note('overall'),tour:note('tour'),chapters:chapters.map(({scene})=>note(scene.n))}
 });
 const check=!sample?json(dir+'check.json'):null;
 if(check){assert.equal(check.sha,program.sha);assert.equal(check.reviews,1224)}
 const audit=check&&Object.fromEntries(Object.entries(check.judges).map(([k,j])=>[k,{...j.openLagMs,replays:j.replays.length}]));
 return {chapters,notes,renderer,seconds:program.seconds,sha:program.sha,sheets:program.groups.length,audit,frames:program.total}
}
const previewEdits=sample&&process.argv.includes('--try-edits');
const editions=[compile('cutA'),compile(sample?(previewEdits?'sandbox':'cutA'):'cutB')];
const changes=sample&&!previewEdits?{}:json('screen10/changes.json');
const embed=data=>JSON.stringify(data).replaceAll('<','\\u003c');
const page=read('screen10/player.html').replace('/*__FILMS__*/',()=>'const editions='+embed(editions)+',plates='+embed(artwork)+',edits='+embed(changes)+';\n'+read('screen10/player.js'));
assert(!page.includes('/*__FILMS__*/'));
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,page);
console.log(out,page.length)
