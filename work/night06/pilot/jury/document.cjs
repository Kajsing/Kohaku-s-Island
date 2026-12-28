const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8').trim().replace(/^\uFEFF/,'');
const pg=JSON.parse(read('program.json')),check=JSON.parse(read('check.json'));
assert.equal(check.reviews,204);assert.equal(check.sha,pg.sha);
const roles=['art','motion','audience','long'],names=['Billedet','Bevægelserne','Publikum','Langtidsindtryk'];
const pad=i=>String(i).padStart(2,'0'),fmt=f=>pad(Math.floor(f/pg.fps/60))+':'+pad(Math.floor(f/pg.fps)%60);
const lines=['# Ræveøen 0.6 · Strandpost','',
'Fire AI-dommere gav hver en kommentar til alle 45 historier og seks mellemspil i denne særlige visning. De fulgte to separate afspilninger i naturligt tempo, to dommere ad gangen. De udvekslede ingen kommentarer undervejs.','',
'Filmen varer '+Math.floor(pg.seconds/60)+' min. '+Math.floor(pg.seconds%60)+' sek. De to lydløse visninger dækkede alle '+pg.total.toLocaleString('da-DK')+' billeder i '+pg.groups.length+' billedserier. Hvert sekund vises som ét overblik og 30 små udsnit af handlingen. Serierne blev frigivet efter afspilning i grupper på op til syv sekunder. Dommerne kunne være forsinkede, når de behandlede billederne. Det er en anden tidsoplevelse end at se flydende video.','',
'Kapitelnumrene følger filmen. Historienumrene passer med galleriet i Ræveøen. Filmens tid står i overskriften. Tiderne ved hver kommentar måles fra kapitlets begyndelse. De to sidste kapitler viser øen seks dage senere ved fem timers samlet afspilning. Det spring i tid er simuleret.','',
'## Helhedsindtryk',''];
for(const [p,role] of roles.entries())lines.push('### '+names[p],'',read('notes/'+role+'/helhed.txt'),'');
for(const s of pg.segments.filter(k=>!k.route)){
 lines.push('## '+pad(s.n)+' · '+s.title+' · '+fmt(s.first),'',s.episode?'Historie '+pad(s.episode):s.bonus?'Mellemspil · Seks dage senere':'Mellemspil','');
 for(const [p,role] of roles.entries()){
  const entry=JSON.parse(read('notes/'+role+'/'+s.n+'.json'));
  lines.push('**'+names[p]+' · '+entry.grade+' · '+entry.at.toFixed(1).replace('.',',')+' s**　'+entry.opinion,'')
 }
}
fs.writeFileSync('Dommernoter.md',lines.join('\n'));
assert.equal(lines.filter(l=>l.startsWith('**')).length,204);
const chapters=pg.segments.filter(k=>!k.route);
let timings=lines.filter(l=>/^## [0-9]/.test(l));
assert.equal(timings.length,51);
for(const [i,t] of timings.entries()){
  const label=new Date(chapters[i].first*1000/pg.fps).toISOString().slice(14,19);
  assert(t.endsWith('· '+label),t+' != '+label)
}
console.log('PASS 204 comments in Dommernoter.md');
