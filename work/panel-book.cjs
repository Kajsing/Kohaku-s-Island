const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(__dirname);
const test=process.argv.includes('--test');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const list=JSON.parse(read('test/panel/index.json'));
const pack=dir=>{
 const source=f=>read(dir+'/'+f+'.js');
 const code=['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories'].map(source).join('\n');
 const view=source('view'),piece=view.slice(view.indexOf('function render('),view.indexOf('function setSize'));
 const names=[...new Set(Array.from(code.matchAll(/globalThis\.(\w+)\s*=/g),x=>x[1]))].join(',');
 const block='(function(stages){\nconst globalThis={};\n'+code+'\nconst {'+names+'}=globalThis;\nconst allScenes=reel.concat(moments),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));\n'+piece+'\nreturn {reel,render};\n})';
 new Function('return '+block);
 return block
};
const records=list.map(({number:n,name,seconds,still,tone})=>({n,name,seconds,still,tone:tone||[1,1,2,2,3,1,2,1,1,1,2,1,3,3,2][n-1]||1,judges:[]}));
for(const folder of ['art','motion','audience']){
 const data=test?records.map(r=>({n:r.n,level:1,note:r.name,idea:'•'})):JSON.parse(read('test/'+folder+'/judge.json'));
 assert.equal(data.length,35);for(const r of records){
  const review=data.find(x=>x.n===r.n);assert([0,1,2].includes(review.level)&&review.note&&review.idea);r.judges.push(review)
 }
}
const changes=test?records.map(r=>({n:r.n,at:r.still,change:r.name})):['classic','beach','grove','evening'].flatMap(s=>JSON.parse(read('test/final04/'+s+'.json')));
assert.equal(changes.length,35);
for(const r of records){
 const row=changes.find(x=>x.n===r.n);
 assert(row&&Number.isFinite(row.at)&&row.at>=0&&row.at<r.seconds&&row.change,'Change '+r.n);
 r.at=row.at;r.change=row.change;
}
const images=['day','sunset','night','pano','pano-sunset','pano-night'].map(k=>'data:image/png;base64,'+fs.readFileSync('assets/'+k+'.png').toString('base64'));
const data='const data='+JSON.stringify(records).replaceAll('<','\\u003c')+';\nconst art='+JSON.stringify(images)+';\nconst makeA='+pack('archive-03/src')+',makeB='+pack('src')+';';
const html=read('panel-book.html').replace('/*__FILMS__*/',()=>data);
const out=test?'test/preview04.html':'../outputs/Raeveoen-04/Dommerbogen.html';
fs.writeFileSync(out,html);
if(!test){
 const notes='# Ræveøen · Tre dommere og 35 historier\n\nDommerne vurderede hver for sig version 0.3. Her er deres oprindelige noter og de valg, vi traf i version 0.4.\n\n'+records.map(r=>'## '+r.n+' · '+r.name+'\n\n'+r.judges.map(({level,note,idea},i)=>'**'+['Billede','Bevægelse','Publikum'][i]+' · '+['Bevar','Finpuds','Vigtig rettelse'][level]+'**  \n'+note+' '+idea).join('\n\n')+'\n\n**Version 0.4**  \n'+r.change).join('\n\n');
 fs.writeFileSync('test/final04/Dommernoter.md',notes+'\n')
}
console.log(out,html.length);
