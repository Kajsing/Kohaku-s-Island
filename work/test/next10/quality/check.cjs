'use strict';
// node test/next10/quality/check.cjs [path-to-HTML]
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {html,save}=require('./browser.cjs');
const results=[];
for(const [name,...args] of [['focus'],['dissolve'],['calendar'],['controls'],['transfer'],['autoplay'],['loop'],['loop','--wide']]){
  const label=[name,...args].join(' ');
  console.log('Checking',label);
  const {status,error}=spawnSync(process.execPath,[path.join(__dirname,name+'.cjs'),html,...args],{stdio:'inherit',windowsHide:true});
  if(error)console.error(error.message);
  results.push({label,passed:status===0,exit:status})
}
save('suite',results);
console.table(results);
if(results.some(r=>!r.passed))process.exitCode=1;
