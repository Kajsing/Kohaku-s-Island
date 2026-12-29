const fs=require('fs');process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8').trim().replace(/^\uFEFF/,'');
const pg=require('./program.json'),scenes=pg.segments.filter(k=>!k.route);
let t=Date.now();
for(let v of ['first','second','third','resume-74','resume-85']){
 let log=v+'/events.jsonl'; if(!fs.existsSync(log))continue;
 const lines=read(log).split(/\r?\n/);const row=JSON.parse(lines.at(-1));
 console.log(v,row.k,'of',pg.groups.length,'chapter',row.n,scenes[row.n-1].title,'lag',row.delta+'ms')
}
console.log(new Date().toISOString());
for(const role of ['art','motion','personality','long','audience','world','story']){
 const dir='notes/'+role+'/';
 if(!fs.existsSync(dir+'ready.txt'))continue;
 const notes=fs.readdirSync(dir).filter(n=>n.endsWith('json')).map(f=>JSON.parse(read(dir+f))).sort((a,b)=>a.n-b.n);
 const log=fs.existsSync(dir+'stream.log')?read(dir+'stream.log').split(/\r?\n/):[];
 const corrections=notes.filter(x=>x.grade==='justér'),bad=notes.filter(x=>x.at>=scenes[x.n-1].frames/30||!x.views||x.views.length!==pg.groups.filter(g=>g.n===x.n).length);
 console.log(role,notes.length,'notes',log.length,'sheets',corrections.length,'edits, last',log.at(-1)?.slice(0,10),'flags',bad.map(k=>k.n));
 if(process.argv.includes('--edits'))for(const x of corrections)console.log(x.n,'#'+(scenes[x.n-1].id+1),x.at,x.opinion)
}
