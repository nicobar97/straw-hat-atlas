import assert from 'node:assert/strict'
import {cast} from '../reference/catalog.js'
import {models} from '../models/catalog.js'
import {characterStats} from '../src/data/character-stats.js'
import {characterHeight} from '../src/data/character-heights.js'
import {crewAt} from '../src/data/crew.js'
import {journey} from '../src/data/places.js'

const stats=name=>characterStats.get(name)
assert.deepEqual(new Set(characterStats.keys()),new Set(cast.keys()))
for(const [name,entry] of cast){
  assert.equal(entry.stats,stats(name))
  assert.equal(entry.stats.name,name)
  const {cm,posedCm}=characterHeight(name)
  assert.ok(cm>0&&posedCm>0&&Number.isFinite(cm+posedCm),name)
  const {haki,bounty,crossGuild}=entry.stats
  for(const record of [haki,bounty])assert.ok(['known','unknown','unconfirmed'].includes(record.status),name)
  assert.equal(haki.status==='known',haki.types.length>0,name)
  assert.deepEqual(haki.types,['Observation','Armament','Conqueror’s'].filter(type=>haki.types.includes(type)),name)
  if(bounty.status==='known')assert.ok(Number.isSafeInteger(bounty.amount)&&bounty.amount>0,name)
  else assert.equal(bounty.amount,null,name)
  if(crossGuild)assert.ok(Number.isSafeInteger(crossGuild.amount)&&crossGuild.amount>0,name)
  if(bounty.sharedWith){
    const partner=stats(bounty.sharedWith).bounty
    assert.equal(partner.amount,bounty.amount)
    assert.equal(partner.sharedWith,name)
  }
}
for(const model of models)assert.equal(model.stats,stats(model.character),model.key)

assert.deepEqual(stats('Monkey D. Dragon').bounty,{status:'unknown',amount:null})
assert.equal(stats('Scopper Gaban').bounty.status,'unconfirmed')
assert.deepEqual(stats('Sabo').bounty,{status:'unknown',amount:null,previousAmount:602_000_000})
assert.deepEqual(stats('Makino').bounty,{status:'unconfirmed',amount:null})
assert.equal(stats('Makino').haki.status,'unconfirmed')
assert.equal(stats('Bluegrass').haki.status,'unknown')
assert.deepEqual(stats('Enel').haki.types,['Observation'])
assert.deepEqual(stats('Portgas D. Ace').haki.types,['Armament','Conqueror’s'])
assert.deepEqual(stats('Sommers').haki.types,['Armament'])
assert.deepEqual(stats('Shanks').haki.types,['Observation','Armament','Conqueror’s'])
assert.equal(stats('Bepo').bounty.amount,1500)
assert.equal(stats('Sham').bounty.sharedWith,'Buchi')
assert.deepEqual(stats('Koby').crossGuild,{amount:500_000_000,rankBased:false})
assert.equal(stats('Smoker').crossGuild.rankBased,true)
assert.equal(stats('Jango').bounty.amount,9_000_000)
assert.equal(stats('Jango').crossGuild.amount,1_000_000)
for(const member of crewAt(journey.length-1)){
  assert.equal(stats(member.name).bounty.amount,member.bounty)
  assert.deepEqual(stats(member.name).haki.types,member.haki)
}
assert.equal(crewAt(0)[0].bounty,0)
assert.deepEqual(crewAt(0)[0].haki,[])
console.log(characterStats.size,'character records and all model variants OK')

assert.equal(characterHeight('Edward Newgate').cm,666)
assert.equal(characterHeight('Portgas D. Ace').cm,185)
assert.equal(characterHeight('Monkey D. Luffy','look-ford-g2').cm,172)
assert.equal(characterHeight('Monkey D. Luffy').cm,174)
assert.deepEqual(characterHeight('Monkey D. Luffy','look-child'),{cm:91,posedCm:91,estimated:false})
assert.equal(characterHeight('Tony Tony Chopper','monster').estimated,true)
assert.equal(characterHeight('Tony Tony Chopper').estimated,false)
assert.equal(characterHeight('Rika').estimated,true)
