import {spawnSync} from 'node:child_process'
import {transformationNames} from '../../src/data/transformations.js'
const pass=process.env.PASS
if(!pass)throw Error('Provide a fresh PASS')
const names=process.argv.slice(2)
for(const face of ['', 'face']){
  const result=spawnSync(process.execPath,['reference/tools/character-study.mjs',...(names.length?names:transformationNames)],{
    stdio:'inherit',env:{...process.env,PASS:pass+'-'+(face||'full'),FACE:face,FORMS:process.env.BASELINE?'':process.env.FORMS||'1'}})
  if(result.status!==0)throw Error('Study failed')
}
