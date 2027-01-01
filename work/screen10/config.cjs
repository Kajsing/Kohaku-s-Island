'use strict';
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
process.env.TZ='Europe/Copenhagen';
const cut=process.env.CUT||'sandbox';
if(!['sandbox','cutA','cutB'].includes(cut))throw Error('Choose cutA or cutB');
const base='screen10/'+cut+'/';
module.exports={base,cut};
