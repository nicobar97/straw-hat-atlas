import {designs} from '../../../../src/scene/characters/designs.js'
import {formsFor,pendingFor,transformationNames} from '../../../../src/data/transformations.js'

const [mode,...extra]=process.argv.slice(2)
if(extra.length || ![undefined,'--json','--pending','--unclassified'].includes(mode)){
  throw Error('Usage: node inventory.mjs [--json | --pending | --unclassified]')
}
const known=new Set(transformationNames)
for(const name of known){
  if(!Object.hasOwn(designs,name))throw Error('Unknown catalog character '+name)
}
const roster=Object.keys(designs).map(name=>({
  name, cataloged:known.has(name), forms:formsFor(name), pending:pendingFor(name)
}))
const pending=roster.filter(row=>row.pending.length)
const unclassified=roster.filter(row=>!row.cataloged)
const totals={
  characters:roster.length,
  cataloged:known.size,
  unclassified:unclassified.length,
  charactersWithPendingForms:pending.length,
  pendingForms:pending.reduce((n,row)=>n+row.pending.length,0),
  registeredForms:roster.reduce((n,row)=>n+Object.keys(row.forms).length,0)
}
const results={'--json':roster,'--pending':pending,'--unclassified':unclassified}
console.log(JSON.stringify(mode?results[mode]:totals,null,2))
