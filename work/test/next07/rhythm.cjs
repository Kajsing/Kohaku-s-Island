// Run the actual Øliv scorer on the same sequences of shuffled cards.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {segments}=require('../../live07/project.cjs');
const source=fs.readFileSync('src/view.js','utf8');
const ranking=source.slice(source.indexOf('const theme='),source.indexOf('function autoCut('));
const order=new Function('deck','recent','logbook','clock','mode','scene','sky','light','reel',
 'let version=0;'+ranking+';const played=[];while(deck.length)played.push(nextStory());return played');
let key=5454;
function shuffle(){const deck=Array.from({length:60},(_,i)=>i);
 for(let i=59;i>0;i--){key=(Math.imul(key,1664525)+1013904223)>>>0;const j=key%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}return deck
}
const hats=[15,17,18,23,42,46,51,55];
let triples=0,steps=0;
for(let i=0;i<64;i++){
 const ids=order(shuffle(),[18,17],{seconds:30,friends:32767},23,0,18,{next:{whale:95}},()=>({night:i%2}),globalThis.reel);
 assert.equal(new Set(ids).size,60);
 assert(!hats.includes(ids[0]));
 for(let j=2;j<60;j++){
   if(ids.slice(j-2,j+1).every(v=>hats.includes(v)))triples++;
   steps++
 }
}
console.log('PASS 64 decks of 60 stories, first choice after bucket and shell always different,',triples,'further triples in',steps,'windows')
