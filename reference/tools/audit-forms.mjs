import {profileFor,notes,research,official} from './form-review.js'
import {designs} from '../../src/scene/characters/designs.js'
import {formsFor,studiesFor,pendingFor,transformationNames} from '../../src/data/transformations.js'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
const dir='reference/.work/cast/'
await mkdir(dir,{recursive:true})
async function read(path){
  try{return JSON.parse(await readFile(dir+path,'utf8'))}
  catch(err){if(err.code!=='ENOENT')throw err;return {}}
}
const sources=await read('sources.json'),previous=await read('transformation-review.json')
for(const name of transformationNames)assert(Object.hasOwn(designs,name),name)
const report={}
let ready=0,pending=0
for(const name of Object.keys(designs)){
  const forms=studiesFor(name),keys=Object.keys(formsFor(name)),queue=pendingFor(name)
  assert.equal(new Set(forms.map(x=>x.key)).size,forms.length,name)
  assert.equal(new Set(forms.map(x=>x.label)).size,forms.length,name)
  for(const row of forms)assert(row.description&&/^[a-z0-9]+$/.test(row.key),name)
  const prior=previous[name]??{}
  report[name]={...prior,sources:[...new Set([...(prior.sources??[]),sources[name]?.page,profileFor(name),...(official[name]??[])].filter(Boolean))],
    era:prior.era??'Through Elbaph (screening)',forms,registered:keys,pending:queue,
    verified:(prior.verified??[]).filter(key=>keys.includes(key)),renders:prior.renders??[],
    note:notes[name]??null,question:research.has(name)?notes[name]:null,
    status:forms.length?'cataloged':research.has(name)?'research':prior.status==='no applicable forms'?prior.status:profileFor(name)?'no additional form identified in profile screen':'unclassified'}
  ready+=keys.length
  pending+=queue.length
}
await writeFile(dir+'transformation-review.json',JSON.stringify(report,null,2))
console.log({characters:Object.keys(report).length,modeled:transformationNames.filter(n=>Object.keys(formsFor(n)).length).length,ready,pending,research:research.size})
