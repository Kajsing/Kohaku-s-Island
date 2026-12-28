// Run the actual Øliv scorer on the same sequences of shuffled cards.
const fs=require('node:fs'),assert=require('node:assert/strict');
require('../../live09/project.cjs');
const source=fs.readFileSync((process.env.ISLE09_DEV?'src':'live09/pilot/src')+'/view.js','utf8');
const ranking=source.slice(source.indexOf('const theme='),source.indexOf('function autoCut('));
const order=new Function('deck','recent','logbook','clock','mode','scene','sky','light','reel',
 'let version=0;'+ranking+';const played=[];while(deck.length){scene=nextStory();played.push(scene);logbook.seconds+=reel[scene].seconds;IslandLife.complete(logbook,scene)}return played');
let key=5454;
function shuffle(){const deck=Array.from({length:90},(_,i)=>i);
 for(let i=deck.length-1;i>0;i--){key=(Math.imul(key,1664525)+1013904223)>>>0;const j=key%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}return deck
}
const hats=[15,17,18,23,42,46,51,55];
const play=(deck,recent,book,night)=>order(deck,recent.slice(),book,23,0,recent[0],{next:{whale:95}},()=>({night}),globalThis.reel);
// First discovery, an outing at low tide, then the return to dry sand.
for(const night of [0,1]){
 assert.equal(play(shuffle(),[18,17],IslandLife.empty(),night)[0],45);
 const full={...IslandLife.empty(),friends:32767,reef:32767,met:1,shoreAt:1};
 const sample=play(shuffle(),[18,17],{...full},night);
 assert.deepEqual(sample.slice(0,3),[60,61,62]);
 assert(sample[3]<60||sample[3]>=75);
 const next=play(shuffle(),[18,17],{...full,seconds:107},night)[0];assert(next<60||next>=75);
}
let triples=0,steps=0;
for(let i=0;i<64;i++){
 const book={...IslandLife.empty(),seconds:30,friends:32767,met:1};
 const ids=play(shuffle(),[18,17],book,i%2);
 assert.deepEqual(ids.slice().sort((a,b)=>a-b),Array.from({length:90},(_,k)=>k));
 assert.equal(ids.find(id=>id>=60&&id<75),60);
 assert.equal(book.reef,32767);assert.equal(book.nightbook,32767);assert.equal(ids.find(id=>id>=75),75);
 assert(!hats.includes(ids[0]));
 for(let j=2;j<ids.length;j++){
   if(ids.slice(j-2,j+1).every(v=>hats.includes(v)))triples++;
   steps++
 }
}
console.log('PASS 64 decks of 90 stories, reef discovery and tides, first choice after bucket and shell always different,',triples,'further triples in',steps,'windows')
