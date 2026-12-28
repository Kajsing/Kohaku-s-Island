const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8').trim().replace(/^\uFEFF/,'');
const pg=JSON.parse(read('program.json')),check=JSON.parse(read('check.json'));
assert.equal(check.reviews,180);assert.equal(check.sha,pg.sha);
const roles=['art','motion','audience','long'],names=['Billedet','Bevægelserne','Publikum','Langtidsindtryk'];
const pad=i=>String(i).padStart(2,'0'),fmt=f=>pad(Math.floor(f/1800))+':'+pad(Math.floor(f/30)%60);
const lines=['# Ræveøen 0.5 · Øen husker','',
'Fire AI-dommere har hver givet en kommentar til alle 39 historier og de seks mellemspil i denne særlige visning. Tre af dommerne havde arbejdet med animationen. Den fjerde kom til med friske øjne og vurderede, hvordan det føltes at se historierne i ét langt forløb. Dommerne udvekslede ingen kommentarer undervejs.','',
'Dommerne fik alle 33.932 billeder som 202 ark med ét overblik for hvert sekund og 30 små udsnit af handlingen. De læste dem i grupper på op til syv sekunder. Den første gennemgang fulgte øen ved 1× med lidt varierende forsinkelse under tegningen, især ved nordlyset. De tre første dommere genså derefter de berørte passager i kapitel 10–21 og 44–45 ved filmens præcise hastighed. Den fjerde fulgte hele den tidskodede film ved 1×. Billedark giver en anden oplevelse af tid og detaljer end at se flydende video.','',
'Kapitelnumrene følger filmen, og historienumrene passer med galleriet i Ræveøen. Filmens tid står i overskriften. Tiderne ved hver kommentar måles fra kapitlets begyndelse. De sidste to kapitler viser en simuleret ø tre dage senere ved fem timers samlet afspilning.','',
'## Helhedsindtryk',''];
for(const [p,role] of roles.entries())lines.push('### '+names[p],'',read('notes/'+role+'/helhed.txt'),'');
for(const s of pg.segments.filter(k=>!k.route)){
 lines.push('## '+pad(s.n)+' · '+s.title+' · '+fmt(s.first),'',s.episode?'Historie '+pad(s.episode):s.bonus?'Mellemspil · Tre dage senere':'Mellemspil','');
 for(const [p,role] of roles.entries()){
  const entry=JSON.parse(read('notes/'+role+'/'+s.n+'.json'));
  lines.push('**'+names[p]+' · '+entry.grade+' · '+entry.at.toFixed(1).replace('.',',')+' s**　'+entry.opinion,'')
 }
}
fs.writeFileSync('Dommernoter.md',lines.join('\n'));
assert.equal(lines.filter(l=>l.startsWith('**')).length,180);
console.log('PASS 180 comments in Dommernoter.md');
